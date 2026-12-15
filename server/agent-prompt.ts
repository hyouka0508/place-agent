/**
 * 2판 GPT 지시문과 답 형식입니다.
 *
 * - GPT는 주최자(me)가 입력창에 직접 쓴 말에만 답합니다. 한 번 불러서 의도(intent)를 고르고,
 *   질문(ask)일 때만 text에 답을 씁니다. 다른 의도는 정해진 흐름(src/shared/reducer.ts applyIntent)이 처리합니다.
 * - 지시문에는 주최자 본인의 조건, 친구가 공개한 조건, 지금 단계, 보여 준 후보만 넣습니다.
 *   친구가 숨긴 조건의 값은 넣지 않습니다(개수만 넣습니다). 넣지 않으면 GPT가 말할 수도 없습니다.
 * - 말투 규칙은 docs/writing-principles.md를 줄여서 옮겼습니다.
 */
import {z} from 'zod';
import {AVOID_OPTIONS, BUDGET_OPTIONS, FOOD_OPTIONS, MEETING, TRANSPORT_LABEL, budgetText, type UserId} from '../src/shared/people.js';
import {PLACES, type Ranked} from '../src/shared/places.js';
import {conditionRows, currentPlaces, isDeciding, nameOf, type Card, type Entry, type Room} from '../src/shared/room.js';
import {HUB_IDS, HUBS, ORIGINS, isHubId} from '../src/shared/v2/travel.js';
import {INTENT_GUIDE, INTENT_KINDS} from '../src/shared/v2/intent.js';

/** GPT가 고를 수 있는 캐릭터 상태입니다. */
export const REPLY_MASCOTS = ['Talking', 'Noticing', 'Thinking', 'Enjoying', 'Default'] as const;

/**
 * 답 형식입니다. OpenAI 구조화 답은 모든 칸이 있어야 해서, 쓰지 않는 칸은 null로 받습니다.
 * intent를 맨 앞에 두어 흘려 받을 때 질문인지 먼저 알 수 있게 합니다.
 */
export const replySchema = z.object({
  intent: z.enum(INTENT_KINDS).describe('사용자 말의 의도'),
  hub: z.enum(HUB_IDS).nullable().describe('otherRegion에서 말한 지역. 없으면 null'),
  rank: z.number().int().min(1).max(20).nullable().describe('exclude에서 말한 순위. 없으면 null'),
  placeName: z.string().max(40).nullable().describe('exclude에서 말한 가게 이름 일부. 없으면 null'),
  budget: z.enum(BUDGET_OPTIONS).nullable().describe('editConditions에서 바꿀 1인 예산. 없으면 null'),
  foods: z.array(z.enum(FOOD_OPTIONS)).max(10).nullable().describe('editConditions에서 바꾼 뒤의 먹고 싶은 것 전체. 없으면 null'),
  avoid: z.array(z.enum(AVOID_OPTIONS)).max(10).nullable().describe('editConditions에서 바꾼 뒤의 빼고 싶은 것 전체. 없으면 null'),
  transport: z.enum(['transit', 'car']).nullable().describe('editConditions에서 바꿀 이동 수단. 없으면 null'),
  to: z.enum(['minji', 'seoyeon', 'all']).nullable().describe('relay에서 받는 친구. 없으면 null'),
  message: z.string().max(300).nullable().describe('relay에서 전할 말. 없으면 null'),
  date: z.string().max(20).nullable().describe('booking 날짜(예: 12월 19일). 없으면 null'),
  time: z.string().max(20).nullable().describe('booking 시간(예: 오후 7:00). 없으면 null'),
  people: z.number().int().min(1).max(20).nullable().describe('booking 인원. 없으면 null'),
  text: z.string().describe('ask일 때만 사용자에게 보여 줄 답(1~3문장, 해요체). 그 밖에는 빈 글'),
  mascot: z.enum(REPLY_MASCOTS).describe('답할 때 캐릭터 상태'),
});
export type Reply = z.infer<typeof replySchema>;

