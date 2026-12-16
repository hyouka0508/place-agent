/**
 * 아이콘 하나를 그립니다(design/foundation, 2026-12-16).
 *
 * - 이름은 src/design/icons.ts의 appIcons에서 고릅니다: <AppIcon name="calendar" size="md" />
 * - 크기: sm 16(칩, 버튼 안, 메타 정보), md 20(목록 줄 앞, 입력칸 안), lg 24(헤더, 지도 위 버튼).
 *   SEED 안내대로 16 이하는 채운 모양(fill), 20과 24는 선 모양(line)이 기본입니다. 고른 상태는 isFilled로 채웁니다.
 * - 색은 tone으로 고릅니다. 기본은 둘러싼 글자색을 따릅니다(inherit). 파랑(accent)은 고른 것, 진행 중인 것, 주 행동 한 곳에만 씁니다.
 * - 아이콘만으로 뜻을 전하면 label을 적습니다. 옆에 글이 있으면 적지 않습니다(읽는 프로그램이 두 번 읽음).
 */
import type {CSSProperties} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {appIcons, type AppIconName} from './icons';

export type AppIconSize = 'xs' | 'sm' | 'md' | 'lg';
export type AppIconTone = 'inherit' | 'primary' | 'secondary' | 'accent' | 'critical' | 'positive' | 'caution' | 'onAccent';

const SIZE: Record<AppIconSize, string> = {
  xs: 'var(--pa-icon-xs)',
  sm: 'var(--pa-icon-sm)',
  md: 'var(--pa-icon-md)',
  lg: 'var(--pa-icon-lg)',
};

const TONE: Record<AppIconTone, string | undefined> = {
  inherit: undefined,
  primary: 'var(--color-icon-primary)',
  secondary: 'var(--color-icon-secondary)',
  accent: 'var(--color-icon-accent)',
  critical: 'var(--pa-color-critical)',
  positive: 'var(--pa-color-positive)',
  caution: 'var(--color-text-warning)',
  onAccent: 'var(--color-on-accent)',
};

export type AppIconProps = {
  name: AppIconName;
  size?: AppIconSize;
  tone?: AppIconTone;
  /** 채운 모양으로 그립니다. 정하지 않으면 16 이하에서만 채웁니다. */
  isFilled?: boolean;
  /** 아이콘만으로 뜻을 전할 때 읽어 줄 이름입니다. */
  label?: string;
  style?: CSSProperties;
};

export function AppIcon({name, size = 'md', tone = 'inherit', isFilled, label, style}: AppIconProps) {
  const pair = appIcons[name];
  const filled = isFilled ?? (size === 'xs' || size === 'sm');
  const glyph = filled ? pair.fill : pair.line;
  return (
    <Icon
      icon={glyph}
      label={label}
      style={{width: SIZE[size], height: SIZE[size], flexShrink: 0, color: TONE[tone], ...style}}
    />
  );
}
