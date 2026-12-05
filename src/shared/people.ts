/**
 * 참가자와 만남의 예시 데이터입니다. 인계 문서 9장의 예시 데이터를 옮겼습니다.
 * 이동 시간, 자주 가는 지역 같은 값은 시안을 채우려고 넣은 예시 값이고 팀이 확정한 값이 아닙니다.
 *
 * 이 폴더(src/shared)는 브라우저와 서버 함수(api/)가 함께 씁니다.
 * 서버 함수에서도 읽을 수 있도록 다른 파일을 불러올 때 '.js'를 붙입니다.
 */

export const USER_IDS = ['ara', 'jaeyeon', 'jiwon'] as const;
export type UserId = (typeof USER_IDS)[number];

export const HOST: UserId = 'ara';

export function isUserId(value: unknown): value is UserId {
  return typeof value === 'string' && (USER_IDS as readonly string[]).includes(value);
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

export const MEETING = {
  title: '동기 모임',
  date: '12월 12일(토)',
  time: '저녁 7시',
  dateTime: '12월 12일(토) 저녁 7시',
  purpose: '저녁 식사',
  size: 3,
};

/** 기본 정보(A04-1)의 선택지입니다. */
export const PROFILE_OPTIONS = {
  transport: ['도보', '대중교통', '자동차', '자전거'],
  cantEat: ['없음', '갑각류', '견과류'],
  avoid: ['웨이팅', '시끄러운 곳', '주차 불가'],
  budget: ['1만원 이하', '2~3만원', '4~5만원', '상관없어요'],
  areas: ['성수', '혜화', '합정'],
};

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

/** 이름 목록을 '재연 님과 지원 님'처럼 잇습니다. */
export function joinNames(ids: UserId[]): string {
  const names = ids.map((id) => PEOPLE[id].name + ' 님');
  if (names.length <= 1) return names.join('');
  return names.slice(0, -1).join(', ') + '과 ' + names[names.length - 1];
}
