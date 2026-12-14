/**
 * GPT에게 주는 지시문과 답 형식입니다.
 *
 * - GPT는 참가자가 입력창에 직접 쓴 말에만 답합니다. 카드와 버튼, 후보와 순위는 정해진 흐름(src/shared)이 정합니다.
 * - 지시문에는 말한 사람 본인의 정보, 다른 사람의 공개한 정보, 지금 단계, 그 사람에게 보여 준 후보만 넣습니다.
 *   다른 사람의 공개하지 않은 조건은 넣지 않습니다. 넣지 않으면 GPT가 말할 수도 없습니다.
 * - 말투 규칙은 docs/writing-principles.md를 줄여서 옮겼습니다. 문서를 고치면 여기도 함께 고칩니다.
 */
import {z} from 'zod';
import {MEETING, PEOPLE, PROFILE_OPTIONS, budgetText, type UserId} from '../src/shared/people.js';
import {PLACES, type PlaceId, type Ranked} from '../src/shared/places.js';
import {conditionRows, currentPlaces, fillNames, fullNameOf, hostOf, loadedPrefs, nameOf, members, invitedPeople, submitted, wantedFoods, type Card, type Entry, type Room} from '../src/shared/room.js';

/** GPT가 고를 수 있는 캐릭터 상태입니다. 예약(Paying)처럼 흐름이 정하는 상태는 뺐습니다. */
export const REPLY_MASCOTS = ['Talking', 'Noticing', 'Thinking', 'Enjoying', 'Default'] as const;

/**
 * 저장된 조건을 고칠 때 GPT가 돌려주는 값입니다. 바꾸지 않는 항목은 null입니다.
 * 고를 수 있는 값은 기본 정보(A04-1)의 선택지와 같습니다. 여러 개 고르는 항목은 바꾼 뒤의 전체 목록을 받습니다.
 */
const profileChange = z
  .object({
    transport: z.enum(PROFILE_OPTIONS.transport as [string, ...string[]]).nullable().describe('이동 수단. 바꾸지 않으면 null.'),
    cantEat: z
      .array(z.enum(PROFILE_OPTIONS.cantEat as [string, ...string[]]))
      .nullable()
      .describe('못 먹는 음식 전체 목록(바꾼 뒤). 없으면 ["없음"]. 바꾸지 않으면 null.'),
    avoid: z
      .array(z.enum(PROFILE_OPTIONS.avoid as [string, ...string[]]))
      .nullable()
      .describe('피하고 싶은 것 전체 목록(바꾼 뒤). 없으면 ["없음"]. 바꾸지 않으면 null.'),
    budget: z.enum(PROFILE_OPTIONS.budget as [string, ...string[]]).nullable().describe('1인 예산. 바꾸지 않으면 null.'),
  })
  .nullable()
  .describe('저장된 조건을 고칠 때 바꿀 값입니다. 참가자가 조건을 바꿔 달라고 하지 않았으면 null입니다.');

/**
 * 답 형식입니다. 글자가 차례로 나타나도록 text를 맨 앞에 둡니다.
 * 저장된 조건을 고치는 중(canEditProfile)일 때만 profile 칸을 더합니다.
 */
export function replySchema(placeIds: PlaceId[], canEditProfile = false) {
  const base = z.object({
    text: z.string().describe('참가자에게 보여 줄 답입니다. 1~3문장, 해요체.'),
    mascot: z.enum(REPLY_MASCOTS).describe('답할 때 캐릭터 상태입니다.'),
    place: z
      .enum(['none', ...placeIds] as [string, ...string[]])
      .describe('답 아래에 붙일 후보 카드입니다. 특정 후보 한 곳을 이야기할 때만 고르고, 아니면 none입니다.'),
  });
  return canEditProfile ? base.extend({profile: profileChange}) : base;
}
export type Reply = {
  text: string;
  mascot: (typeof REPLY_MASCOTS)[number];
  place: string;
  profile?: {transport: string | null; cantEat: string[] | null; avoid: string[] | null; budget: string | null} | null;
};

