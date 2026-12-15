/**
 * 대화창에 쓴 글의 뜻(의도)입니다.
 *
 * 서버(server/chat-service.ts)가 GPT에게 한 번 물어 의도를 고르고, 키가 없거나 늦거나 틀리면 아래 규칙(classify)으로 고릅니다.
 * 의도가 '질문(ask)'이면 GPT가 글로 답하고, 나머지는 reducer.ts가 정해진 말과 카드로 처리합니다.
 * 친구에게 전하기(relay)는 확인 없이 바로 보냅니다(2026-12-15 사용자 결정).
 */
import {z} from 'zod';
import {AVOID_OPTIONS, BUDGET_OPTIONS, FOOD_OPTIONS, type FriendId} from '../people.js';
import {HUBS, HUB_IDS, type HubId} from './travel.js';
import {CHAT_BUTTON_IDS, isChatButtonId, type ChatButtonId} from './chatButtons.js';

export const INTENT_KINDS = ['press', 'otherRegion', 'exclude', 'more', 'editConditions', 'relay', 'booking', 'ask', 'unclear'] as const;
export type IntentKind = (typeof INTENT_KINDS)[number];

export type ConditionPatch = {budget?: string; foods?: string[]; avoid?: string[]; transport?: 'transit' | 'car'};

export type Intent =
  /**
   * 카드 버튼이 하는 일을 글로 말했을 때입니다(예: 지역 카드에서 '사당으로 할게'). 버튼을 누른 것과 같은 일을 합니다(2026-12-16 사용자 요청).
   * 투표와 최종 장소는 name(가게 이름 일부)이나 ranks(후보 순서, 1부터)로 가게를 고릅니다.
   */
  | {kind: 'press'; button: ChatButtonId; name?: string; ranks?: number[]}
  | {kind: 'otherRegion'; hub?: HubId}
  /** rank는 지금 보이는 목록의 순위(1부터), name은 가게 이름 일부입니다. 둘 다 없으면 마지막 후보입니다. */
  | {kind: 'exclude'; rank?: number; name?: string}
  | {kind: 'more'}
  | {kind: 'editConditions'; patch: ConditionPatch}
  | {kind: 'relay'; to: FriendId | 'all'; message: string}
  | {kind: 'booking'; date?: string; time?: string; people?: number}
  | {kind: 'ask'}
  | {kind: 'unclear'};

/** GPT 구조화 답의 형식입니다. 값은 모두 선택이고, 서버가 Intent로 바꿉니다(fromModel). */
export const modelIntentSchema = z.object({
  intent: z.enum(INTENT_KINDS),
  button: z.enum(CHAT_BUTTON_IDS).nullable().optional(),
  ranks: z.array(z.number().int().min(1).max(20)).max(10).nullable().optional(),
  hub: z.enum(HUB_IDS).nullable().optional(),
  rank: z.number().int().min(1).max(20).nullable().optional(),
  placeName: z.string().max(40).nullable().optional(),
  budget: z.enum(BUDGET_OPTIONS).nullable().optional(),
  foods: z.array(z.enum(FOOD_OPTIONS)).max(10).nullable().optional(),
  avoid: z.array(z.enum(AVOID_OPTIONS)).max(10).nullable().optional(),
  transport: z.enum(['transit', 'car']).nullable().optional(),
  to: z.enum(['minji', 'seoyeon', 'all']).nullable().optional(),
  message: z.string().max(300).nullable().optional(),
  date: z.string().max(20).nullable().optional(),
  time: z.string().max(20).nullable().optional(),
  people: z.number().int().min(1).max(20).nullable().optional(),
});
export type ModelIntent = z.infer<typeof modelIntentSchema>;

export function fromModel(m: ModelIntent, text: string): Intent {
  switch (m.intent) {
    case 'press':
      if (!isChatButtonId(m.button)) return classify(text);
      return {kind: 'press', button: m.button, ...(m.placeName ? {name: m.placeName} : {}), ...(m.ranks?.length ? {ranks: m.ranks} : {})};
    case 'otherRegion':
      return {kind: 'otherRegion', ...(m.hub ? {hub: m.hub} : {})};
    case 'exclude':
      return {kind: 'exclude', ...(m.rank ? {rank: m.rank} : {}), ...(m.placeName ? {name: m.placeName} : {})};
    case 'more':
      return {kind: 'more'};
    case 'editConditions': {
      const patch: ConditionPatch = {};
      if (m.budget) patch.budget = m.budget;
      if (m.foods?.length) patch.foods = m.foods;
      if (m.avoid) patch.avoid = m.avoid;
      if (m.transport) patch.transport = m.transport;
      return Object.keys(patch).length ? {kind: 'editConditions', patch} : classify(text);
    }
    case 'relay': {
      const message = m.message?.trim() || relayMessage(text);
      return message ? {kind: 'relay', to: m.to ?? 'all', message} : {kind: 'unclear'};
    }
    case 'booking':
      return {kind: 'booking', ...(m.date ? {date: m.date} : {}), ...(m.time ? {time: m.time} : {}), ...(m.people ? {people: m.people} : {})};
    case 'ask':
      return {kind: 'ask'};
    case 'unclear':
      return {kind: 'unclear'};
  }
}

