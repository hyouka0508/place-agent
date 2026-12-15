/**
 * 토스페이스(https://toss.im/tossface) 이모지 하나를 그립니다. 글꼴은 index.html이 jsDelivr의 tossface.css로 불러옵니다.
 *
 * - 글꼴 파일은 화면에 실제로 나온 이모지가 든 묶음(unicode-range)만 내려받습니다.
 * - 글꼴을 못 받으면 휴대폰의 기본 이모지로 보입니다(글꼴 목록의 뒤쪽).
 * - 뜻은 옆 글이 전하므로 화면 읽기 프로그램에는 읽히지 않게 숨깁니다(aria-hidden).
 * - 크기는 글자 크기 토큰입니다. sm 16, md 20, lg 24. 한 항목에 이모지는 하나만 둡니다(앱인토스 UX 가이드).
 *
 * 라이선스: 누구나 무료로 쓸 수 있지만 출처를 밝혀야 하고, 모양을 바꾸면 안 됩니다(색 바꾸기, 합치기 금지).
 * 출처 문구는 첫 화면(Onboarding.tsx의 IntroScreen) 아래에 있습니다.
 */
import type {CSSProperties} from 'react';
import {Text} from '@astryxdesign/core/Text';

const SIZE = {sm: 'var(--font-size-lg)', md: 'var(--font-size-xl)', lg: 'var(--font-size-2xl)'} as const;

const BASE: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
  fontFamily: 'Tossface, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
  fontStyle: 'normal',
  fontWeight: 'normal',
  lineHeight: 1,
  // 이모지 글꼴은 글자 사이와 줄 높이를 따로 두지 않습니다. 글자 크기와 같은 정사각형 칸을 차지합니다.
  letterSpacing: 0,
  userSelect: 'none',
};

export function Tossface({emoji, size = 'md'}: {emoji: string; size?: keyof typeof SIZE}) {
  const box = SIZE[size];
  return (
    <Text as="span" aria-hidden style={{...BASE, fontSize: box, width: box, height: box}}>
      {emoji}
    </Text>
  );
}
