/**
 * 2판 GPT 답을 만드는 서버 쪽 코드입니다. Vercel 서버 함수(api/chat.ts)와 개발 서버(vite.config.ts)가 함께 씁니다.
 *
 * 순서는 이렇습니다.
 * 1. 화면이 '답을 기다리는 말'의 번호를 보냅니다(POST {sid, entryId}).
 * 2. 그 말을 '만드는 중'으로 바꿔 저장합니다. 창을 두 개 열어도 GPT를 두 번 부르지 않게 하려는 것입니다.
 * 3. GPT를 한 번 불러 의도(intent)를 고릅니다. 질문(ask)이면 답 글을 받는 대로 화면에 흘려 보냅니다.
 * 4. 끝나면 방에 저장합니다. 질문이 아니면 정해진 흐름(applyIntent)이 처리합니다.
 *    예: 친구에게 전하기(relay)는 확인 없이 바로 보냅니다. 다른 지역, 빼기, 더 보기, 조건 고치기, 예약도 같습니다.
 *
 * GPT를 못 쓰면(키 없음, 10초 안에 의도를 못 고름, 오류) 규칙으로 의도를 고릅니다(intent.ts classify).
 * 이때 내부 기록에 llm_timeout, llm_error, fallback_used를 남깁니다(C6).
 */
import {createOpenAI} from '@ai-sdk/openai';
import {Output, streamText, type LanguageModel} from 'ai';
import {z} from 'zod';
import {sidSchema} from '../src/shared/actions.js';
import {applyIntent, settle, suggestionsFor} from '../src/shared/reducer.js';
import type {AgentEntry, Room} from '../src/shared/room.js';
import {classify, fromModel, type Intent} from '../src/shared/v2/intent.js';
import {buildPrompt, lastUserText, replySchema, type Reply} from './agent-prompt.js';
import {update, type SessionBackend} from './room-service.js';

export const DEFAULT_MODEL = 'gpt-6.2-sol';
/**
 * 생각하는 단계를 끌 수 있는(reasoningEffort 'none') 모델입니다(node_modules/@ai-sdk/openai/docs/03-openai.mdx).
 * 나머지 모델(gpt-6.2-sol 등)은 가장 낮은 단계가 'low'라서 'low'로 부릅니다.
 */
export const NO_REASONING_MODELS = new Set(['gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-terra', 'gpt-5.6']);
/** 만드는 중인 답을 이 시간(밀리초)이 지나도록 저장하지 못했으면 멈춘 것으로 보고 다시 만듭니다. */
const STALE_MS = 60_000;
/** 이 시간 안에 의도를 고르지 못하면 규칙으로 고릅니다. */
export const INTENT_TIMEOUT_MS = 10_000;
/** 질문 답 전체를 기다리는 시간입니다. */
export const ANSWER_TIMEOUT_MS = 15_000;

const NO_KEY_ANSWER = '지금은 질문에 답할 수 없어요. 카드의 버튼으로 계속 진행해 주세요.';
const ERROR_ANSWER = '답을 만들지 못했어요. 잠시 뒤에 다시 써 주세요.';

const chatRequest = z.object({sid: sidSchema, entryId: z.number().int(), createdAt: z.number().int().optional()});

export type ChatEnv = {
  apiKey?: string;
  model?: string;
  /** 시험할 때 OpenAI 대신 쓰는 모델입니다(scripts/check-v2.mjs). 실제 서버에서는 쓰지 않습니다. */
  testModel?: LanguageModel;
  /** 시험할 때 시각을 바꿉니다. */
  now?: () => number;
};

type Outcome = {
  intent: Intent;
  source: 'llm' | 'fallback';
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
  const fallback = (reason: string, extra: Outcome['logs'] = []): Outcome => {
    const intent = classify(userText);
    const logs = [...extra, {type: 'fallback_used', payload: {reason, intent: intent.kind}}];
    if (intent.kind !== 'ask') return {intent, source: 'fallback', logs};
    // 규칙으로는 질문에 답할 수 없으므로 안내하고, 할 수 있는 말을 칩으로 보여 줍니다.
    const answer = reason === 'no_key' ? NO_KEY_ANSWER : ERROR_ANSWER;
    if (!sent()) push(answer);
    return {intent: {kind: 'ask'}, source: 'fallback', logs, answer, mascot: 'Default'};
  };

  if (!env.apiKey && !env.testModel) return fallback('no_key');

  const started = Date.now();
  const controller = new AbortController();
  let intentKnown = false;
  const intentTimer = setTimeout(() => {
    if (!intentKnown) controller.abort(new DOMException('의도를 고르는 시간이 지났어요.', 'TimeoutError'));
  }, INTENT_TIMEOUT_MS);
  const answerTimer = setTimeout(() => controller.abort(new DOMException('답 시간이 지났어요.', 'TimeoutError')), ANSWER_TIMEOUT_MS);

  try {
    const modelId = env.model || DEFAULT_MODEL;
    const model = env.testModel ?? createOpenAI({apiKey: env.apiKey})(modelId);
    const canSkipReasoning = NO_REASONING_MODELS.has(modelId);
    const {system, prompt} = buildPrompt(room, entryId);
    const result = streamText({
      model,
      system,
      prompt,
      output: Output.object({schema: replySchema}),
      providerOptions: {openai: {reasoningEffort: canSkipReasoning ? 'none' : 'low', store: false}},
      abortSignal: controller.signal,
      maxRetries: 0,
      maxOutputTokens: canSkipReasoning ? 500 : 2000,
    });
    for await (const partial of result.partialOutputStream) {
      // 의도가 다 나오면(다음 칸이 시작되면) 의도는 정해진 것입니다.
      if (partial?.intent && (partial.hub !== undefined || partial.text !== undefined)) intentKnown = true;
      if (partial?.intent === 'ask' && typeof partial.text === 'string' && partial.text.startsWith(sent())) {
        push(partial.text.slice(sent().length));
      }
    }
    const reply = (await result.output) as Reply;
    intentKnown = true;
    const ms = Date.now() - started;
    const logs = [{type: 'llm_ok', payload: {ms, intent: reply.intent}}];
    if (reply.intent === 'ask') {
      const answer = reply.text.trim();
      if (!answer) return {intent: {kind: 'unclear'}, source: 'llm', logs};
      if (answer.startsWith(sent())) push(answer.slice(sent().length));
      return {intent: {kind: 'ask'}, source: 'llm', answer, mascot: reply.mascot, logs};
    }
    return {intent: fromModel(reply, userText), source: 'llm', logs};
  } catch (error) {
    const ms = Date.now() - started;
    const failure = {type: isTimeout(error) || controller.signal.aborted ? 'llm_timeout' : 'llm_error', payload: {ms}};
    console.error(`[chat] GPT 답을 받지 못했습니다(${failure.type}).`);
    // 질문 답을 이미 일부 보냈으면 그 글을 그대로 씁니다.
    if (sent()) return {intent: {kind: 'ask'}, source: 'llm', answer: sent(), logs: [failure]};
    return fallback(failure.type, [failure]);
  } finally {
    clearTimeout(intentTimer);
    clearTimeout(answerTimer);
  }
}
