/**
 * 2판 설문의 규칙입니다. 화면(SurveyGate)과 서버(server/log-service.ts)가 함께 씁니다. 화면 코드(DOM)는 넣지 않습니다.
 *
 * - 문항과 화면 순서는 items.ts(R4 items.json)를 따릅니다.
 * - A/B 비교 순서는 응답자 칸(room.session.cell)을 따릅니다. 화면에는 '설명 1·2', '화면 1·2'로 보이고 저장은 A/B로 합니다.
 * - Kano 기능 순서는 세션 id로 섞습니다. 같은 사람은 새로 고쳐도 같은 순서이고, 서버도 같은 순서를 다시 계산합니다.
 */
import {legacyItems, studyItems} from './study.js';
import {SURVEY_DATA} from './items.js';
import type {AB, SurveyItem, SurveyScreenDef} from './types.js';

export type {AB, SurveyItem, SurveyScreenDef} from './types.js';

export const ITEMS: SurveyItem[] = [...studyItems, ...legacyItems, ...SURVEY_DATA.items];
export const ITEM_BY_ID: ReadonlyMap<string, SurveyItem> = new Map(ITEMS.map((item) => [item.id, item]));
export const ANSWER_KEYS = SURVEY_DATA.answerKeys;

export function itemOf(id: string): SurveyItem {
  const item = ITEM_BY_ID.get(id);
  if (!item) throw new Error(`없는 문항: ${id}`);
  return item;
}

/** 7점 문항 양 끝 글입니다. */
export function scaleEnds(type: string): [string, string] {
  const scale = SURVEY_DATA.scales[type] as Record<string, string> | undefined;
  return [scale?.['1'] ?? '', scale?.['7'] ?? ''];
}

/* ---------- 섞기 ---------- */

