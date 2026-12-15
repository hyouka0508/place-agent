/**
 * 2판 에이전트 답을 만드는 서버 쪽 코드입니다. Vercel 서버 함수(api/chat.ts)와 개발 서버(vite.config.ts)가 함께 씁니다.
 *
 * 순서는 이렇습니다.
 * 1. 화면이 '답을 기다리는 말'의 번호를 보냅니다(POST {sid, entryId}).
 * 2. 그 말을 '만드는 중'으로 바꿔 저장합니다. 창을 두 개 열어도 모델을 두 번 부르지 않게 하려는 것입니다.
 * 3. 모델을 한 번 불러 의도(intent)를 고릅니다. 질문(ask)이면 답 글을 받는 대로 화면에 흘려 보냅니다.
 * 4. 끝나면 방에 저장합니다. 질문이 아니면 정해진 흐름(applyIntent)이 처리합니다.
 *    예: 친구에게 전하기(relay)는 확인 없이 바로 보냅니다. 다른 지역, 빼기, 더 보기, 조건 고치기, 예약도 같습니다.
 *
 * 모델은 server/model.ts가 환경 변수로 고릅니다(Vertex AI Gemini 4 Neon 또는 OpenAI). 2026-12-15 팀 요청으로 Vertex가 기본입니다.
 * 모델을 못 쓰면(키 없음, 시간 안에 의도를 못 고름, 오류) 규칙으로 의도를 고릅니다(intent.ts classify).
 * 이때 내부 기록에 llm_timeout, llm_error, fallback_used를 남깁니다(C6).
 */
import {Output, generateText, streamText, type LanguageModel} from 'ai';
import {z} from 'zod';
import {sidSchema} from '../src/shared/actions.js';
import {applyIntent, settle, suggestionsFor} from '../src/shared/reducer.js';
import type {AgentEntry, Room} from '../src/shared/room.js';
import {classify, fromModel, type Intent} from '../src/shared/v2/intent.js';
import {pressFromText} from '../src/shared/v2/chatButtons.js';
import {buildPrompt, lastUserText, replySchema, type Reply} from './agent-prompt.js';
import {createModel, describeChoice, type ModelEnv, type ModelSetup} from './model.js';
import {update, type SessionBackend} from './room-service.js';

export {DEFAULT_OPENAI_MODEL as DEFAULT_MODEL, NO_REASONING_MODELS} from './model.js';
/** 만드는 중인 답을 이 시간(밀리초)이 지나도록 저장하지 못했으면 멈춘 것으로 보고 다시 만듭니다. */
const STALE_MS = 60_000;
/** 시험용 모델(testModel)을 쓸 때의 시간 제한입니다. 실제 모델은 server/model.ts의 값을 씁니다. */
export const INTENT_TIMEOUT_MS = 10_000;
export const ANSWER_TIMEOUT_MS = 15_000;

const NO_KEY_ANSWER = '지금은 질문에 답할 수 없어요. 카드의 버튼으로 계속 진행해 주세요.';
const ERROR_ANSWER = '답을 만들지 못했어요. 잠시 뒤에 다시 써 주세요.';

const chatRequest = z.object({sid: sidSchema, entryId: z.number().int(), createdAt: z.number().int().optional()});

export type ChatEnv = {
  /**
   * 모델을 고를 환경 변수입니다(server/model.ts). 주지 않으면 process.env를 씁니다.
   * 개발 서버는 .env.local을 읽은 값을 넘깁니다.
   */
  vars?: ModelEnv;
  /** 예전 호출 모양입니다. 있으면 vars의 OPENAI_API_KEY, OPENAI_MODEL보다 우선합니다. */
  apiKey?: string;
  model?: string;
  /** 시험할 때 실제 모델 대신 쓰는 모델입니다(scripts/check-v2.mjs, check-chat.mjs). 실제 서버에서는 쓰지 않습니다. */
  testModel?: LanguageModel;
  /** 시험할 때 네트워크 대신 쓰는 fetch입니다(scripts/check-chat.mjs). */
  fetch?: typeof fetch;
  /** 시험할 때 시각을 바꿉니다. */
  now?: () => number;
};

