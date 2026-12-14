/**
 * 세 사람이 함께 보는 방(공유 상태)의 모양입니다.
 *
 * - 방은 하나뿐입니다. 서버(Upstash Redis, 개발 중에는 개발 서버의 메모리)에 JSON 하나로 저장합니다.
 * - 사람마다 대화 목록(feed)이 따로 있습니다. 화면은 자기 대화 목록을 위에서부터 그립니다.
 * - 카드는 그릴 때마다 지금 방 상태를 읽습니다. 그래서 초대 현황 카드처럼 다른 사람이 누른 결과가 바로 바뀝니다.
 * - 방을 바꾸는 일은 모두 reducer.ts의 applyAction이 합니다.
 */
import {PEOPLE, USER_IDS, type Profile, type UserId} from './people.js';
import {rankPlaces, type PlaceId, type Ranked} from './places.js';
import type {Feedback} from './feedback.js';
import type {SurveyAnswers} from './survey.js';

/** 캐릭터 상태 이름입니다. src/assets의 MascotState와 같습니다. */
export type Mascot =
  | 'Default'
  | 'Thinking'
  | 'Noticing'
  | 'Enjoying'
  | 'Paying'
  | 'Talking'
  | 'Typing'
  | 'Calling'
  | 'Tired';

export type OnboardingStep = 'entry' | 'intro' | 'connect' | 'info' | 'review' | 'done';

/** 조건을 넓히는 방법입니다(E02). keep은 넓히지 않고 그대로 두는 것입니다. */
export type Widen = 'area' | 'budget' | 'waiting' | 'keep';

export type Card =
  | {kind: 'meetingSummary'}
  | {kind: 'invitation'}
  | {kind: 'inviteStatus'}
  | {kind: 'savedConditions'}
  | {kind: 'conditionInput'}
  | {kind: 'mySubmitted'}
  | {kind: 'aggregate'}
  | {kind: 'region'}
  | {kind: 'recommend'; phase: 'provisional' | 'final'; places: Ranked[]; hasVoteButton: boolean}
  | {kind: 'peek'; item: Ranked; rank: number}
  | {kind: 'rejectReason'; place: PlaceId; reason: string}
  | {kind: 'adjust'}
  | {kind: 'research'; widened: Widen; places: Ranked[]}
  | {kind: 'vote'; places: Ranked[]}
  | {kind: 'voteWait'; places: Ranked[]}
  | {kind: 'revote'; places: PlaceId[]}
  | {kind: 'final'; place: PlaceId}
  | {kind: 'reservation'}
  /** 수락자에게 보내는 예약 알림. '예약 확인하기'로 예약 확인 화면을 엽니다. */
  | {kind: 'reservedNotice'}
  /** GPT 답 아래에 붙이는 후보 카드입니다. 그 사람에게 이미 보여 준 후보만 붙입니다. */
  | {kind: 'place'; item: Ranked; rank: number};

export type UserEntry = {id: number; from: 'user'; text: string};
export type AgentEntry = {
  id: number;
  from: 'agent';
  /** 글 위에 붙는 알림 띠입니다. info는 파란 띠, warning은 주황 띠입니다. */
  notice?: {tone: 'info' | 'warning'; text: string};
  text?: string;
  card?: Card;
  /** 카드 아래에 붙는 작은 회색 글입니다. */
  note?: string;
  /** 이 말을 할 때 헤더의 캐릭터 상태입니다. */
  mascot?: Mascot;
  /**
   * GPT가 답하는 말입니다. waiting: 답을 기다림, streaming: 서버가 답을 만드는 중(at은 시작한 시각, 밀리초), done: 답을 받음.
   * 이 값이 없으면 정해진 흐름의 말입니다.
   */
  gpt?: {state: 'waiting'} | {state: 'streaming'; at: number} | {state: 'done'};
};
export type Entry = UserEntry | AgentEntry;

