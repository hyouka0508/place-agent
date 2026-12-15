/**
 * 한 응답자의 방(상태) 모양입니다. 2판입니다.
 *
 * - 응답자마다 방이 따로 있습니다. 서버는 `pa:v2:sess:{sid}`에 JSON 하나로 저장합니다(server/redis-store.ts).
 *   1판의 공유 방 키(배포 사이트가 쓰는 키)는 읽지도 쓰지도 않습니다.
 * - 응답자는 주최자(me) 한 명입니다. 민지와 서연은 이미 초대를 받아들였고, 대본(v2/script.ts)대로 움직입니다.
 * - 대화 목록(feed)은 응답자 것만 씁니다. 친구 쪽 일은 에이전트끼리 나눈 말(talk)로 남깁니다(햄버거 메뉴 기록).
 * - 정해진 시각에 일어날 일(서연 조건 도착, 서연 요청, 친구 투표, 예약 확정)은 queue에 있습니다.
 * - 방을 바꾸는 일은 모두 reducer.ts의 applyAction이 합니다.
 *
 * 1판 화면이 쓰던 값과 함수는 그대로 두었습니다(화면 코드가 컴파일되도록). 새 화면(C2~C6)은 C1-NOTES.md를 보세요.
 */
import {PEOPLE, USER_IDS, type ConditionKey, type Conditions, type FriendId, type Profile, type UserId} from './people.js';
import {DEFAULT_COUNT, rankAll, type PlaceId, type Ranked} from './places.js';
import type {Feedback} from './feedback.js';
import type {SurveyAnswers} from './survey.js';
import type {Cell, RequestVariant, TalkEvent} from './v2/script.js';
import type {HubId} from './v2/travel.js';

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

/** 온보딩 단계입니다. 2판은 entry → intro → connect → conditions → done입니다. info, review는 1판 화면용입니다. */
export type OnboardingStep = 'entry' | 'intro' | 'connect' | 'conditions' | 'info' | 'review' | 'done';

/** 1판의 조건 넓히기입니다. 2판에서는 쓰지 않습니다. */
export type Widen = 'area' | 'budget' | 'waiting' | 'keep';

/** 지역 비교 카드의 한 줄입니다. legs는 사람별 이동입니다. */
export type HubView = {
  hub: HubId;
  area: string;
  station: string;
  longest: number;
  gap: number;
  transfers: number;
  placeCount: number;
  legs: {who: UserId; minutes: number; mode: 'transit' | 'car'; transfers: number; route?: string; estimated: boolean}[];
};

/** 투표 결과 한 줄입니다. */
export type VoteCount = {place: PlaceId; count: number; voters: UserId[]};

/** 예약입니다(BOOKING-SPEC §7). seat, mood는 1판 화면용으로 남겨 둔 값입니다. */
export type Booking = {
  status: 'draft' | 'requested' | 'confirmed';
  /** 예: '12월 19일(토)' */
  date: string;
  /** 예: '오후 7:00' */
  time: string;
  people: number;
  productId: string;
  request?: string;
  confirmType: 'approval' | 'instant';
  requestedAt?: number;
  confirmedAt?: number;
  /** @deprecated 1판 화면용 */
  seat?: string;
  /** @deprecated 1판 화면용 */
  mood?: string;
};

