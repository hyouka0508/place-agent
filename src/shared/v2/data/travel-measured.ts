/**
 * R2가 잰 이동 시간입니다. scripts/import-data.mjs가 place-agent/data/travel/travel.json에서 만듭니다.
 * 손으로 고치지 않습니다. 잰 값이 있으면 travel.ts의 어림 값 대신 씁니다.
 */
import type {TravelRow} from './travel.js';

export const MEASURED_SOURCE = 'none: 아직 잰 값 없음 (2026-12-15)';

export const MEASURED_ROWS: TravelRow[] = [];
