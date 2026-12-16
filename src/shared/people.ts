/**
 * 사람과 만남의 데이터입니다(2판).
 *
 * 2판은 응답자 한 명(나, 주최자)이 혼자 시연합니다. 친구 두 명(민지, 서연)은 처음부터 초대를 받아 들어와 있는
 * 가상 참가자이고, 조건과 답장은 정해진 대본(src/shared/v2/script.ts)대로 옵니다.
 * 친구의 조건은 survey/DESIGN.md §4-3 표를 따릅니다.
 *
 * 이 폴더(src/shared)는 브라우저와 서버 함수(api/)가 함께 씁니다.
 * 서버 함수에서도 읽을 수 있도록 다른 파일을 불러올 때 '.js'를 붙입니다.
 */
import type {OriginId} from './v2/travel.js';

/** me: 응답자(주최자), minji·seoyeon: 가상 친구입니다. */
export const USER_IDS = ['me', 'minji', 'seoyeon'] as const;
export type UserId = (typeof USER_IDS)[number];
export const FRIEND_IDS = ['minji', 'seoyeon'] as const;
export type FriendId = (typeof FRIEND_IDS)[number];
export const HOST: UserId = 'me';

export function isUserId(value: unknown): value is UserId {
  return typeof value === 'string' && (USER_IDS as readonly string[]).includes(value);
}

export function isFriend(id: UserId): id is FriendId {
  return id !== 'me';
}

/** 진행자 화면 이름표입니다. 나 P1, 민지 P2, 서연 P3. */
export function participantLabel(id: UserId): string {
  return `P${USER_IDS.indexOf(id) + 1}`;
}

/** 1판의 참가자 링크입니다. 2판은 공개 링크 하나만 쓰므로 진행자 화면의 표시용으로만 남깁니다. */
export function userLink(id: UserId): string {
  return `?user=${participantLabel(id).toLowerCase()}`;
}

/** 주소의 ?user= 값에서 사람을 찾습니다. 2판은 응답자(me)만 화면을 엽니다. */
export function userFromLink(value: string | null): UserId | null {
  if (!value) return null;
  if (isUserId(value)) return value;
  return USER_IDS.find((id) => participantLabel(id).toLowerCase() === value.toLowerCase()) ?? null;
}

/* ---------- 조건 (2판) ---------- */

/** 이동 수단입니다. 2판 조건 입력은 대중교통과 자동차 두 가지입니다. */
export type Transport = 'transit' | 'car';
export const TRANSPORT_LABEL: Record<Transport, string> = {transit: '대중교통', car: '자동차'};

/** 조건 입력 순서이자 위계입니다(DECISIONS-V2): 출발지 → 이동수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것. */
export const CONDITION_KEYS = ['start', 'transport', 'budget', 'foods', 'avoid'] as const;
export type ConditionKey = (typeof CONDITION_KEYS)[number];
export const CONDITION_LABEL: Record<ConditionKey, string> = {
  start: '출발지',
  transport: '이동 수단',
  budget: '예산',
  foods: '먹고 싶은 것',
  avoid: '빼고 싶은 것',
};

export type Conditions = {
  start: OriginId;
  transport: Transport;
  /** BUDGET_OPTIONS 중 하나입니다. 1인 기준입니다. */
  budget: string;
  /** FOOD_OPTIONS 중에서 고릅니다. 비어 있으면 상관없음입니다. */
  foods: string[];
  /** AVOID_OPTIONS 중에서 고릅니다. 못 먹는 것도 여기에 넣습니다. */
  avoid: string[];
  /** 친구에게 보이지 않게 한 항목입니다. 순위에는 쓰지만 다른 사람 화면과 GPT 입력에는 넣지 않습니다. */
  hidden: ConditionKey[];
};

export const BUDGET_OPTIONS = ['1~2만원', '2~3만원', '3~5만원', '상관없어요'] as const;
/** 먹고 싶은 것의 선택지입니다. 장소 데이터의 foodTags·category로 맞는지 봅니다(src/shared/v2/engine.ts). */
export const FOOD_OPTIONS = ['회', '해산물', '국물', '고기', '한식', '중식', '일식', '양식', '면', '술자리'] as const;
/** 빼고 싶은 것의 선택지입니다. */
export const AVOID_OPTIONS = ['날것', '매운 음식', '해산물', '고기', '주차 불가', '시끄러운 곳'] as const;

/** 예산 글을 1인 금액 범위(원)로 바꿉니다. 상관없으면 undefined입니다. */
export function budgetRange(budget: string): {min: number; max: number} | undefined {
  const m = /^(\d+)~(\d+)만원$/.exec(budget);
  if (m) return {min: Number(m[1]) * 10000, max: Number(m[2]) * 10000};
  if (budget === '5만원 이상') return {min: 50000, max: 200000};
  return undefined;
}

