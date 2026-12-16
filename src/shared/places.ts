/**
 * 장소와 추천 순위입니다(2판).
 *
 * - 가게는 장소 데이터(src/shared/v2/data/places.ts, R1 스키마)에서 읽습니다. 지금은 예시 가게이고, R1 데이터가 오면 바뀝니다.
 * - 순위는 규칙으로 정합니다. GPT는 순위를 바꾸지 않습니다.
 *   1. 이동 시간 공평: 허브(만날 지역)는 따로 정합니다(travel.ts의 rankHubs). 허브 안에서는 역에서 걷는 시간을 3단계(5분 이하, 10분 이하, 그 밖)로 봅니다.
 *   2. 조건 맞음: 사람마다 먹고 싶은 것, 빼고 싶은 것, 예산, (자동차면) 주차를 봅니다. 맞음 1, 일부 0.5, 안 맞음은 -1로 셉니다.
 *   3. 평점, 방문자 리뷰 수.
 * - 토요일 저녁 7시에 문을 닫는 가게는 뺍니다.
 */
import {PEOPLE, budgetRange, budgetText, wonText, type ConditionKey, type Conditions, type UserId} from './people.js';
import {PLACE_RECORDS} from './v2/data/places.js';
import {isOpenSaturday7pm, type PlaceRecord} from './v2/placeSchema.js';
import {HUBS, HUB_IDS, isHubId, type HubId} from './v2/travel.js';

/** 가게 id입니다. R1 스키마의 `<hub>-<slug>`입니다. */
export type PlaceId = string;

export type PlaceInfo = {
  id: PlaceId;
  name: string;
  category: string;
  hub: HubId;
  hasPhoto: boolean;
  /** 1판 손작업 상세 화면이 있는지입니다. 2판 공통 상세 화면(C5)이 오면 모든 가게가 상세를 엽니다. */
  hasDetail: boolean;
  /** 역에서 걷는 시간(분)입니다. */
  /** 역에서 걸어서 몇 분인지. R1 자료에 없는 가게가 있어 없을 수 있습니다. */
  minutes?: number;
  tags: string;
  foods: string[];
  final: {area: string; reasons: string[]; fits: Record<UserId, string[]>; misses: string[]};
  /** 장소 데이터 원본입니다. 상세 화면(C5)이 씁니다. */
  record: PlaceRecord;
};

const FOOD_WORD: Record<string, string> = {
  soup: '국물',
  raw: '회',
  rawOptional: '회',
  seafood: '해산물',
  meat: '고기',
  noodle: '면',
  drinks: '술자리',
  spicy: '매운 요리',
  vegetarianOk: '채식 메뉴',
};

function toInfo(record: PlaceRecord): PlaceInfo | undefined {
  if (!isHubId(record.hub)) return undefined;
  const foods = [...new Set(record.foodTags.map((tag) => FOOD_WORD[tag]).filter(Boolean))];
  return {
    id: record.id,
    name: record.name,
    category: record.categoryLabel,
    hub: record.hub,
    hasPhoto: record.photos.length > 0,
    hasDetail: false,
    minutes: record.station.walkMinutes,
    tags: [record.categoryLabel, record.budget?.label].filter(Boolean).join(' · '),
    foods,
    final: {
      area: `${HUBS[record.hub].name} 근처`,
      reasons: [walkText(record), ...(record.budget ? [budgetLabel(record.budget)] : [])],
      fits: {me: [], minji: [], seoyeon: []},
      misses: [],
    },
    record,
  };
}

export const PLACES: Record<PlaceId, PlaceInfo> = Object.fromEntries(
  PLACE_RECORDS.map(toInfo)
    .filter((info): info is PlaceInfo => info !== undefined)
    .map((info) => [info.id, info]),
);
export const PLACE_IDS: PlaceId[] = Object.keys(PLACES);

export function isPlaceId(value: unknown): value is PlaceId {
  return typeof value === 'string' && value in PLACES;
}

/** 가게가 3곳 이상 있는 허브입니다. 만날 지역은 이 중에서만 고릅니다. */
export const HUBS_WITH_PLACES: HubId[] = HUB_IDS.filter(
  (hub) => PLACE_IDS.filter((id) => PLACES[id].hub === hub && isOpenSaturday7pm(PLACES[id].record)).length >= 3,
);

/* ---------- 조건 맞음 ---------- */

export type Fit = 'ok' | 'partial' | 'no';

/** 근거 한 줄입니다. hidden이면 label은 '공개하지 않은 조건'이고, 응답자는 맞는지만 봅니다. */
export type Evidence = {owner: UserId; key: ConditionKey | 'parking' | 'hidden'; label: string; fit: Fit; hidden?: boolean};