export type Card =
  | {kind: 'meetingSummary'}
  | {kind: 'invitation'}
  | {kind: 'inviteStatus'}
  | {kind: 'savedConditions'}
  /** 2판: 주최자의 이번 만남 조건 입력(출발지·이동수단·예산·먹고 싶은 것·빼고 싶은 것) */
  | {kind: 'conditionInput'}
  | {kind: 'mySubmitted'}
  | {kind: 'aggregate'}
  /** 2판: hubs가 있으면 지역 비교 카드입니다. 첫 줄이 추천 지역입니다. */
  | {kind: 'region'; hubs?: HubView[]; people?: UserId[]}
  | {
      kind: 'recommend';
      phase: 'provisional' | 'final';
      places: Ranked[];
      hasVoteButton: boolean;
      /** 2판: 만날 지역 */
      hub?: HubId;
      /** 2판: '추가 후보 받기'로 더 받을 후보가 남았는지 */
      hasMore?: boolean;
    }
  | {kind: 'peek'; item: Ranked; rank: number}
  | {kind: 'rejectReason'; place: PlaceId; reason: string}
  | {kind: 'adjust'}
  | {kind: 'research'; widened: Widen; places: Ranked[]}
  | {kind: 'resumeVote'}
  | {kind: 'vote'; places: Ranked[]}
  | {kind: 'voteWait'; places: Ranked[]}
  /** @deprecated 2판에는 동점 흐름이 없습니다. */
  | {kind: 'revote'; places: PlaceId[]}
  /** 2판: 친구 요청(서연 T4). 수락·거절은 answerRequest입니다. */
  | {kind: 'friendRequest'; from: FriendId; text: string; variant: RequestVariant}
  /** 2판: 투표 결과. 주최자가 chooseFinal로 정합니다. top은 표가 가장 많은 곳(여러 곳일 수 있음)입니다. */
  | {kind: 'voteResult'; counts: VoteCount[]; top: PlaceId[]}
  | {kind: 'final'; place: PlaceId}
  /** 2판 예약(BOOKING-SPEC): 예약 확인(B2), 날짜·시간·인원 고르기(B3), 진행 상태(B5) */
  | {kind: 'bookingConfirm'}
  | {kind: 'bookingPicker'}
  | {kind: 'bookingStatus'}
  /** @deprecated 1판 예약 카드 */
  | {kind: 'reservation'}
  /** 친구 기록에만 씁니다. */
  | {kind: 'reservedNotice'}
  /** GPT 답 아래에 붙이는 후보 카드입니다. */
  | {kind: 'place'; item: Ranked; rank: number};

export type UserEntry = {id: number; from: 'user'; text: string};
export type AgentEntry = {
  id: number;
  from: 'agent';
  notice?: {tone: 'info' | 'warning'; text: string};
  text?: string;
  card?: Card;
  note?: string;
  mascot?: Mascot;
  gpt?: {state: 'waiting'} | {state: 'streaming'; at: number} | {state: 'done'};
  /** 2판: 말 아래에 보여 줄 추천 말(칩)입니다. 누르면 그 글을 그대로 보냅니다. */
  suggestions?: string[];
};
export type Entry = UserEntry | AgentEntry;

export type Person = {
  name?: string;
  isNickname?: boolean;
  sharedConditionCount?: number;
  survey?: SurveyAnswers;
  feedback?: Feedback;
  surveySubmitted?: boolean;
  feedbackSubmitted?: boolean;
  hostNoticeSeen?: boolean;
  onboarding: OnboardingStep;
  pendingText?: string;
  services: string[];
  profile: Profile;
  profileSaved?: boolean;
  invite: 'none' | 'pending' | 'accepted' | 'declined' | 'host';
  cond: 'none' | 'saved' | 'input' | 'submitted';
  editingSaved?: boolean;
  start?: string;
  foods?: string[];
  food?: string;
  prefs?: string[];
  /** 2판 조건입니다. 친구는 처음부터(서연은 도착한 뒤) 있습니다. 숨긴 항목(hidden)의 값은 응답자 화면에 보내지 않습니다. */
  conditions?: Conditions;
  peeked: boolean;
  votes: PlaceId[];
  voteStarted: boolean;
  voteDone: boolean;
  revote?: PlaceId;
  reservedSeen: boolean;
  closed: number[];
  feed: Entry[];
};

export type HostPick = {state: 'waiting'} | {state: 'picking'; at: number} | {state: 'done'; reason: string; byAi: boolean};

/** 정해진 시각에 일어날 일입니다. 서버만 넣고, 화면은 보내지 못합니다. */
export type QueuedAction =
  | {type: 'friendConditions'; friend: FriendId}
  | {type: 'friendRequest'; friend: FriendId}
  | {type: 'friendVote'; friend: FriendId}
  | {type: 'friendReply'; friend: FriendId; message: string}
  | {type: 'bookingApproved'};
export type Queued = {id: number; dueAt: number; action: QueuedAction};

/** 내부 기록 한 줄입니다(C6 로그). ts는 밀리초입니다. */
export type LogEvent = {ts: number; type: string; payload?: Record<string, unknown>};

/** 응답자 세션 정보입니다. sid는 화면에 다시 보내지 않습니다(화면은 이미 압니다). */
export type SessionInfo = {device?: string; awaitingRestart?: boolean; rid: number; attempt: number; cell: Cell; startedAt: number};

