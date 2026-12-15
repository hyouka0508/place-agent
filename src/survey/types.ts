/** 2판 설문 문항과 화면의 모양입니다. 값은 items.ts(R4의 items.json에서 만든 것)에 있습니다. */

export type ItemType = 'single' | 'consent' | 'info' | 'multi' | 'likert5' | 'likert7' | 'trust7' | 'seq7' | 'nav' | 'kano' | 'open';
export type AB = 'A' | 'B';

export type SurveyItem = {
  id: string;
  block: string;
  type: ItemType;
  /** 화면에 보이는 질문입니다. */
  ko: string;
  options?: string[];
  required: boolean;
  /** 안내(info) 화면의 버튼 글입니다. */
  button?: string;
  /** A/B 비교 문항입니다. display는 화면에 보일 선택지 글입니다. */
  ab?: {compare: string; variant?: AB; display?: string[] | string; store?: string};
  /** SEQ: 이 이벤트 뒤에 대화 안 시트로 묻습니다. */
  trigger?: {after_event: string; task: string; delay_ms: number; display: string; skippable: boolean};
  /** 찾기 질문(NAV)의 정답 이벤트입니다. */
  target_events?: string[];
  timeout_ms?: number;
  /** 이 이벤트가 있었던 사람에게만 묻습니다. */
  show_if?: {event: string};
  pair?: string;
  side?: 'f' | 'd';
  feature?: string;
  short?: string;
  role?: string;
};

export type SurveyScreenDef = {
  id: string;
  block: string;
  title: string;
  /** 제목 아래 한 줄 안내입니다(짧은 판 첫 화면). */
  description?: string;
  items: string[];
  end_if?: Record<string, string>;
  log_event?: string;
  label?: string;
  shuffle?: boolean;
  display?: string;
};

export type SurveyData = {
  version: string;
  scales: Record<string, unknown>;
  answerKeys: Record<string, string>;
  screens: SurveyScreenDef[];
  items: SurveyItem[];
};
