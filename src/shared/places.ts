/**
 * 후보 음식점과 추천 순위입니다. 후보와 순위는 정해져 있고, GPT가 바꾸지 않습니다.
 * 추천 이유, 이동 시간, 조건 충족 개수, '나에게 맞는 점'은 시안을 채우려고 넣은 예시 값입니다.
 */
import type {UserId} from './people.js';

export const PLACE_IDS = ['jamaesusan', 'gugudang', 'halmeoni', 'newPlace'] as const;
export type PlaceId = (typeof PLACE_IDS)[number];

export type PlaceInfo = {
  id: PlaceId;
  name: string;
  category: string;
  /** 사진과 상세 화면이 있는지 정합니다. 할머니의 부뚜막과 새 후보는 피그마에 없습니다. */
  hasPhoto: boolean;
  hasDetail: boolean;
  minutes: number;
  /** 다시 투표(F02-2)에서 이름 아래에 쓰는 특징입니다. */
  tags: string;
  /** 이 음식점과 잘 맞는 음식입니다. 다시 투표 설명에 씁니다. */
  foods: string[];
  /** 최종 확정 카드(F03-1)에 쓰는 글입니다. */
  final: {
    area: string;
    reasons: string[];
    fits: Record<UserId, string[]>;
    misses: string[];
  };
};

export const PLACES: Record<PlaceId, PlaceInfo> = {
  jamaesusan: {
    id: 'jamaesusan',
    name: '자매수산',
    category: '수산물',
    hasPhoto: true,
    hasDetail: true,
    minutes: 31,
    tags: '회 · 조용한 자리',
    foods: ['회'],
    final: {
      area: '강남역 근처',
      reasons: ['조건 7개 중 7개를 충족해요', '세 분 모두 40분 안에 도착해요'],
      fits: {
        ara: ['회를 먹을 수 있고 조용한 자리가 있어요', '예산 1인 3만 원 안이에요'],
        jaeyeon: ['매운탕 같은 따뜻한 국물 요리도 있어요', '정릉에서 32분이면 도착해요'],
        jiwon: ['회를 먹을 수 있어요', '예산 3만 원 안이에요'],
      },
      misses: ['토요일 저녁 7시는 웨이팅이 있어 예약이 필요해요'],
    },
  },
  gugudang: {
    id: 'gugudang',
    name: '구구당 강남본점',
    category: '퓨전음식',
    hasPhoto: true,
    hasDetail: true,
    minutes: 31,
    tags: '국물 요리 · 웨이팅 짧음',
    foods: ['따뜻한 국물', '고기'],
    final: {
      area: '강남역 근처',
      reasons: ['조건 7개 중 6개를 충족해요', '세 분 모두 40분 안에 도착해요'],
      fits: {
        ara: ['조용하고 웨이팅이 짧아요', '예산 1인 3만 원 안이에요'],
        jaeyeon: ['따뜻한 국물 요리가 많아요', '정릉에서 32분이면 도착해요'],
        jiwon: ['예산 3만 원 안이에요', '신촌에서 25분이면 도착해요'],
      },
      misses: ['회 메뉴는 없어요'],
    },
  },
  halmeoni: {
    id: 'halmeoni',
    name: '할머니의 부뚜막 강남역점',
    category: '한식',
    hasPhoto: false,
    hasDetail: true,
    minutes: 36,
    tags: '국물 요리 · 단체석',
    foods: ['따뜻한 국물'],
    final: {
      area: '강남역 근처',
      reasons: ['조건 7개 중 5개를 충족해요', '세 분 모두 40분 안에 도착해요'],
      fits: {
        ara: ['예산 1인 3만 원 안이에요'],
        jaeyeon: ['따뜻한 국물 요리가 있어요'],
        jiwon: ['단체석이 있어 넓게 앉을 수 있어요'],
      },
      misses: ['회 메뉴는 없어요'],
    },
  },
  newPlace: {
    id: 'newPlace',
    name: '추가 후보 (가상)',
    category: '모의 식당',
    hasPhoto: false,
    hasDetail: false,
    minutes: 36,
    tags: '넓힌 범위 · 조용한 자리',
    foods: ['회'],
    final: {
      area: '강남역 근처',
      reasons: ['조건 7개 중 6개를 충족해요', '세 분 모두 40분 안에 도착해요'],
      fits: {
        ara: ['조용한 자리가 있어요'],
        jaeyeon: ['따뜻한 국물 요리가 있어요'],
        jiwon: ['예산 3만 원 안이에요'],
      },
      misses: ['강남역에서 조금 걸어야 해요'],
    },
  },
};

