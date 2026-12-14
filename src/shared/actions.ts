/**
 * 화면에서 서버로 보내는 행동의 형식입니다. 서버는 받은 값을 이 형식으로 검사한 뒤 방을 바꿉니다.
 */
import {z} from 'zod';
import {USER_IDS} from './people.js';
import {PLACE_IDS} from './places.js';
import {SURVEY_KEYS} from './survey.js';

const place = z.enum(PLACE_IDS);
const shortText = z.string().max(500);

const rating = z.number().int().min(0).max(5).optional();
const surveyAnswer = z.string().max(60);

export const actionSchema = z.discriminatedUnion('type', [
  /** 사전설문의 답입니다. 선택지 안의 글인지는 reducer가 survey.ts로 확인합니다. */
  z.object({
    type: z.literal('submitSurvey'),
    /** UT 참가자의 이름입니다. 화면과 에이전트의 말에 이 이름을 씁니다. */
    name: z.string().max(20),
    isNickname: z.boolean().optional(),
    answers: z.object({
      visits: surveyAnswer,
      uses: z.array(surveyAnswer).max(10),
      role: surveyAnswer,
      gather: z.array(surveyAnswer).max(10),
      decide: surveyAnswer,
      etc: z.partialRecord(z.enum(SURVEY_KEYS), z.string().max(100)).optional(),
    }),
  }),
  /** 주최자를 정했다는 화면에서 '시작하기'를 눌렀습니다. */
  z.object({type: z.literal('closeHostNotice')}),
  z.object({
    type: z.literal('goOnboarding'),
    step: z.enum(['entry', 'intro', 'connect', 'info', 'review']),
    pendingText: shortText.optional(),
  }),
  z.object({type: z.literal('saveServices'), services: z.array(z.string().max(20)).max(10)}),
  z.object({
    type: z.literal('saveProfile'),
    profile: z.object({
      transport: z.string().max(20),
      cantEat: z.array(z.string().max(20)).max(30),
      avoid: z.array(z.string().max(20)).max(30),
      budget: z.string().max(20),
      areas: z.array(z.string().max(20)).max(30),
    }),
  }),
  z.object({type: z.literal('finishOnboarding')}),
  z.object({type: z.literal('say'), text: shortText}),
  z.object({type: z.literal('invite'), invitees: z.array(z.enum(USER_IDS)).min(1).max(USER_IDS.length)}),
  z.object({type: z.literal('respondInvite'), accept: z.boolean()}),
  z.object({type: z.literal('useSaved'), start: z.string().max(40)}),
  z.object({type: z.literal('editSaved')}),
  // prefs: '불러온 내 취향' 중 고른 것입니다. 없으면 모두 고른 것으로 봅니다.
  // foods: 먹고 싶은 음식입니다(여러 개). '상관없어요'만 고를 수도 있습니다.
  z.object({
    type: z.literal('submitConditions'),
    foods: z.array(z.string().max(20)).min(1).max(6),
    prefs: z.array(z.string().max(40)).max(60).optional(),
  }),
  z.object({type: z.literal('editConditions')}),
  z.object({type: z.literal('remind')}),
  z.object({type: z.literal('wait')}),
  z.object({type: z.literal('requestRecommend')}),
  z.object({type: z.literal('chooseRegion'), region: z.enum(['gangnam', 'other'])}),
  z.object({type: z.literal('peek')}),
  z.object({type: z.literal('reject'), place, reasons: z.array(z.string().max(40)).min(1).max(6)}),
  z.object({type: z.literal('cancelReject'), entryId: z.number().int()}),
  z.object({type: z.literal('adjust'), option: z.enum(['area', 'budget', 'waiting', 'keep'])}),
  z.object({type: z.literal('startVote')}),
  z.object({type: z.literal('toggleVote'), place}),
  z.object({type: z.literal('finishVote')}),
  z.object({type: z.literal('changeVote')}),
  z.object({type: z.literal('revote'), place}),
  z.object({type: z.literal('startReservation')}),
  z.object({
    type: z.literal('reserve'),
    seat: z.string().max(20),
    mood: z.string().max(20),
    request: z.string().max(200),
  }),
  z.object({type: z.literal('viewReservation')}),
  z.object({type: z.literal('closeReserved')}),
  z.object({type: z.literal('openFeedback')}),
  z.object({
    type: z.literal('submitFeedback'),
    answers: z.strictObject({ease: rating, clarity: rating, fit: rating, comment: z.string().trim().max(300).optional()}),
  }),
  z.object({type: z.literal('reset'), expectedVersion: z.number().int().optional()}),
  /** 진행자 비밀번호가 맞는지만 확인합니다. 방은 바꾸지 않습니다. */
  z.object({type: z.literal('checkAdmin')}),
]);

export type Action = z.infer<typeof actionSchema>;

/** 서버로 보내는 요청 본문입니다. user가 'admin'이면 진행자이고, password에 진행자 비밀번호를 담습니다. */
export const requestSchema = z.object({
  user: z.enum(['ara', 'jaeyeon', 'jiwon', 'admin']),
  action: actionSchema,
  createdAt: z.number().int().optional(),
  password: z.string().max(200).optional(),
});
export type RoomRequest = z.infer<typeof requestSchema>;
