/**
 * GPT 답을 만드는 서버 쪽 코드입니다. Vercel 서버 함수(api/chat.ts)와 개발 서버(vite.config.ts)가 함께 씁니다.
 *
 * 순서는 이렇습니다.
 * 1. 화면이 '답을 기다리는 말'의 번호를 보냅니다(POST {user, entryId}).
 * 2. 그 말을 '만드는 중'으로 바꿔 저장합니다. 같은 사람이 창을 두 개 열어도 GPT를 두 번 부르지 않게 하려는 것입니다.
 * 3. GPT 답을 받는 대로 글자만 화면에 흘려 보냅니다.
 * 4. 답이 끝나면 글, 캐릭터 상태, 후보 카드를 방에 저장합니다. 저장된 조건을 고치는 중이면 바꾼 조건도 저장합니다. 다른 화면은 1초마다 방을 불러와서 같은 답을 봅니다.
 *
 * OpenAI 키가 없으면 GPT를 부르지 않고 안내 글을 답으로 저장합니다.
 */
import {createOpenAI} from '@ai-sdk/openai';
import {Output, streamText, type LanguageModel} from 'ai';
import {z} from 'zod';
import {USER_IDS, type Profile, type UserId} from '../src/shared/people.js';
import type {AgentEntry, Person, Room} from '../src/shared/room.js';
import {buildPrompt, isEditingSaved, replySchema, type Reply} from './agent-prompt.js';
import type {RoomStore} from './room-service.js';

export const DEFAULT_MODEL = 'gpt-6.2-sol';
/**
 * 생각하는 단계를 끌 수 있는(reasoningEffort 'none') 모델입니다(node_modules/@ai-sdk/openai/docs/03-openai.mdx).
 * 나머지 모델(gpt-6.2-sol 등)은 가장 낮은 단계가 'low'라서 'low'로 부릅니다.
 */
export const NO_REASONING_MODELS = new Set(['gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-terra', 'gpt-5.6']);
/** 만드는 중인 답을 이 시간(밀리초)이 지나도록 저장하지 못했으면 멈춘 것으로 보고 다시 만듭니다. */
const STALE_MS = 60_000;

const NO_KEY_REPLY = '지금은 GPT가 연결되지 않아서 답할 수 없어요. 카드의 버튼으로 계속 진행해 주세요.';
const ERROR_REPLY = '답을 만들지 못했어요. 잠시 뒤에 다시 써 주세요.';

const chatRequest = z.object({user: z.enum(USER_IDS), entryId: z.number().int(), createdAt: z.number().int().optional()});

export type ChatEnv = {
  apiKey?: string;
  model?: string;
  /** 시험할 때 OpenAI 대신 쓰는 모델입니다(scripts/check-chat.ts). 실제 서버에서는 쓰지 않습니다. */
  testModel?: LanguageModel;
};

function parse(raw: string | null): Room | null {
  return raw ? (JSON.parse(raw) as Room) : null;
}

function findEntry(room: Room, user: UserId, entryId: number): AgentEntry | undefined {
  const entry = room.people[user].feed.find((item) => item.id === entryId);
  return entry?.from === 'agent' ? entry : undefined;
}

/** 방을 읽고 바꿔서 저장합니다. change가 false를 돌려주면 저장하지 않습니다. 주최자 고르기(host-service.ts)도 씁니다. */
export async function update(store: RoomStore, change: (room: Room) => boolean): Promise<boolean> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const raw = await store.read();
    const room = parse(raw);
    if (!room || !change(room)) return false;
    room.version += 1;
    if (await store.writeIfUnchanged(raw, JSON.stringify(room))) return true;
  }
  return false;
}

/** 여러 개 고르는 항목을 정리합니다. 비었으면 '없음', 다른 것과 함께 있으면 '없음'을 뺍니다. */
function cleanList(items: string[]): string[] {
  const unique = [...new Set(items)];
  const rest = unique.filter((item) => item !== '없음');
  return rest.length > 0 ? rest : ['없음'];
}

/**
 * 저장된 조건을 고치는 중에 GPT가 돌려준 값으로 조건을 바꿉니다. 바뀐 것이 있으면 true입니다.
 * 값은 답 형식(replySchema)에서 기본 정보의 선택지로만 고를 수 있습니다.
 */
function applyProfile(person: Person, change: NonNullable<Reply['profile']>): boolean {
  const next: Profile = {...person.profile};
  if (change.transport) next.transport = change.transport;
  if (change.cantEat) next.cantEat = cleanList(change.cantEat);
  if (change.avoid) next.avoid = cleanList(change.avoid);
  if (change.budget) next.budget = change.budget;
  if (JSON.stringify(next) === JSON.stringify(person.profile)) return false;
  person.profile = next;
  return true;
}