/** 추천 목록의 한 줄입니다. */
export type Ranked = {
  place: PlaceId;
  reason: string;
  /** 조건 충족 칩의 글입니다. 예: 조건 7개 중 7개 충족 */
  condition: string;
  /** 줄여 쓴 조건 충족 글입니다. 예: 7개 중 7개 충족 */
  short: string;
  change?: 'up' | 'down' | 'new';
};

/** 두 사람(유아라, 심재연) 조건으로 먼저 추천한 순위입니다(D03). */
const PROVISIONAL: Ranked[] = [
  {place: 'gugudang', reason: '조용하고 웨이팅이 짧아요.', condition: '조건 4개 중 4개 충족', short: '4개 중 4개 충족'},
  {place: 'jamaesusan', reason: '회가 있고 예산에 맞아요.', condition: '조건 4개 중 3개 충족', short: '4개 중 3개 충족'},
  {place: 'halmeoni', reason: '역에서 가깝고 단체석이 있어요.', condition: '조건 4개 중 3개 충족', short: '4개 중 3개 충족'},
];

/** 세 사람 조건으로 정한 순위입니다(D04). */
const FINAL: Ranked[] = [
  {place: 'jamaesusan', reason: '세 분의 조건을 모두 충족해요.', condition: '조건 7개 중 7개 충족', short: '7개 중 7개 충족'},
  {place: 'gugudang', reason: '{jiwon} 님 조건 1개가 맞지 않아요.', condition: '조건 7개 중 6개 충족', short: '7개 중 6개 충족'},
  {place: 'halmeoni', reason: '역에서 가깝고 단체석이 있어요.', condition: '조건 7개 중 5개 충족', short: '7개 중 5개 충족'},
];

const NEW_PLACE: Ranked = {
  place: 'newPlace',
  reason: '넓힌 범위에서 찾은 곳이에요.',
  condition: '조건 7개 중 6개 충족',
  short: '7개 중 6개 충족',
};

/**
 * 지금 보여 줄 후보 목록을 순위대로 돌려줍니다.
 * - phase 'provisional': 두 사람 조건 / 'final': 세 사람 조건
 * - 뺀 후보는 빼고, 조건을 넓혀 찾은 새 후보가 있으면 맨 뒤에 붙입니다.
 * - withChange가 참이면 두 사람 순위와 비교한 변화 칩을 붙입니다(D04).
 */
export function rankPlaces(
  phase: 'provisional' | 'final',
  options: {rejected?: PlaceId; hasNewPlace?: boolean; withChange?: boolean} = {},
): Ranked[] {
  const base = phase === 'provisional' ? PROVISIONAL : FINAL;
  const list = base.filter((item) => item.place !== options.rejected).map((item) => ({...item}));
  if (options.hasNewPlace) {
    const item = {...NEW_PLACE};
    if (phase === 'provisional') {
      item.condition = '조건을 넓혀 찾은 곳';
      item.short = '새 후보';
    }
    list.push({...item, change: 'new'});
  }
  if (options.withChange && phase === 'final') {
    for (const item of list) {
      if (item.change) continue;
      const before = PROVISIONAL.findIndex((p) => p.place === item.place);
      const after = FINAL.findIndex((p) => p.place === item.place);
      if (after < before) item.change = 'up';
      if (after > before) item.change = 'down';
    }
  }
  return list;
}
