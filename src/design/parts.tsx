/**
 * 화면이 함께 쓰는 디자인 부품입니다(정한 것 13·14). 운영 화면과 시안이 같은 부품을 씁니다.
 * 글자는 T의 역할 이름으로, 간격은 SP 이름으로 정하고 숫자를 새로 적지 않습니다.
 */
import type {CSSProperties, HTMLAttributes, ReactNode, ElementType, Ref} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Pressable} from '../components/Pressable';
import {AppIcon} from './AppIcon';
import type {AppIconName} from './icons';

/* ---------- 글자 역할 ---------- */

export type Role = 'display' | 'title' | 'subtitle' | 'article' | 'label' | 'body' | 'caption' | 'micro';
type Weight = 'normal' | 'medium' | 'semibold' | 'bold';
export type Tone = 'primary' | 'secondary' | 'accent' | 'critical' | 'positive' | 'caution' | 'onAccent';

export const TONE: Record<Tone, string> = {
  primary: 'var(--color-text-primary)',
  secondary: 'var(--color-text-secondary)',
  accent: 'var(--color-text-accent)',
  critical: 'var(--pa-color-critical)',
  positive: 'var(--pa-color-positive)',
  caution: 'var(--color-text-warning)',
  onAccent: 'var(--color-on-accent)',
};

/** 글자 역할 하나로 크기와 행간을 정합니다. 여러 줄 본문(body)은 note 행간 22를 씁니다. */
export function T({
  role = 'body',
  weight = 'normal',
  tone = 'primary',
  isMultiline,
  as,
  children,
  style,
}: {
  role?: Role;
  weight?: Weight;
  tone?: Tone;
  isMultiline?: boolean;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  children: ReactNode;
  style?: CSSProperties;
}) {
  const leading = role === 'body' && isMultiline ? 'var(--pa-text-note-leading)' : `var(--pa-text-${role}-leading)`;
  return (
    <Text
      as={as}
      weight={weight}
      style={{
        fontSize: `var(--pa-text-${role}-size)`,
        lineHeight: leading,
        color: TONE[tone],
        wordBreak: 'keep-all',
        overflowWrap: 'anywhere',
        whiteSpace: 'pre-line',
        ...style,
      }}
    >
      {children}
    </Text>
  );
}

/** 굵게 강조할 숫자 하나(결과 줄의 '40분' 등). */
export const B = ({children}: {children: ReactNode}) => <strong style={{fontWeight: 700}}>{children}</strong>;

/* ---------- 간격 ---------- */

export const SP = {
  tight: 'var(--pa-space-tight)',
  text: 'var(--pa-space-between-text)',
  chips: 'var(--pa-space-between-chips)',
  component: 'var(--pa-space-component)',
  gutter: 'var(--pa-space-gutter)',
  block: 'var(--pa-space-block)',
  section: 'var(--pa-space-section)',
} as const;

type BoxProps = Omit<HTMLAttributes<HTMLElement>, 'style' | 'children'> & {as?: ElementType; ref?: Ref<HTMLElement>; gap?: keyof typeof SP; children?: ReactNode; style?: CSSProperties};

export function Col({gap, children, style, ...rest}: BoxProps) {
  return <VStack {...rest} style={{gap: gap ? SP[gap] : 0, minWidth: 0, ...style}}>{children}</VStack>;
}
export function Row({gap, children, style, align = 'center', ...rest}: BoxProps & {align?: CSSProperties['alignItems']}) {
  return <HStack {...rest} style={{gap: gap ? SP[gap] : 0, alignItems: align, minWidth: 0, ...style}}>{children}</HStack>;
}

export const Hairline = ({style}: {style?: CSSProperties}) => (
  <div aria-hidden style={{height: 1, backgroundColor: 'var(--color-border)', ...style}} />
);

