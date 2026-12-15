/**
 * 화면에서 서버로 보내는 행동의 형식입니다. 서버는 받은 값을 이 형식으로 검사한 뒤 방을 바꿉니다.
 * 2판에서 새로 생긴 행동에는 '2판'이라고 적었습니다. 친구의 움직임, 예약 확정 같은 일은 서버만 일으킵니다(room.ts의 QueuedAction).
 */
import {z} from 'zod';
import {AVOID_OPTIONS, BUDGET_OPTIONS, CONDITION_KEYS, FOOD_OPTIONS, USER_IDS} from './people.js';
import {isPlaceId} from './places.js';
import {SURVEY_KEYS} from './survey.js';
import {HUB_IDS, ORIGIN_IDS} from './v2/travel.js';

const place = z.string().max(80).refine(isPlaceId, '없는 가게예요.');
const shortText = z.string().max(500);

const rating = z.number().int().min(0).max(5).optional();
const surveyAnswer = z.string().max(60);

/** 2판 조건입니다. foods, avoid는 비워 둘 수 있습니다. */
export const conditionsSchema = z.object({
  start: z.enum(ORIGIN_IDS),
  transport: z.enum(['transit', 'car']),
  budget: z.enum(BUDGET_OPTIONS),
  foods: z.array(z.enum(FOOD_OPTIONS)).max(FOOD_OPTIONS.length),
  avoid: z.array(z.enum(AVOID_OPTIONS)).max(AVOID_OPTIONS.length),
  hidden: z.array(z.enum(CONDITION_KEYS)).max(CONDITION_KEYS.length).default([]),
});

/** 화면이 남기는 기록 이름입니다(C6). 소문자와 밑줄만 씁니다. */
const eventName = z.string().regex(/^[a-z][a-z0-9_]{1,47}$/);
const eventData = z.record(z.string().max(40), z.union([z.string().max(200), z.number(), z.boolean(), z.null()])).optional();