/** 모델 설정을 만듭니다. 시험용 모델이 있으면 그것을 씁니다. */
function setupFor(env: ChatEnv): ModelSetup | undefined {
  if (env.testModel) {
    return {
      choice: {provider: 'openai', modelId: 'test', reasoningEffort: 'low', fellBack: false},
      model: env.testModel,
      providerOptions: {},
      maxOutputTokens: 2000,
      intentTimeoutMs: INTENT_TIMEOUT_MS,
      answerTimeoutMs: ANSWER_TIMEOUT_MS,
    };
  }
  const vars: ModelEnv = {...(env.vars ?? process.env)};
  if (env.apiKey) vars.OPENAI_API_KEY = env.apiKey;
  if (env.model) vars.OPENAI_MODEL = env.model;
  return createModel(vars, env.fetch ? {fetch: env.fetch} : {});
}

type Outcome = {
  intent: Intent;
  source: 'llm' | 'fallback' | 'rule';
  answer?: string;
  mascot?: Reply['mascot'];
  logs: {type: string; payload: Record<string, unknown>}[];
};

function findPending(room: Room, entryId: number): AgentEntry | undefined {
  const entry = room.people.me.feed.find((item) => item.id === entryId);
  return entry?.from === 'agent' && entry.gpt && entry.gpt.state !== 'done' ? entry : undefined;
}

function textResponse(status: number, text: string): Response {
  return new Response(text, {status, headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store'}});
}

function isTimeout(error: unknown): boolean {
  const name = (error as {name?: string} | null)?.name ?? '';
  return name === 'TimeoutError' || name === 'AbortError';
}

export async function streamReply(backend: SessionBackend, input: unknown, env: ChatEnv): Promise<Response> {
  const now = env.now ?? Date.now;
  const request = chatRequest.safeParse(input);
  if (!request.success) return textResponse(400, '요청 형식이 맞지 않습니다.');
  const {sid, entryId, createdAt} = request.data;
  const store = backend.room(sid);

  // 2. '만드는 중'으로 바꿉니다. 이미 다른 창이 만들고 있거나 답이 끝났으면 409를 돌려줍니다.
  let claimAt = 0;
  let snapshot: Room | undefined;
  try {
    await update(store, (saved) => {
      const room = settle(saved, now());
      if (createdAt !== undefined && createdAt !== room.createdAt) return room;
      const entry = findPending(room, entryId);
      if (!entry?.gpt) return room;
      if (entry.gpt.state === 'streaming' && now() - entry.gpt.at < STALE_MS) return room;
      const next = structuredClone(room);
      claimAt = now();
      findPending(next, entryId)!.gpt = {state: 'streaming', at: claimAt};
      next.version = room.version + 1;
      snapshot = next;
      return next;
    });
  } catch {
    return textResponse(409, '동시에 바뀌고 있어요.');
  }
  if (!snapshot) return textResponse(409, '이미 답을 만들고 있거나 답이 끝났습니다.');
  const room = snapshot;
  const userText = lastUserText(room, entryId);
  const encoder = new TextEncoder();

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = '';
      let isOpen = true;
      const push = (text: string) => {
        if (!text) return;
        sent += text;
        if (!isOpen) return;
        try {
          controller.enqueue(encoder.encode(text));
        } catch {
          // 화면이 연결을 끊어도 답은 끝까지 만들어 저장합니다.
          isOpen = false;
        }
      };

      const outcome = await decide(room, entryId, userText, env, push, () => sent);

      // 4. 방에 저장합니다. 그사이 방을 처음부터 다시 시작했거나 다른 창이 가져갔으면 저장하지 않습니다.
      try {
        await update(store, (saved) => {
          const latest = settle(saved, now());
          const entry = findPending(latest, entryId);
          if (latest.createdAt !== room.createdAt || entry?.gpt?.state !== 'streaming' || entry.gpt.at !== claimAt) return latest;
          let next: Room;
          if (outcome.intent.kind === 'ask') {
            next = structuredClone(latest);
            const target = findPending(next, entryId)!;
            target.text = (outcome.answer ?? '').trim() || ERROR_ANSWER;
            target.mascot = outcome.mascot ?? 'Talking';
            target.gpt = {state: 'done'};
            if (outcome.source === 'fallback') target.suggestions = suggestionsFor(next);
            (next.log ??= []).push({ts: now(), type: 'intent', payload: {intent: 'ask', source: outcome.source}});
            next.version = latest.version + 1;
          } else {
            next = applyIntent(latest, entryId, outcome.intent, outcome.source, now());
            if (next === latest) next = structuredClone(latest);
          }
          for (const item of outcome.logs) (next.log ??= []).push({ts: now(), type: item.type, payload: item.payload});
          if (next.version === latest.version) next.version += 1;
          return next;
        });
      } catch {
        console.error('[chat] 답을 저장하지 못했습니다.');
      }
      if (isOpen) controller.close();
    },
  });

  return new Response(body, {
    status: 200,
    headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no'},
  });
}