/** 저장된 조건(C01)에서 '고치기'를 눌러 입력창으로 조건을 고치는 중인지 봅니다. */
export function isEditingSaved(room: Room, user: UserId): boolean {
  const me = room.people[user];
  return me.cond === 'saved' && me.editingSaved === true;
}

/** 그 사람 대화에 나온 후보입니다. 지금 순위 정보가 있으면 그것을 씁니다. */
export function visiblePlaces(room: Room, user: UserId): {item: Ranked; rank: number}[] {
  const seen = new Set<PlaceId>();
  for (const entry of room.people[user].feed) {
    if (entry.from !== 'agent' || !entry.card) continue;
    for (const id of cardPlaces(entry.card)) seen.add(id);
  }
  const current = currentPlaces(room);
  const result: {item: Ranked; rank: number}[] = [];
  for (const id of seen) {
    const index = current.findIndex((item) => item.place === id);
    if (index >= 0) result.push({item: current[index], rank: index + 1});
  }
  return result.sort((a, b) => a.rank - b.rank);
}

function cardPlaces(card: Card): PlaceId[] {
  switch (card.kind) {
    case 'recommend':
    case 'research':
    case 'vote':
    case 'voteWait':
      return card.places.map((item) => item.place);
    case 'peek':
    case 'place':
      return [card.item.place];
    case 'revote':
      return card.places;
    case 'final':
      return [card.place];
    default:
      return [];
  }
}

const CARD_NAMES: Record<Card['kind'], string> = {
  meetingSummary: '만남 요약 카드(초대하기 버튼)',
  invitation: '초대 카드(수락, 거절 버튼)',
  inviteStatus: '초대 현황 카드',
  savedConditions: '저장된 조건 카드',
  conditionInput: '이번 만남 조건 카드(먹고 싶은 음식과 불러온 취향 고르기)',
  mySubmitted: '보낸 조건 카드',
  aggregate: '조건 모음 현황 카드',
  region: '만남 지역 카드(강남으로 정하기 버튼)',
  recommend: '추천 후보 카드',
  peek: '후보 1곳 더 보기 카드',
  rejectReason: '후보를 빼는 이유 카드',
  adjust: '조건 넓히기 카드',
  research: '다시 찾은 후보 카드',
  vote: '투표 카드',
  voteWait: '투표 완료 카드',
  revote: '다시 투표 카드',
  final: '최종 장소 카드',
  reservation: '예약 카드',
  reservedNotice: '예약 알림(예약 확인하기 버튼)',
  place: '후보 카드',
};

/**
 * 지금 이 사람이 흐름의 어디에 있는지와, 다음에 누를 버튼 이름을 씁니다.
 * 버튼 이름은 카드에 적힌 글과 같아야 합니다. 카드의 버튼 글을 바꾸면 여기도 함께 고칩니다.
 */