export const actionSchema = z.discriminatedUnion('type', [
  /** 1판 사전설문입니다. 2판 설문은 C6이 따로 저장합니다. */
  z.object({
    type: z.literal('submitSurvey'),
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
  z.object({type: z.literal('closeHostNotice')}),
  z.object({
    type: z.literal('goOnboarding'),
    step: z.enum(['entry', 'intro', 'connect', 'conditions', 'info', 'review']),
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
  /** 2판: 이번 만남 조건을 저장합니다. 온보딩(C4)과 대화의 조건 카드가 함께 씁니다. */
  z.object({type: z.literal('setConditions'), conditions: conditionsSchema}),
  /** 2판: 조건 한 항목을 친구에게 보일지 정합니다. */
  z.object({type: z.literal('setConditionVisibility'), item: z.enum(CONDITION_KEYS), visible: z.boolean()}),
  z.object({type: z.literal('invite'), invitees: z.array(z.enum(USER_IDS)).min(1).max(USER_IDS.length)}),
  z.object({type: z.literal('respondInvite'), accept: z.boolean()}),
  z.object({type: z.literal('useSaved'), start: z.string().max(40)}),
  z.object({type: z.literal('editSaved')}),
  /** 1판 조건 카드입니다. 2판에서는 setConditions를 쓰세요. 받으면 기본값으로 2판 조건을 채웁니다. */
  z.object({
    type: z.literal('submitConditions'),
    foods: z.array(z.string().max(20)).min(1).max(6),
    prefs: z.array(z.string().max(40)).max(60).optional(),
  }),
  z.object({type: z.literal('editConditions')}),
  z.object({type: z.literal('remind')}),
  z.object({type: z.literal('wait')}),
  z.object({type: z.literal('requestRecommend')}),
  /** 2판: 허브 id나 'other'(다음 지역 보기). 'gangnam'도 허브 id입니다. */
  z.object({type: z.literal('chooseRegion'), region: z.enum([...HUB_IDS, 'other'])}),
  /** 2판: '추가 후보 받기' */
  z.object({type: z.literal('moreCandidates')}),
  /** 2판: 후보 빼기. 빈자리는 다음 순위로 채웁니다. */
  z.object({type: z.literal('excludePlace'), place, reason: z.string().max(40).optional()}),
  /** 2판: 서연 요청에 답합니다. */
  z.object({type: z.literal('answerRequest'), accept: z.boolean()}),
  z.object({type: z.literal('peek')}),
  z.object({type: z.literal('reject'), place, reasons: z.array(z.string().max(40)).min(1).max(6)}),
  z.object({type: z.literal('cancelReject'), entryId: z.number().int()}),
  z.object({type: z.literal('adjust'), option: z.enum(['area', 'budget', 'waiting', 'keep'])}),
  z.object({type: z.literal('startVote')}),
  z.object({type: z.literal('toggleVote'), place}),
  z.object({type: z.literal('finishVote')}),
  z.object({type: z.literal('changeVote')}),
  z.object({type: z.literal('revote'), place}),
  /** 2판: 투표 결과를 보고 주최자가 최종 장소를 정합니다. */
  z.object({type: z.literal('chooseFinal'), place}),
  /** 예약 시작(B1·B2). where는 어디서 눌렀는지입니다(C6 기록). */
  z.object({type: z.literal('startReservation'), where: z.enum(['final_card', 'text', 'place_card']).optional()}),
  /** 2판: 날짜·시간·인원 고르기 열기(B3) */
  z.object({type: z.literal('openBookingPicker')}),
  /** 2판: 날짜·시간·인원 고르기 저장(B2로 돌아감) */
  z.object({
    type: z.literal('submitBookingPicker'),
    date: z.string().min(1).max(20),
    time: z.string().min(1).max(20),
    people: z.number().int().min(1).max(20),
    productId: z.string().min(1).max(40),
    request: z.string().max(200).optional(),
  }),
  /** 2판: 동의하고 예약 요청(B4) */
  z.object({type: z.literal('agreeBooking'), request: z.string().max(200).optional()}),
  /** @deprecated 1판 예약 */
  z.object({
    type: z.literal('reserve'),
    seat: z.string().max(20),
    mood: z.string().max(20),
    request: z.string().max(200),
  }),
  z.object({type: z.literal('viewReservation')}),
  z.object({type: z.literal('closeReserved')}),
  /** 2판: 화면에서만 알 수 있는 일을 기록합니다(시트 열기 등). 방의 흐름은 바꾸지 않습니다. */
  z.object({type: z.literal('track'), event: eventName, data: eventData}),
  z.object({type: z.literal('openFeedback')}),
  z.object({
    type: z.literal('submitFeedback'),
    answers: z.strictObject({ease: rating, clarity: rating, fit: rating, comment: z.string().trim().max(300).optional()}),
  }),
  /** 진행자: 이 응답자의 방을 처음으로 되돌립니다(새 시도). */
  z.object({type: z.literal('reset'), expectedVersion: z.number().int().optional()}),
  z.object({type: z.literal('checkAdmin')}),
]);

export type Action = z.infer<typeof actionSchema>;

/** 세션 id 형식입니다(서버가 만든 128비트 무작위 값, base64url 22자). */
export const sidSchema = z.string().regex(/^[A-Za-z0-9_-]{16,64}$/);

/**
 * 서버로 보내는 요청 본문입니다.
 * - sid: 응답자 세션 id(POST /api/session이 줌). 응답자 방은 이 값으로 고릅니다.
 * - user: 응답자는 'me'입니다. 'admin'이면 진행자이고 password가 필요합니다.
 */
export const requestSchema = z.object({
  sid: sidSchema.optional(),
  user: z.enum([...USER_IDS, 'admin']),
  action: actionSchema,
  createdAt: z.number().int().optional(),
  password: z.string().max(200).optional(),
});
export type RoomRequest = z.infer<typeof requestSchema>;
