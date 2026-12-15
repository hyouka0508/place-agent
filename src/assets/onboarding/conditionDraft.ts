/** 채팅에서 고르는 중인 조건입니다. 확인 시트와 대화 카드가 같은 초안을 사용합니다. */
import {
  AVOID_OPTIONS,
  FOOD_OPTIONS,
  BUDGET_OPTIONS,
  TRANSPORT_LABEL,
  prefillConditions,
  type ConditionKey,
  type Conditions,
  type Transport,
} from '../../shared/people';
import {HOST_ORIGINS, ORIGINS, type OriginId} from '../../shared/v2/travel';

/** 고르는 중인 조건입니다. 출발지, 이동수단, 예산은 골라야 보낼 수 있습니다. */
export type ConditionDraft = {
  start: OriginId | null;
  transport: Transport | null;
  budget: string | null;
  foods: string[];
  avoid: string[];
  hidden: ConditionKey[];
  /** 연결한 서비스 기록으로 처음에 채운 칸입니다. */
  from: ConditionKey[];
  /** 채운 뒤 응답자가 바꾼 칸입니다. 출처 칩 대신 '직접 고름'을 보여 줍니다. */
  edited: ConditionKey[];
};

/** 친구에게 숨길 수 있는 칸입니다. 출발지와 이동수단은 중간 지점과 이동 시간을 함께 보느라 늘 보입니다. */
export const HIDEABLE_CONDITIONS: readonly ConditionKey[] = ['budget', 'foods', 'avoid'];
/** 보내려면 꼭 골라야 하는 칸입니다. */
export const REQUIRED_CONDITIONS: readonly ConditionKey[] = ['start', 'transport', 'budget'];

/** 연결한 서비스로 칸을 채운 처음 상태입니다. 이미 보낸 조건이 있으면 그 값으로 시작합니다. */
export function draftFromServices(services: readonly string[], saved?: Conditions): ConditionDraft {
  if (saved) return {...saved, foods: [...saved.foods], avoid: [...saved.avoid], hidden: [...saved.hidden], from: [], edited: []};
  const filled = prefillConditions(services);
  return {
    start: filled.start ?? null,
    transport: filled.transport ?? null,
    budget: filled.budget ?? null,
    foods: filled.foods ?? [],
    avoid: filled.avoid ?? [],
    hidden: [],
    from: filled.from,
    edited: [],
  };
}

export function missingConditions(draft: ConditionDraft): ConditionKey[] {
  return REQUIRED_CONDITIONS.filter((key) => draft[key] === null);
}

/** 보낼 수 있는 조건입니다. 꼭 고를 칸이 비어 있으면 null입니다. */
export function draftToConditions(draft: ConditionDraft): Conditions | null {
  if (!draft.start || !draft.transport || !draft.budget) return null;
  return {start: draft.start, transport: draft.transport, budget: draft.budget, foods: draft.foods, avoid: draft.avoid, hidden: draft.hidden};
}

/** 한 칸의 값을 글로 씁니다. 확인 시트와 로그에 씁니다. */
export function conditionText(key: ConditionKey, draft: ConditionDraft): string {
  switch (key) {
    case 'start':
      return draft.start ? ORIGINS[draft.start].name : '아직 안 골랐어요';
    case 'transport':
      return draft.transport ? TRANSPORT_LABEL[draft.transport] : '아직 안 골랐어요';
    case 'budget':
      return draft.budget ? (draft.budget === '상관없어요' ? '상관없어요' : `1인 ${draft.budget}`) : '아직 안 골랐어요';
    case 'foods':
      return draft.foods.length > 0 ? draft.foods.join(', ') : '상관없어요';
    case 'avoid':
      return draft.avoid.length > 0 ? draft.avoid.join(', ') : '없어요';
  }
}

/** 한 칸을 바꾼 새 초안입니다. 채워 둔 칸을 바꾸면 '직접 고름'으로 적습니다. */
export function changeDraft(draft: ConditionDraft, key: ConditionKey, patch: Partial<ConditionDraft>): ConditionDraft {
  const edited = draft.from.includes(key) && !draft.edited.includes(key) ? [...draft.edited, key] : draft.edited;
  return {...draft, ...patch, edited};
}