export type Room = {
  /** 2판 방이면 2입니다. */
  v?: 2;
  session?: SessionInfo;
  createdAt: number;
  host?: UserId | null;
  hostPick?: HostPick;
  feedbackOpen?: boolean;
  version: number;
  nextId: number;
  meeting: boolean;
  invited: boolean;
  /** 채팅에서 조건을 받은 모임은 지역을 정한 뒤 전체 조건을 함께 확인한다. */
  regionFirst?: boolean;
  aggregateShown: boolean;
  recommend: 'none' | 'region' | 'provisional' | 'final';
  /** 2판: 만날 지역 */
  hub?: HubId;
  /** 2판: 지역 카드에서 '다른 지역'을 누른 수(추천 지역을 한 칸씩 넘깁니다) */
  hubSkip?: number;
  /** 2판: 뺀 가게. 몇 곳이든 뺄 수 있고, 빼면 다음 순위가 자동으로 채워집니다. */
  excluded?: PlaceId[];
  /** 2판: '추가 후보 받기'로 더 보여 주는 수 */
  extra?: number;
  /** 2판: 마지막으로 보여 준 후보(변화 칩 계산용) */
  shown?: PlaceId[];
  /** 2판: 투표를 시작할 때 고정한 후보 */
  ballot?: PlaceId[];
  /** 2판: 서연 요청 상태 */
  request?: {state: 'queued' | 'shown' | 'accepted' | 'declined' | 'skipped'; variant?: RequestVariant; text?: string; shownAt?: number};
  voteResult?: VoteCount[];
  /** @deprecated 1판 */
  rejected?: {place: PlaceId; by: UserId; reasons: string[]};
  /** @deprecated 1판 */
  widened?: Widen;
  /** 2판: open이고 voteResult가 있으면 친구 투표까지 모여 주최자가 정할 차례입니다(isDeciding). revote는 쓰지 않습니다. */
  voting: 'none' | 'open' | 'revote' | 'done';
  /** @deprecated 1판 */
  tie?: PlaceId[];
  finalPlace?: PlaceId;
  reservation?: Booking;
  people: Record<UserId, Person>;
  /** 2판: 정해진 시각에 일어날 일 */
  queue?: Queued[];
  /** 2판: 에이전트끼리, 친구와 나눈 말(햄버거 메뉴 기록) */
  talk?: TalkEvent[];
  /** 2판: 내부 기록(C6). 화면에는 보내지 않습니다. */
  log?: LogEvent[];
  /** 응답에만 붙습니다: 서버 시각(밀리초). 저장하지 않습니다. */
  serverNow?: number;
  /** 응답에만 붙습니다: 다음에 친구 일이 일어날 서버 시각. 화면은 이때 다시 불러옵니다. */
  nextDueAt?: number;
  /**
   * 응답에만 붙습니다: 서버가 계산한 지금 후보(currentPlaces)와 더 받을 후보가 있는지.
   * 화면에 온 친구 조건은 숨긴 값이 지워져 있어서 화면이 순위를 다시 계산하면 틀립니다. 화면은 이 값을 씁니다.
   */
  places?: Ranked[];
  hasMore?: boolean;
};

function initialPerson(id: UserId): Person {
  const friend = id !== 'me';
  const conditions = PEOPLE[id].conditions;
  return {
    onboarding: friend ? 'done' : 'entry',
    services: ['calendar', 'contacts'],
    profile: structuredClone(PEOPLE[id].defaultProfile),
    invite: friend ? 'accepted' : 'host',
    // 민지 조건은 처음부터 있습니다. 서연 조건은 대본대로 늦게 도착합니다.
    cond: id === 'minji' ? 'submitted' : 'none',
    ...(id === 'minji' && conditions ? {conditions: structuredClone(conditions), foods: [...conditions.foods]} : {}),
    peeked: false,
    votes: [],
    voteStarted: false,
    voteDone: false,
    reservedSeen: false,
    closed: [],
    feed: [],
  };
}

