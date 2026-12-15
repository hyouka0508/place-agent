/**
 * 이동 시간 표입니다. R2(place-agent/data/travel/travel.json)와 같은 모양입니다.
 *
 * 2026-12-15 현재 R2 표는 아직 잰 값이 없습니다(모든 칸 not_measured). 그래서 이 파일은
 * 지하철 노선도와 평소 소요 시간으로 어림한 **예시 값**(status 'estimated')을 넣어 둡니다.
 * R2가 값을 채우면 `node scripts/import-data.mjs <place-agent/data 폴더>`로 이 파일을 다시 만듭니다.
 * 잰 값(status 'measured')이 있으면 순위가 그 값을 씁니다.
 */
import {MEASURED_ROWS} from './travel-measured.js';

export type TravelRow = {
  origin: string;
  hub: string;
  mode: 'transit' | 'car';
  status: 'measured' | 'estimated' | 'not_measured';
  minutes: number | null;
  transfers?: number | null;
  walk_minutes?: number | null;
  route?: string | null;
  km?: number | null;
  toll_won?: number | null;
  measured_at?: string | null;
};

/** 이 파일을 만든 출처입니다. */
export const TRAVEL_SOURCE = 'estimated: R2 표가 비어 있어 C1이 어림한 예시 값 (2026-12-15)';

// [origin, hub, transit 분, 환승, 노선 요약, car 분]
const ESTIMATES: [string, string, number, number, string, number][] = [
  ['jamsil', 'sadang', 30, 0, '2호선', 35],
  ['jamsil', 'gyodae', 20, 0, '2호선', 25],
  ['jamsil', 'gangnam', 18, 0, '2호선', 25],
  ['jamsil', 'isu', 33, 1, '2호선→4호선', 35],
  ['jamsil', 'seoul', 38, 1, '2호선→4호선', 40],
  ['jamsil', 'jongno3', 32, 1, '8호선→3호선', 40],
  ['hongdae', 'sadang', 35, 0, '2호선', 40],
  ['hongdae', 'gyodae', 40, 0, '2호선', 40],
  ['hongdae', 'gangnam', 42, 0, '2호선', 45],
  ['hongdae', 'isu', 36, 1, '2호선→4호선', 40],
  ['hongdae', 'seoul', 15, 0, '공항철도', 25],
  ['hongdae', 'jongno3', 25, 1, '2호선→3호선', 30],
  ['sillim', 'sadang', 10, 0, '2호선', 15],
  ['sillim', 'gyodae', 17, 0, '2호선', 20],
  ['sillim', 'gangnam', 20, 0, '2호선', 25],
  ['sillim', 'isu', 18, 1, '2호선→4호선', 20],
  ['sillim', 'seoul', 32, 1, '2호선→4호선', 35],
  ['sillim', 'jongno3', 38, 1, '2호선→3호선', 40],
  ['wangsimni', 'sadang', 38, 1, '2호선→4호선', 40],
  ['wangsimni', 'gyodae', 30, 1, '수인분당선→3호선', 35],
  ['wangsimni', 'gangnam', 27, 1, '수인분당선→2호선', 30],
  ['wangsimni', 'isu', 37, 1, '5호선→4호선', 40],
  ['wangsimni', 'seoul', 22, 1, '5호선→1호선', 25],
  ['wangsimni', 'jongno3', 12, 0, '5호선', 20],
  ['nowon', 'sadang', 50, 0, '4호선', 55],
  ['nowon', 'gyodae', 52, 1, '7호선→2호선', 55],
  ['nowon', 'gangnam', 55, 1, '7호선→2호선', 55],
  ['nowon', 'isu', 47, 0, '4호선', 55],
  ['nowon', 'seoul', 35, 0, '4호선', 45],
  ['nowon', 'jongno3', 33, 1, '4호선→1호선', 40],
  ['pangyo', 'sadang', 42, 1, '신분당선→2호선', 35],
  ['pangyo', 'gyodae', 30, 1, '신분당선→2호선', 30],
  ['pangyo', 'gangnam', 18, 0, '신분당선', 25],
  ['pangyo', 'isu', 45, 2, '신분당선→2호선→4호선', 35],
  ['pangyo', 'seoul', 45, 1, '신분당선→4호선', 45],
  ['pangyo', 'jongno3', 48, 1, '신분당선→3호선', 50],
  ['anyang', 'sadang', 40, 1, '1호선→4호선', 30],
  ['anyang', 'gyodae', 50, 2, '1호선→4호선→2호선', 40],
  ['anyang', 'gangnam', 52, 2, '1호선→4호선→2호선', 45],
  ['anyang', 'isu', 42, 1, '1호선→4호선', 35],
  ['anyang', 'seoul', 35, 0, '1호선', 50],
  ['anyang', 'jongno3', 45, 0, '1호선', 55],
  ['suyu', 'sadang', 48, 0, '4호선', 50],
  ['suyu', 'gyodae', 50, 1, '4호선→3호선', 50],
  ['suyu', 'gangnam', 55, 1, '4호선→2호선', 55],
  ['suyu', 'isu', 46, 0, '4호선', 50],
  ['suyu', 'seoul', 28, 0, '4호선', 40],
  ['suyu', 'jongno3', 25, 1, '4호선→1호선', 35],
];

const ESTIMATED_ROWS: TravelRow[] = ESTIMATES.flatMap(([origin, hub, transit, transfers, route, car]) => [
  {origin, hub, mode: 'transit' as const, status: 'estimated' as const, minutes: transit, transfers, route},
  {origin, hub, mode: 'car' as const, status: 'estimated' as const, minutes: car},
]);

/** 잰 값(MEASURED_ROWS)이 있으면 같은 칸의 어림 값을 바꿉니다. */
const measured = new Map(MEASURED_ROWS.map((row) => [`${row.origin}|${row.hub}|${row.mode}`, row]));
export const TRAVEL_ROWS: TravelRow[] = [
  ...ESTIMATED_ROWS.map((row) => measured.get(`${row.origin}|${row.hub}|${row.mode}`) ?? row),
  ...MEASURED_ROWS.filter((row) => !ESTIMATED_ROWS.some((e) => e.origin === row.origin && e.hub === row.hub && e.mode === row.mode)),
];