/* ---------- 규칙으로 고르기(GPT가 없을 때) ---------- */

const FRIEND_WORD: Record<FriendId, RegExp> = {minji: /민지/, seoyeon: /서연/};

/* 한글 음절을 초성·중성·종성으로 나누고 합칩니다. 전할 말을 높임말로 바꿀 때만 씁니다. */
const HANGUL_BASE = 0xac00;
function split(ch: string): [number, number, number] | undefined {
  const code = ch.charCodeAt(0) - HANGUL_BASE;
  if (code < 0 || code > 11171) return undefined;
  return [Math.floor(code / 588), Math.floor((code % 588) / 28), code % 28];
}
function join(lead: number, vowel: number, tail = 0): string {
  return String.fromCharCode(HANGUL_BASE + lead * 588 + vowel * 28 + tail);
}
// 중성 번호: ㅏ0 ㅐ1 ㅓ4 ㅔ5 ㅕ6 ㅗ8 ㅘ9 ㅜ13 ㅝ14 ㅡ18 ㅣ20
const TAIL_N = 4;
const B_IRREGULAR = /(고맙|반갑|춥|덥|어렵|쉽|가깝|무섭|즐겁|아쉽|귀엽|부럽|싱겁|가볍|무겁|새롭)$/u;

/** 동사·형용사 줄기에 '-아요/-어요'를 붙입니다. 예: 늦 → 늦어요, 괜찮 → 괜찮아요, 가 → 가요, 오 → 와요, 하 → 해요. */
function politeOf(stem: string): string {
  const last = stem.slice(-1);
  const head = stem.slice(0, -1);
  const parts = split(last);
  if (!parts) return `${stem}요`;
  const [lead, vowel, tail] = parts;
  if (last === '하') return `${head}해요`;
  // ㅂ 불규칙 형용사: 고맙 → 고마워요, 반갑 → 반가워요
  if (tail === 17 && B_IRREGULAR.test(stem)) return `${head}${join(lead, vowel)}워요`;
  if (tail !== 0) return `${stem}${vowel === 0 || vowel === 8 ? '아요' : '어요'}`;
  if (vowel === 0 || vowel === 4 || vowel === 1 || vowel === 5 || vowel === 6) return `${stem}요`;
  if (vowel === 8) return `${head}${join(lead, 9)}요`;
  if (vowel === 13) return `${head}${join(lead, 14)}요`;
  if (vowel === 20) return `${head}${join(lead, 6)}요`;
  if (vowel === 18) return `${head}${join(lead, 4)}요`;
  return `${stem}어요`;
}

/**
 * 간접으로 옮긴 말('늦는다고', '간다고', '준비 중이라고', '언제 오냐고')을 친구에게 바로 하는 높임말로 바꿉니다.
 * 바꿀 수 없는 꼴이면 받은 말을 그대로 둡니다(말을 자르지 않습니다).
 */
export function toDirect(clause: string): string {
  const text = clause.trim();
  const question = /(느?냐|니)고$/.test(text);
  const end = question ? '?' : '';
  // 명사 + (이)라고: '준비 중이라고' → '준비 중이에요', '친구라고' → '친구예요'
  const noun = text.match(/^(.*?)(이)?라고$/u);
  if (noun && !/(한|간|온|는)다?$/.test(noun[1])) {
    const body = noun[1];
    if (noun[2]) return `${body}이에요${end}`;
    const parts = split(body.slice(-1));
    return `${body}${parts && parts[2] !== 0 ? '이에요' : '예요'}${end}`;
  }
  // 동사 '-는다고'·'-ㄴ다고', 형용사·과거 '-다고', 권유 '-자고', 물음 '-(느)냐고'·'-니고'
  const m = text.match(/^(.*?)(는다고|다고|자고|느냐고|냐고|니고)$/u);
  if (!m) return text;
  let stem = m[1];
  if (m[2] === '다고' || m[2] === '냐고' || m[2] === '니고') {
    // '간다고'처럼 줄기 끝 글자에 받침 ㄴ이 붙은 동사는 ㄴ을 뗍니다. 형용사('괜찮다고')와 과거('늦었다고')는 그대로입니다.
    const last = stem.slice(-1);
    const parts = split(last);
    if (m[2] === '다고' && parts && parts[2] === TAIL_N && !/(았|었|였|겠)$/.test(stem)) stem = stem.slice(0, -1) + join(parts[0], parts[1]);
  }
  if (!stem) return text;
  return `${politeOf(stem)}${end}`;
}