export type Person = {
  /** 사전설문에서 적은 UT 참가자의 이름입니다. 화면과 에이전트의 말에 이 이름을 씁니다(nameOf, fullNameOf). */
  name?: string;
  isNickname?: boolean;
  sharedConditionCount?: number;
  /** 실험 전에 앱 안에서 받은 사전설문의 답입니다(survey.ts). */
  survey?: SurveyAnswers;
  feedback?: Feedback;
  // 참가자 응답에는 설문 내용 대신 제출 여부만 보냅니다.
  surveySubmitted?: boolean;
  feedbackSubmitted?: boolean;
  /** 주최자를 정했다는 화면에서 '시작하기'를 눌렀는지 정합니다. */
  hostNoticeSeen?: boolean;
  onboarding: OnboardingStep;
  /** 첫 화면(A01)에서 입력한 글입니다. 온보딩을 마치면 대화로 보냅니다. */
  pendingText?: string;
  services: string[];
  profile: Profile;
  /** 기본 정보(A04-1)를 한 번이라도 저장했는지 정합니다. 저장하기 전에는 서비스를 연결할 때마다 profile을 다시 채웁니다. */
  profileSaved?: boolean;
  invite: 'none' | 'pending' | 'accepted' | 'declined' | 'host';
  /** 조건 모으기 단계입니다. saved: 저장된 조건 확인(C01), input: 이번 만남 조건(C02), submitted: 보냄(C03) */
  cond: 'none' | 'saved' | 'input' | 'submitted';
  /** 저장된 조건(C01)에서 '고치기'를 눌러 입력창으로 조건을 고치는 중인지 정합니다. 이때 쓴 글은 GPT가 읽고 조건을 바꿉니다. */
  editingSaved?: boolean;
  start?: string;
  /** 이번 만남에 먹고 싶은 음식입니다(여러 개 고를 수 있습니다). 읽을 때는 wantedFoods를 씁니다. */
  foods?: string[];
  /** 예전 방에서 하나만 고르던 값입니다. 새로 저장하지 않습니다. */
  food?: string;
  /** 이번 만남 조건(C02)의 '불러온 내 취향' 중 고른 것입니다. 없으면 모두 고른 것으로 봅니다. */
  prefs?: string[];
  /** '후보 1곳 더 보기'를 눌렀는지 정합니다. */
  peeked: boolean;
  votes: PlaceId[];
  voteStarted: boolean;
  voteDone: boolean;
  revote?: PlaceId;
  /** 주최자는 완료 화면을 닫았는지, 동행자는 예약 확인을 눌렀는지 기록합니다. */
  reservedSeen: boolean;
  /** 닫은 카드(취소한 '빼는 이유' 카드 등)의 대화 번호입니다. */
  closed: number[];
  feed: Entry[];
};

/**
 * 주최자를 고르는 단계입니다. 세 사람이 사전설문에 모두 답하면 waiting이 되고,
 * 화면이 서버(/api/host)를 불러 GPT가 고르는 동안 picking(at은 시작한 시각, 밀리초), 고르면 done입니다.
 * reason은 주최자에게 보여 주는 이유이고, byAi는 GPT가 골랐는지(false면 GPT 없이 점수로 고름)입니다.
 */
export type HostPick = {state: 'waiting'} | {state: 'picking'; at: number} | {state: 'done'; reason: string; byAi: boolean};