/** 글에서 32비트 수를 만듭니다(FNV-1a). */
export function hashText(text: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** 같은 씨앗이면 늘 같은 순서로 섞습니다(mulberry32 + Fisher-Yates). */
export function seededShuffle<T>(list: readonly T[], seed: number): T[] {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const KANO_SCREEN = screenDef('kano');
/** Kano 기능(짝 이름)입니다. 짧은 판은 항목별 공개 범위(K9) 하나입니다. */
export const KANO_PAIRS: string[] = [...new Set(KANO_SCREEN.items.map((id) => ITEM_BY_ID.get(id)?.pair).filter((p): p is string => Boolean(p)))];

/** 이 응답자의 Kano 기능 순서입니다. 예: K4,K1,K9,... */
export function kanoOrder(sid: string): string[] {
  return seededShuffle(KANO_PAIRS, hashText(`kano:${sid}`));
}

/* ---------- 칸(A/B 순서) ---------- */

export type SurveyOrder = {evFirst: AB; cnFirst: AB; rgFirst: AB; flLeft: AB};

const other = (side: AB): AB => (side === 'A' ? 'B' : 'A');

/**
 * analysis.py가 읽는 cb(1~4)입니다. EV는 cb 1·2가 A 먼저, CN은 cb 1·3이 A 먼저(items.json randomization).
 * C1의 칸 번호(cell.cb 0~3)와 숫자가 다르므로 실제 순서에서 다시 계산합니다.
 */
export function analysisCb(order: Pick<SurveyOrder, 'evFirst' | 'cnFirst'>): number {
  return (order.evFirst === 'B' ? 2 : 0) + (order.cnFirst === 'B' ? 1 : 0) + 1;
}

/** C1 대본 이름을 analysis.py 이름으로 바꿉니다(herd → against). */
export function analysisVote(vote: string | undefined): string {
  return vote === 'herd' ? 'against' : (vote ?? '');
}

/* ---------- 쪽(page) ---------- */

/** 비교 화면 한 장입니다. both는 두 장을 나란히(견주기). */
export type Stimulus = {compare: 'EV' | 'CN' | 'RG'; variant: AB; label: string} | {compare: 'EV' | 'CN'; both: [AB, AB]; labels: [string, string]};

export type Page = {
  /** 쪽 이름입니다. 로그와 진행 저장에 씁니다. 예: ev_1, noticed:N2, kano:K4 */
  id: string;
  screen: string;
  title: string;
  description?: string;
  items: string[];
  stimulus?: Stimulus;
  logEvent?: string;
  endIf?: Record<string, string>;
};

export type SurveyPlan = {
  /** 시연 전 */
  pre: Page[];
  /** 시연 중 단계 질문(SEQ1~5). 짧은 판은 비어 있고, 예약 신청 뒤 한 번 안내하고 넘어갑니다. */
  seq: string[];
  /** 시연 뒤, 찾기 질문 전 */
  post: Page[];
  /** 찾기 질문(짧은 판은 NAV2 하나), 앱 위 시트 */
  nav: string[];
  /** 찾기 질문 뒤 */
  final: Page[];
};

function screenDef(id: string): SurveyScreenDef {
  const screen = SURVEY_DATA.screens.find((s) => s.id === id);
  if (!screen) throw new Error(`없는 화면: ${id}`);
  return screen;
}

function page(screen: SurveyScreenDef, extra: Partial<Page> = {}): Page {
  return {
    id: screen.id,
    screen: screen.id,
    title: screen.title,
    description: screen.description,
    items: screen.items,
    logEvent: screen.log_event,
    endIf: screen.end_if,
    ...extra,
  };
}

const fill = (ids: string[], side: AB) => ids.map((id) => id.replace('{x}', side).replace('{y}', side));

/** 응답자 한 사람의 설문 순서를 만듭니다. */
export function buildPlan(order: SurveyOrder, sid: string): SurveyPlan {
  const pre: Page[] = [];
  const post: Page[] = [];
  const final: Page[] = [];
  let seq: string[] = [];
  let nav: string[] = [];
  let target = pre;
  const pairs: Record<'EV' | 'CN' | 'RG', [AB, AB]> = {
    EV: [order.evFirst, other(order.evFirst)],
    CN: [order.cnFirst, other(order.cnFirst)],
    RG: [order.rgFirst, other(order.rgFirst)],
  };
  const word = {EV: '설명', CN: '화면', RG: '화면'} as const;
  for (const screen of SURVEY_DATA.screens) {
    const compare = screen.block as 'EV' | 'CN' | 'RG';
    if (screen.id === 'demo') {
      seq = screen.items;
      target = post;
      continue;
    }
    if (screen.id === 'nav') {
      nav = screen.items;
      target = final;
      continue;
    }
    if (/^(ev|cn|rg)_[12]$/.test(screen.id)) {
      const n = Number(screen.id.at(-1)) as 1 | 2;
      const side = pairs[compare][n - 1];
      const items = screen.items.map((id) => (id.includes('{x}') ? fill([id], pairs[compare][0])[0] : id.includes('{y}') ? fill([id], pairs[compare][1])[0] : id));
      target.push(page(screen, {items, stimulus: {compare, variant: side, label: `${word[compare]} ${n}`}}));
      continue;
    }
    if (screen.id === 'ev_pref' || screen.id === 'cn_pref') {
      const c = compare as 'EV' | 'CN';
      target.push(page(screen, {stimulus: {compare: c, both: pairs[c], labels: [`${word[c]} 1`, `${word[c]} 2`]}}));
      continue;
    }
    if (screen.id === 'noticed') {
      for (const id of screen.items) target.push(page(screen, {id: `noticed:${id}`, items: [id]}));
      continue;
    }
    if (screen.id === 'kano') {
      for (const pair of kanoOrder(sid)) target.push(page(screen, {id: `kano:${pair}`, items: [`${pair}f`, `${pair}d`]}));
      if (ITEM_BY_ID.has('K_TOP')) target.push(page(screen, {id: 'kano:K_TOP', items: ['K_TOP']}));
      continue;
    }
    target.push(page(screen));
  }
  return {pre, seq, post, nav, final};
}

/** 쪽 목록 전체(시연과 찾기 질문은 표시만)입니다. 진행 저장과 진행자 화면에 씁니다. */
export function allPages(plan: SurveyPlan): Page[] {
  return [...plan.pre, ...plan.post, ...plan.final];
}

/* ---------- 비교 문항의 보이는 글과 저장 값 ---------- */

/** 화면에 보일 선택지입니다. 견주기 문항은 '설명 1·2'처럼, FL은 왼쪽·오른쪽 순서를 바꿉니다. */
export function displayOptions(item: SurveyItem, order: SurveyOrder): string[] {
  if (item.id === 'EV_PREF' || item.id === 'CN_PREF') return (item.ab?.display as string[]) ?? item.options ?? [];
  if (item.id === 'FL_PREF') return order.flLeft === 'A' ? (item.options ?? []) : [...(item.options ?? [])].reverse();
  return item.options ?? [];
}

/** 화면에서 고른 글을 저장 값으로 바꿉니다. */
export function storeValue(item: SurveyItem, shown: string, order: SurveyOrder): string {
  if (item.id === 'EV_PREF' || item.id === 'CN_PREF') {
    const display = (item.ab?.display as string[]) ?? [];
    const options = item.options ?? [];
    const first = item.id === 'EV_PREF' ? order.evFirst : order.cnFirst;
    const index = display.indexOf(shown);
    if (index === 1) return options[1];
    const side = index === 0 ? first : other(first);
    return options[side === 'A' ? 0 : 2];
  }
  if (item.id === 'FL_PREF') {
    const index = (item.options ?? []).indexOf(shown);
    return index < 0 ? shown : String(index - 2);
  }
  return shown;
}

/** 저장 값을 화면 글로 되돌립니다(다시 열었을 때 고른 것 표시). */
export function shownValue(item: SurveyItem, stored: string, order: SurveyOrder): string {
  if (item.id === 'EV_PREF' || item.id === 'CN_PREF') {
    const display = (item.ab?.display as string[]) ?? [];
    const options = item.options ?? [];
    const first = item.id === 'EV_PREF' ? order.evFirst : order.cnFirst;
    const index = options.indexOf(stored);
    if (index === 1) return display[1];
    if (index < 0) return '';
    const side: AB = index === 0 ? 'A' : 'B';
    return display[side === first ? 0 : 2];
  }
  if (item.id === 'FL_PREF') {
    const n = Number(stored);
    return Number.isInteger(n) && n >= -2 && n <= 2 ? (item.options ?? [])[n + 2] : stored;
  }
  return stored;
}

/** FL 문항 글을 질문과 A·B 설명으로 나눕니다. 왼쪽(먼저 보일) 것이 앞입니다. */
export function flParts(item: SurveyItem, order: SurveyOrder): {question: string; sides: {side: AB; text: string}[]} {
  const match = /^(.*?)\s*\[A\]\s*(.*?)\s*\[B\]\s*(.*)$/.exec(item.ko);
  if (!match) return {question: item.ko, sides: []};
  const sides = [
    {side: 'A' as const, text: match[2]},
    {side: 'B' as const, text: match[3]},
  ];
  return {question: match[1], sides: order.flLeft === 'A' ? sides : sides.reverse()};
}

/* ---------- 답 확인 ---------- */

export const NAV_RESULTS = ['correct', 'quit', 'skip', 'timeout'] as const;
export const MULTI_SEPARATOR = ';';
export const OPEN_MAX = 1000;

/** 저장해도 되는 답인지 봅니다(서버). */
export function isValidAnswer(item: SurveyItem, value: string): boolean {
  switch (item.type) {
    case 'likert5':
      return /^[1-5]$/.test(value);
    case 'likert7':
    case 'trust7':
    case 'seq7':
      return /^[1-7]$/.test(value);
    case 'single':
    case 'consent':
    case 'kano':
      if (item.id === 'FL_PREF') return /^(-?[12]|0)$/.test(value) || (item.options ?? []).includes(value);
      return (item.options ?? []).includes(value);
    case 'multi': {
      const parts = value.split(MULTI_SEPARATOR);
      return parts.length > 0 && new Set(parts).size === parts.length && parts.every((part) => (item.options ?? []).includes(part));
    }
    case 'open':
      return value.length <= OPEN_MAX && (!item.required || value.trim().length > 0);
    case 'nav':
      return (NAV_RESULTS as readonly string[]).includes(value);
    case 'info':
      return false;
  }
}

/** 응답 CSV의 문항 열 순서입니다(안내 문항은 뺌). */
export const ANSWER_COLUMNS: string[] = ITEMS.filter((item) => item.type !== 'info').map((item) => item.id);

/** 참여 조건에 맞지 않아 설문을 끝내는지 봅니다. */
export function endsSurvey(page: Page, answers: Record<string, string>): boolean {
  return Object.entries(page.endIf ?? {}).some(([id, value]) => answers[id] === value);
}

/* ---------- 앱 기록 이름을 설문 이름으로 ---------- */

/** 조건 항목 이름(N3 선택지와 같음)입니다. */
export const CONDITION_LABELS: Record<string, string> = {
  start: '출발지',
  transport: '이동 수단',
  budget: '예산',
  foods: '먹고 싶은 것',
  avoid: '빼고 싶은 것',
};

/** 서비스 이름(CN 선택지와 같음)입니다. */
export const SERVICE_LABELS: Record<string, string> = {
  calendar: '캘린더',
  contacts: '주소록',
  reservation: '예약',
  pay: '페이',
  blog: '블로그',
  cafe: '카페',
};
