/**
 * R1(장소)과 R2(이동 시간) 자료를 앱 데이터로 옮깁니다.
 *
 * 실행: node scripts/import-data.mjs <place-agent/data 폴더>
 *   예: node scripts/import-data.mjs /mnt/project-files/place-agent/data
 *
 * - places/<hub>/<slug>.json(SCHEMA.md) → src/shared/v2/data/places.ts (가게가 하나라도 있으면 예시 데이터를 바꿉니다)
 *   R1 허브 이름 seoul-station, jongno3ga는 앱 이름 seoul, jongno3로 바꿉니다.
 * - travel/travel.json의 status 'measured' 칸 → src/shared/v2/data/travel-measured.ts
 * 끝나면 npm run check:v2로 흐름이 그대로인지 확인합니다.
 */
import {existsSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';

const root = process.argv[2];
if (!root || !existsSync(root)) {
  console.error('사용법: node scripts/import-data.mjs <place-agent/data 폴더>');
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const HUB_ALIAS = {'seoul-station': 'seoul', jongno3ga: 'jongno3'};
/** 앱 타입(PlaceRecord)에서 null을 받는 칸입니다. 나머지 칸의 null은 '값 없음'으로 보고 지웁니다. */
const NULLABLE = new Set(['phone', 'naverPlaceId', 'naverPlaceUrl', 'rating', 'visitorReviewCount', 'blogReviewCount', 'parking', 'groupSeating', 'reservation', 'privateRoom', 'coord', 'price', 'open', 'close', 'lastOrder', 'breakTime', 'sameBranch', 'branchNote', 'scenarioRole', 'ratingSource', 'dish']);
function dropNulls(value) {
  if (Array.isArray(value)) return value.map(dropNulls);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).filter(([key, v]) => v !== null || NULLABLE.has(key)).map(([key, v]) => [key, dropNulls(v)]));
  }
  return value;
}

/**
 * R1 자료를 앱이 쓰는 모양에 맞춥니다(Q1, 2026-12-15).
 * - 예약: 시연은 실제 예약이 없어 모든 가게가 같은 방문예약 상품(2~6명, 사장님 확인 후 확정)을 씁니다(BOOKING-SPEC §7 기본값).
 * - 예산 max가 없으면 min과 같게 둡니다. 역 거리 m만 있으면 걸음 분을 m/70으로 어림합니다.
 */
const DEMO_BOOKING = {
  confirmType: 'approval',
  products: [{id: 'visit', title: '방문예약', capacity: '2~6명', minPeople: 2, maxPeople: 6}],
  timeSlots: ['17:00', '18:00', '19:00', '20:00', '21:00'],
};
function normalize(r) {
  const out = {...r};
  if (!out.booking?.products?.length) out.booking = {...DEMO_BOOKING, ...(out.booking ?? {}), products: DEMO_BOOKING.products};
  out.amenities = {...out.amenities, reservation: true};
  if (out.budget && out.budget.max === undefined) out.budget = {...out.budget, max: out.budget.min};
  if (out.station && out.station.walkMinutes === undefined && out.station.meters) out.station = {...out.station, walkMinutes: Math.max(1, Math.round(out.station.meters / 70))};
  return out;
}

/* ---------- 장소 ---------- */
const placesDir = join(root, 'places');
const records = [];
if (existsSync(placesDir)) {
  for (const hubDir of readdirSync(placesDir)) {
    const dir = join(placesDir, hubDir);
    if (!statSync(dir).isDirectory() || ['input', 'tools'].includes(hubDir)) continue;
    for (const name of readdirSync(dir)) {
      if (!name.endsWith('.json')) continue;
      const record = JSON.parse(readFileSync(join(dir, name), 'utf8'));
      const hub = HUB_ALIAS[record.hub] ?? record.hub;
      const slug = name.replace(/\.json$/, '');
      records.push(normalize({...dropNulls(record), hub, id: `${hub}-${slug}`}));
    }
  }
}
if (records.length > 0) {
  records.sort((a, b) => a.id.localeCompare(b.id));
  const body = `/**
 * 장소 자료입니다. scripts/import-data.mjs가 R1(place-agent/data/places)에서 만들었습니다. 손으로 고치지 않습니다.
 */
import type {PlaceRecord} from '../placeSchema.js';

export const PLACES_SOURCE = 'R1 import (${today}), ${records.length}곳';

export const PLACE_RECORDS: PlaceRecord[] = ${JSON.stringify(records, null, 1)};
`;
  writeFileSync('src/shared/v2/data/places.ts', body);
  console.log(`장소 ${records.length}곳을 옮겼어요.`);
} else {
  console.log('장소 자료가 없어 예시 데이터를 그대로 둡니다.');
}

/* ---------- 이동 시간 ---------- */
const travelFile = join(root, 'travel', 'travel.json');
const measured = [];
if (existsSync(travelFile)) {
  const travel = JSON.parse(readFileSync(travelFile, 'utf8'));
  for (const row of travel.rows ?? []) {
    // 'virtual'은 R2가 사용자 결정(12-15)으로 만든 가상값입니다. 잰 값이 아니므로 'estimated'로 옮겨 화면이 '약'을 붙이게 합니다.
    if (!['measured', 'virtual'].includes(row.status) || typeof row.minutes !== 'number') continue;
    const hub = HUB_ALIAS[row.hub] ?? row.hub;
    measured.push({
      origin: row.origin,
      hub,
      mode: row.mode,
      status: row.status === 'measured' ? 'measured' : 'estimated',
      minutes: row.minutes,
      ...(row.transfers !== undefined ? {transfers: row.transfers} : {}),
      ...(row.walk_minutes !== undefined ? {walk_minutes: row.walk_minutes} : {}),
      ...(row.route !== undefined ? {route: row.route} : {}),
      ...(row.km !== undefined ? {km: row.km} : {}),
      ...(row.measured_at !== undefined ? {measured_at: row.measured_at} : {}),
    });
  }
}
const travelBody = `/**
 * R2 이동 시간입니다(잰 값은 measured, R2 가상값은 estimated). scripts/import-data.mjs가 place-agent/data/travel/travel.json에서 만듭니다.
 * 손으로 고치지 않습니다. 잰 값이 있으면 travel.ts의 어림 값 대신 씁니다.
 */
import type {TravelRow} from './travel.js';

export const MEASURED_SOURCE = '${measured.length > 0 ? `R2 import (${today}), ${measured.length}칸 (잰 값 ${measured.filter((r) => r.status === 'measured').length}칸, 나머지는 R2 가상값)` : `none: 아직 잰 값 없음 (${today})`}';

export const MEASURED_ROWS: TravelRow[] = ${JSON.stringify(measured, null, 1)};
`;
writeFileSync('src/shared/v2/data/travel-measured.ts', travelBody);
console.log(`R2 이동 시간 ${measured.length}칸을 옮겼어요.`);