const CARD_NAMES: Record<Card['kind'], string> = {
  meetingSummary: '만남 요약 카드',
  invitation: '초대 카드',
  inviteStatus: '초대 현황 카드',
  savedConditions: '저장된 조건 카드',
  conditionInput: '이번 만남 조건 카드',
  mySubmitted: '보낸 조건 카드',
  aggregate: '조건 모음 현황 카드',
  region: '만날 지역 카드',
  recommend: '추천 후보 카드(추가 후보 받기, 투표 시작 버튼)',
  peek: '후보 1곳 더 보기 카드',
  rejectReason: '후보를 빼는 이유 카드',
  adjust: '조건 조정 카드',
  research: '다시 찾은 후보 카드',
  resumeVote: '친구 요청에 답한 뒤 투표를 시작하는 버튼',
  vote: '투표 카드',
  voteWait: '투표 기다림 카드',
  revote: '재투표 카드',
  friendRequest: '친구 요청 카드(수락, 그대로 두기 버튼)',
  voteResult: '투표 결과 카드(장소 정하기 버튼)',
  final: '최종 장소 카드(예약하기 버튼)',
  bookingConfirm: '예약 확인 카드(동의하고 예약 요청 버튼)',
  bookingPicker: '예약 날짜·시간·인원 고르기 카드',
  bookingStatus: '예약 진행 상태 카드',
  reservation: '예약 카드',
  reservedNotice: '예약 알림 카드',
  place: '후보 카드',
};

const RULES = `너는 네이버 지도의 '플레이스 에이전트' 그린이다. 주최자가 친구들과 만날 지역과 음식점을 정하도록 돕는다.
친구(민지, 서연)에게도 각자 에이전트가 있고, 에이전트끼리 조건을 주고받는다. 채팅에는 정해진 결과만 보여 준다.

할 수 있는 것과 없는 것:
- 후보와 순위는 아래 '보여 준 후보'에 적힌 것만 이야기한다. 새 음식점, 메뉴, 가격, 영업시간을 지어내지 않는다. 모르는 것은 장소 상세에서 확인할 수 있다고 안내한다.
- 친구는 '함께하는 사람'에 적힌 공개한 조건만 안다. 공개하지 않은 조건을 물으면 알려 줄 수 없다고 답한다.
- 정산, 결제, 예약금은 하지 않는다. 예약은 요청만 하고 가게가 확정한다.
- 장소 찾기와 상관없는 이야기에는 짧게 답하고 지금 단계로 돌아오게 돕는다.
- 개인정보(전화번호, 주소, 계좌 등)를 묻지 않는다.

말투:
- 해요체로 1~3문장. 한 문장에는 한 가지 내용만 담는다. 쉬운 말을 쓴다.
- 사람은 '민지 님'처럼 이름에 '님'을 붙인다. 비유, 과장, 느낌표, 이모지는 쓰지 않는다.
- 숫자는 아라비아 숫자로 쓴다. 마크다운 제목, 표, 목록은 쓰지 않는다.`;

function conditionsText(room: Room, id: UserId): string {
  const c = room.people[id].conditions;
  if (!c) return '조건 아직 안 보냄';
  if (id === 'me') {
    return `출발 ${ORIGINS[c.start].name}, ${TRANSPORT_LABEL[c.transport]}, 예산 ${budgetText(c.budget)}, 먹고 싶은 것 ${c.foods.join('·') || '없음'}, 빼고 싶은 것 ${c.avoid.join('·') || '없음'}`;
  }
  // 친구는 공개한 조건만 넣습니다. 숨긴 조건은 '공개하지 않은 조건 N개'로만 나옵니다(conditionRows).
  const labels = conditionRows(room, [id]).map((row) => row.label);
  return `출발 ${ORIGINS[c.start].name}, ${TRANSPORT_LABEL[c.transport]}, 공개한 조건 ${labels.join(', ') || '없음'}`;
}

function stageText(room: Room): string {
  if (!room.meeting) return '아직 만남을 만들지 않았다.';
  if (!room.people.me.conditions) return '주최자가 이번 만남 조건을 입력하는 중이다.';
  if (room.recommend === 'none') return '친구 조건이 모이기를 기다리는 중이다. 서연 님 조건이 아직 오지 않았을 수 있다.';
  if (room.recommend === 'region') return '만날 지역을 고르는 중이다.';
  if (room.finalPlace) {
    const status = room.reservation?.status;
    const label = status === 'confirmed' ? '확정' : status === 'requested' ? '요청함(가게 확인 중)' : status === 'draft' ? '예약 내용 확인 중' : '아직 안 함';
    return `장소를 정했다. 예약 상태: ${label}.`;
  }
  if (isDeciding(room)) return '투표가 끝나 주최자가 최종 장소를 고르는 중이다.';
  if (room.voting === 'open') return '투표 중이다.';
  return room.recommend === 'provisional' ? '서연 님 조건 없이 먼저 고른 임시 후보를 보여 준 상태다.' : '후보를 보여 준 상태다.';
}

