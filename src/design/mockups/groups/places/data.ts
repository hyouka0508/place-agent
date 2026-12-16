/**
 * 지역·후보·지도 시안(G5, G7, G14)이 같이 쓰는 값입니다. 공통 픽스처(_fixtures/data.ts)는 읽기만 하고 고치지 않습니다.
 * - 출발지와 지역 좌표는 앱 데이터(src/shared/v2/travel.ts의 ORIGINS, HUBS)에서 가져와 지도 대역 위 위치로 바꿉니다.
 * - 교대 후보 5곳은 앱 데이터에 좌표가 없어(coord 없음) 지도에 안 그려집니다. 시안에서는 출구 번호와 걷는 시간으로 어림한 자리에 둡니다.
 */
import {HUBS as HUB_COORDS, ORIGINS} from '../../../../shared/v2/travel';
import {CANDIDATES, HUBS, ease, type Candidate, type Hub, type Leg} from '../../_fixtures/data';

export {CANDIDATES, HUBS, ease};
export type {Candidate, Hub, Leg};

export const [GYODAE, SADANG, GANGNAM] = HUBS;

/** 세 사람의 출발 좌표(앱 데이터). */
const ORIGIN_OF: Record<Leg['who'], keyof typeof ORIGINS> = {me: 'jamsil', minji: 'anyang', seoyeon: 'suyu'};

export type XY = {x: number; y: number};
type Geo = {lat: number; lng: number};

/**
 * 위경도를 지도 대역 안 비율(0~1)로 바꿉니다. 실제 축척이 아니라 동서남북 순서만 지키는 그림이라 가로·세로를 따로 늘립니다
 * (세 출발지가 남북으로 길어서 같은 축척이면 가운데 좁은 띠에 몰립니다).
 */
function project(all: Geo[], pad = {x: 0.16, y: 0.2}) {
  const lats = all.map((g) => g.lat);
  const lngs = all.map((g) => g.lng);
  const [minLat, maxLat, minLng, maxLng] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  return (g: Geo): XY => ({
    x: pad.x + ((g.lng - minLng) / (maxLng - minLng || 1)) * (1 - pad.x * 2),
    y: pad.y + ((maxLat - g.lat) / (maxLat - minLat || 1)) * (1 - pad.y * 2),
  });
}

const geoOrigins = (Object.keys(ORIGIN_OF) as Leg['who'][]).map((who) => ({who, ...ORIGINS[ORIGIN_OF[who]]}));
const toXY = project([...geoOrigins, ...['gyodae', 'sadang', 'gangnam'].map((id) => HUB_COORDS[id as keyof typeof HUB_COORDS])]);

export const ORIGIN_XY: Record<Leg['who'], XY & {label: string}> = Object.fromEntries(
  geoOrigins.map((o) => [o.who, {...toXY(o), label: o.name}]),
) as Record<Leg['who'], XY & {label: string}>;

export const HUB_XY: Record<string, XY> = Object.fromEntries(
  ['gyodae', 'sadang', 'gangnam'].map((id) => [id, toXY(HUB_COORDS[id as keyof typeof HUB_COORDS])]),
);

/** 후보 지도(교대역 근처)에서 역의 자리. */
export const STATION_XY: XY = {x: 0.48, y: 0.5};

/** 후보 자리(어림). 출구 방향과 걷는 시간에 맞춰 역에서 떨어뜨렸습니다. */
export const PIN_XY: Record<string, XY> = {
  'gyodae-05': {x: 0.6, y: 0.34},
  'gyodae-09': {x: 0.3, y: 0.68},
  'gyodae-21': {x: 0.36, y: 0.32},
  'gyodae-22': {x: 0.76, y: 0.7},
  'gyodae-01': {x: 0.58, y: 0.74},
};

/** 가게 이름에서 지점 이름을 뺀 짧은 이름(지도 이름표, 토스트). */
export const shortName = (c: Candidate) => c.short;

/** 평균 이동 시간 차이 한 문장(명세 G5 B 6번). 숫자는 코드로 계산합니다. */
export function diffLine(hub: Hub, other: Hub): {lead: string; num: string; tail: string} {
  const avg = (h: Hub) => h.legs.reduce((s, l) => s + l.minutes, 0) / h.legs.length;
  const d = Math.round(avg(other) - avg(hub));
  const places = other.placeCount === hub.placeCount ? ' 식당 수는 같아요.' : '';
  if (d === 0) return {lead: `${other.name}${josa(other.name, '과', '와')} 평균 이동 시간이 같아요.`, num: '', tail: places};
  return {lead: `${other.name}보다 평균 `, num: `${Math.abs(d)}분`, tail: ` ${d > 0 ? '덜' : '더'} 걸려요.${places}`};
}

export const legMode = (leg: Leg) => (leg.mode === 'car' ? '자동차' : '지하철');
export const legDetail = (leg: Leg) => (leg.mode === 'car' ? '자동차' : leg.transfers ? `지하철 환승 ${leg.transfers}회` : '지하철 환승 없음');

export const EASE_WORD = {good: '편해요', check: '조금 멀어요', bad: '멀어요'} as const;

/** 받침에 따라 조사를 고릅니다(이/가, 과/와, 으로/로). 'ㄹ' 받침 + 으로는 로. */
export function josa(word: string, withBatchim: string, without: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return without;
  const last = code % 28;
  if (withBatchim === '으로' && last === 8) return without;
  return last ? withBatchim : without;
}

/** 시험용 긴 이름(명세 G7 상태 '긴 가게 이름'). 실제 가게가 아닙니다. */
export const LONG_NAME = '유성옥 돼지국밥 서초본점 교대역 6번 출구 2층 별관';

/** 세 분 모두 편한 경우를 보기 위한 시험값(실제 흐름 값이 아님). */
export const EASY_HUB: Hub = {
  ...SADANG,
  longest: 31,
  gap: 6,
  legs: [
    {who: 'seoyeon', name: '서연', origin: '수유역', mode: 'subway', minutes: 31, transfers: 0},
    {who: 'me', name: '재원', origin: '잠실역', mode: 'subway', minutes: 28, transfers: 0},
    {who: 'minji', name: '민지', origin: '안양역', mode: 'car', minutes: 25, transfers: 0},
  ],
};
