/**
 * 출발지·허브(만날 지역)와 이동 시간입니다. 좌표와 이름은 R2의 points.json과 같습니다.
 * 허브 순위 규칙(R2 score_hubs.py와 같음): 가장 오래 걸리는 사람(분) → 사람 사이 차이(분) → 환승 수 합.
 */
import {TRAVEL_ROWS, type TravelRow} from './data/travel.js';

export const ORIGIN_IDS = ['jamsil', 'hongdae', 'sillim', 'wangsimni', 'nowon', 'pangyo', 'anyang', 'suyu'] as const;
export type OriginId = (typeof ORIGIN_IDS)[number];
/** 응답자가 고를 수 있는 출발지 6곳입니다(R2와 같은 목록). */
export const HOST_ORIGINS = ['jamsil', 'hongdae', 'sillim', 'wangsimni', 'nowon', 'pangyo'] as const satisfies readonly OriginId[];

export const HUB_IDS = ['sadang', 'gyodae', 'gangnam', 'isu', 'seoul', 'jongno3'] as const;
export type HubId = (typeof HUB_IDS)[number];

export type Point = {name: string; lat: number; lng: number};

export const ORIGINS: Record<OriginId, Point> = {
  jamsil: {name: '잠실역', lat: 37.5133, lng: 127.1001},
  hongdae: {name: '홍대입구역', lat: 37.5572, lng: 126.9245},
  sillim: {name: '신림역', lat: 37.4842, lng: 126.9297},
  wangsimni: {name: '왕십리역', lat: 37.5612, lng: 127.0371},
  nowon: {name: '노원역', lat: 37.6551, lng: 127.0613},
  pangyo: {name: '판교역', lat: 37.3948, lng: 127.1112},
  anyang: {name: '안양역', lat: 37.4016, lng: 126.9227},
  suyu: {name: '수유역', lat: 37.638, lng: 127.0257},
};

/** area는 대화에서 부르는 지역 이름입니다(예: '사당'). */
export const HUBS: Record<HubId, Point & {area: string}> = {
  sadang: {name: '사당역', area: '사당', lat: 37.4766, lng: 126.9816},
  gyodae: {name: '교대역', area: '교대', lat: 37.4934, lng: 127.0141},
  gangnam: {name: '강남역', area: '강남', lat: 37.4979, lng: 127.0276},
  isu: {name: '총신대입구(이수)역', area: '이수', lat: 37.4868, lng: 126.9819},
  seoul: {name: '서울역', area: '서울역', lat: 37.5547, lng: 126.9707},
  jongno3: {name: '종로3가역', area: '종로3가', lat: 37.5714, lng: 126.9918},
};

export function isOriginId(value: unknown): value is OriginId {
  return typeof value === 'string' && (ORIGIN_IDS as readonly string[]).includes(value);
}
export function isHubId(value: unknown): value is HubId {
  return typeof value === 'string' && (HUB_IDS as readonly string[]).includes(value);
}

/** 한 사람의 한 허브까지 이동입니다. */
export type Leg = {
  minutes: number;
  transfers: number;
  mode: 'transit' | 'car';
  route?: string;
  /** 잰 값이면 measured, 어림한 값이면 estimated입니다. 화면은 estimated일 때 '예상'이라고 씁니다. */
  status: 'measured' | 'estimated';
};

const index = new Map<string, TravelRow>(TRAVEL_ROWS.map((row) => [`${row.origin}|${row.hub}|${row.mode}`, row]));

/** 직선 거리로 어림한 분입니다. 표에 칸이 없을 때만 씁니다. */
function roughMinutes(from: Point, to: Point, mode: 'transit' | 'car'): number {
  const km = Math.hypot((from.lat - to.lat) * 111, (from.lng - to.lng) * 88);
  return Math.round(mode === 'car' ? 12 + km * 2.4 : 10 + km * 2.6);
}

export function leg(origin: OriginId, hub: HubId, mode: 'transit' | 'car'): Leg {
  const row = index.get(`${origin}|${hub}|${mode}`);
  if (row && row.minutes != null && row.status !== 'not_measured') {
    return {minutes: row.minutes, transfers: row.transfers ?? 0, mode, route: row.route ?? undefined, status: row.status};
  }
  return {minutes: roughMinutes(ORIGINS[origin], HUBS[hub], mode), transfers: 0, mode, status: 'estimated'};
}

export type Traveler = {id: string; origin: OriginId; mode: 'transit' | 'car'};

export type HubScore = {
  hub: HubId;
  legs: Record<string, Leg>;
  /** 가장 오래 걸리는 사람의 분입니다. */
  longest: number;
  /** 가장 오래 걸리는 사람과 가장 덜 걸리는 사람의 차이(분)입니다. */
  gap: number;
  transfers: number;
};

export function scoreHub(hub: HubId, travelers: Traveler[]): HubScore {
  const legs: Record<string, Leg> = {};
  for (const t of travelers) legs[t.id] = leg(t.origin, hub, t.mode);
  const mins = Object.values(legs).map((l) => l.minutes);
  return {
    hub,
    legs,
    longest: Math.max(...mins),
    gap: Math.max(...mins) - Math.min(...mins),
    transfers: Object.values(legs).reduce((sum, l) => sum + l.transfers, 0),
  };
}

/** 허브 순위입니다. candidates에 있는 허브만 봅니다(장소 데이터가 있는 허브). */
export function rankHubs(travelers: Traveler[], candidates: readonly HubId[]): HubScore[] {
  return candidates
    .map((hub) => scoreHub(hub, travelers))
    .sort((a, b) => a.longest - b.longest || a.gap - b.gap || a.transfers - b.transfers || HUB_IDS.indexOf(a.hub) - HUB_IDS.indexOf(b.hub));
}
