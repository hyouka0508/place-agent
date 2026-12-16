/**
 * 누를 수 있는 줄, 카드, 칩입니다. Astryx Button 모양이 아닌 곳(음식점 상세 화면의 목록 줄, 사진, 칩 등)에 씁니다.
 *
 * - 누르는 동안 Astryx의 누름 표시(살짝 어두워짐)가 칠해집니다. usePressFeedback과 interactionOverlayStyles를 씁니다.
 * - 누르면 살짝 작아집니다. 규칙은 팀 테마의 stack에 있습니다(data-astryx-pressable이 붙은 Stack에만 걸림).
 * - 화면 읽기 프로그램과 키보드로도 누를 수 있도록 실제 <button>으로 그립니다.
 *
 * 배경, 테두리, 모서리는 style로 넘깁니다. 누름 표시는 배경 그림(background-image)으로 칠해서 배경색 위에 겹칩니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {usePressFeedback} from '@astryxdesign/core/hooks';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {interactionOverlayStyles} from '@astryxdesign/core/utils';

type Gap = 0 | 0.5 | 1 | 1.5 | 2 | 3 | 4 | 5 | 6 | 8 | 10;

const RESET: CSSProperties = {
  appearance: 'none',
  margin: 0,
  padding: 0,
  border: 'none',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  textAlign: 'start',
  cursor: 'pointer',
  WebkitTapHighlightColor: 'transparent',
  transition: 'transform var(--duration-fast) var(--ease-standard)',
};

export type PressableProps = {
  /** 화면 읽기 프로그램이 읽는 이름입니다. 안에 보이는 글이 충분하면 적지 않습니다. */
  label?: string;
  onClick?: () => void;
  /** 고를 수 있는 칩이나 버튼이면 고른 상태를 적습니다(aria-pressed). */
  isPressed?: boolean;
  isDisabled?: boolean;
  /** 누르면 펼쳐지는 줄이면 펼친 상태를 적습니다(aria-expanded). */
  isExpanded?: boolean;
  /** 고르는 줄이면 checkbox로 읽힙니다. isPressed가 고른 상태입니다. */
  isCheckbox?: boolean;
  /** 켜고 끄는 단추면 switch로 읽힙니다. isPressed가 켜진 상태입니다. */
  isSwitch?: boolean;
  /** 안의 내용을 가로로 놓습니다. */
  isRow?: boolean;
  gap?: Gap;
  hAlign?: 'start' | 'center' | 'end' | 'stretch' | 'between';
  vAlign?: 'start' | 'center' | 'end' | 'stretch' | 'between';
  width?: string | number;
  style?: CSSProperties;
  children: ReactNode;
};

export function Pressable({
  label,
  onClick,
  isPressed,
  isDisabled = false,
  isExpanded,
  isCheckbox = false,
  isSwitch = false,
  isRow = false,
  gap,
  hAlign,
  vAlign,
  width,
  style,
  children,
}: PressableProps) {
  const pressableProps = usePressFeedback();
  const common = {
    as: 'button' as const,
    type: 'button',
    'aria-label': label,
    role: isSwitch ? 'switch' : isCheckbox ? 'checkbox' : undefined,
    'aria-checked': isSwitch || isCheckbox ? isPressed : undefined,
    'aria-pressed': isSwitch || isCheckbox ? undefined : isPressed,
    'aria-expanded': isExpanded,
    disabled: isDisabled,
    onClick,
    gap,
    width,
    xstyle: interactionOverlayStyles.backgroundImage,
    style: {...RESET, ...style},
    ...pressableProps,
  };
  if (isRow) {
    return (
      <HStack {...common} hAlign={hAlign === 'stretch' ? undefined : hAlign} vAlign={vAlign === 'between' ? undefined : vAlign}>
        {children}
      </HStack>
    );
  }
  return (
    <VStack {...common} hAlign={hAlign === 'between' ? undefined : hAlign} vAlign={vAlign === 'stretch' ? undefined : vAlign}>
      {children}
    </VStack>
  );
}