export function initialRoom(now = Date.now()): Room {
  return {
    v: 2,
    createdAt: now,
    host: 'me',
    hostPick: {state: 'done', reason: '', byAi: false},
    version: 0,
    nextId: 1,
    meeting: false,
    invited: false,
    aggregateShown: false,
    recommend: 'none',
    voting: 'none',
    excluded: [],
    extra: 0,
    queue: [],
    talk: [],
    log: [],
    people: {
      me: {...initialPerson('me'), hostNoticeSeen: true},
      minji: initialPerson('minji'),
      seoyeon: initialPerson('seoyeon'),
    },
  };
}

/* ---------- 방 상태에서 값을 읽는 함수 ---------- */

export function hostOf(room: Room): UserId {
  return room.host ?? 'me';
}

export function fullNameOf(room: Room, id: UserId): string {
  return room.people[id].name?.trim() || PEOPLE[id].fullName;
}

/** 대화에서 부르는 이름입니다. 응답자는 '나'입니다. */
export function nameOf(room: Room, id: UserId): string {
  const written = room.people[id].name?.trim();
  if (!written) return PEOPLE[id].name;
  if (room.people[id].isNickname) return written;
  if (/^[가-힣]{3}$/.test(written)) return written.slice(1);
  if (/^[가-힣]{4}$/.test(written)) return written.slice(2);
  return written;
}

export function joinNames(room: Room, ids: UserId[]): string {
  const names = ids.map((id) => nameOf(room, id) + ' 님');
  if (names.length <= 1) return names.join('');
  return names.slice(0, -1).join(', ') + '과 ' + names[names.length - 1];
}

export function fillNames(room: Room, text: string): string {
  return text.replace(/\{(me|minji|seoyeon)\}/g, (_, id: UserId) => nameOf(room, id));
}

export function isHostChosen(room: Room): boolean {
  return room.host !== null;
}

export function members(room: Room): UserId[] {
  return USER_IDS.filter((id) => ['host', 'accepted'].includes(room.people[id].invite));
}

export function submitted(room: Room): UserId[] {
  return USER_IDS.filter((id) => room.people[id].cond === 'submitted');
}

export function invitedPeople(room: Room): UserId[] {
  return USER_IDS.filter((id) => ['host', 'accepted', 'pending'].includes(room.people[id].invite));
}

export function notSubmitted(room: Room): UserId[] {
  return invitedPeople(room).filter((id) => room.people[id].cond !== 'submitted');
}

export function wantedFoods(person: Person): string[] {
  const foods = person.conditions?.foods ?? person.foods ?? (person.food ? [person.food] : []);
  return foods.filter((item) => item !== '상관없어요');
}

/** 한 사람이 정한 조건 수입니다(조건 취합 현황). 숨긴 조건도 셉니다. */
export function ownConditionCount(person: Person, id: UserId): number {
  if (person.sharedConditionCount !== undefined) return person.sharedConditionCount;
  const c = person.conditions;
  if (c) return 2 + (c.budget === '상관없어요' ? 0 : 1) + c.foods.length + c.avoid.length;
  return wantedFoods(person).length + 2 + PEOPLE[id].privateConditions;
}

/** 2판: 투표가 모두 모여 주최자가 최종 장소를 정할 차례인지 봅니다. */
export function isDeciding(room: Room): boolean {
  return room.voting === 'open' && room.voteResult !== undefined;
}

/** 투표하는 사람입니다. */
export function voters(room: Room): UserId[] {
  return members(room).filter((id) => room.people[id].cond === 'submitted');
}

export function supporters(room: Room, place: PlaceId): UserId[] {
  return voters(room).filter((id) => room.people[id].votes.includes(place));
}

/** 조건을 낸 사람과 그 조건입니다(순위용). */
export function conditionHolders(room: Room): {id: UserId; conditions: Conditions}[] {
  return USER_IDS.flatMap((id) => {
    const c = room.people[id].conditions;
    return room.people[id].cond === 'submitted' && c ? [{id, conditions: c}] : [];
  });
}

/** 지금 지역에서 뺀 곳을 뺀 전체 순위입니다. */
export function rankedAll(room: Room): Ranked[] {
  if (!room.hub || room.places) return [];
  return rankAll({hub: room.hub, people: conditionHolders(room), excluded: room.excluded});
}