/** 작은 이름표(높이 22). */
export function Tag({label, tone = 'neutral'}: {label: string; tone?: 'neutral' | 'accent' | 'solid' | 'positive' | 'caution'}) {
  const look = {
    neutral: {bg: 'var(--color-background-muted)', fg: 'var(--pa-color-text-tag)'},
    accent: {bg: 'var(--pa-color-person-blue-bg)', fg: 'var(--pa-color-chip-text)'},
    solid: {bg: 'var(--color-accent)', fg: 'var(--color-on-accent)'},
    positive: {bg: 'var(--pa-color-person-green-bg)', fg: 'var(--pa-color-person-green-text)'},
    caution: {bg: 'var(--color-warning-muted)', fg: 'var(--color-on-warning-muted)'},
  }[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 22,
        paddingInline: 'var(--pa-space-between-chips)',
        borderRadius: 'var(--pa-radius-full)',
        backgroundColor: look.bg,
        color: look.fg,
        fontSize: 'var(--pa-text-micro-size)',
        lineHeight: 'var(--pa-text-micro-leading)',
        fontWeight: 700,
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {label}
    </span>
  );
}

/** 이름 첫 글자 원. 지금 앱의 사람 색(파랑·초록·주황)을 그대로 씁니다. */
const PERSON = {
  me: {bg: 'var(--pa-color-person-blue-bg)', fg: 'var(--pa-color-person-blue-text)'},
  minji: {bg: 'var(--pa-color-person-green-bg)', fg: 'var(--pa-color-person-green-text)'},
  seoyeon: {bg: 'var(--pa-color-person-orange-bg)', fg: 'var(--pa-color-person-orange-text)'},
} as const;
export type Who = keyof typeof PERSON;
export function Avatar({who, letter, size = 28, isWaiting, isDone}: {who: Who; letter: string; size?: number; isWaiting?: boolean; isDone?: boolean}) {
  const c = PERSON[who];
  return (
    <span
      aria-hidden
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: size,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isWaiting ? 'var(--color-background-surface, #fff)' : c.bg,
        color: isWaiting ? 'var(--color-text-secondary)' : c.fg,
        border: isWaiting ? '1.5px dashed var(--pa-color-radio-border)' : undefined,
        fontSize: size >= 28 ? 'var(--pa-text-caption-size)' : 'var(--pa-text-micro-size)',
        lineHeight: size >= 28 ? 'var(--pa-text-caption-leading)' : 'var(--pa-text-micro-leading)',
        fontWeight: 700,
      }}
    >
      {letter}
      {isDone && (
        <span style={{position: 'absolute', right: -3, bottom: -3, width: 14, height: 14, borderRadius: 14, backgroundColor: 'var(--pa-color-positive)', border: '2px solid var(--color-background-surface)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <AppIcon name="check" size="xs" tone="onAccent" isFilled />
        </span>
      )}
    </span>
  );
}

/** 동그라미 선택 표시(지금 SelectionMark와 같은 모양, 24). */
export function Mark({isOn}: {isOn: boolean}) {
  return (
    <span
      aria-hidden
      style={{
        width: 24,
        height: 24,
        borderRadius: 24,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: isOn ? 'var(--color-accent)' : 'var(--color-background-surface, #fff)',
        border: isOn ? undefined : '1.5px solid var(--pa-color-radio-border)',
      }}
    >
      {isOn && <AppIcon name="check" size="sm" tone="onAccent" isFilled />}
    </span>
  );
}

