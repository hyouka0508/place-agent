/**
 * 참가자와 만남의 예시 데이터입니다. 인계 문서 9장의 예시 데이터를 옮겼습니다.
 * 이동 시간, 자주 가는 지역 같은 값은 시안을 채우려고 넣은 예시 값이고 팀이 확정한 값이 아닙니다.
 *
 * 이 폴더(src/shared)는 브라우저와 서버 함수(api/)가 함께 씁니다.
 * 서버 함수에서도 읽을 수 있도록 다른 파일을 불러올 때 '.js'를 붙입니다.
 */

export const USER_IDS = ['ara', 'jaeyeon', 'jiwon'] as const;
export type UserId = (typeof USER_IDS)[number];

export function isUserId(value: unknown): value is UserId {
  return typeof value === 'string' && (USER_IDS as readonly string[]).includes(value);
}

/** 참가자 번호입니다. 링크(?user=p1)와 진행자가 보는 이름표(P1)에 씁니다(2026-12-07 팀 요청으로 영문 이름 대신 씀). */
export function participantLabel(id: UserId): string {
  return `P${USER_IDS.indexOf(id) + 1}`;
}

/** 참가자 링크의 ?user= 값입니다. 예: p1 */
export function userLink(id: UserId): string {
  return `?user=${participantLabel(id).toLowerCase()}`;
}

/** 주소의 ?user= 값에서 참가자를 찾습니다. p1, P1과 예전 링크(ara 등)를 모두 읽습니다. 참가자가 아니면 null입니다. */
export function userFromLink(value: string | null): UserId | null {
  if (!value) return null;
  if (isUserId(value)) return value;
  return USER_IDS.find((id) => participantLabel(id).toLowerCase() === value.toLowerCase()) ?? null;
}

/** 기본 정보(A04-1)에서 고르는 값입니다. */
export type Profile = {
  transport: string;
  cantEat: string[];
  avoid: string[];
  budget: string;
  areas: string[];
};

export type PersonInfo = {
  id: UserId;
  /** 전체 이름입니다. 예: 유아라 */
  fullName: string;
  /** 대화에서 부르는 이름입니다. 예: 아라 */
  name: string;
  avatarColor: 'blue' | 'green' | 'orange';
  /** 출발 장소입니다. */
  start: string;
  /** 조건(C01)에서 고를 수 있는 다른 출발 장소입니다. */
  otherStart: string;
  /** 강남까지 걸리는 시간(분)입니다. */
  minutesToGangnam: number;
  /** 키워드 리뷰에서 읽은 좋아하는 것입니다(A04-2). 첫 번째는 분위기입니다. */
  likes: string[];
  /** 먹고 싶은 음식(C02)에서 처음 골라 둘 값입니다. */
  defaultFood: string;
  /** 다른 사람에게 공개하지 않은 조건 수입니다. */
  privateConditions: number;
  /** 예산 조건을 따로 공개한 경우의 글입니다. 예: 예산 3만 원 */
  publicBudget?: string;
  defaultProfile: Profile;
};

export const PEOPLE: Record<UserId, PersonInfo> = {
  ara: {
    id: 'ara',
    fullName: '유아라',
    name: '아라',
    avatarColor: 'blue',
    start: '경기광주역 근처',
    otherStart: '회사 · 판교',
    minutesToGangnam: 35,
    likes: ['조용한 곳', '회'],
    defaultFood: '회',
    privateConditions: 0,
    defaultProfile: {transport: '대중교통', cantEat: ['견과류'], avoid: ['웨이팅'], budget: '2~3만원', areas: ['성수']},
  },
  jaeyeon: {
    id: 'jaeyeon',
    fullName: '심재연',
    name: '재연',
    avatarColor: 'green',
    start: '정릉',
    otherStart: '회사 · 종로',
    minutesToGangnam: 32,
    likes: ['편한 자리', '따뜻한 국물'],
    defaultFood: '따뜻한 국물',
    privateConditions: 0,
    defaultProfile: {transport: '대중교통', cantEat: ['없음'], avoid: ['시끄러운 곳'], budget: '2~3만원', areas: ['혜화']},
  },
  jiwon: {
    id: 'jiwon',
    fullName: '유지원',
    name: '지원',
    avatarColor: 'orange',
    start: '신촌',
    otherStart: '회사 · 여의도',
    minutesToGangnam: 25,
    likes: ['넓은 자리', '회'],
    defaultFood: '회',
    privateConditions: 2,
    publicBudget: '예산 3만 원',
    defaultProfile: {transport: '대중교통', cantEat: ['갑각류'], avoid: ['주차 불가'], budget: '2~3만원', areas: ['합정']},
  },
};