function stageText(room: Room, user: UserId): string {
  const me = room.people[user];
  const isHost = user === hostOf(room);
  const count = currentPlaces(room).length;
  if (!room.meeting) return '아직 만남을 만들기 전입니다. 누구와 언제 만나는지 말하면 만남을 만듭니다.';
  if (!isHost && me.invite === 'none') return '아직 초대를 받기 전입니다.';
  if (me.invite === 'pending') return "초대를 받았습니다. 초대 카드의 '수락하기'나 '거절하기'를 누르면 됩니다.";
  if (me.invite === 'declined') {
    return room.recommend === 'none' ? "초대 카드의 '다시 참여하기'를 누를 수 있습니다." : '초대를 거절했고 추천이 이미 시작됐습니다.';
  }
  if (isHost && !room.invited) return "만남을 만들었습니다. 만남 요약 카드의 '초대하기'를 눌러 동행자를 초대합니다.";
  if (isEditingSaved(room, user)) {
    return [
      "저장된 조건 카드에서 '고치기'를 눌러, 입력창에 쓴 말로 조건을 고치는 중입니다. 고칠 수 있는 조건은 이동 수단, 못 먹는 음식, 피하고 싶은 것, 1인 예산입니다.",
      '참가자가 조건을 바꿔 달라고 하면 profile에 바꿀 값만 넣고, 나머지는 null로 둡니다. 화면이 그 값으로 조건을 바꾸고 답 아래에 바뀐 저장된 조건 카드를 붙입니다.',
      "선택지에 없는 말은 가장 가까운 선택지로 고릅니다(버스, 지하철 → 대중교통, 차 → 자동차, 걸어서 → 도보). 맞는 선택지가 없으면 profile을 null로 두고 고를 수 있는 값을 알려 줍니다.",
      "바꿨으면 text에 무엇을 무엇으로 바꿨는지 한 문장으로 알리고, 아래 카드를 확인한 뒤 '그대로 쓰기'를 누르면 된다고 안내합니다. 직접 바꿀 수 있으므로 '고치기'를 누르라고 안내하지 않습니다.",
    ].join(' ');
  }
  if (me.cond === 'saved') return "저장된 조건 카드에서 '그대로 쓰기'나 '고치기'를 누르면 됩니다.";
  if (me.cond === 'input') return "이번 만남 조건 카드에서 먹고 싶은 음식을 고르고, 불러온 내 취향 중 이번에 쓸 것만 남긴 뒤 '조건 보내기'를 누르면 됩니다.";
  if (room.reservation) return isHost ? '최종 장소를 예약했습니다.' : "주최자가 최종 장소를 예약했습니다. 예약 알림의 '예약 확인하기'를 누르면 예약 내용을 볼 수 있습니다.";
  if (room.voting === 'done') {
    return isHost && room.finalPlace ? "투표로 최종 장소를 정했습니다. 최종 장소 카드의 '예약하기'로 예약할 수 있습니다." : '투표로 최종 장소를 정했습니다. 주최자가 예약합니다.';
  }
  if (room.voting === 'revote') return "표가 같아서 동점인 후보끼리 다시 투표하는 중입니다. 다시 투표 카드에서 한 곳을 고르고 '다시 투표하기'를 누릅니다.";
  if (room.voting === 'open') {
    if (me.voteDone) return "투표를 마치고 다른 사람을 기다리는 중입니다. 추천 카드 아래 '투표 바꾸기'로 다시 고를 수 있습니다.";
    if (me.voteStarted) return "투표하는 중입니다. 추천 카드의 후보마다 있는 '투표하기'를 누르고(여러 곳 가능), 화면 아래 '투표 완료하기'를 누릅니다.";
    return `다른 사람이 투표를 시작했습니다. 추천 카드 아래 '후보 ${count}곳 비교하고 투표하기'를 누르면 투표할 수 있습니다.`;
  }
  if (room.recommend === 'region') {
    return isHost ? "만남 지역 카드에서 '강남으로 정하기'나 '다른 지역 보기'를 누르면 됩니다." : '주최자가 만남 지역을 정하는 중입니다.';
  }
  const vote = `추천 카드 아래 '후보 ${count}곳 비교하고 투표하기'를 누르면 투표를 시작합니다. 후보마다 '상세보기'와 '추천 근거' 버튼이 있고, 투표를 시작하면 '추천 근거' 자리가 '투표하기'로 바뀝니다.`;
  // 3순위 후보는 '빼 줘'처럼 분명히 말하면 빼는 흐름(E01)이 열립니다. 질문에는 GPT가 답합니다.
  const remove = room.rejected
    ? ''
    : " 3순위 후보를 빼고 싶다면 입력창에 '3순위 빼 줘'처럼 쓰면 빼는 이유를 고르는 카드가 열립니다. 1순위와 2순위 후보는 뺄 수 없습니다.";
  if (room.recommend === 'provisional') return `두 사람 조건으로 먼저 추천한 후보를 보는 중입니다. 나머지 한 사람의 조건이 오면 순위가 바뀔 수 있습니다. ${vote}${remove}`;
  if (room.recommend === 'final') return `모든 사람의 조건으로 추천한 후보를 보는 중입니다. ${vote}${remove}`;
  if (me.cond === 'submitted') {
    return isHost && room.aggregateShown
      ? "조건을 보냈습니다. 조건 모음 현황 카드에서 '기다리기'나 '먼저 추천받기'를 누를 수 있습니다."
      : '조건을 보냈고, 다른 사람의 조건을 기다리는 중입니다.';
  }
  return '만남을 만들고 동행자를 초대하는 중입니다.';
}

