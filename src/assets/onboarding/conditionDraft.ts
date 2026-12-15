/**
 * 2판 조건 입력의 초안(고르는 중인 값)을 다루는 함수입니다. 조건 화면(src/pages/Onboarding.tsx)과
 * 조건 부품(src/components/onboarding.tsx의 ConditionForm, ConditionPreview)이 함께 쓰고, 대화의 조건 카드(C2)도 가져다 쓸 수 있습니다.
 * C4가 고칠 수 있는 폴더라 여기에 두었습니다. 합칠 때(Q1) src/shared/v2로 옮겨도 됩니다.
 */
import {TRANSPORT_LABEL, prefillConditions, type ConditionKey, type Conditions, type Transport} from '../../shared/people';
import {ORIGINS, type OriginId} from '../../shared/v2/travel';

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