function textResponse(status: number, text: string): Response {
  return new Response(text, {status, headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store'}});
}

export async function streamReply(store: RoomStore, input: unknown, env: ChatEnv): Promise<Response> {
  const request = chatRequest.safeParse(input);
  if (!request.success) return textResponse(400, '요청 형식이 맞지 않습니다.');
  const {user, entryId} = request.data;

  // 2. '만드는 중'으로 바꿉니다. 이미 다른 창이 만들고 있거나 답이 끝났으면 409를 돌려줍니다.
  let snapshot: Room | undefined;
  const claimed = await update(store, (room) => {
    if (room.feedbackOpen || (request.data.createdAt !== undefined && request.data.createdAt !== room.createdAt)) return false;
    const entry = findEntry(room, user, entryId);
    const gpt = entry?.gpt;
    if (!entry || !gpt || gpt.state === 'done') return false;
    if (gpt.state === 'streaming' && Date.now() - gpt.at < STALE_MS) return false;
    entry.gpt = {state: 'streaming', at: Date.now()};
    snapshot = room;
    return true;
  });
  if (!claimed || !snapshot) return textResponse(409, '이미 답을 만들고 있거나 답이 끝났습니다.');
  const room = snapshot;

  const {system, prompt, places, canEditProfile} = buildPrompt(room, user, entryId);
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

      let reply: Reply;
      if (!env.apiKey && !env.testModel) {
        push(NO_KEY_REPLY);
        reply = {text: NO_KEY_REPLY, mascot: 'Default', place: 'none'};
      } else {
        try {
          const modelId = env.model || DEFAULT_MODEL;
          const model = env.testModel ?? createOpenAI({apiKey: env.apiKey})(modelId);
          const canSkipReasoning = NO_REASONING_MODELS.has(modelId);
          const result = streamText({
            model,
            system,
            prompt,
            output: Output.object({schema: replySchema(places.map((p) => p.item.place), canEditProfile)}),
            // 짧은 답이라 생각하는 단계를 가장 낮게 둡니다. 끌 수 있는 모델은 끄고 바로 답하게 합니다.
            providerOptions: {openai: {reasoningEffort: canSkipReasoning ? 'none' : 'low', store: false}},
            // 생각하는 데 쓴 토큰도 이 한도에 들어가므로, 생각하는 모델은 한도를 넉넉히 둡니다.
            abortSignal: AbortSignal.timeout(30000),
            maxRetries: 0,
            maxOutputTokens: canSkipReasoning ? 400 : 2000,
          });
          // 3. 답 글(text)이 늘어난 만큼만 화면에 보냅니다.
          for await (const partial of result.partialOutputStream) {
            const text = typeof partial?.text === 'string' ? partial.text : '';
            if (text.startsWith(sent)) push(text.slice(sent.length));
          }
          reply = (await result.output) as Reply;
          if (reply.text.startsWith(sent)) push(reply.text.slice(sent.length));
        } catch {
          console.error('[chat] GPT 답을 받지 못했습니다.');
          if (!sent) push(ERROR_REPLY);
          reply = {text: sent, mascot: 'Default', place: 'none'};
        }
      }

      // 4. 방에 저장합니다.
      const item = places.find((p) => p.item.place === reply.place);
      await update(store, (latest) => {
        const entry = findEntry(latest, user, entryId);
        const claim = findEntry(room, user, entryId)?.gpt;
        if (latest.createdAt !== room.createdAt || latest.feedbackOpen || entry?.gpt?.state !== 'streaming' ||
          claim?.state !== 'streaming' || entry.gpt.at !== claim.at) return false;
        entry.text = reply.text.trim() || ERROR_REPLY;
        entry.mascot = reply.mascot;
        entry.gpt = {state: 'done'};
        if (item) entry.card = {kind: 'place', item: item.item, rank: item.rank};
        // 저장된 조건을 고치는 중이면 바꾼 조건을 저장하고, 답 아래에 바뀐 '저장된 조건' 카드를 붙입니다.
        // 예전 카드는 마지막 카드가 아니게 되어 버튼을 누를 수 없습니다.
        if (reply.profile && isEditingSaved(latest, user) && applyProfile(latest.people[user], reply.profile)) {
          entry.card = {kind: 'savedConditions'};
        }
        return true;
      });

      if (isOpen) controller.close();
    },
  });

  return new Response(body, {
    status: 200,
    headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Accel-Buffering': 'no'},
  });
}