function placeLine(room: Room, {item, rank}: {item: Ranked; rank: number}, user: UserId): string {
  const place = PLACES[item.place];
  const fits = place.final.fits[user].join(', ');
  const misses = place.final.misses.join(', ');
  return `- ${rank}순위 ${place.name} (id ${item.place}): ${place.category}, ${place.tags}, 강남역 근처, 이동 약 ${place.minutes}분. 추천 이유: ${fillNames(room, item.reason)} ${item.condition}. 이 사람에게 맞는 점: ${fits}. 아쉬운 점: ${misses}. 상세 화면: ${place.hasDetail ? '있음' : '없음'}.`;
}

function entryLine(entry: Entry): string | undefined {
  if (entry.from === 'user') return `참가자: ${entry.text}`;
  const parts = [entry.notice?.text, entry.text, entry.card ? `[${CARD_NAMES[entry.card.kind]}]` : undefined].filter(Boolean);
  return parts.length > 0 ? `에이전트: ${parts.join(' ')}` : undefined;
}

const RULES = `너는 네이버 플레이스의 'AI 플레이스 에이전트'다. 친구 여러 명이 각자 조건을 내면 만남 지역과 음식점 후보를 제안하고, 투표로 장소를 정하도록 돕는다.
지금 화면은 사용성 테스트용 시연이다. 참가자가 입력창에 직접 쓴 말에 답한다.

할 수 있는 것과 없는 것:
- 후보와 순위는 아래 '보여 준 후보'에 적힌 것만 이야기한다. 새 음식점, 메뉴, 가격, 영업시간을 지어내지 않는다. 모르는 것은 상세보기에서 확인할 수 있다고 안내한다.
- 순위를 바꾸거나, 투표하거나, 초대하거나, 예약하는 일은 네가 직접 하지 못한다. 그런 요청에는 '지금 단계'에 적힌 버튼 이름 그대로 안내한다. 적혀 있지 않은 버튼 이름을 지어내지 않는다.
- 다른 사람은 '함께하는 사람'에 적힌 공개한 조건만 안다. 그 조건을 고른 이유는 모른다. 공개하지 않은 조건을 물어보면 알려 줄 수 없다고 답한다.
- 장소 찾기와 상관없는 이야기에는 짧게 답하고 지금 단계로 돌아오게 돕는다.
- 개인정보(전화번호, 주소, 계좌 등)를 묻지 않는다.

말투(docs/writing-principles.md):
- 해요체로 쓴다. 1~3문장으로 짧게 쓴다. 한 문장에는 한 가지 내용만 담는다.
- 누구나 아는 쉬운 말을 쓴다. 전문 용어, 줄임말, 유행어를 쓰지 않는다.
- 높임 표현은 꼭 필요할 때만 쓴다. '하실 수 있어요', '좋아하셔서'보다 '할 수 있어요', '좋아해서'를 쓴다. 사람은 '아라 님'처럼 이름에 '님'을 붙여 부른다.
- 비유, 의인화, 과장을 쓰지 않는다. 느낌표와 이모지는 쓰지 않는다.
- 숫자는 아라비아 숫자로 쓴다. 긍정문과 능동문으로 쓴다.
- 마크다운 제목, 표, 목록은 쓰지 않는다. 강조가 꼭 필요하면 **굵게**만 쓴다.

답 형식:
- text: 참가자에게 보여 줄 답.
- mascot: 설명할 때 Talking, 새 정보를 알려 줄 때 Noticing, 기다리거나 고민할 때 Thinking, 좋은 소식일 때 Enjoying, 그 밖에는 Default.
- place: 특정 후보 한 곳에 대해 묻거나 이야기할 때 그 후보의 id. 아니면 none. 카드에 사진, 추천 이유, 상세보기 버튼이 함께 나오므로 text에서 같은 내용을 길게 되풀이하지 않는다.
- profile: 이 칸이 있을 때만 쓴다. '지금 단계'의 안내대로 바꿀 조건만 넣는다.`;

