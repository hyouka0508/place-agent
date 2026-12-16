import type {ReactNode} from 'react';

export type VariantKey = 'A' | 'B' | 'C';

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
  /** 지금 화면 사진 파일 이름(now/ 폴더, 확장자 없이). */
  now: string[];
  /** 지금 사진에 붙일 설명(사진이 화면을 다 보여 주지 못할 때). */
  nowNote?: string;
  variants: Variant[];
  /** 법무·운영에서 먼저 볼 것(있을 때만). */
  caution?: string;
  /** 넓은 화면(진행자 화면 1280×800)일 때. */
  wide?: boolean;
};