export type Room = {
  /** 방을 만든 시각(밀리초)입니다. 진행자가 되돌리면 바뀌므로, 화면은 이 값으로 되돌렸는지 압니다. */
  createdAt: number;
  /**
   * 주최자입니다. null이면 아직 사전설문을 받는 중이라 정하지 않았습니다.
   * 사전설문을 넣기 전(2026-12-07)에 만든 방에는 이 값이 없고, 그때는 아라가 주최자입니다. 읽을 때는 hostOf를 씁니다.
   */
  host?: UserId | null;
  hostPick?: HostPick;
  feedbackOpen?: boolean;
  version: number;
  nextId: number;
  meeting: boolean;
  invited: boolean;
  aggregateShown: boolean;
  /** region: 지역 카드를 보여 주고 정하기를 기다림, provisional: 두 사람 조건으로 추천, final: 세 사람 조건으로 추천 */
  recommend: 'none' | 'region' | 'provisional' | 'final';
  rejected?: {place: PlaceId; by: UserId; reasons: string[]};
  widened?: Widen;
  voting: 'none' | 'open' | 'revote' | 'done';
  tie?: PlaceId[];
  finalPlace?: PlaceId;
  reservation?: {seat: string; mood: string; request: string};
  people: Record<UserId, Person>;
};

function initialPerson(id: UserId): Person {
  return {
    onboarding: 'entry',
    services: ['calendar', 'contacts'],
    profile: structuredClone(PEOPLE[id].defaultProfile),
    // 주최자는 사전설문을 모두 받은 뒤 정합니다(reducer.ts의 setHost).
    invite: 'none',
    cond: 'none',
    peeked: false,
    votes: [],
    voteStarted: false,
    voteDone: false,
    reservedSeen: false,
    closed: [],
    feed: [],
  };
}

export function initialRoom(): Room {
  return {
    createdAt: Date.now(),
    host: null,
    version: 0,
    nextId: 1,
    meeting: false,
    invited: false,
    aggregateShown: false,
    recommend: 'none',
    voting: 'none',
    people: {
      ara: initialPerson('ara'),
      jaeyeon: initialPerson('jaeyeon'),
      jiwon: initialPerson('jiwon'),
    },
  };
}

/* ---------- 방 상태에서 값을 읽는 함수 ---------- */

/** 사전설문을 넣기 전에 만든 방의 주최자입니다. */
const LEGACY_HOST: UserId = 'ara';

/** 이 방의 주최자입니다. 아직 정하지 않았으면(사전설문 중) 쓰지 않습니다. isHostChosen으로 먼저 확인합니다. */
export function hostOf(room: Room): UserId {
  return room.host ?? LEGACY_HOST;
}

/**
 * 참가자의 전체 이름입니다. 사전설문에서 적은 이름이 있으면 그 이름을, 없으면 예시 인물의 이름(유아라 등)을 씁니다.
 * 이름표, 사람 목록, 첫 화면 인사처럼 이름 전체를 쓰는 자리에 씁니다.
 */
export function fullNameOf(room: Room, id: UserId): string {
  return room.people[id].name?.trim() || PEOPLE[id].fullName;
}

/**
 * 대화에서 부르는 이름입니다. 예: '유아라' → '아라'.
 * 적은 이름이 한글 3글자면 첫 글자(성)를, 한글 4글자면 앞 두 글자를 뺍니다. 그 밖에는 적은 이름을 그대로 씁니다.
 */
export function nameOf(room: Room, id: UserId): string {
  const written = room.people[id].name?.trim();
  if (!written) return PEOPLE[id].name;
  if (room.people[id].isNickname) return written;
  if (/^[가-힣]{3}$/.test(written)) return written.slice(1);
  if (/^[가-힣]{4}$/.test(written)) return written.slice(2);
  return written;
}

/** 이름 목록을 '재연 님과 지원 님'처럼 잇습니다. */
export function joinNames(room: Room, ids: UserId[]): string {
  const names = ids.map((id) => nameOf(room, id) + ' 님');
  if (names.length <= 1) return names.join('');
  return names.slice(0, -1).join(', ') + '과 ' + names[names.length - 1];
}

/** 고정된 글(예시 순위의 추천 이유 등)의 {ara}, {jaeyeon}, {jiwon} 자리에 그 참가자의 부르는 이름을 넣습니다. */
export function fillNames(room: Room, text: string): string {
  return text.replace(/\{(ara|jaeyeon|jiwon)\}/g, (_, id: UserId) => nameOf(room, id));
}