/* ---------- 1판에서 이어 쓰는 기본 정보 ---------- */

/** 기본 정보(1판 A04-1)입니다. 1판 화면이 아직 읽으므로 남깁니다. 2판 순위는 Conditions를 씁니다. */
export type Profile = {
  transport: string;
  cantEat: string[];
  avoid: string[];
  budget: string;
  areas: string[];
};

export type PersonInfo = {
  id: UserId;
  fullName: string;
  /** 대화에서 부르는 이름입니다. 응답자는 '나'입니다. */
  name: string;
  avatarColor: 'blue' | 'green' | 'orange';
  /** 사람 색입니다(계획서 2판). fg는 글자·선, bg는 옅은 바탕입니다. */
  tone: {fg: string; bg: string};
  /** 친구 에이전트 이름입니다. 응답자의 에이전트는 '그린이'입니다. */
  agentName: string;
  /** 기본 출발 장소 이름입니다(조건을 받기 전 표시용). */
  start: string;
  otherStart: string;
  /** 1판 화면이 읽는 값입니다. 2판에서는 travel.ts의 이동 시간을 씁니다. */
  minutesToGangnam: number;
  likes: string[];
  defaultFood: string;
  /** 다른 사람에게 공개하지 않은 조건 수입니다. conditions.hidden의 길이와 같게 둡니다. */
  privateConditions: number;
  publicBudget?: string;
  defaultProfile: Profile;
  /** 친구의 대본 조건입니다. 응답자는 직접 고르므로 없습니다. */
  conditions?: Conditions;
  /** 친구가 조건 밖에서 바라는 것입니다(비공개). 순위에서 동점일 때만 씁니다. */
  wish?: string;
};

export const AGENT_NAME = '그린이';

export const PEOPLE: Record<UserId, PersonInfo> = {
  me: {
    id: 'me',
    fullName: '나',
    name: '나',
    avatarColor: 'blue',
    tone: {fg: '#0058D6', bg: '#E8F1FF'},
    agentName: AGENT_NAME,
    start: '잠실역',
    otherStart: '판교역',
    minutesToGangnam: 18,
    likes: ['조용한 곳', '회'],
    defaultFood: '회',
    privateConditions: 0,
    defaultProfile: {transport: '대중교통', cantEat: ['없음'], avoid: ['없음'], budget: '2~3만원', areas: ['없음']},
  },
  minji: {
    id: 'minji',
    fullName: '민지',
    name: '민지',
    avatarColor: 'green',
    tone: {fg: '#0B6F6E', bg: '#E3F5F4'},
    agentName: '민지 님 에이전트',
    start: '안양역',
    otherStart: '안양역',
    minutesToGangnam: 45,
    likes: ['편한 자리', '국물'],
    defaultFood: '국물',
    privateConditions: 1,
    defaultProfile: {transport: '자동차', cantEat: ['없음'], avoid: ['날것'], budget: '2~3만원', areas: ['없음']},
    conditions: {start: 'anyang', transport: 'car', budget: '2~3만원', foods: ['국물'], avoid: ['날것'], hidden: ['budget']},
    wish: '사당 근처 주차',
  },
  seoyeon: {
    id: 'seoyeon',
    fullName: '서연',
    name: '서연',
    avatarColor: 'orange',
    tone: {fg: '#6A3FD0', bg: '#F1ECFE'},
    agentName: '서연 님 에이전트',
    start: '수유역',
    otherStart: '수유역',
    minutesToGangnam: 55,
    likes: ['활기찬 곳', '회'],
    defaultFood: '회',
    privateConditions: 1,
    defaultProfile: {transport: '대중교통', cantEat: ['없음'], avoid: ['없음'], budget: '1~2만원', areas: ['없음']},
    conditions: {start: 'suyu', transport: 'transit', budget: '1~2만원', foods: ['회', '해산물'], avoid: [], hidden: ['budget']},
  },
};

const meetingDate = '12월 19일(토)';
export const MEETING = {
  title: '토요일 저녁 모임',
  date: meetingDate,
  time: '저녁 7시',
  dateTime: `${meetingDate} 저녁 7시`,
  purpose: '저녁 식사',
  size: 3,
};

/** 1판 기본 정보 화면의 선택지입니다. 1판 화면이 아직 읽으므로 남깁니다. */
export const PROFILE_OPTIONS = {
  transport: ['도보', '대중교통', '자동차', '자전거'],
  cantEat: ['없음', '견과류', '갑각류', '해산물', '달걀', '우유', '밀', '고기류'],
  avoid: ['없음', '웨이팅', '시끄러운 곳', '주차 불가', '좁은 자리', '매운 음식', '날것'],
  budget: ['상관없어요', '1~2만원', '2~3만원', '3~5만원', '5만원 이상'],
  areas: ['없음', '강남', '사당', '교대', '홍대', '종로'],
};

