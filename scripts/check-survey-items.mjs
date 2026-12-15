/**
 * 설문 문항(src/survey/items.ts)을 R4의 items.json에서 만들거나, 둘이 같은지 확인합니다.
 *
 * - node scripts/check-survey-items.mjs <items.json> --write : items.ts를 새로 씁니다.
 * - node scripts/check-survey-items.mjs <items.json>         : items.ts가 items.json과 같은지만 봅니다.
 *
 * items.json은 저장소 밖(공유 폴더 survey/v2/items.json)에 있어서 경로를 받습니다. 앱은 items.ts만 읽습니다.
 * 화면에 필요한 칸만 옮깁니다(가설·분석 메모·영문은 빼고, 코드북을 만들 때 쓰는 short·role은 남김).
 *
 * 짧은 판(SHORT): items.json 91문항 가운데 핵심만 남깁니다(견님 결정 8 "짧은 판", 12 "Kano 1쌍").
 * 응답 시간 목표는 5분 안쪽(시연 빼고)입니다. 뺀 문항과 이유는 공유 폴더 place-agent/v2/dev/LOG-SPEC.md의 "짧은 판" 절에 있습니다.
 * items.json은 고치지 않고, 여기서 화면과 문항을 골라 items.ts에 넣습니다.
 */
import {readFileSync, writeFileSync} from 'node:fs';

const [source, flag] = process.argv.slice(2);
if (!source) {
  console.error('items.json 경로를 주세요.');
  process.exit(2);
}
const raw = JSON.parse(readFileSync(source, 'utf8'));
const ITEM_KEYS = ['id', 'block', 'type', 'ko', 'options', 'required', 'button', 'ab', 'trigger', 'target_events', 'timeout_ms', 'show_if', 'pair', 'side', 'feature', 'short', 'role'];
const SCREEN_KEYS = ['id', 'block', 'title', 'description', 'items', 'end_if', 'log_event', 'label', 'shuffle', 'display'];
/** 남길 화면과 그 화면의 문항입니다. 여기에 없는 화면은 뺍니다(demo는 SEQ 없이 자리만 남김). */
const SHORT_SCREENS = {
  start: ['S1', 'S2'],
  consent: ['S3'],
  scenario: ['SCN1'],
  pre: ['PRE6'],
  ev_1: ['EV_{x}1'],
  ev_2: ['EV_{y}1'],
  cn_1: ['CN_{x}_SEL'],
  cn_2: ['CN_{y}_SEL'],
  rg_1: ['RG_{x}1'],
  rg_2: ['RG_{y}1'],
  demo: [],
  post_a: ['A1', 'A2', 'B1', 'F8'],
  nav: ['NAV2'],
  kano: ['K9f', 'K9d'],
  open: ['O5', 'O4'],
  end: ['END1'],
};
/** 짧은 판에 맞게 바꾼 글입니다(걸리는 시간, 첫 화면 안내, 하나로 합친 화면 제목). */
const SHORT_TIME = '11~15분';
const SHORT_SCREEN_TEXT = {
  start: {description: `플레이스 에이전트 수업 프로젝트 설문이에요. 시연까지 ${SHORT_TIME} 걸려요.`},
  post_a: {title: '써 보니 어땠나요'},
};
const SHORT_ITEM_TEXT = (item) => (item.id === 'S3' || item.id === 'SCN1' ? {ko: item.ko.replace('21~25분', SHORT_TIME)} : {});

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
const data = {
  version: raw.version,
  scales: raw.scales,
  answerKeys: raw.answer_keys, // 아래에서 짧은 판 문항만 남김
  screens: raw.screens
    .filter((s) => s.id in SHORT_SCREENS)
    .map((s) => pick({...s, ...SHORT_SCREEN_TEXT[s.id], items: SHORT_SCREENS[s.id]}, SCREEN_KEYS)),
  items: [],
};
const keepIds = new Set(Object.values(SHORT_SCREENS).flat().flatMap((id) => (id.includes('{') ? [id.replace(/\{[xy]\}/, 'A'), id.replace(/\{[xy]\}/, 'B')] : [id])));
data.items = raw.items.filter((i) => keepIds.has(i.id)).map((i) => pick({...i, ...SHORT_ITEM_TEXT(i)}, ITEM_KEYS));
const found = new Set(data.items.map((i) => i.id));
data.answerKeys = Object.fromEntries(Object.entries(raw.answer_keys).filter(([id]) => found.has(id)));
const lost = [...keepIds].filter((id) => !found.has(id));
const lostScreens = Object.keys(SHORT_SCREENS).filter((id) => !data.screens.some((s) => s.id === id));
if (lost.length || lostScreens.length) {
  console.error(`items.json에 없는 짧은 판 문항·화면: ${[...lost, ...lostScreens].join(', ')}`);
  process.exit(1);
}
const text = `/**
 * 2판 짧은 설문(짧은 판) 문항입니다. 손으로 고치지 않습니다.
 * 원본: 공유 폴더 survey/v2/items.json (R4). 다시 만들기: node scripts/check-survey-items.mjs <items.json> --write
 */
import type {SurveyData} from './types.js';

export const SURVEY_DATA: SurveyData = ${JSON.stringify(data, null, 2)};
`;
const target = new URL('../src/survey/items.ts', import.meta.url);
if (flag === '--write') {
  writeFileSync(target, text);
  console.log(`items.ts 씀(짧은 판): 화면 ${data.screens.length}개, 문항 ${data.items.length}개`);
} else {
  const same = readFileSync(target, 'utf8') === text;
  console.log(same ? 'items.ts가 items.json과 같습니다.' : 'items.ts가 items.json과 다릅니다. --write로 다시 만드세요.');
  process.exit(same ? 0 : 1);
}