function foodFit(food: string, r: PlaceRecord): Fit {
  const tags = new Set(r.foodTags);
  switch (food) {
    case '회':
      return tags.has('raw') ? 'ok' : tags.has('rawOptional') ? 'partial' : 'no';
    case '해산물':
      return tags.has('seafood') || tags.has('raw') ? 'ok' : 'no';
    case '국물':
      return tags.has('soup') ? 'ok' : r.category === 'shabu' ? 'partial' : 'no';
    case '고기':
      return tags.has('meat') || r.category === 'bbq' ? 'ok' : 'no';
    case '한식':
      return r.category === 'korean' || r.category === 'soup' ? 'ok' : 'no';
    case '중식':
      return r.category === 'chinese' ? 'ok' : 'no';
    case '일식':
      return r.category === 'japanese' ? 'ok' : 'no';
    case '양식':
      return r.category === 'western' ? 'ok' : 'no';
    case '면':
      return tags.has('noodle') || r.category === 'snack' ? 'ok' : 'no';
    case '술자리':
      return tags.has('drinks') || r.category === 'pub' ? 'ok' : 'no';
    default:
      return 'partial';
  }
}

/** 빼고 싶은 것과 맞는지 봅니다. 그 음식이 대표 메뉴면 no, 있지만 피할 수 있으면 partial입니다. */
function avoidFit(item: string, r: PlaceRecord): Fit {
  const tags = new Set(r.foodTags);
  switch (item) {
    case '날것':
      return tags.has('raw') ? 'no' : tags.has('rawOptional') ? 'partial' : 'ok';
    case '매운 음식':
      return tags.has('spicy') ? 'partial' : 'ok';
    case '해산물':
      return r.category === 'seafood' || tags.has('raw') ? 'no' : tags.has('seafood') ? 'partial' : 'ok';
    case '고기':
      return r.category === 'bbq' ? 'no' : tags.has('meat') ? 'partial' : 'ok';
    case '주차 불가':
      return r.amenities.parking === 'none' ? 'no' : r.amenities.parking === 'unknown' || r.amenities.parking == null ? 'partial' : 'ok';
    case '시끄러운 곳':
      return tags.has('drinks') || r.category === 'pub' ? 'partial' : 'ok';
    default:
      return 'ok';
  }
}

function budgetFit(budget: string, r: PlaceRecord): Fit | undefined {
  const range = budgetRange(budget);
  if (!range) return undefined;
  if (!r.budget) return undefined;
  if (r.budget.max <= range.max) return 'ok';
  if (r.budget.min <= range.max) return 'partial';
  return 'no';
}

const HIDDEN_LABEL = '공개하지 않은 조건';

/** 한 사람의 조건으로 한 가게를 봅니다. viewer가 아닌 사람의 숨긴 항목은 label을 감춥니다. */
export function evaluate(owner: UserId, c: Conditions, r: PlaceRecord, viewer: UserId = 'me'): Evidence[] {
  const out: Evidence[] = [];
  const hide = (key: ConditionKey) => owner !== viewer && c.hidden.includes(key);
  const push = (key: ConditionKey | 'parking', label: string, fit: Fit) => {
    const hidden = key !== 'parking' && hide(key);
    out.push(hidden ? {owner, key: 'hidden', label: HIDDEN_LABEL, fit, hidden: true} : {owner, key, label, fit});
  };
  if (c.foods.length > 0) {
    const fits = c.foods.map((food) => foodFit(food, r));
    const best: Fit = fits.includes('ok') ? 'ok' : fits.includes('partial') ? 'partial' : 'no';
    push('foods', c.foods.join('·'), best);
  }
  for (const item of c.avoid) push('avoid', `${item} 빼기`, avoidFit(item, r));
  const b = budgetFit(c.budget, r);
  if (b) push('budget', budgetText(c.budget), b);
  if (c.transport === 'car') {
    const p = r.amenities.parking;
    push('parking', '주차', p === 'free' || p === 'paid' ? 'ok' : p === 'none' ? 'no' : 'partial');
  }
  return out;
}

const POINT: Record<Fit, number> = {ok: 1, partial: 0.5, no: -1};

function fitOf(evidence: Evidence[]): Fit {
  if (evidence.some((e) => e.fit === 'no')) return 'no';
  if (evidence.some((e) => e.fit === 'partial')) return 'partial';
  return 'ok';
}

/* ---------- 순위 ---------- */

/** 추천 목록의 한 줄입니다. 카드에 넣을 때 그때의 값을 그대로 저장합니다(뒤에 순위가 바뀌어도 지난 카드는 그대로). */
export type Ranked = {
  place: PlaceId;
  /** 한 문장 추천 이유입니다. */
  reason: string;
  /** 조건 충족 칩의 글입니다. 예: 조건 7개 중 6개 충족 */
  condition: string;
  /** 줄여 쓴 조건 충족 글입니다. 예: 7개 중 6개 충족 */
  short: string;
  change?: 'up' | 'down' | 'new';
  /** 사람별로 맞는지입니다. */
  fits?: Partial<Record<UserId, Fit>>;
  /** 근거 시트(D05)에 쓰는 줄입니다. 다른 사람의 숨긴 조건은 label이 감춰져 있습니다. */
  evidence?: Evidence[];
  /** 응답자 조건이 맞는 비율(0~1)입니다. 설문 H4(objective_match)에 씁니다. */
  match?: number;
  /** 순위 점수입니다(로그·검사용). */
  score?: {walkTier: number; conditions: number; rating: number};
};

