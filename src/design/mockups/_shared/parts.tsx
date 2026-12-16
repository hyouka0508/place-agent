/**
 * 화면 시안이 함께 쓰는 부품입니다(docs/design/mockups.md, 명세 §2).
 * 시안 전용이라 운영 화면(src/cards, src/components)에서는 가져다 쓰지 않습니다.
 * 값은 --pa-* 토큰으로만 씁니다. 토큰에 없는 값은 이 파일의 RAW 표에 모아 두고 이유를 적습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {uiImages} from '../../../assets';
import {AppIcon, GlassIconButton, LiquidGlass, type AppIconName} from '../../index';
import {Col, RankDot, Row, SP, T, TONE, type Tone} from '../../parts';

export {T, B, SP, Col, Row, Hairline, Tag, Avatar, Mark, RankDot, Photo, ConditionCount, type Role, type Who} from '../../parts';

/* ---------- 카드와 구분 ---------- */

/** 대화 안 카드. 지금 앱의 카드(흰 바탕, 선, 모서리 16, 안쪽 16)와 같은 모양입니다. 그림자는 없습니다. */
export function MockCard({children, padding = true, style}: {children: ReactNode; padding?: boolean; style?: CSSProperties}) {
  return (
    <VStack
      style={{
        border: 'var(--border-width, 1px) solid var(--color-border)',
        borderRadius: 'var(--radius-page, 16px)',
        backgroundColor: 'var(--color-background-surface, #fff)',
        padding: padding ? SP.gutter : 0,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </VStack>
  );
}

/* ---------- 버튼 ---------- */

type BtnKind = 'primary' | 'secondary' | 'ghost' | 'outline';
export function Btn({
  label,
  kind = 'primary',
  size = 'md',
  isDisabled,
  icon,
  full = true,
}: {
  label: string;
  kind?: BtnKind;
  size?: 'sm' | 'md' | 'lg';
  isDisabled?: boolean;
  icon?: AppIconName;
  full?: boolean;
}) {
  return (
    <span className="mk-hit" style={{display: full ? 'block' : 'inline-block', width: full ? '100%' : undefined}}>
    <Button
      size={size}
      variant={kind}
      label={label}
      isDisabled={isDisabled}
      width={full ? '100%' : undefined}
      icon={icon ? <AppIcon name={icon} size="sm" /> : undefined}
    />
    </span>
  );
}

/** 강조색 글 버튼(두 번째 행동). 누르는 영역 44. */
export function TextBtn({label, tone = 'accent', icon, center = true}: {label: string; tone?: Tone; icon?: AppIconName; center?: boolean}) {
  return (
    <button
      type="button"
      style={{
        minHeight: 'var(--pa-touch-target)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: center ? 'center' : 'flex-start',
        gap: 'var(--pa-icon-gap-sm)',
        background: 'none',
        border: 0,
        padding: 0,
        width: center ? '100%' : undefined,
        color: TONE[tone],
        fontSize: 'var(--pa-text-body-size)',
        lineHeight: 'var(--pa-text-body-leading)',
        fontWeight: 700,
        cursor: 'pointer',
      }}
    >
      {icon && <AppIcon name={icon} size="sm" />}
      {label}
    </button>
  );
}

/** 칩(높이 36, 모서리 끝까지). 고른 칩은 파랑 채움. */
/** full: 칸 너비를 다 채우고 가운데 정렬(두 칸 격자에서 고르는 칩). */
export function Chip({label, isSelected, isDashed, full}: {label: string; isSelected?: boolean; isDashed?: boolean; full?: boolean}) {
  return (
    <span
      role="button"
      aria-pressed={isSelected}
      className="mk-hit-self"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: full ? 'center' : undefined,
        width: full ? '100%' : undefined,
        boxSizing: 'border-box',
        height: 'var(--pa-chip-height, 36px)',
        paddingInline: 'var(--pa-space-component)',
        borderRadius: 'var(--pa-radius-full)',
        border: isSelected ? '1px solid var(--color-accent)' : `1px ${isDashed ? 'dashed' : 'solid'} var(--color-border)`,
        backgroundColor: isSelected ? 'var(--color-accent)' : 'var(--color-background-surface, #fff)',
        color: isSelected ? 'var(--color-on-accent)' : 'var(--pa-color-text-mid)',
        fontSize: 'var(--pa-text-body-size)',
        fontWeight: isSelected ? 700 : 500,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
}

/* ---------- 명세 §2 공통 부품 ---------- */

/** §2-1 결과·가이드 띠. 결과 줄(지금 상태) + 가이드 줄(다음 일). 배경 없이 위에 선 하나. */
export function StatusBand({result, guide, isUrgent, icon, hasRule = true, children}: {result: ReactNode; guide?: ReactNode; isUrgent?: boolean; icon?: AppIconName; hasRule?: boolean; children?: ReactNode}) {
  return (
    <Col gap="component" style={{borderTop: hasRule ? '1px solid var(--color-border)' : undefined, paddingTop: hasRule ? SP.component : 0}}>
      {children}
      <Row gap="chips" align="flex-start">
        {icon && <AppIcon name={icon} size="sm" tone="secondary" style={{marginTop: 3}} />}
        <Col gap="tight" style={{flex: 1}}>
          <T role="label" weight="bold" as="p">{result}</T>
          {guide && (
            <Row gap="text" align="flex-start">
              {isUrgent && <span aria-hidden style={{width: 6, height: 6, borderRadius: 3, marginTop: 8, flexShrink: 0, backgroundColor: 'var(--color-accent)'}} />}
              <T role="body" tone="secondary" isMultiline as="p">{guide}</T>
            </Row>
          )}
        </Col>
      </Row>
    </Col>
  );
}

export type TallyItem = {label: string; count: number; tone: 'good' | 'check' | 'bad'};
const DOT: Record<TallyItem['tone'], string> = {
  good: 'var(--pa-color-positive)',
  check: 'var(--color-text-warning)',
  bad: 'var(--pa-color-critical)',
};
export const Dot = ({tone, size = 8}: {tone: TallyItem['tone']; size?: number}) => (
  <span aria-hidden style={{width: size, height: size, borderRadius: size, backgroundColor: DOT[tone], flexShrink: 0}} />
);

/** §2-2 사람 건수 줄. 0인 묶음은 숨기고, 스크린 리더에는 한 문장으로 읽힙니다. */
export function PeopleTally({items, unit = '명'}: {items: TallyItem[]; unit?: string}) {
  const shown = items.filter((i) => i.count > 0);
  return (
    <Row gap="component" style={{flexWrap: 'wrap'}}>
      <span role="img" aria-label={shown.map((i) => `${i.label} ${i.count}${unit}`).join(', ')} style={{display: 'contents'}}>
        {shown.map((i) => (
          <Row key={i.label} gap="text" style={{whiteSpace: 'nowrap'}}>
            <Dot tone={i.tone} />
            <T role="caption" weight="medium" tone="secondary">
              {i.label} <span style={{color: 'var(--color-text-primary)', fontWeight: 700, fontVariantNumeric: 'tabular-nums'}}>{i.count}{unit}</span>
            </T>
          </Row>
        ))}
      </span>
    </Row>
  );
}

/** §2-3 라벨·값 줄. */
export function InfoRow({label, value, icon, isPressable, valueTone = 'primary', lead}: {label: ReactNode; value: ReactNode; icon?: AppIconName; isPressable?: boolean; valueTone?: Tone; lead?: ReactNode}) {
  return (
    <Row gap="component" align="flex-start" style={{minHeight: isPressable ? 'var(--pa-touch-target)' : undefined, alignItems: isPressable ? 'center' : 'flex-start'}}>
      {lead && <T role="body"><span style={{display: 'inline-flex', verticalAlign: 'middle'}}>{lead}</span></T>}
      <Row gap="text" style={{flexShrink: 0}}>
        {icon && <AppIcon name={icon} size="sm" tone="secondary" />}
        <T role="body" tone="secondary" isMultiline>{label}</T>
      </Row>
      <span style={{flex: 1, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>
        <T role="body" weight="bold" tone={valueTone} isMultiline>{value}</T>
      </span>
      {isPressable && <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />}
    </Row>
  );
}

/** §2-4 에이전트 진행 줄. 말풍선을 쌓지 않고 한 줄을 고쳐 씁니다. */
export function AgentProgressLine({text}: {text: string}) {
  return (
    <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)'}}>
      <span className="mk-shimmer">
        <T role="body" tone="secondary">{text}</T>
      </span>
    </Row>
  );
}

/* ---------- §2-9 지도 대역 ---------- */

export type MapPoint = {x: number; y: number; label: string; kind: 'origin' | 'hub' | 'rank'; rank?: number};
export function MapStandIn({points, height = 160, routes = true, label = '출발지와 모임 지역 위치를 나타낸 그림'}: {points: MapPoint[]; height?: number; routes?: boolean; label?: string}) {
  const hub = points.find((p) => p.kind === 'hub');
  return (
    <div role="img" aria-label={label} style={{position: 'relative', height, borderRadius: 'var(--pa-radius-photo)', overflow: 'hidden', backgroundColor: 'var(--pa-color-map-bg)'}}>
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0}} aria-hidden>
        <defs>
          <pattern id="mk-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(0,0,0,.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mk-grid)" />
        <line x1="0%" y1="70%" x2="100%" y2="35%" stroke="#fff" strokeWidth="4" />
        <line x1="30%" y1="0%" x2="55%" y2="100%" stroke="#fff" strokeWidth="4" />
        {routes && hub && points.filter((p) => p.kind === 'origin').map((p) => (
          <line key={p.label} x1={`${p.x * 100}%`} y1={`${p.y * 100}%`} x2={`${hub.x * 100}%`} y2={`${hub.y * 100}%`} stroke="var(--pa-color-map-route)" strokeWidth="1.5" strokeDasharray="4 4" />
        ))}
      </svg>
      {points.map((p) => (
        <div key={p.label} style={{position: 'absolute', left: `${p.x * 100}%`, top: `${p.y * 100}%`, transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--pa-icon-gap-sm)'}}>
          {p.kind === 'rank' ? (
            <RankDot n={p.rank ?? 1} style={{boxShadow: 'var(--pa-shadow-1)'}} />
          ) : (
            <span style={{width: p.kind === 'hub' ? 14 : 10, height: p.kind === 'hub' ? 14 : 10, borderRadius: 14, border: '2px solid #fff', backgroundColor: p.kind === 'hub' ? 'var(--color-accent)' : 'var(--pa-color-map-route)', boxShadow: 'var(--pa-shadow-1)'}} />
          )}
          {p.kind !== 'rank' && (
            <span style={{height: 24, paddingInline: 'var(--pa-space-between-chips)', borderRadius: 'var(--pa-radius-full)', backgroundColor: p.kind === 'hub' ? 'var(--color-accent)' : '#fff', color: p.kind === 'hub' ? '#fff' : 'var(--color-text-primary)', fontSize: 'var(--pa-text-micro-size)', lineHeight: 'var(--pa-text-micro-leading)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', boxShadow: 'var(--pa-shadow-1)', whiteSpace: 'nowrap'}}>
              {p.label}
            </span>
          )}
        </div>
      ))}
      <div style={{position: 'absolute', right: 'var(--pa-space-between-chips)', bottom: 'var(--pa-space-between-chips)'}}>
        <GlassIconButton icon="map" label="지도 크게 보기" tone="strong" iconSize="sm" />
      </div>
    </div>
  );
}

/* ---------- 채팅 틀 ---------- */

/** 에이전트 말(말풍선 없음, 16/24). */
export const AgentSays = ({children}: {children: ReactNode}) => <T role="article" as="p">{children}</T>;

/** 내 말풍선(오른쪽, 회색). */
export function MySays({children}: {children: ReactNode}) {
  return (
    <HStack hAlign="end">
      <span style={{maxWidth: '78%', padding: '10px 14px', borderRadius: 18, backgroundColor: 'var(--pa-color-bubble-me)', fontSize: 'var(--pa-text-article-size)', lineHeight: 'var(--pa-text-article-leading)'}}>{children}</span>
    </HStack>
  );
}

/** 카드 아래 회색 글(14/22). */
export const Note = ({children}: {children: ReactNode}) => <T role="body" tone="secondary" isMultiline as="p">{children}</T>;

/** 유리 헤더(명세 G4 A: 왼쪽 1칸, 가운데 제목, 오른쪽 최대 2칸). */
export function GlassHeader({title, right}: {title?: string; right?: AppIconName}) {
  return (
    <HStack vAlign="center" style={{position: 'absolute', top: 0, insetInline: 0, height: 56 + 8, paddingInline: SP.gutter, paddingTop: 8, justifyContent: 'space-between', zIndex: 3, background: 'linear-gradient(#fff 40%, rgba(255,255,255,0))'}}>
      <GlassIconButton icon="menu" label="대화 기록 열기" />
      {title && <T role="label" weight="bold">{title}</T>}
      {right ? <GlassIconButton icon={right} label="더 보기" /> : <span style={{width: 'var(--pa-touch-target)'}} />}
    </HStack>
  );
}

/**
 * 유리 입력창(지금 ChatInput과 같은 값): 알약 48, 안쪽 4, 글자 칸 좌우 8(--spacing-2), 글자 16/22,
 * 자리 글 색 --pa-composer-placeholder, 보내기 버튼은 지금 그림(send-idle/active 32)을 누르는 영역 44 안에.
 * value가 있으면 쓴 글과 파란 보내기 버튼을 그립니다.
 */
export function Composer({placeholder, value, bottom = 'calc(var(--pa-space-gutter) + 24px)'}: {placeholder: string; value?: string; bottom?: string}) {
  return (
    <div style={{position: 'absolute', insetInline: SP.gutter, bottom, zIndex: 3}}>
      <LiquidGlass tone="regular" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={4} height={48} style={{paddingInlineEnd: 2}}>
        <span className={value ? undefined : 'mk-composer-ph'} style={{flex: 1, minWidth: 0, paddingInline: 'var(--spacing-2)', color: value ? 'var(--pa-color-input-text)' : 'var(--pa-composer-placeholder)', fontSize: 'var(--pa-text-label-size)', lineHeight: 'var(--pa-text-label-leading)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{value || placeholder}</span>
        <span role="button" aria-label="보내기" aria-disabled={!value} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <img src={value ? uiImages.sendActive : uiImages.sendIdle} alt="" width={32} height={32} />
        </span>
      </LiquidGlass>
    </div>
  );
}

/** 대화 화면 틀: 헤더 + 스크롤되는 대화 + 입력창. 내용은 아래에 붙여(최근 말이 보이게) 그립니다. */
export function ChatFrame({children, placeholder = '궁금한 걸 물어봐도 돼요', title, anchor = 'bottom', overlay}: {children: ReactNode; placeholder?: string; title?: string; anchor?: 'top' | 'bottom'; overlay?: ReactNode}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <GlassHeader title={title} />
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: anchor === 'bottom' ? 'flex-end' : 'flex-start', paddingTop: 72, paddingBottom: 120, paddingInline: SP.gutter, gap: SP.component}}>
        {children}
      </div>
      <Composer placeholder={placeholder} />
      {overlay}
    </div>
  );
}

/** 아래 고정 버튼 영역(lg 52). */
export function BottomBar({children}: {children: ReactNode}) {
  return (
    <div style={{position: 'absolute', insetInline: 0, bottom: 0, padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', backgroundColor: 'var(--color-background-body, #fff)', display: 'flex', flexDirection: 'column', gap: SP.chips, zIndex: 2}}>
      {children}
    </div>
  );
}

/** 바텀 시트(위 모서리 24, 손잡이, 제목 20). 반쯤 열림이면 유리, 끝까지면 불투명. */
/**
 * 반쯤 열린 시트. 모든 화면에서 불투명(흰 바탕)으로 통일합니다(2026-12-16 화면 전체 검수).
 * 시트는 읽고 고르는 면이라 유리를 쓰지 않습니다. 유리는 떠 있는 것(헤더 버튼, 입력창, 사진·지도 위 버튼, 토스트)에만.
 * isGlass는 예전 호출을 깨지 않으려고 받기만 하고 쓰지 않습니다.
 */
export function SheetFrame({title, children, height = '62%', footer, closeLabel = '닫기'}: {title: string; children: ReactNode; height?: string; isGlass?: boolean; footer?: ReactNode; closeLabel?: string}) {
  const surface: CSSProperties = {background: 'var(--color-background-body, #fff)'};
  return (
    <>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <div role="dialog" aria-label={title} style={{position: 'absolute', insetInline: 0, bottom: 0, height, zIndex: 5, borderRadius: '24px 24px 0 0', boxShadow: 'var(--pa-shadow-2)', display: 'flex', flexDirection: 'column', ...surface}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0'}} />
        <Row style={{justifyContent: 'space-between', paddingInline: SP.gutter, paddingTop: SP.chips}}>
          <T role="title" weight="bold" as="h2">{title}</T>
          <TextBtn label={closeLabel} tone="secondary" center={false} />
        </Row>
        <div style={{flex: 1, overflow: 'hidden', padding: SP.gutter, paddingTop: SP.block, display: 'flex', flexDirection: 'column', gap: SP.component}}>{children}</div>
        {footer && <div style={{padding: SP.gutter, paddingTop: SP.component, display: 'flex', flexDirection: 'column', gap: SP.chips}}>{footer}</div>}
      </div>
    </>
  );
}

/** §2-7 완료 알약 토스트(어두운 유리). */
export function Toast({text, icon = 'voted'}: {text: string; icon?: AppIconName}) {
  return (
    <div style={{position: 'absolute', left: '50%', bottom: 132, transform: 'translateX(-50%)', zIndex: 6}}>
      <LiquidGlass tone="clear" shape="pill" elevation="floating" isRow vAlign="center" gap={1.5} paddingInline={4} height={44}>
        <AppIcon name={icon} size="sm" tone="onAccent" />
        <T role="body" weight="bold" tone="onAccent" style={{whiteSpace: 'nowrap'}}>{text}</T>
      </LiquidGlass>
    </div>
  );
}

/** Tossface 그림 한 글자(그림 자리 하나에만). 글꼴이 없으면 시스템 그림 글자로 보입니다. */
export const Face = ({emoji, size = 64, label}: {emoji: string; size?: number; label?: string}) => (
  <span role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{fontFamily: 'Tossface, sans-serif', fontSize: size, lineHeight: 1}}>{emoji}</span>
);