const meetingDate = '12월 19일(토)';
export const MEETING = {
  title: '동기 모임',
  date: meetingDate,
  time: '저녁 7시',
  dateTime: `${meetingDate} 저녁 7시`,
  purpose: '저녁 식사',
  size: 3,
};

/**
 * 기본 정보(A04-1)의 선택지입니다. 2026-12-07 팀 요청으로 늘렸다가, 같은 날 못 먹는 음식, 예산, 지역이 많다는 요청으로 줄였습니다.
 * - 못 먹는 음식 8가지, 예산 5가지(와 '직접 정하기'), 지역 8곳입니다. 사람마다 정해 둔 defaultProfile 값은 선택지 안에 있어야 합니다.
 * - 예산은 하나만, 나머지는 여러 개 고릅니다. '없음'을 고르면 다른 것이 빠집니다.
 */
export const PROFILE_OPTIONS = {
  transport: ['도보', '대중교통', '자동차', '자전거'],
  // 못 먹는 음식은 알레르기 표시 대상 22가지를 8가지 묶음으로 줄였습니다(2026-12-07 팀 요청).
  cantEat: ['없음', '견과류', '갑각류', '해산물', '달걀', '우유', '밀', '고기류'],
  avoid: [
    '없음',
    '웨이팅',
    '시끄러운 곳',
    '주차 불가',
    '좁은 자리',
    '계단만 있는 곳',
    '예약 불가',
    '오래 걷는 곳',
    '매운 음식',
    '향이 강한 음식',
    '날것',
    '흡연 구역 근처',
    '반려동물 동반',
    '좌식 자리',
  ],
  // 예산과 지역도 같은 날 줄였습니다. 예산 칩 끝의 '직접 정하기'로 다른 금액대를 정할 수 있습니다.
  budget: ['상관없어요', '1~2만원', '2~3만원', '3~5만원', '5만원 이상'],
  areas: ['없음', '강남', '성수', '홍대', '합정', '종로', '혜화', '여의도'],
};

/**
 * 기본 정보(A04-1)의 각 질문을 어느 네이버 서비스에서 알 수 있는지 정합니다(2026-12-07 팀 요청).
 * 하나라도 연결했으면 그 질문은 그 사람의 defaultProfile 값을 처음부터 골라 둡니다.
 * 주소록으로 알 수 있는 질문은 없습니다.
 */
export const PROFILE_SOURCES: Record<keyof Profile, {services: string[]; source: string}> = {
  transport: {services: ['pay'], source: '교통 결제 내역'},
  cantEat: {services: ['cafe', 'blog'], source: '카페, 블로그 글 12건'},
  avoid: {services: ['reservation', 'cafe', 'blog'], source: '예약 내역과 글 12건'},
  budget: {services: ['reservation', 'pay'], source: '결제 내역 12건'},
  areas: {services: ['reservation', 'calendar'], source: '약속과 예약 장소 24곳'},
};

/** 연결한 서비스로 알 수 있는 질문인지 정합니다. */
export function isKnownFrom(key: keyof Profile, services: readonly string[]): boolean {
  return PROFILE_SOURCES[key].services.some((service) => services.includes(service));
}

/** 연결한 서비스로 알 수 있는 값만 골라 둔 기본 정보입니다. 알 수 없는 질문은 비워 둡니다. */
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

/** 예산 선택지를 화면에 보여 줄 글로 바꿉니다. 예: 2~3만원 → 1인 2~3만 원 */
export function budgetText(budget: string): string {
  if (budget === '상관없어요') return '상관없어요';
  return '1인 ' + budget.replace('만원', '만 원');
}

/** 받침이 있는지 보고 조사를 고릅니다. 예: josa('회', '을', '를') → '회를' */
export function josa(word: string, withFinal: string, withoutFinal: string): string {
  const last = word.charCodeAt(word.length - 1);
  if (last < 0xac00 || last > 0xd7a3) return word + withoutFinal;
  const final = (last - 0xac00) % 28;
  // '으로/로'는 받침 ㄹ(8) 뒤에서 '로'를 씁니다.
  if (withFinal === '으로' && final === 8) return word + withoutFinal;
  return word + (final ? withFinal : withoutFinal);
}

