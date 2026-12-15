/**
 * 설문 문항(src/survey/items.ts)을 R4의 items.json에서 만들거나, 둘이 같은지 확인합니다.
 *
 * - node scripts/check-survey-items.mjs <items.json> --write : items.ts를 새로 씁니다.
 * - node scripts/check-survey-items.mjs <items.json>         : items.ts가 items.json과 같은지만 봅니다.
 *
 * items.json은 저장소 밖(공유 폴더 survey/v2/items.json)에 있어서 경로를 받습니다. 앱은 items.ts만 읽습니다.
 * 화면에 필요한 칸만 옮깁니다(가설·분석 메모·영문은 빼고, 코드북을 만들 때 쓰는 short·role은 남김).
 */
import {readFileSync, writeFileSync} from 'node:fs';

const [source, flag] = process.argv.slice(2);
if (!source) {
  console.error('items.json 경로를 주세요.');
  process.exit(2);
}
const raw = JSON.parse(readFileSync(source, 'utf8'));
const ITEM_KEYS = ['id', 'block', 'type', 'ko', 'options', 'required', 'button', 'ab', 'trigger', 'target_events', 'timeout_ms', 'show_if', 'pair', 'side', 'feature', 'short', 'role'];
const SCREEN_KEYS = ['id', 'block', 'title', 'items', 'end_if', 'log_event', 'label', 'shuffle', 'display'];
const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
const data = {
  version: raw.version,
  scales: raw.scales,
  answerKeys: raw.answer_keys,
  screens: raw.screens.map((s) => pick(s, SCREEN_KEYS)),
  items: raw.items.map((i) => pick(i, ITEM_KEYS)),
};
const text = `/**
 * 2판 짧은 설문 문항입니다. 손으로 고치지 않습니다.
 * 원본: 공유 폴더 survey/v2/items.json (R4). 다시 만들기: node scripts/check-survey-items.mjs <items.json> --write
 */
import type {SurveyData} from './types.js';

export const SURVEY_DATA: SurveyData = ${JSON.stringify(data, null, 2)};
`;
const target = new URL('../src/survey/items.ts', import.meta.url);
if (flag === '--write') {
  writeFileSync(target, text);
  console.log(`items.ts 씀: 화면 ${data.screens.length}개, 문항 ${data.items.length}개`);
} else {
  const same = readFileSync(target, 'utf8') === text;
  console.log(same ? 'items.ts가 items.json과 같습니다.' : 'items.ts가 items.json과 다릅니다. --write로 다시 만드세요.');
  process.exit(same ? 0 : 1);
}
