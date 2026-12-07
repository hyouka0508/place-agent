/** 음식점 상세 화면에서 쓰는 글자 색입니다. 팀 테마의 --pa-place-* 토큰을 씁니다. */
import type {CSSProperties} from 'react';

/** 글자 색을 토큰으로 정합니다. Astryx Text의 color 대신 네이버 플레이스 색을 쓸 때 style로 넘깁니다. */
export const tone = {
  text: {color: 'var(--pa-place-text)'},
  sub: {color: 'var(--pa-place-text-sub)'},
  weak: {color: 'var(--pa-place-text-weak)'},
  link: {color: 'var(--pa-place-link)'},
  accent: {color: 'var(--pa-place-accent)'},
  green: {color: 'var(--pa-place-green)'},
  greenStrong: {color: 'var(--pa-place-green-strong)'},
  mid: {color: 'var(--pa-place-text-mid)'},
  red: {color: 'var(--pa-place-red)'},
  star: {color: 'var(--pa-place-star)'},
  plus: {color: 'var(--pa-place-plus)'},
} satisfies Record<string, CSSProperties>;