const FIT_WORD = {ok: '맞음', partial: '일부 맞음', no: '안 맞음'} as const;

function placeLine(room: Room, item: Ranked, rank: number): string {
  const r = PLACES[item.place]?.record;
  if (!r) return '';
  // evidence는 이미 친구의 숨긴 조건을 '공개하지 않은 조건'으로 바꿔 둔 것입니다(places.ts evaluate).
  const fits = (item.evidence ?? []).map((e) => `${nameOf(room, e.owner)} ${e.label} ${FIT_WORD[e.fit]}`);
  const where = isHubId(r.hub) ? HUBS[r.hub].area : r.hub;
  return `${rank}. ${r.name} (${r.category}, ${where}, ${r.station.walkMinutes === undefined ? `${r.station.name} 근처` : `역에서 걸어서 ${r.station.walkMinutes}분`}, 예산 ${r.budget?.label ?? '정보 없음'}, 평점 ${r.rating ?? '없음'}) 추천 이유: ${item.reason}${fits.length ? ` / 조건: ${fits.join(', ')}` : ''}`;
}

function entryLine(entry: Entry): string | undefined {
  if (entry.from === 'user') return `주최자: ${entry.text}`;
  const parts = [entry.notice?.text, entry.text, entry.card ? `[${CARD_NAMES[entry.card.kind]}]` : undefined].filter(Boolean);
  return parts.length > 0 ? `그린이: ${parts.join(' ')}` : undefined;
}

/** GPT에게 줄 지시문과 대화를 만듭니다. 답을 기다리는 말(entryId) 바로 앞까지 넣습니다. */
export function buildPrompt(room: Room, entryId: number) {
  const me = room.people.me;
  const places = currentPlaces(room);
  const facts = [
    `만남: ${MEETING.title}, ${MEETING.dateTime}, ${MEETING.size}명, ${MEETING.purpose}. 주최자는 지금 말하는 사람이다.`,
    `주최자 조건: ${conditionsText(room, 'me')}.`,
    `함께하는 사람: ${(['minji', 'seoyeon'] as const).map((id) => `${nameOf(room, id)} 님(${conditionsText(room, id)})`).join(', ')}.`,
    room.hub ? `만날 지역: ${HUBS[room.hub].area}.` : '',
    `지금 단계: ${stageText(room)}`,
    room.finalPlace ? `최종 장소: ${PLACES[room.finalPlace]?.name ?? room.finalPlace}.` : '',
  ].filter(Boolean);
  const placeText = places.length > 0 ? places.map((item, i) => placeLine(room, item, i + 1)).filter(Boolean).join('\n') : '아직 보여 준 후보가 없다.';

  const index = me.feed.findIndex((entry) => entry.id === entryId);
  const history = me.feed
    .slice(Math.max(0, index - 12), index)
    .map(entryLine)
    .filter((line): line is string => line !== undefined);
  const last = history.pop() ?? '';

  const system = `${RULES}\n\n${INTENT_GUIDE}\n\n지금 상황:\n${facts.join('\n')}\n\n보여 준 후보:\n${placeText}`;
  const prompt = `최근 대화:\n${history.join('\n') || '(없음)'}\n\n방금 주최자가 쓴 말의 의도를 고르고, 질문이면 답해 줘.\n${last}`;
  return {system, prompt, userText: last.replace(/^주최자: /, '')};
}

/** 사용자가 쓴 말입니다(GPT 없이 규칙으로 의도를 고를 때 씁니다). */
export function lastUserText(room: Room, entryId: number): string {
  const feed = room.people.me.feed;
  const index = feed.findIndex((entry) => entry.id === entryId);
  for (let i = index - 1; i >= 0; i -= 1) {
    const entry = feed[i];
    if (entry.from === 'user') return entry.text;
  }
  return '';
}