/** '민지한테 10분 늦는다고 전해 줘' → '10분 늦어요'. 따옴표 안의 말은 그대로 씁니다. */
function relayMessage(text: string): string {
  const quoted = text.match(/["'“”‘’「」](.+?)["'“”‘’「」]/);
  if (quoted) return quoted[1].trim();
  const clause = text
    .replace(/(민지|서연)(\s*(님|이|씨))?\s*(한테|에게|께|이랑|랑)?/g, '')
    .replace(/(다들|모두|친구들?)(\s*(한테|에게))?/g, '')
    .replace(/\s*(전해|말해|알려|보내|물어|얘기해)\s*(줘|주세요|줄래|줄래요|봐|봐줘|봐\s*줘|봐\s*주세요)?[.!?\s]*$/u, '')
    .trim();
  return toDirect(clause);
}

function numberWord(s: string): number | undefined {
  const map: Record<string, number> = {한: 1, 두: 2, 세: 3, 네: 4, 다섯: 5, 여섯: 6, 첫: 1, 둘: 2, 셋: 3, 넷: 4};
  if (/^\d+$/.test(s)) return Number(s);
  return map[s];
}

/** 예약 글에서 날짜, 시간, 인원을 뽑습니다(BOOKING-SPEC §7). 없는 값은 비워 둡니다. */
export function bookingSlots(text: string): {date?: string; time?: string; people?: number} {
  const out: {date?: string; time?: string; people?: number} = {};
  const people = text.match(/(\d+|한|두|세|네|다섯|여섯)\s*(명|분|인)/);
  if (people) out.people = numberWord(people[1]);
  const time = text.match(/(오전|오후|저녁|밤)?\s*(\d{1,2})\s*시(\s*(\d{1,2})\s*분|\s*반)?/);
  if (time) {
    let hour = Number(time[2]);
    const ampm = time[1] === '오전' ? '오전' : '오후';
    if (hour > 12) hour -= 12;
    const minute = time[3]?.includes('반') ? '30' : (time[4] ?? '00').padStart(2, '0');
    out.time = `${ampm} ${hour}:${minute}`;
  }
  const date = text.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일/);
  if (date) out.date = `${date[1]}월 ${date[2]}일`;
  return out;
}

export function classify(raw: string): Intent {
  const text = raw.trim();
  if (!text) return {kind: 'unclear'};

  // 친구에게 전하기: '전해', '말해 줘', '알려 줘' + 친구 이름 또는 '다들'
  if (/(전해|말해|알려|물어봐|얘기해)/.test(text) && /(민지|서연|다들|모두|친구)/.test(text)) {
    const to = (Object.keys(FRIEND_WORD) as FriendId[]).filter((id) => FRIEND_WORD[id].test(text));
    const message = relayMessage(text);
    if (message) return {kind: 'relay', to: to.length === 1 ? to[0] : 'all', message};
  }

  // 예약
  if (/예약/.test(text) || (/(바꿔|변경)/.test(text) && /(\d+\s*명|\d+\s*시|월\s*\d+\s*일)/.test(text))) {
    return {kind: 'booking', ...bookingSlots(text)};
  }

  // 다른 지역
  const hub = HUB_IDS.find((id) => text.includes(HUBS[id].area));
  if (/(다른\s*(지역|동네|곳으로))|다른\s*데(?!\s*더)|말고.*(지역|동네|데)|지역.*(바꿔|바꾸)/.test(text) || (hub && /(으로|로)\s*(바꿔|가자|하자|해\s*줘|할게|정할게|정하자|갈게)|에서\s*보자/.test(text))) {
    return {kind: 'otherRegion', ...(hub ? {hub} : {})};
  }

  // 빼기
  if (/빼|뺄|제외|지워|삭제|없애/.test(text) && !/(빼고\s*싶은|빼고\s*먹)/.test(text)) {
    const rank = text.match(/(\d+|첫|두|세|네)\s*(번째|순위|등)/);
    const name = text.match(/([가-힣A-Za-z]{2,})\s*(은|는|이|가|을|를)?\s*(빼|제외|지워)/);
    const generic = new Set(['후보', '거기', '이거', '그거', '저거', '그곳', '여기']);
    return {
      kind: 'exclude',
      ...(rank ? {rank: numberWord(rank[1])} : {}),
      ...(name && !generic.has(name[1]) ? {name: name[1]} : {}),
    };
  }

  // 더 보기
  if (/(더|추가|다른)\s*(보여|보고|후보|찾아|추천|있)|후보.*(더|추가)|더\s*없/.test(text)) return {kind: 'more'};

  // 조건 고치기
  const patch: ConditionPatch = {};
  if (/예산|만\s*원|만원/.test(text)) {
    const m = text.match(/(\d)\s*~\s*(\d)\s*만/);
    const pick = m ? BUDGET_OPTIONS.find((b) => b.startsWith(`${m[1]}~${m[2]}`)) : undefined;
    if (pick) patch.budget = pick;
    else if (/상관\s*없/.test(text)) patch.budget = '상관없어요';
  }
  if (/(먹고\s*싶|땡겨|당겨|로\s*하자|좋겠)/.test(text)) {
    const foods = FOOD_OPTIONS.filter((f) => text.includes(f));
    if (foods.length) patch.foods = foods;
  }
  if (/(싫|빼고\s*싶|못\s*먹|피하|안\s*먹)/.test(text)) {
    const avoid = AVOID_OPTIONS.filter((a) => text.includes(a.replace(' 음식', '')));
    if (/회|날것|생선회/.test(text) && !avoid.includes('날것')) avoid.push('날것');
    if (avoid.length) patch.avoid = avoid;
  }
  if (/차\s*(로|타고|가져)|운전/.test(text)) patch.transport = 'car';
  else if (/(지하철|버스|대중교통)\s*(로|타고)/.test(text)) patch.transport = 'transit';
  if (Object.keys(patch).length) return {kind: 'editConditions', patch};

  // 질문
  if (/[?？]|(어때|얼마|몇|어디|언제|왜|뭐|무엇|알려\s*줘|궁금|있어\s*$|돼\s*$|되나|될까|할까)/.test(text)) return {kind: 'ask'};
  return {kind: 'unclear'};
}

/** GPT에게 의도를 물을 때 쓰는 설명입니다(서버 프롬프트). */
export const INTENT_GUIDE = `
의도(intent)를 하나 고르세요.
- press: 아래 '지금 누를 수 있는 버튼' 중 하나가 하는 일을 하겠다고 분명히 말했다(예: 지역 카드에서 "사당으로 할게", "거기로 정하자", 후보에서 "2번에 투표할게", "자매수산으로 정할게", 예약 확인에서 "이대로 예약해 줘"). button에 그 버튼의 id를 쓴다. 투표(vote)와 최종 장소(chooseFinal)는 placeName(가게 이름 일부)이나 ranks(후보 순서 숫자)를 채운다. 버튼을 누르라고 안내하지 말고 press를 고른다. 묻는 말("사당으로 할까?")은 press가 아니다.
- otherRegion: 만날 지역을 바꾸고 싶다(예: "사당 말고", "교대로 바꿔"). hub는 sadang, gyodae, gangnam, isu, seoul, jongno3 중 하나(말했으면).
- exclude: 후보 가게를 빼 달라(예: "2번째 빼 줘", "자매수산 빼"). rank는 순위, placeName은 가게 이름 일부.
- more: 후보를 더 보고 싶다(예: "다른 데 더 없어?").
- editConditions: 내 조건을 바꾼다. budget(예산 선택지), foods(먹고 싶은 것), avoid(빼고 싶은 것), transport(transit, car). 바꾸는 항목만 채운다.
- relay: 친구에게 말을 전해 달라(예: "민지한테 10분 늦는다고 전해 줘"). to는 minji, seoyeon, all. message는 전할 말만(존댓말 한 문장).
- booking: 예약하거나 예약 날짜·시간·인원을 바꾼다. date(예: 12월 19일), time(예: 오후 7:00), people(숫자).
- ask: 질문이나 설명 요청. 이때만 text에 답을 씁니다.
- unclear: 무엇을 원하는지 알 수 없다.
`.trim();