/** 주최자를 정했는지 봅니다. 사전설문을 넣기 전에 만든 방은 아라로 정해져 있습니다. */
export function isHostChosen(room: Room): boolean {
  return room.host !== null;
}

/** 초대를 받아들인 사람(주최자 포함)입니다. */
export function members(room: Room): UserId[] {
  return USER_IDS.filter((id) => ['host', 'accepted'].includes(room.people[id].invite));
}

/** 조건을 보낸 사람입니다. */
export function submitted(room: Room): UserId[] {
  return USER_IDS.filter((id) => room.people[id].cond === 'submitted');
}

/** 만남에 함께하는 사람입니다. 주최자, 초대를 받아들인 사람, 아직 응답하지 않은 사람입니다. */
export function invitedPeople(room: Room): UserId[] {
  return USER_IDS.filter((id) => ['host', 'accepted', 'pending'].includes(room.people[id].invite));
}

/** 아직 조건을 보내지 않은 사람입니다(초대하지 않은 사람과 거절한 사람은 뺍니다). */
export function notSubmitted(room: Room): UserId[] {
  return invitedPeople(room).filter((id) => room.people[id].cond !== 'submitted');
}

/** 먹고 싶은 음식입니다. '상관없어요'는 빼고, 예전 방의 food 값도 읽습니다. */
export function wantedFoods(person: Person): string[] {
  const foods = person.foods ?? (person.food ? [person.food] : []);
  return foods.filter((item) => item !== '상관없어요');
}

/** 한 사람이 정한 조건 수입니다(조건 취합 현황 D01). 먹고 싶은 음식, 분위기, 피하는 것, 못 먹는 음식, 예산을 셉니다. */
export function ownConditionCount(person: Person, id: UserId): number {
  if (person.sharedConditionCount !== undefined) return person.sharedConditionCount;
  const food = wantedFoods(person).length;
  const cantEat = person.profile.cantEat.filter((item) => item !== '없음').length;
  const budget = person.profile.budget === '상관없어요' ? 0 : 1;
  const avoid = person.profile.avoid.filter((item) => item !== '없음').length;
  return food + 1 + avoid + cantEat + budget + PEOPLE[id].privateConditions;
}

/** 투표하는 사람입니다. 초대를 받아들이고 조건을 보낸 사람입니다. */
export function voters(room: Room): UserId[] {
  return members(room).filter((id) => room.people[id].cond === 'submitted');
}

/** 그 장소를 고른 사람입니다. 다시 투표를 했으면 다시 투표에서 고른 곳을, 아니면 처음 투표에서 고른 곳을 봅니다. */
export function supporters(room: Room, place: PlaceId): UserId[] {
  return voters(room).filter((id) => {
    const person = room.people[id];
    return room.tie ? person.revote === place : person.votes.includes(place);
  });
}

/** 지금 투표할 수 있는 후보 목록입니다. */
export function currentPlaces(room: Room): Ranked[] {
  // 한 명이 거절하면 투표는 열되 두 사람 기준의 순위와 설명을 유지합니다.
  const two = room.recommend === 'provisional' || (room.recommend === 'final' && voters(room).length === 2);
  const phase = two ? 'provisional' : 'final';
  return rankPlaces(phase, {
    rejected: room.rejected?.place,
    hasNewPlace: room.widened !== undefined && room.widened !== 'keep',
  });
}

/** 헤더의 캐릭터 상태입니다. 마지막으로 상태를 정한 에이전트 말을 따릅니다. */
export function currentMascot(person: Person): Mascot {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.mascot) return entry.mascot;
  }
  return 'Default';
}

/** GPT 답을 기다리는 말입니다. 없으면 undefined입니다. */
export function pendingReply(person: Person): AgentEntry | undefined {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.gpt && entry.gpt.state !== 'done') return entry;
  }
  return undefined;
}