export function toggleHidden(draft: ConditionDraft, key: ConditionKey): ConditionDraft {
  const hidden = draft.hidden.includes(key) ? draft.hidden.filter((item) => item !== key) : [...draft.hidden, key];
  return {...draft, hidden};
}

/** 채팅 초안만 고친다. 확인하기 전에는 일부만 해석한 조건을 서버로 제출하지 않는다. */
export function draftFromMessage(draft: ConditionDraft, text: string): ConditionDraft {
  let next = draft;
  const set = (key: ConditionKey, patch: Partial<ConditionDraft>) => {
    next = changeDraft(next, key, patch);
  };
  const start = HOST_ORIGINS.find((id) => text.includes(ORIGINS[id].name.replace(/역$/, ''))) ?? (text.includes('홍대') ? 'hongdae' : null);
  if (start) set('start', {start});
  if (/지하철|대중교통|버스|전철/.test(text)) set('transport', {transport: 'transit'});
  else if (/자동차|자가용|운전|차로|차\s*타/.test(text)) set('transport', {transport: 'car'});
  const amount = text.match(/(?:([1-3])\s*[~-]\s*)?([1-5])\s*만/);
  if (amount) {
    const range = amount[1]
      ? BUDGET_OPTIONS.find((b) => b === amount[1] + '~' + amount[2] + '만원')
      : BUDGET_OPTIONS[Number(amount[2]) <= 1 ? 0 : Number(amount[2]) <= 3 ? 1 : 2];
    if (range) set('budget', {budget: range});
  } else if (/예산.{0,4}상관\s*없/.test(text)) set('budget', {budget: '상관없어요'});

  const foods: string[] = [];
  const avoid: string[] = [];
  for (const part of text.split(/[,，.\n]|(?:빼고|말고|제외하고|싫고|못 먹고)\s*/g).filter(Boolean)) {
    const at = text.indexOf(part) + part.length;
    const negative = /싫|못\s*먹|안\s*먹|피하고|빼|제외|알레르기|말고/.test(part + text.slice(at, at + 3));
    const foodWords = FOOD_OPTIONS.filter((f) =>
      f === '회' ? /(?:^|\s|생선)회(?![의사])/.test(part) : f === '면' ? /(?:^|\s|냉|라)면(?:요리|이|을|$|\s)/.test(part) : part.includes(f),
    );
    if (negative) {
      for (const option of AVOID_OPTIONS) if (part.includes(option.split(' ')[0])) avoid.push(option);
      if (foodWords.includes('회')) avoid.push('날것');
    } else foods.push(...foodWords);
  }
  if (/조용한|조용히/.test(text)) avoid.push('시끄러운 곳');
  if (/주차\s*(가능|되는|필요)/.test(text)) avoid.push('주차 불가');
  // 빼고 싶은 것은 말한 만큼 더하고, '~만 빼 줘'일 때만 바꿉니다. 먹고 싶은 것은 '~도 먹고 싶어'일 때만 더합니다.
  // 전에는 늘 바꿔서 '매운 음식도 빼 줘'가 원래 있던 '날것'을 지웠습니다(2026-12-16 검수).
  const also = /도\s*(?:빼|먹|좋|싫|넣|괜찮|추가|당기|땡기)|추가/.test(text);
  const only = /만\s*(?:빼|먹|좋|싫|넣)/.test(text);
  if (foods.length) set('foods', {foods: [...new Set(also && !only ? [...next.foods, ...foods] : foods)]});
  if (avoid.length) set('avoid', {avoid: [...new Set(only ? avoid : [...next.avoid, ...avoid])]});
  if (/아무거나|음식.{0,4}상관\s*없/.test(text)) set('foods', {foods: []});
  if (/빼고 싶은.{0,4}없|못 먹는.{0,4}없/.test(text)) set('avoid', {avoid: []});
  return next;
}
