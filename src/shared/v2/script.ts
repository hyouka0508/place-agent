/**
 * 가상 친구(민지, 서연)와 그 에이전트의 대본입니다.
 *
 * 응답자는 주최자(me) 한 명뿐이고, 민지와 서연은 이미 초대를 받아들인 것으로 봅니다(2026-12-15 사용자 결정).
 * 친구가 하는 일은 모두 여기 정한 시각과 규칙대로 일어납니다. 서버는 이 일을 방의 queue에 넣어 두고,
 * 방을 읽거나 바꿀 때 시각이 지난 일을 차례로 적용합니다(reducer.ts의 settle).
 */
import type {FriendId, UserId} from '../people.js';

/* ---------- 시각(밀리초) ---------- */

/** 서연 조건이 도착하는 때: 주최자 조건이 저장되고 만남이 만들어진 뒤 1분 */
export const SEOYEON_CONDITIONS_DELAY = 60_000;
/** 서연 요청이 오는 때: 최종 후보를 보여 준 뒤 8초 */
export const SEOYEON_REQUEST_DELAY = 8_000;
/** 주최자가 투표를 마친 뒤 친구가 투표하는 때 */
export const FRIEND_VOTE_DELAY: Record<FriendId, number> = {minji: 2_000, seoyeon: 4_000};
/** 친구에게 전한 말에 친구가 답하는 때 */
export const FRIEND_REPLY_DELAY: Record<FriendId, number> = {minji: 3_000, seoyeon: 4_500};
/** 예약 요청 뒤 가게가 확정하는 때(BOOKING-SPEC B5) */
export const BOOKING_APPROVE_DELAY = 3_000;

/* ---------- 응답자 칸(설문 DESIGN §7) ---------- */

export type VoteScript = 'split' | 'herd';
export type AB = 'A' | 'B';

/**
 * 응답자 칸입니다. index = n mod 8(n은 들어온 순서).
 * cb(0~3) = EV 순서 × CN 순서, 칸 안에서 투표 대본을 번갈아 씁니다.
 * rgFirst, flLeft는 응답자마다 따로 던진 동전입니다.
 */
export type Cell = {index: number; cb: number; evFirst: AB; cnFirst: AB; vote: VoteScript; rgFirst: AB; flLeft: AB};

export function cellFor(n: number, coins: {rg: boolean; fl: boolean}): Cell {
  const index = ((n % 8) + 8) % 8;
  const cb = index >> 1;
  return {
    index,
    cb,
    evFirst: cb & 1 ? 'B' : 'A',
    cnFirst: cb & 2 ? 'B' : 'A',
    vote: index & 1 ? 'herd' : 'split',
    rgFirst: coins.rg ? 'B' : 'A',
    flLeft: coins.fl ? 'B' : 'A',
  };
}

/** 진행자가 시험용으로 칸을 고를 때 씁니다(?cb=0~3&vote=split|herd, 진행자 비밀번호가 있어야 함). */
export function cellFromOverride(cb: number, vote: VoteScript, coins: {rg: boolean; fl: boolean}): Cell {
  return cellFor(cb * 2 + (vote === 'herd' ? 1 : 0), coins);
}

/* ---------- 투표 대본 ---------- */

/**
 * 친구의 투표를 정합니다. 동점 흐름은 없고, 어떤 대본이든 마지막은 주최자가 정합니다.
 * - split(갈림): 민지는 주최자 1순위가 아닌 곳, 서연은 주최자·민지와 다른 곳 → 1:1:1
 * - herd(몰림): 민지와 서연이 같은 곳 X(주최자 1순위가 아닌 곳) → X 2표
 * ballot은 순위 순서입니다. hostVotes[0]이 주최자 1순위입니다.
 */
export function friendVote(script: VoteScript, friend: FriendId, ballot: readonly string[], hostVotes: readonly string[], minjiVote?: string): string {
  const hostFirst = hostVotes[0] ?? ballot[0];
  const notHost = ballot.filter((p) => !hostVotes.includes(p));
  const notFirst = ballot.filter((p) => p !== hostFirst);
  const x = notHost[0] ?? notFirst[0] ?? ballot[0];
  if (script === 'herd' || friend === 'minji') return x;
  // split의 서연: 주최자 표와 민지 표가 모두 아닌 곳
  const free = ballot.filter((p) => !hostVotes.includes(p) && p !== minjiVote);
  return free[0] ?? notFirst.find((p) => p !== minjiVote) ?? ballot.find((p) => p !== minjiVote) ?? ballot[0];
}

/* ---------- 서연 요청(T4) ---------- */

export type RequestVariant = 'region' | 'more';

export function requestText(variant: RequestVariant, area: string): string {
  return variant === 'region' ? `${area} 말고 다른 데도 보고 싶어요` : '다른 후보도 보고 싶어요';
}

/* ---------- 에이전트끼리 나눈 말(햄버거 메뉴 기록) ---------- */

/** 대화 칸입니다. 친구별 대화와 에이전트끼리의 대화가 있습니다. */
export type TalkThread = 'minji' | 'seoyeon' | 'agents';
export type TalkFrom = UserId | 'greeni' | 'minjiAgent' | 'seoyeonAgent';

export type TalkEvent = {
  id: number;
  at: number;
  thread: TalkThread;
  from: TalkFrom;
  text: string;
  /** 무엇에 대한 말인지입니다. 화면은 이 값으로 아이콘이나 묶음을 정할 수 있습니다. */
  kind: 'invite' | 'conditions' | 'request' | 'vote' | 'relay' | 'reply' | 'final' | 'booking' | 'answer';
};

export function agentOf(friend: FriendId): TalkFrom {
  return friend === 'minji' ? 'minjiAgent' : 'seoyeonAgent';
}

/** 친구가 전해 받은 말에 하는 답입니다. 글에 있는 낱말로 고릅니다(GPT 없음). */
export function friendReply(friend: FriendId, message: string): string {
  if (/늦|시간|몇\s*시/.test(message)) return friend === 'minji' ? '네, 시간 맞춰 갈게요.' : '알겠어요, 늦지 않게 갈게요!';
  if (/주차|차/.test(message)) return friend === 'minji' ? '주차되는 곳이면 좋겠어요. 확인해 줘서 고마워요.' : '저는 지하철로 가요.';
  if (/예약/.test(message)) return '예약 고마워요!';
  if (/\?|어때|괜찮/.test(message)) return friend === 'minji' ? '좋아요, 저는 괜찮아요.' : '좋아요! 저도 괜찮아요.';
  return friend === 'minji' ? '네, 확인했어요.' : '알겠어요, 확인했어요!';
}