export type RankInput = {
  hub: HubId;
  /** 조건을 낸 사람입니다. 응답자 화면 기준으로 근거를 만듭니다. */
  people: {id: UserId; conditions: Conditions}[];
  excluded?: readonly PlaceId[];
};

/**
 * 기본 후보 3곳에 넣지 않을 가게입니다(Q1, 2026-12-15). 공개 정보가 거의 없는 곳(dataQuality 'thin')과
 * 이 지점이 아니라 다른 지점 정보만 있는 곳(sameBranch false)은 순위 맨 뒤로 보냅니다. '추가 후보 받기'로는 볼 수 있습니다.
 */
/** 역에서 얼마나 걸리는지 한 줄. 걸음 분을 모르면 'OO역 근처'라고만 씁니다. */
export function walkText(record: PlaceRecord): string {
  const {name, walkMinutes} = record.station;
  return walkMinutes === undefined ? `${name} 근처` : `${name}에서 걸어서 ${walkMinutes}분`;
}

/** 가게 예산 글입니다. R1 자료의 label은 이미 '1인 2~3만원'처럼 '1인'으로 시작하므로 한 번만 붙입니다. */
export function budgetLabel(budget: {label: string}): string {
  const label = wonText(budget.label);
  return label.startsWith('1인') ? label : `1인 ${label}`;
}

export function isDemoted(r: PlaceRecord): boolean {
  return r.dataQuality === 'thin' || r.sameBranch === false;
}

function walkTier(minutes: number | undefined): number {
  // 걸음 분을 모르는 가게는 가운데 칸(1)으로 둡니다.
  if (minutes === undefined) return 1;
  return minutes <= 5 ? 0 : minutes <= 10 ? 1 : 2;
}

/** 허브 안의 모든 후보를 순위대로 돌려줍니다(뺀 가게와 토요일 7시에 닫은 가게는 뺌). */
export function rankAll(input: RankInput): Ranked[] {
  const excluded = new Set(input.excluded ?? []);
  const rows = PLACE_IDS.filter((id) => PLACES[id].hub === input.hub && !excluded.has(id) && isOpenSaturday7pm(PLACES[id].record)).map(
    (id) => {
      const r = PLACES[id].record;
      const evidence = input.people.flatMap((p) => evaluate(p.id, p.conditions, r));
      const conditions = evidence.reduce((sum, e) => sum + POINT[e.fit], 0);
      const fits: Partial<Record<UserId, Fit>> = {};
      for (const p of input.people) fits[p.id] = fitOf(evidence.filter((e) => e.owner === p.id));
      const mine = evidence.filter((e) => e.owner === 'me');
      const match = mine.length ? mine.reduce((s, e) => s + (e.fit === 'ok' ? 1 : e.fit === 'partial' ? 0.5 : 0), 0) / mine.length : 1;
      const ok = evidence.filter((e) => e.fit === 'ok').length;
      const misses = input.people.filter((p) => fits[p.id] === 'no').map((p) => p.id);
      const reason =
        misses.length === 0
          ? evidence.every((e) => e.fit === 'ok')
            ? `${input.people.length === 3 ? '세' : '두'} 사람 조건에 모두 맞아요.`
            : '조건에 대체로 맞아요.'
          : `${misses.map((id) => `${PEOPLE[id].name === '나' ? '내' : PEOPLE[id].name + ' 님'}`).join(', ')} 조건 일부가 맞지 않아요.`;
      const ranked: Ranked = {
        place: id,
        reason,
        condition: `조건 ${evidence.length}개 중 ${ok}개 충족`,
        short: `${evidence.length}개 중 ${ok}개 충족`,
        fits,
        evidence,
        match: Math.round(match * 100) / 100,
        score: {walkTier: walkTier(r.station.walkMinutes), conditions, rating: r.rating ?? 0},
      };
      return ranked;
    },
  );
  const demoted = (id: PlaceId) => (isDemoted(PLACES[id].record) ? 1 : 0);
  return rows.sort(
    (a, b) =>
      demoted(a.place) - demoted(b.place) ||
      a.score!.walkTier - b.score!.walkTier ||
      b.score!.conditions - a.score!.conditions ||
      b.score!.rating - a.score!.rating ||
      (PLACES[b.place].record.visitorReviewCount ?? 0) - (PLACES[a.place].record.visitorReviewCount ?? 0) ||
      a.place.localeCompare(b.place),
  );
}

/** 기본으로 보여 주는 후보 수입니다. '추가 후보 받기'를 누를 때마다 MORE_STEP곳씩 늘립니다. */
export const DEFAULT_COUNT = 3;
export const MORE_STEP = 2;

/** 이전 순위와 비교해 변화 칩(up, down, new)을 붙입니다. */
export function withChange(next: Ranked[], before: readonly PlaceId[]): Ranked[] {
  return next.map((item, index) => {
    const old = before.indexOf(item.place);
    const change = old === -1 ? 'new' : old > index ? 'up' : old < index ? 'down' : undefined;
    return change ? {...item, change} : {...item};
  });
}
