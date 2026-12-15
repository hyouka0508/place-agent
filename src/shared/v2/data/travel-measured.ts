/**
 * R2 이동 시간입니다(잰 값은 measured, R2 가상값은 estimated). scripts/import-data.mjs가 place-agent/data/travel/travel.json에서 만듭니다.
 * 손으로 고치지 않습니다. 잰 값이 있으면 travel.ts의 어림 값 대신 씁니다.
 */
import type {TravelRow} from './travel.js';

export const MEASURED_SOURCE = 'R2 import (2026-12-15), 84칸 (잰 값 0칸, 나머지는 R2 가상값)';

export const MEASURED_ROWS: TravelRow[] = [
 {
  "origin": "jamsil",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 33,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 47,
  "km": 15.2,
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 22,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 35,
  "km": 10.7,
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 20,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 30,
  "km": 8.9,
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 36,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 46,
  "km": 14.6,
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 35,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 51,
  "km": 16.6,
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 33,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→3호선",
  "measured_at": null
 },
 {
  "origin": "jamsil",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 48,
  "km": 15.6,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 30,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 44,
  "km": 13.9,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 36,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 45,
  "km": 14.3,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 38,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 47,
  "km": 15.2,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 31,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 40,
  "km": 12.6,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 12,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "공항철도",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 21,
  "km": 5.5,
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 24,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→1호선",
  "measured_at": null
 },
 {
  "origin": "hongdae",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 29,
  "km": 8.3,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 9,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 23,
  "km": 6.3,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 17,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 34,
  "km": 10.1,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 20,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "2호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 38,
  "km": 11.8,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 14,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 23,
  "km": 6.2,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 30,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 38,
  "km": 11.7,
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 38,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→3호선",
  "measured_at": null
 },
 {
  "origin": "sillim",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 47,
  "km": 15,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 38,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "수인분당선→2호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 45,
  "km": 14.3,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 30,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "수인분당선→2호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 35,
  "km": 10.5,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 26,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "수인분당선→2호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 32,
  "km": 9.6,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 42,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "2호선→4호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 41,
  "km": 13,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 18,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "5호선→4호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 28,
  "km": 8,
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 10,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "5호선",
  "measured_at": null
 },
 {
  "origin": "wangsimni",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 21,
  "km": 5.6,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 50,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "4호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 84,
  "km": 28.4,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 48,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "7호선→3호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 74,
  "km": 24.9,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 48,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "7호선→2호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 71,
  "km": 23.9,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 52,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "7호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 80,
  "km": 27,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 38,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "4호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 57,
  "km": 18.5,
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 32,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "4호선→1호선",
  "measured_at": null
 },
 {
  "origin": "nowon",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 47,
  "km": 15,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 30,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "신분당선→2호선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 60,
  "km": 19.7,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 22,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "신분당선→2호선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 57,
  "km": 18.8,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 15,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "신분당선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 56,
  "km": 18.4,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 33,
  "transfers": 2,
  "walk_minutes": 9,
  "route": "신분당선→3호선→7호선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 62,
  "km": 20.7,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 42,
  "transfers": 2,
  "walk_minutes": 9,
  "route": "신분당선→3호선→4호선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 86,
  "km": 29.3,
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 38,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "신분당선→3호선",
  "measured_at": null
 },
 {
  "origin": "pangyo",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 88,
  "km": 30.1,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "sadang",
  "mode": "car",
  "status": "estimated",
  "minutes": 25,
  "km": 12,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "gyodae",
  "mode": "car",
  "status": "estimated",
  "minutes": 32,
  "km": 15,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "gangnam",
  "mode": "car",
  "status": "estimated",
  "minutes": 35,
  "km": 17,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "isu",
  "mode": "car",
  "status": "estimated",
  "minutes": 33,
  "km": 14,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "seoul",
  "mode": "car",
  "status": "estimated",
  "minutes": 55,
  "km": 22,
  "measured_at": null
 },
 {
  "origin": "anyang",
  "hub": "jongno3",
  "mode": "car",
  "status": "estimated",
  "minutes": 60,
  "km": 24,
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "sadang",
  "mode": "transit",
  "status": "estimated",
  "minutes": 45,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "4호선",
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "gyodae",
  "mode": "transit",
  "status": "estimated",
  "minutes": 44,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "4호선→3호선",
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "gangnam",
  "mode": "transit",
  "status": "estimated",
  "minutes": 47,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "4호선→2호선",
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "isu",
  "mode": "transit",
  "status": "estimated",
  "minutes": 47,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "4호선",
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "seoul",
  "mode": "transit",
  "status": "estimated",
  "minutes": 30,
  "transfers": 0,
  "walk_minutes": 5,
  "route": "4호선",
  "measured_at": null
 },
 {
  "origin": "suyu",
  "hub": "jongno3",
  "mode": "transit",
  "status": "estimated",
  "minutes": 24,
  "transfers": 1,
  "walk_minutes": 7,
  "route": "4호선→1호선",
  "measured_at": null
 }
];