/** 3. 의도를 고르고, 질문이면 답 글을 흘려 보냅니다. */
async function decide(
  room: Room,
  entryId: number,
  userText: string,
  env: ChatEnv,
  push: (text: string) => void,
  sent: () => string,
): Promise<Outcome> {
  // 카드 버튼을 고르는 말이 분명하면('사당으로 할게') 모델을 기다리지 않고 바로 버튼과 같은 일을 합니다(2026-12-16).
  const quick = pressFromText(userText, room);
  if (quick) return {intent: {kind: 'press', ...quick}, source: 'rule', logs: []};

  const fallback = (reason: string, extra: Outcome['logs'] = []): Outcome => {
    const intent = classify(userText);
    const logs = [...extra, {type: 'fallback_used', payload: {reason, intent: intent.kind}}];
    if (intent.kind !== 'ask') return {intent, source: 'fallback', logs};
    // 규칙으로는 질문에 답할 수 없으므로 안내하고, 할 수 있는 말을 칩으로 보여 줍니다.
    const answer = reason === 'no_key' ? NO_KEY_ANSWER : ERROR_ANSWER;
    if (!sent()) push(answer);
    return {intent: {kind: 'ask'}, source: 'fallback', logs, answer, mascot: 'Default'};
  };

  let setup: ModelSetup | undefined;
  try {
    setup = setupFor(env);
  } catch {
    // 설정 값이 잘못돼 모델을 만들지 못했습니다(예: 위치 이름 형식). 값은 출력하지 않습니다.
    console.error('[chat] 모델 설정을 읽지 못했습니다.');
    const backup = backupSetup(env);
    if (!backup) return fallback('llm_error', [{type: 'llm_error', payload: {ms: 0, stage: 'setup'}}]);
    const second = await callModel(room, entryId, backup, push, sent);
    if ('intent' in second) return {...second, logs: [{type: 'llm_error', payload: {ms: 0, stage: 'setup'}}, ...second.logs]};
    // 일부 답을 이미 보냈으면 그 글을 그대로 씁니다(오류 문구로 덮지 않음, 2026-12-16 검수).
    if (sent()) return {intent: {kind: 'ask'}, source: 'llm', answer: sent(), logs: [{type: 'llm_error', payload: {ms: 0, stage: 'setup'}}, second.failure]};
    return fallback(second.failure.type, [{type: 'llm_error', payload: {ms: 0, stage: 'setup'}}, second.failure]);
  }
  if (!setup) return fallback('no_key');

  const first = await callModel(room, entryId, setup, push, sent);
  if ('intent' in first) return first;
  // 질문 답을 이미 일부 보냈으면 그 글을 그대로 씁니다.
  if (sent()) return {intent: {kind: 'ask'}, source: 'llm', answer: sent(), logs: [first.failure]};

  // Vertex가 실패하면(모델 이름, 권한, 할당량, 시간 초과) OpenAI 키가 있을 때 한 번 더 부릅니다(2026-12-16 설문 당일 답이 끊긴 일).
  const backup = setup.choice.provider === 'vertex' ? backupSetup(env) : undefined;
  if (backup) {
    const second = await callModel(room, entryId, backup, push, sent);
    if ('intent' in second) return {...second, logs: [first.failure, ...second.logs]};
    if (sent()) return {intent: {kind: 'ask'}, source: 'llm', answer: sent(), logs: [first.failure, second.failure]};
    return fallback(second.failure.type, [first.failure, second.failure]);
  }
  return fallback(first.failure.type, [first.failure]);
}

