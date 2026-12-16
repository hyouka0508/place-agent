/**
 * 리퀴드 글라스의 바탕 값입니다(design/foundation). 부품은 LiquidGlass.tsx에 있습니다.
 */
import type {CSSProperties} from 'react';
import {supportsBackdrop} from './useReducedTransparency';

export type GlassTone = 'regular' | 'strong' | 'clear' | 'accent';
export type GlassShape = 'pill' | 'circle' | 'card' | 'sheet';
export type GlassElevation = 'none' | 'resting' | 'floating';

const TINT: Record<GlassTone, string> = {
  regular: 'var(--pa-lg-tint)',
  strong: 'var(--pa-lg-tint-strong)',
  clear: 'var(--pa-lg-tint-clear)',
  accent: 'var(--pa-lg-tint-accent)',
};

const BLUR: Record<GlassTone, string> = {
  regular: 'var(--pa-lg-blur)',
  strong: 'var(--pa-lg-blur-sm)',
  clear: 'var(--pa-lg-blur-sm)',
  accent: 'var(--pa-lg-blur-sm)',
};

const FOREGROUND: Record<GlassTone, string> = {
  regular: 'var(--color-text-primary)',
  strong: 'var(--color-text-primary)',
  clear: 'var(--color-on-accent)',
  accent: 'var(--color-on-accent)',
};

const RADIUS: Record<GlassShape, string> = {
  pill: 'var(--pa-radius-full)',
  circle: '50%',
  card: 'var(--radius-page)', // 24
  sheet: '32px', // 반쯤 열린 시트(가장자리에서 8 띄움)
};

const SHADOW: Record<GlassElevation, string> = {
  none: 'var(--pa-lg-highlight)',
  resting: 'var(--pa-lg-highlight), var(--pa-lg-hairline), var(--pa-lg-shadow)',
  floating: 'var(--pa-lg-highlight), var(--pa-lg-hairline), var(--pa-lg-shadow-float)',
};

// 가장자리 빛: 1px 테두리 자리만 남기고 가운데를 비웁니다(mask-composite).
export const RIM_BASE: CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 'inherit',
  padding: '1px',
  pointerEvents: 'none',
  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
  WebkitMaskComposite: 'xor',
  mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
};

export type GlassSurfaceOptions = {
  tone?: GlassTone;
  shape?: GlassShape;
  elevation?: GlassElevation;
  hasRim?: boolean;
};

/**
 * 유리 바탕 스타일만 돌려줍니다. 이미 있는 부품(예: Astryx Card)에 유리를 입힐 때 씁니다.
 * 가장자리 빛은 그리지 않으므로, 필요하면 LiquidGlass를 씁니다.
 */
export function glassSurfaceStyle(
  {tone = 'regular', shape = 'pill', elevation = 'resting'}: GlassSurfaceOptions,
  isOpaque = false,
): CSSProperties {
  const opaque = isOpaque || !supportsBackdrop;
  return {
    backgroundColor: opaque && tone !== 'clear' && tone !== 'accent' ? 'var(--pa-lg-opaque)' : TINT[tone],
    backdropFilter: opaque ? undefined : BLUR[tone],
    WebkitBackdropFilter: opaque ? undefined : BLUR[tone],
    borderRadius: RADIUS[shape],
    boxShadow: SHADOW[elevation],
    color: FOREGROUND[tone],
  };
}