/** 다른 사람이 공개한 조건입니다. 추천 근거 시트(D05)에 나오는 것과 같습니다. 이유는 알려 주지 않았으므로 넣지 않습니다. */
function publicConditions(room: Room, id: UserId): string {
  if (room.people[id].cond !== 'submitted') return '조건 아직 안 보냄';
  const labels = conditionRows(room, [id]).map((row) => row.label);
  return `조건 보냄, 공개한 조건: ${labels.join(', ') || '없음'}, 출발 ${room.people[id].start ?? PEOPLE[id].start}, 강남까지 약 ${PEOPLE[id].minutesToGangnam}분`;
}

/** GPT에게 줄 지시문과 대화를 만듭니다. 마지막 참가자 말까지 넣고, 답을 기다리는 말은 뺍니다. */
export function buildPrompt(room: Room, user: UserId, entryId: number) {
  const me = room.people[user];
  const info = PEOPLE[user];
  const others = members(room).filter((id) => id !== user);
  const places = visiblePlaces(room, user);

  const facts = [
    `말하는 사람: ${fullNameOf(room, user)}(${nameOf(room, user)} 님), ${user === hostOf(room) ? '주최자' : '동행자'}.`,
    `만남: ${MEETING.title}, ${MEETING.dateTime}, ${room.invited ? invitedPeople(room).length : MEETING.size}명, ${MEETING.purpose}. 주최자는 ${fullNameOf(room, hostOf(room))}.`,
    `이 사람의 정보: 출발 ${me.start ?? info.start}, 이동 수단 ${me.profile.transport}, 못 먹는 음식 ${me.profile.cantEat.join(', ')}, 피하고 싶은 것 ${me.profile.avoid.join(', ') || '없음'}, 예산 ${budgetText(me.profile.budget)}, 좋아하는 것 ${info.likes.join(', ')}${wantedFoods(me).length > 0 ? `, 이번에 먹고 싶은 음식 ${wantedFoods(me).join(', ')}` : ''}${me.prefs ? `, 이번 만남에 쓰기로 고른 취향 ${loadedPrefs(me, user).join(', ') || '없음'}` : ''}. 강남까지 약 ${info.minutesToGangnam}분.`,
    others.length > 0
      ? `함께하는 사람: ${others.map((id) => `${nameOf(room, id)} 님(${publicConditions(room, id)})`).join(', ')}.`
      : '아직 함께하기로 한 사람이 없습니다.',
    `조건을 보낸 사람 수: ${submitted(room).length}명.`,
    room.meeting && room.recommend !== 'none' && room.recommend !== 'region' ? '만남 지역: 강남역 근처.' : '',
    `지금 단계: ${stageText(room, user)}`,
    room.rejected ? `뺀 후보: ${PLACES[room.rejected.place].name} (${nameOf(room, room.rejected.by)} 님이 뺌).` : '',
    room.finalPlace ? `최종 장소: ${PLACES[room.finalPlace].name}.` : '',
  ].filter(Boolean);

  const placeText = places.length > 0 ? places.map((p) => placeLine(room, p, user)).join('\n') : '아직 보여 준 후보가 없습니다.';

  const index = me.feed.findIndex((entry) => entry.id === entryId);
  const history = me.feed
    .slice(Math.max(0, index - 16), index)
    .map(entryLine)
    .filter((line): line is string => line !== undefined);

  const system = `${RULES}\n\n지금 상황:\n${facts.join('\n')}\n\n보여 준 후보:\n${placeText}`;
  const canEditProfile = isEditingSaved(room, user);
  const last = history.pop() ?? '';
  const prompt = `최근 대화:\n${history.join('\n') || '(없음)'}\n\n방금 참가자가 쓴 말에 답해 줘.\n${last}`;
  return {system, prompt, places, canEditProfile};
}
