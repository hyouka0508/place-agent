/**
 * 리퀴드 글라스 표면입니다(design/foundation, 2026-12-16).
 *
 * 언제 쓰나요
 * - 내용 위에 떠 있는 조작 요소에만 씁니다: 헤더 버튼, 대화 입력창, 지도 위 버튼, 바텀 시트 머리, 사진 위 닫기 버튼.
 * - 카드, 목록 줄, 말풍선, 본문 칸, 토스트, 화면 전체 배경에는 쓰지 않습니다(Apple HIG: 내용 층에는 유리를 쓰지 않음).
 * - 유리 안에 유리를 넣지 않습니다. 한 화면에 유리는 3~4개까지만 둡니다(iPhone Safari에서 흐림은 비쌉니다).
 * - 색이 있는 유리(tone="accent")는 한 화면의 주 행동 하나에만 씁니다.
 *
 * 어떻게 그리나요
 * - 바탕: 흰색 72%(tone regular)에 뒤를 20px 흐리고 색을 진하게 합니다(--pa-lg-*).
 * - 가장자리: 위쪽이 밝고 옆으로 사라지는 1px 빛을 따로 겹쳐 그립니다(hasRim). 2026-12-07에 팀이 헤더 버튼에서
 *   가장자리 두께를 뺐으므로, 지금 화면과 같은 느낌이 필요하면 hasRim={false}로 둡니다.
 * - 빛의 굴절(SVG 필터)은 iPhone Safari가 그리지 못해 쓰지 않습니다.
 * - 대비 증가(prefers-contrast: more)에서는 팀 테마가 흰 바탕과 진한 선으로 바꿉니다.
 *   투명도 줄이기와 흐림을 못 그리는 브라우저에서는 불투명한 바탕(--pa-lg-opaque)으로 그립니다.
 *
 * 근거와 값: docs/design/foundation/liquid-glass.md
 */
import type {CSSProperties, ElementType, ReactNode} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {AppIcon, type AppIconSize} from './AppIcon';
import type {AppIconName} from './icons';
import {Pressable} from '../components/Pressable';
import {useReducedTransparency} from './useReducedTransparency';
import {RIM_BASE, glassSurfaceStyle, type GlassElevation, type GlassSurfaceOptions, type GlassTone} from './glassStyle';

export type {GlassElevation, GlassShape, GlassSurfaceOptions, GlassTone} from './glassStyle';

type Gap = 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10;