export const PROFILE_SOURCES: Record<keyof Profile, {services: string[]; source: string}> = {
  transport: {services: ['pay'], source: '교통 결제 내역'},
  cantEat: {services: ['cafe', 'blog'], source: '카페, 블로그 글 12건'},
  avoid: {services: ['reservation', 'cafe', 'blog'], source: '예약 내역과 글 12건'},
  budget: {services: ['reservation', 'pay'], source: '결제 내역 12건'},
  areas: {services: ['reservation', 'calendar'], source: '약속과 예약 장소 24곳'},
};

/**
 * 2판 조건 칸을 미리 채우는 서비스와 출처 칩 글입니다(CONNECT-SPEC §4, 조건 순서 출발지→이동수단→예산→먹고 싶은 것→빼고 싶은 것).
 * 출발지는 미리 채우지 않습니다(응답자가 6곳 중에서 고름). 값을 바꾸면 화면은 칩을 '직접 고름'으로 바꿉니다.
 */
export const CONDITION_SOURCES: Record<ConditionKey, {services: string[]; chip: string}> = {
  start: {services: [], chip: ''},
  transport: {services: ['pay'], chip: '페이 교통 결제'},
  budget: {services: ['reservation', 'pay'], chip: '예약 3번 · 페이'},
  foods: {services: ['blog'], chip: '블로그 글 4개'},
  avoid: {services: ['cafe', 'blog', 'reservation'], chip: '카페 글 1개 · 블로그'},
};

/** 연결한 서비스로 미리 채우는 주최자 조건 값입니다(CONNECT-SPEC §4 예시 기록과 맞춤). */
const HOST_PREFILL = {transport: 'transit', budget: '2~3만원', foods: ['국물'], avoid: ['시끄러운 곳', '날것']} as const;

/** 서비스에서 알 수 있는 조건만 채운 값입니다. 모르는 칸은 비웁니다. 출처 칩은 CONDITION_SOURCES로 붙입니다. */
export function prefillConditions(services: readonly string[]): Partial<Conditions> & {from: ConditionKey[]} {
  const known = (key: ConditionKey) => CONDITION_SOURCES[key].services.some((service) => services.includes(service));
  const out: Partial<Conditions> & {from: ConditionKey[]} = {from: []};
  if (known('transport')) {
    out.transport = HOST_PREFILL.transport;
    out.from.push('transport');
  }
  if (known('budget')) {
    out.budget = HOST_PREFILL.budget;
    out.from.push('budget');
  }
  if (known('foods')) {
    out.foods = [...HOST_PREFILL.foods];
    out.from.push('foods');
  }
  if (known('avoid')) {
    // 카페 글은 '시끄러운 곳', 블로그 글은 '날것'을 알려 줍니다.
    out.avoid = [...(services.includes('cafe') || services.includes('reservation') ? ['시끄러운 곳'] : []), ...(services.includes('blog') ? ['날것'] : [])];
    out.from.push('avoid');
  }
  return out;
}

export function isKnownFrom(key: keyof Profile, services: readonly string[]): boolean {
  return PROFILE_SOURCES[key].services.some((service) => services.includes(service));
}

export function inferredProfile(id: UserId, services: readonly string[]): Profile {
  const base = PEOPLE[id].defaultProfile;
  const known = (key: keyof Profile) => isKnownFrom(key, services);
  return {
    transport: known('transport') ? base.transport : '',
    cantEat: known('cantEat') ? [...base.cantEat] : [],
    avoid: known('avoid') ? [...base.avoid] : [],
    budget: known('budget') ? base.budget : '',
    areas: known('areas') ? [...base.areas] : [],
  };
}

/** 금액 범위를 맞춤법대로 씁니다(정한 것 12). 예: 2~3만원 → 2만~3만 원. 저장하는 값은 바꾸지 않습니다. */
export function wonText(value: string): string {
  return value.replace(/([\d.]+)~([\d.]+)만\s?원/, '$1만~$2만 원').replace(/([\d.]+)만원/, '$1만 원');
}

/** 예산 선택지를 화면 글로 바꿉니다. 예: 2~3만원 → 1인 2만~3만 원 */
export function budgetText(budget: string): string {
  if (budget === '상관없어요') return '상관없어요';
  return '1인 ' + wonText(budget);
}

/** 받침이 있는지 보고 조사를 고릅니다. 예: josa('회', '을', '를') → '회를' */
export function josa(word: string, withFinal: string, withoutFinal: string): string {
  const last = word.charCodeAt(word.length - 1);
  if (last < 0xac00 || last > 0xd7a3) return word + withoutFinal;
  const final = (last - 0xac00) % 28;
  if (withFinal === '으로' && final === 8) return word + withoutFinal;
  return word + (final ? withFinal : withoutFinal);
}