/** Vertex가 실패했을 때 대신 부를 OpenAI 설정입니다. OpenAI 키가 없거나 시험용 모델이면 없습니다. */
function backupSetup(env: ChatEnv): ModelSetup | undefined {
  if (env.testModel) return undefined;
  try {
    const vars: ModelEnv = {...(env.vars ?? process.env), AI_PROVIDER: 'openai'};
    if (env.apiKey) vars.OPENAI_API_KEY = env.apiKey;
    if (env.model) vars.OPENAI_MODEL = env.model;
    const backup = createModel(vars, env.fetch ? {fetch: env.fetch} : {});
    return backup?.choice.provider === 'openai' ? backup : undefined;
  } catch {
    return undefined;
  }
}

type Failure = {failure: {type: string; payload: Record<string, unknown>}};

/** 모델을 한 번 부릅니다. 성공하면 Outcome, 실패하면 기록할 실패 내용을 돌려줍니다. */
async function callModel(
  room: Room,
  entryId: number,
  setup: ModelSetup,
  push: (text: string) => void,
  sent: () => string,
): Promise<Outcome | Failure> {
  const userText = lastUserText(room, entryId);
  const model = describeChoice(setup.choice);
  const started = Date.now();
  const controller = new AbortController();
  let intentKnown = false;
  const intentTimer = setTimeout(() => {
    if (!intentKnown) controller.abort(new DOMException('의도를 고르는 시간이 지났어요.', 'TimeoutError'));
  }, setup.intentTimeoutMs);
  const answerTimer = setTimeout(() => controller.abort(new DOMException('답 시간이 지났어요.', 'TimeoutError')), setup.answerTimeoutMs);

  // streamText가 흘려 받는 중에 난 오류입니다. 기본 처리(console.error에 요청 본문까지 찍음)를 막고, 끝에서 짧게 남깁니다.
  let streamError: unknown;
  try {
    const {system, prompt} = buildPrompt(room, entryId);
    const result = streamText({
      model: setup.model,
      system,
      prompt,
      output: Output.object({schema: replySchema}),
      // temperature는 주지 않습니다. Gemini 3 이후 모델은 기본값(1.0)을 권하고, OpenAI 생각 모델은 받지 않습니다.
      providerOptions: setup.providerOptions,
      abortSignal: controller.signal,
      maxRetries: 0,
      maxOutputTokens: setup.maxOutputTokens,
      onError: ({error}) => {
        streamError ??= error;
      },
    });
    for await (const partial of result.partialOutputStream) {
      // 의도가 다 나오면(다음 칸이 시작되면) 의도는 정해진 것입니다.
      if (partial?.intent && (partial.button !== undefined || partial.hub !== undefined || partial.text !== undefined)) intentKnown = true;
      if (partial?.intent === 'ask' && typeof partial.text === 'string' && partial.text.startsWith(sent())) {
        push(partial.text.slice(sent().length));
      }
    }
    const reply = (await result.output) as Reply;
    intentKnown = true;
    const ms = Date.now() - started;
    const logs = [{type: 'llm_ok', payload: {ms, intent: reply.intent, ...model}}];
    if (reply.intent === 'ask') {
      const answer = reply.text.trim();
      if (!answer) return {intent: {kind: 'unclear'}, source: 'llm', logs};
      if (answer.startsWith(sent())) push(answer.slice(sent().length));
      return {intent: {kind: 'ask'}, source: 'llm', answer, mascot: reply.mascot, logs};
    }
    return {intent: fromModel(reply, userText), source: 'llm', logs};
  } catch (error) {
    const ms = Date.now() - started;
    const cause = streamError ?? error;
    const status = (cause as {statusCode?: number} | null)?.statusCode;
    const failure = {
      type: isTimeout(error) || isTimeout(cause) || controller.signal.aborted ? 'llm_timeout' : 'llm_error',
      payload: {ms, ...model, ...(status ? {status} : {})},
    };
    // Vercel 로그에서 원인(모델 이름 404, 권한 403 등)을 보도록 상태 코드와 메시지 앞부분을 남깁니다. 키는 요청 머리글에만 있어 메시지에 들어가지 않습니다.
    const message = cause instanceof Error ? cause.message.slice(0, 200) : '';
    console.error(`[chat] 모델 답을 받지 못했습니다(${failure.type}, ${String(model.provider)} ${String(model.model)}${status ? `, ${status}` : ''}) ${message}`);
    return {failure};
  } finally {
    clearTimeout(intentTimer);
    clearTimeout(answerTimer);
  }
}