/**
 * 투표를 시작하고 진행하는 카드의 번호입니다. 마지막 추천 카드(투표 버튼이 있는 것)나 재탐색 결과 카드입니다.
 * 투표를 시작하면 새 카드를 붙이지 않고, 이 카드 안에서 '추천 근거' 버튼이 '투표하기'로 바뀝니다(2026-12-05 팀 요청).
 */
export function voteHostId(person: Person): number | undefined {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from !== 'agent' || !entry.card) continue;
    if (entry.card.kind === 'research' || (entry.card.kind === 'recommend' && entry.card.hasVoteButton)) return entry.id;
  }
  return undefined;
}

/** 대화 목록에서 같은 종류의 카드 중 마지막 카드인지 봅니다. 버튼은 마지막 카드에서만 누를 수 있습니다. */
export function isLatestCard(person: Person, entryId: number, kind: Card['kind']): boolean {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.card?.kind === kind) return entry.id === entryId;
  }
  return false;
}

/** 공개한 조건 한 줄입니다(추천 근거 시트 D05). */
export type ConditionRow = {owner: UserId; label: string; status: 'done' | 'partial'};

/**
 * 추천에 반영한 공개 조건 목록입니다.
 * 먹고 싶은 음식은 같은 음식을 이미 다른 사람이 골랐으면 한 번만 씁니다.
 * 따뜻한 국물은 회와 함께 맞는 곳이 적어서 '일부만 반영'으로 표시합니다.
 */
/** '불러온 내 취향'(C02) 중 한 사람이 쓸 취향입니다. 저장된 조건에서 만들고, 고르지 않은 것은 뺍니다. */
export function loadedPrefs(person: Person, owner: UserId): string[] {
  const all = [
    PEOPLE[owner].likes[0],
    ...person.profile.cantEat.filter((item) => item !== '없음').map((item) => `${item} 제외`),
    ...person.profile.avoid.filter((item) => item !== '없음').map((item) => `${item} 피하기`),
  ];
  return person.prefs ? all.filter((item) => person.prefs?.includes(item)) : all;
}

function hasPref(person: Person, label: string): boolean {
  return !person.prefs || person.prefs.includes(label);
}

export function conditionRows(room: Room, owners: UserId[]): ConditionRow[] {
  const rows: ConditionRow[] = [];
  const foods = new Set<string>();
  for (const owner of owners) {
    const person = room.people[owner];
    const info = PEOPLE[owner];
    if (owner === hostOf(room) && hasPref(person, info.likes[0])) rows.push({owner, label: info.likes[0], status: 'done'});
    for (const food of wantedFoods(person)) {
      if (foods.has(food)) continue;
      foods.add(food);
      rows.push({owner, label: food, status: food === '따뜻한 국물' ? 'partial' : 'done'});
    }
    if (info.publicBudget) rows.push({owner, label: info.publicBudget, status: 'done'});
    if (info.privateConditions > 0) {
      rows.push({owner, label: `공개하지 않은 조건 ${info.privateConditions}개`, status: 'done'});
    }
  }
  return rows;
}

/** 한 사람이 더한 조건 수입니다. 공개하지 않은 조건도 셉니다. */
export function conditionCount(room: Room, owner: UserId, others: UserId[]): number {
  const before = conditionRows(room, others);
  const after = conditionRows(room, [...others, owner]).slice(before.length);
  return after.reduce((sum, row) => sum + (row.label.startsWith('공개하지 않은') ? PEOPLE[owner].privateConditions : 1), 0);
}

/** 평균 이동 시간(분)입니다. */
export function averageMinutes(ids: UserId[]): number {
  if (ids.length === 0) return 0;
  return Math.round(ids.reduce((sum, id) => sum + PEOPLE[id].minutesToGangnam, 0) / ids.length);
}

/** 2 → '두', 3 → '세'처럼 사람이나 곳을 세는 말입니다. */
export function countWord(n: number): string {
  return ['영', '한', '두', '세', '네', '다섯'][n] ?? String(n);
}
