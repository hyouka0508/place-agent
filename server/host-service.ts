/**
 * 사전설문으로 주최자를 고르는 서버 쪽 코드입니다. Vercel 서버 함수(api/host.ts)와 개발 서버(vite.config.ts)가 함께 씁니다.
 *
 * 순서는 이렇습니다.
 * 1. 세 사람이 사전설문에 모두 답하면 방의 hostPick이 waiting이 됩니다(reducer.ts).
 * 2. 기다리는 화면이 POST /api/host를 부릅니다. 세 사람의 화면이 함께 불러도 GPT는 한 번만 부르도록, 먼저 picking으로 바꿔 저장합니다.
 * 3. GPT가 세 사람의 답을 읽고 주최자에 가장 맞는 사람과 이유를 고릅니다.
 * 4. 방에 주최자를 저장합니다(reducer.ts의 chooseHost). 화면은 1초마다 방을 불러와서 결과를 봅니다.
 *
 * OpenAI 키가 없거나 GPT가 답하지 못하면 survey.ts의 점수로 고릅니다.
 */
import {createOpenAI} from '@ai-sdk/openai';
import {generateText, Output} from 'ai';
import {z} from 'zod';
import {USER_IDS, type UserId} from '../src/shared/people.js';
import {chooseHost} from '../src/shared/reducer.js';
import type {Room} from '../src/shared/room.js';
import {SURVEY, answerText, topScorer, type SurveyAnswers} from '../src/shared/survey.js';
import {DEFAULT_MODEL, NO_REASONING_MODELS, update, type ChatEnv} from './chat-service.js';
import type {RoomStore, ServiceResponse} from './room-service.js';

/** 고르는 중인 상태가 이 시간(밀리초)이 지나도록 끝나지 않았으면 멈춘 것으로 보고 다시 고릅니다. */
const STALE_MS = 60_000;

const FALLBACK_REASON = '사전설문에서 답한 약속 조율 방식과 지도 이용 경험을 바탕으로 주최를 맡겼어요.';

const pickSchema = z.object({
  host: z.enum(USER_IDS).describe('주최자에 가장 맞는 사람의 id'),
  reason: z
    .string()
    .describe('주최자에게 보여 줄 이유. 해요체 1~2문장, 80자 안팎. 그 사람 자신의 답만 근거로 쓰고 다른 사람의 답은 쓰지 않는다.'),
});

const SYSTEM = `너는 장소 정하기 앱의 사용성 평가(UT)를 돕는다. 세 참가자의 사전설문 답을 읽고, 이번 실험에서 주최자 역할에 가장 맞는 한 사람을 고른다.
주최자는 만남을 만들고, 친구를 초대하고, 만날 지역을 정하고, 최종 장소를 예약한다.
판단 기준(중요한 순서):
1. Q3: 최근 약속에서 먼저 만나자고 했고 장소도 직접 정한 사람이 가장 맞다. 장소 정하기를 도운 사람이 그다음이다.
2. Q1, Q2: 네이버 지도나 플레이스를 자주 열고, 장소 찾기, 리뷰 보기, 예약, 장소 저장이나 보내기에 쓰는 사람이 맞다.
3. Q4, Q5: 후보 링크를 올리거나 주최하는 사람이 정하는 방식에 익숙한 사람이 맞다.
reason은 고른 사람에게 보여 준다. 그 사람 자신의 답만 근거로 쓰고, 다른 사람의 이름이나 답은 쓰지 않는다.
reason은 쉬운 일상어의 해요체로 쓰고, 은유와 의인화를 쓰지 않는다. 예: '최근 약속에서 직접 만나자고 하고 장소도 정했고, 네이버 지도로 장소를 자주 찾아서 이번 만남의 주최를 맡겼어요.'`;

function surveyPrompt(surveys: Record<UserId, SurveyAnswers>): string {
  return USER_IDS.map((id, index) => {
    const lines = SURVEY.map((question) => `- ${question.number} ${question.title}: ${answerText(surveys[id], question.key)}`);
    return [`P${index + 1} id=${id}`, ...lines].join('\n');
  }).join('\n\n');
}

function surveysOf(room: Room): Record<UserId, SurveyAnswers> | null {
  const entries = USER_IDS.map((id) => [id, room.people[id].survey] as const);
  if (entries.some(([, survey]) => !survey)) return null;
  return Object.fromEntries(entries) as Record<UserId, SurveyAnswers>;
}

export async function pickHost(store: RoomStore, env: ChatEnv): Promise<ServiceResponse> {
  // 2. 고르는 중으로 바꿉니다. 이미 다른 화면이 고르고 있거나 다 골랐으면 409를 돌려줍니다.
  let surveys: Record<UserId, SurveyAnswers> | null = null;
  let snapshot: Room | null = null;
  const claimed = await update(store, (room) => {
    const pick = room.hostPick;
    if (room.feedbackOpen || !pick || pick.state === 'done') return false;
    if (pick.state === 'picking' && Date.now() - pick.at < STALE_MS) return false;
    surveys = surveysOf(room);
    if (!surveys) return false;
    room.hostPick = {state: 'picking', at: Date.now()};
    snapshot = room;
    return true;
  });
  const answers = surveys as Record<UserId, SurveyAnswers> | null;
  const room = snapshot as Room | null;
  if (!claimed || !answers || !room) return {status: 409, body: {error: '이미 주최자를 고르고 있거나 다 골랐습니다.'}};

  // 3. GPT가 고릅니다. 키가 없거나 실패하면 점수로 고릅니다.
  let host = topScorer(answers);
  let reason = FALLBACK_REASON;
  let byAi = false;
  if (env.apiKey || env.testModel) {
    try {
      const modelId = env.model || DEFAULT_MODEL;
      const model = env.testModel ?? createOpenAI({apiKey: env.apiKey})(modelId);
      const {output} = await generateText({
        model,
        system: SYSTEM,
        prompt: surveyPrompt(answers),
        output: Output.object({schema: pickSchema}),
        providerOptions: {openai: {reasoningEffort: NO_REASONING_MODELS.has(modelId) ? 'none' : 'low', store: false}},
        abortSignal: AbortSignal.timeout(15000),
        maxRetries: 0,
        maxOutputTokens: 2000,
      });
      host = output.host;
      reason = output.reason.trim() || FALLBACK_REASON;
      byAi = true;
    } catch {
      console.error('[host] GPT가 주최자를 고르지 못해서 점수로 골랐습니다.');
    }
  }

  // 4. 방에 저장합니다.
  const claim = room.hostPick;
  const saved = await update(store, (latest) =>
    latest.createdAt === room.createdAt && !latest.feedbackOpen &&
    latest.hostPick?.state === 'picking' && claim?.state === 'picking' &&
    latest.hostPick.at === claim.at && chooseHost(latest, host, reason, byAi));
  if (!saved) return {status: 409, body: {error: '방의 진행 상태가 바뀌었어요.'}};
  return {status: 200, body: {host}};
}