/* ---------- 미리 데우기 (2026-12-16 사용자 요청: 첫 채팅만 느림) ---------- */

/** 이 서버 함수가 모델을 마지막으로 데운 시각입니다. 함수가 살아 있는 동안만 기억합니다. */
let warmedAt = 0;
/** 이 시간 안에 다시 데우라고 하면 모델은 부르지 않고 함수만 깨웁니다(접근 토큰은 1시간 유효). */
const WARM_MODEL_EVERY_MS = 10 * 60_000;

export type WarmResult = {ok: boolean; provider: string; model: boolean; ms: number};

/**
 * 앱을 열 때 화면이 부릅니다(GET /api/chat?warm=1). 서버 함수를 깨우고, 모델 설정을 만들고,
 * 아주 짧은 글 하나를 모델에 보내 인증 토큰과 연결을 미리 받아 둡니다. 그러면 첫 채팅도 두 번째부터처럼 빨리 답합니다.
 * 방, 설문 답, 기록 저장소에는 아무것도 읽거나 쓰지 않습니다. 실패해도 조용히 넘어갑니다.
 */
export async function warmUp(env: ChatEnv): Promise<WarmResult> {
  const started = Date.now();
  let setup: ModelSetup | undefined;
  try {
    setup = setupFor(env);
  } catch {
    return {ok: false, provider: 'error', model: false, ms: Date.now() - started};
  }
  if (!setup) return {ok: false, provider: 'none', model: false, ms: Date.now() - started};
  const provider = setup.choice.provider;
  if (started - warmedAt < WARM_MODEL_EVERY_MS) return {ok: true, provider, model: false, ms: Date.now() - started};
  warmedAt = started;
  try {
    await generateText({
      model: setup.model,
      prompt: '"네"라고만 답해.',
      providerOptions: setup.providerOptions,
      maxOutputTokens: setup.choice.provider === 'vertex' ? 200 : 50,
      maxRetries: 0,
      abortSignal: AbortSignal.timeout(10_000),
    });
    return {ok: true, provider, model: true, ms: Date.now() - started};
  } catch (error) {
    // 실패해도 바로 다시 부르지 않고 1분 뒤에 다시 데웁니다. 할당량 오류(429) 중에 요청마다 모델을 부르지 않게 합니다(2026-12-16 검수).
    warmedAt = started - WARM_MODEL_EVERY_MS + 60_000;
    const status = (error as {statusCode?: number} | null)?.statusCode;
    console.warn(`[chat] 미리 데우기 실패(${provider}${status ? `, ${status}` : ''})`);
    return {ok: false, provider, model: false, ms: Date.now() - started};
  }
}