/** 지금 보여 주는 후보입니다. 투표를 시작했으면 고정한 후보(ballot)입니다. */
export function currentPlaces(room: Room): Ranked[] {
  // 화면: 서버가 계산해 보낸 값을 씁니다.
  if (room.places) return room.places;
  const all = rankedAll(room);
  if (room.ballot) {
    const ballot = room.ballot;
    const byId = new Map(all.map((item) => [item.place, item]));
    const fresh = rankAll({hub: room.hub!, people: conditionHolders(room)});
    return ballot.map((id) => byId.get(id) ?? fresh.find((item) => item.place === id)!).filter(Boolean);
  }
  return all.slice(0, DEFAULT_COUNT + (room.extra ?? 0));
}

/** '추가 후보 받기'로 더 받을 후보가 남았는지 봅니다. */
export function hasMoreCandidates(room: Room): boolean {
  if (room.hasMore !== undefined) return room.hasMore;
  return rankedAll(room).length > DEFAULT_COUNT + (room.extra ?? 0);
}

export function currentMascot(person: Person): Mascot {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.mascot) return entry.mascot;
  }
  return 'Default';
}

export function pendingReply(person: Person): AgentEntry | undefined {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.gpt && entry.gpt.state !== 'done') return entry;
  }
  return undefined;
}

/** 투표를 진행하는 카드의 번호입니다. 마지막 추천 카드(투표 버튼이 있는 것)입니다. */
export function voteHostId(person: Person): number | undefined {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from !== 'agent' || !entry.card) continue;
    if (entry.card.kind === 'resumeVote' || entry.card.kind === 'research' || (entry.card.kind === 'recommend' && entry.card.hasVoteButton)) return entry.id;
  }
  return undefined;
}

export function isLatestCard(person: Person, entryId: number, kind: Card['kind']): boolean {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.card?.kind === kind) return entry.id === entryId;
  }
  return false;
}

/** 공개한 조건 한 줄입니다(추천 근거 시트 D05). */
export type ConditionRow = {owner: UserId; label: string; status: 'done' | 'partial'};

export function loadedPrefs(person: Person, owner: UserId): string[] {
  const all = [
    PEOPLE[owner].likes[0],
    ...person.profile.cantEat.filter((item) => item !== '없음').map((item) => `${item} 제외`),
    ...person.profile.avoid.filter((item) => item !== '없음').map((item) => `${item} 피하기`),
  ];
  return person.prefs ? all.filter((item) => person.prefs?.includes(item)) : all;
}

/**
 * 추천에 반영한 조건 목록입니다. 숨긴 조건은 '공개하지 않은 조건'으로 씁니다.
 * 근거 시트는 이 함수 대신 Ranked.evidence(가게마다 맞는지)를 쓰는 것이 좋습니다.
 */
export function conditionRows(room: Room, owners: UserId[]): ConditionRow[] {
  const rows: ConditionRow[] = [];
  for (const owner of owners) {
    const c = room.people[owner].conditions;
    if (!c) continue;
    // 화면에 온 친구 조건은 숨긴 항목의 값이 지워져 있습니다(server/room-service.ts viewFor).
    // 그래서 숨긴 조건 수는 값이 아니라 숨긴 항목 수로 셉니다. 서버와 화면이 같은 수를 냅니다.
    const hidden = (key: ConditionKey) => owner !== 'me' && (c.hidden ?? []).includes(key);
    const secret = (['foods', 'avoid', 'budget'] as const).filter(hidden).length;
    if (!hidden('foods') && c.foods?.length) rows.push({owner, label: c.foods.join('·'), status: 'done'});
    if (!hidden('avoid')) for (const item of c.avoid ?? []) rows.push({owner, label: `${item} 빼기`, status: 'done'});
    if (!hidden('budget') && c.budget && c.budget !== '상관없어요') rows.push({owner, label: c.budget, status: 'done'});
    if (secret > 0) rows.push({owner, label: `공개하지 않은 조건 ${secret}개`, status: 'done'});
  }
  return rows;
}

export function conditionCount(room: Room, owner: UserId, others: UserId[]): number {
  void others;
  return ownConditionCount(room.people[owner], owner);
}

/** @deprecated 1판: 강남까지 평균 이동 시간 */
export function averageMinutes(ids: UserId[]): number {
  if (ids.length === 0) return 0;
  return Math.round(ids.reduce((sum, id) => sum + PEOPLE[id].minutesToGangnam, 0) / ids.length);
}

export function countWord(n: number): string {
  return ['영', '한', '두', '세', '네', '다섯'][n] ?? String(n);
}