/** 순위 원(검정 20, 흰 숫자). */
export const RankDot = ({n, style}: {n: number; style?: CSSProperties}) => (
  <span aria-label={`${n}순위`} style={{width: 20, height: 20, borderRadius: 20, backgroundColor: n === 1 ? 'var(--color-accent)' : 'var(--color-text-primary)', color: '#fff', fontSize: 'var(--pa-text-micro-size)', lineHeight: 'var(--pa-text-micro-leading)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style}}>
    {n}
  </span>
);

/** 사진. 없으면 회색 칸 + 식당 아이콘(움직이지 않음). */
export function Photo({src, alt, ratio = '16 / 9', size, radius = 'var(--pa-radius-photo)', children}: {src?: string; alt: string; ratio?: string; size?: number; radius?: string; children?: ReactNode}) {
  const box: CSSProperties = {position: 'relative', width: size ?? '100%', aspectRatio: size ? '1' : ratio, borderRadius: radius, overflow: 'hidden', flexShrink: 0, backgroundColor: 'var(--pa-color-photo-empty)'};
  return (
    <div style={box}>
      {src ? (
        <img src={src} alt={alt} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
      ) : (
        <div role="img" aria-label={`${alt} 없음`} style={{width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <AppIcon name="restaurant" size="lg" tone="secondary" />
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * 조건 충족 표기(정한 것 14, 재원 님). 모든 화면이 같은 모양을 씁니다.
 * 모두 충족: 초록 "조건 9/9" 뒤에 초록 체크. 일부 충족: 검정 "조건 7/9"만(체크 없음).
 * 알아둘 점: 그림 없이 조건 개수보다 작은 주황 글자로 "미리 알아둘 점 2개"(2026-12-16 사용자 요청). 파랑은 고름·누르는 것에만 쓰므로 여기서는 쓰지 않아요.
 */
export function ConditionCount({ok, total, notes = 0, size = 'md'}: {ok: number; total: number; notes?: number; size?: 'md' | 'sm'}) {
  const role = size === 'md' ? 'label' : 'caption';
  const icon = size === 'md' ? 'sm' : 'xs';
  const all = ok === total;
  return (
    <Row gap="component" style={{flexWrap: 'wrap', rowGap: SP.tight}}>
      <Row gap="tight">
        <T role={role} weight="bold" tone={all ? 'positive' : 'primary'}>{`조건 ${ok}/${total}`}</T>
        {all && <AppIcon name="checkCircle" size={icon} tone="positive" label="모두 충족" />}
      </Row>
      {notes > 0 && (
        <T role={size === 'md' ? 'body' : 'micro'} weight="medium" tone="caution">{`미리 알아둘 점 ${notes}개`}</T>
      )}
    </Row>
  );
}

/** 켜고 끄는 단추입니다. 보이는 크기는 44×26, 누르는 크기는 44×44입니다. */
export function Switch({isOn, label, isDisabled, onChange}: {isOn: boolean; label: string; isDisabled?: boolean; onChange: (isOn: boolean) => void}) {
  return (
    <Pressable isSwitch isPressed={isOn} isDisabled={isDisabled} label={label} hAlign="center" vAlign="center" onClick={() => onChange(!isOn)}
      style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', flexShrink: 0}}>
      <span aria-hidden style={{position: 'relative', width: 44, height: 26, borderRadius: 'var(--pa-radius-full)', backgroundColor: isOn ? 'var(--color-accent)' : 'var(--pa-color-radio-border)', transition: 'background-color var(--pa-duration-2) var(--pa-ease-standard)'}}>
        <span style={{position: 'absolute', top: 2, left: 2, width: 22, height: 22, borderRadius: 'var(--pa-radius-full)', backgroundColor: 'var(--color-on-accent)', boxShadow: 'var(--pa-shadow-1)', transform: `translateX(${isOn ? 18 : 0}px)`, transition: 'transform var(--pa-duration-2) var(--pa-ease-standard)'}} />
      </span>
    </Pressable>
  );
}

/** 안내 한 덩어리: 아이콘 20, 굵은 이름 16, 설명 14. */
export function Note({icon, title, children}: {icon: AppIconName; title: string; children: ReactNode}) {
  return (
    <Row gap="component" align="flex-start">
      <AppIcon name={icon} size="md" tone="secondary" style={{flexShrink: 0, marginBlockStart: 1}} />
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight="bold" as="h2">{title}</T>
        <T tone="secondary" isMultiline as="p">{children}</T>
      </Col>
    </Row>
  );
}
