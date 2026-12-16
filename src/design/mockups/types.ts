import type {ReactNode} from 'react';

export type VariantKey = 'A' | 'B' | 'C' | 'D';

/** 한 장의 휴대폰 화면(402×874). */
export type Frame = {label: string; render: () => ReactNode};

export type Variant = {
  key: VariantKey;
  /** 무엇을 하는 안인지 한 줄(명세 §4의 '해결'). */
  idea: string;
  /** 근거 레퍼런스 번호(명세 부록 R). */
  refs: string;
  /** 잃는 것·위험 한 줄. */
  risk: string;
  render: () => ReactNode;
  /** 같은 안의 다른 상태(추천안은 명세 '상태별 처리'를 그립니다). */
  states?: Frame[];
};

export type Group = {
  id: string;
  title: string;
  /** 명세가 고른 추천안. */
  pick: VariantKey;
  /** 추천 이유 한 줄. */
  why: string;
  /**
   * 재원 님이 고른 안(2026-12-16). 'now'는 지금 화면 그대로. 없으면 아직 안 정함.
   * 고른 안이 추천과 다르면 그 안에 상태를 그리고, details는 '지금 → 고른 안' 기준으로 씁니다.
   */
  chosen?: VariantKey | 'now';
  /** 고를 때 덧붙인 말(재원 님 말 그대로 요약)과 그에 따라 바꾼 것. */
  chosenNote?: string;
  /** 지금 화면 사진 파일 이름(now/ 폴더, 확장자 없이). */
  now: string[];
  /** 지금 사진에 붙일 설명(사진이 화면을 다 보여 주지 못할 때). */
  nowNote?: string;
  variants: Variant[];
  /** 법무·운영에서 먼저 볼 것(있을 때만). */
  caution?: string;
  /**
   * 세부 변경: 지금 화면 대비 추천안에서 바꾼 것을 한 줄씩(무엇을, 몇 px·어떤 토큰·어떤 아이콘·어떤 문구로).
   * 예: '카드 안 간격 20→12(--pa-space-component)', '지도 버튼 아이콘 map→SEED map 20px', '"추천받기"→"먼저 추천받을게요"'.
   */
  details?: string[];
  /** 남은 문제: 못 고쳤거나 팀이 정해야 하는 세부(숨기지 않고 적기). */
  remaining?: string[];
  /**
   * 서랍 안 내용만(G21). 눌러 보는 흐름(#/flow)과 PushDrawer가 대화 화면 뒤에 깔아 씁니다(정한 것 15).
   * 없으면 고른 안의 한 장을 그대로 깝니다.
   */
  menu?: () => ReactNode;
  /** 넓은 화면(진행자 화면 1280×800)일 때. */
  wide?: boolean;
};