export type LiquidGlassProps = GlassSurfaceOptions & {
  /** 안의 내용을 가로로 놓습니다. */
  isRow?: boolean;
  gap?: Gap;
  padding?: Gap;
  paddingInline?: Gap;
  paddingBlock?: Gap;
  hAlign?: 'start' | 'center' | 'end' | 'stretch';
  vAlign?: 'start' | 'center' | 'end' | 'between';
  width?: string | number;
  height?: string | number;
  as?: ElementType;
  /** 화면 읽기 프로그램에 알려 줄 역할과 이름(예: 지도 버튼 묶음 role="group"). */
  role?: string;
  label?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

export function LiquidGlass({
  tone = 'regular',
  shape = 'pill',
  elevation = 'resting',
  hasRim = true,
  isRow = false,
  gap,
  padding,
  paddingInline,
  paddingBlock,
  hAlign,
  vAlign,
  width,
  height,
  as,
  role,
  label,
  style,
  children,
}: LiquidGlassProps) {
  const reduced = useReducedTransparency();
  const surface = glassSurfaceStyle({tone, shape, elevation}, reduced);
  const rim: CSSProperties = {
    ...RIM_BASE,
    background: tone === 'regular' || tone === 'strong' ? 'var(--pa-lg-rim)' : 'var(--pa-lg-rim-clear)',
  };
  const common = {
    as,
    role,
    'aria-label': label,
    gap,
    padding,
    paddingInline,
    paddingBlock,
    width,
    height,
    style: {position: 'relative', isolation: 'isolate', ...surface, ...style} as CSSProperties,
  };
  const rimLayer = hasRim && !reduced ? <VStack as="span" aria-hidden style={rim} /> : null;
  if (isRow) {
    return (
      <HStack {...common} hAlign={hAlign === 'stretch' ? undefined : hAlign} vAlign={vAlign === 'between' ? undefined : vAlign}>
        {rimLayer}
        {children}
      </HStack>
    );
  }
  return (
    <VStack {...common} hAlign={hAlign} vAlign={vAlign}>
      {rimLayer}
      {children}
    </VStack>
  );
}

export type GlassIconButtonProps = {
  icon: AppIconName;
  /** 아이콘만 있는 버튼이므로 꼭 적습니다(예: '메뉴 열기'). */
  label: string;
  onClick?: () => void;
  tone?: GlassTone;
  /** 켜고 끄는 버튼이면 지금 상태를 적습니다. 켜지면 아이콘이 채운 모양과 파랑으로 바뀝니다. */
  isPressed?: boolean;
  isDisabled?: boolean;
  iconSize?: AppIconSize;
  elevation?: GlassElevation;
  hasRim?: boolean;
};

/**
 * 유리로 된 둥근 아이콘 버튼입니다. 누를 수 있는 크기는 44(--pa-touch-target)입니다.
 * 헤더의 메뉴·닫기 버튼, 지도 위 '내 위치' 버튼, 사진 위 닫기 버튼에 씁니다.
 */
export function GlassIconButton({
  icon,
  label,
  onClick,
  tone = 'regular',
  isPressed,
  isDisabled,
  iconSize = 'lg',
  elevation = 'resting',
  hasRim,
}: GlassIconButtonProps) {
  const iconTone = isPressed && (tone === 'regular' || tone === 'strong') ? 'accent' : 'inherit';
  return (
    <LiquidGlass
      tone={tone}
      shape="circle"
      elevation={elevation}
      hasRim={hasRim}
      width="var(--pa-touch-target)"
      height="var(--pa-touch-target)"
      style={{flexShrink: 0}}
    >
      <Pressable
        label={label}
        onClick={onClick}
        isPressed={isPressed}
        isDisabled={isDisabled}
        hAlign="center"
        vAlign="center"
        width="100%"
        style={{height: '100%', borderRadius: 'inherit'}}
      >
        <AppIcon name={icon} size={iconSize} tone={iconTone} isFilled={isPressed} />
      </Pressable>
    </LiquidGlass>
  );
}

export type GlassButtonGroupProps = {
  /** 묶음 이름(예: '지도 조작'). */
  label: string;
  isRow?: boolean;
  tone?: GlassTone;
  elevation?: GlassElevation;
  items: Array<{icon: AppIconName; label: string; onClick?: () => void; isPressed?: boolean}>;
};

/**
 * 같은 자리에 놓이는 아이콘 버튼 여러 개를 유리 하나로 묶습니다(지도 위 확대·축소·내 위치 등).
 * 버튼마다 유리를 따로 그리지 않아 흐림 층이 하나로 줄어듭니다. 버튼 사이에는 0.5px 선을 긋습니다.
 */
export function GlassButtonGroup({label, isRow = false, tone = 'strong', elevation = 'floating', items}: GlassButtonGroupProps) {
  const divider: CSSProperties = isRow
    ? {borderInlineStart: '0.5px solid rgba(0, 0, 0, 0.08)'}
    : {borderBlockStart: '0.5px solid rgba(0, 0, 0, 0.08)'};
  return (
    <LiquidGlass tone={tone} shape="pill" elevation={elevation} isRow={isRow} role="group" label={label}>
      {items.map((item, index) => (
        <Pressable
          key={item.label}
          label={item.label}
          onClick={item.onClick}
          isPressed={item.isPressed}
          hAlign="center"
          vAlign="center"
          width="var(--pa-touch-target)"
          style={{height: 'var(--pa-touch-target)', ...(index > 0 ? divider : null)}}
        >
          <AppIcon name={item.icon} size="lg" tone={item.isPressed ? 'accent' : 'inherit'} isFilled={item.isPressed} />
        </Pressable>
      ))}
    </LiquidGlass>
  );
}
