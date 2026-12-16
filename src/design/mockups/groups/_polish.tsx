/**
 * 다듬기(A 추천) 묶음 G1·G2·G4·G9·G11·G12·G13이 같이 쓰는 작은 틀입니다(design/mockups-polish).
 * 공통 부품(_shared/parts.tsx)을 고치지 않으려고 이 묶음들 안에서만 씁니다. 이름이 g로 시작하지 않아 묶음 목록(index.ts)에는 잡히지 않습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {mascotMedia} from '../../../assets';
import {AppIcon, GlassIconButton, LiquidGlass, type AppIconName} from '../../index';
import {Col, Composer, Row, SP, T} from '../_shared/parts';

/** 한 장 화면 틀: 스크롤되는 내용 + 아래 고정 영역(있을 때). */
export function Screen({children, footer, top = 'var(--pa-space-section)', bg, style}: {children: ReactNode; footer?: ReactNode; top?: string; bg?: string; style?: CSSProperties}) {
  return (
    <div style={{position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: bg ?? 'var(--color-background-body, #fff)'}}>
      <div style={{flex: 1, overflow: 'hidden', paddingInline: SP.gutter, paddingTop: top, display: 'flex', flexDirection: 'column', ...style}}>{children}</div>
      {footer && (
        <div style={{padding: SP.gutter, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', display: 'flex', flexDirection: 'column', gap: SP.chips, backgroundColor: 'var(--color-background-body, #fff)'}}>
          {footer}
        </div>
      )}
    </div>
  );
}

/** 헤더 이름표 아래 상태 한 줄(G4). 'ask'는 사람이 확인할 일이 있을 때 강조색 + 꺾쇠로 누를 수 있어요. */
export type MascotStatus = {text: string; kind?: 'quiet' | 'ask'};

/** 지금 앱 헤더의 캐릭터(그린이)와 이름표. 지금 느낌을 지키려고 가운데 슬롯에 그대로 둡니다. status가 있으면 이름 아래 한 줄을 더합니다. */
export function Mascot({size = 40, isTyping, status}: {size?: number; isTyping?: boolean; status?: MascotStatus}) {
  return (
    <Col style={{alignItems: 'center', gap: 'var(--pa-space-tight)'}}>
      <img src={(isTyping ? mascotMedia.Typing : mascotMedia.Default).image} alt="" width={size} height={size} style={{display: 'block'}} />
      <T role="micro" weight="bold" tone="secondary">그린이</T>
      {status && (
        <Row gap="tight" aria-live="polite">
          <T role="micro" tone={status.kind === 'ask' ? 'accent' : 'secondary'} weight={status.kind === 'ask' ? 'bold' : 'normal'}>{status.text}</T>
          {status.kind === 'ask' && <AppIcon name="chevronRightSmall" size="xs" tone="accent" />}
        </Row>
      )}
    </Col>
  );
}

/** 유리 글 버튼(헤더 오른쪽 '시나리오' 같은 짧은 글). 높이 44. */
export function GlassTextButton({label}: {label: string}) {
  return (
    <LiquidGlass tone="regular" shape="pill" elevation="resting" isRow vAlign="center" paddingInline={4} height={44}>
      <T role="body" weight="bold" style={{whiteSpace: 'nowrap'}}>{label}</T>
    </LiquidGlass>
  );
}

/** G4 A 헤더: 왼쪽 1칸(기록), 가운데 캐릭터, 오른쪽 '시나리오'. 버튼 지름 44, 가장자리 16, 높이 56. */
export function ChatHeader({hasDot = true, center, right = <GlassTextButton label="시나리오" />, isTyping, status}: {hasDot?: boolean; center?: ReactNode; right?: ReactNode; isTyping?: boolean; status?: MascotStatus}) {
  return (
    <Row style={{position: 'absolute', top: 0, insetInline: 0, height: 56 + 16, paddingInline: SP.gutter, paddingTop: 8, justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3, background: 'linear-gradient(var(--color-background-body, #fff) 55%, rgba(255,255,255,0))'}}>
      <span style={{position: 'relative'}}>
        <GlassIconButton icon="menu" label="대화 기록 열기" />
        {hasDot && <span aria-label="새 기록 있음" style={{position: 'absolute', top: 2, right: 2, width: 8, height: 8, borderRadius: 8, backgroundColor: 'var(--pa-color-critical)', border: '1.5px solid #fff'}} />}
      </span>
      {center ?? <Mascot isTyping={isTyping} status={status} />}
      {right}
    </Row>
  );
}

/** 대화 화면(G4 A 리듬: 같은 사람 8, 사람 바뀜 20, 말과 카드 12). 각 덩어리는 Turn으로 나눕니다. */
export function Chat({children, placeholder = '궁금한 걸 물어봐도 돼요', header, overlay, anchor = 'bottom', composer}: {children: ReactNode; placeholder?: string; header?: ReactNode; overlay?: ReactNode; anchor?: 'top' | 'bottom'; composer?: ReactNode}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)'}}>
      {header ?? <ChatHeader />}
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: anchor === 'bottom' ? 'flex-end' : 'flex-start', paddingTop: 88, paddingBottom: 112, paddingInline: SP.gutter, gap: SP.block}}>
        {children}
      </div>
      {composer ?? <Composer placeholder={placeholder} />}
      {overlay}
    </div>
  );
}

/** 한 사람의 말 묶음(안쪽 간격은 말과 카드 12). */
export const Turn = ({children, gap = 'component'}: {children: ReactNode; gap?: keyof typeof SP}) => <Col gap={gap}>{children}</Col>;

/** 아이콘 + 글 한 줄(안내 줄). */
export function IconLine({icon, children, tone = 'secondary'}: {icon: AppIconName; children: ReactNode; tone?: 'primary' | 'secondary'}) {
  return (
    <Row gap="chips" align="flex-start">
      <AppIcon name={icon} size="sm" tone="secondary" style={{marginTop: 3, flexShrink: 0}} />
      <T role="body" tone={tone} isMultiline as="p">{children}</T>
    </Row>
  );
}

/** 번호 원(검정 20) + 글. */
export function Step({n, title, sub}: {n: number; title: string; sub?: string}) {
  return (
    <Row gap="component" align="flex-start">
      <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, marginTop: 1, flexShrink: 0, backgroundColor: 'var(--color-text-primary)', color: '#fff', fontSize: 'var(--pa-text-micro-size)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span>
      <Col gap="tight">
        <T role="label" weight="bold">{title}</T>
        {sub && <T role="body" tone="secondary" isMultiline>{sub}</T>}
      </Col>
    </Row>
  );
}

/** 글자 크게(200%) 흉내: 안쪽을 두 배로 확대해 한 줄에 들어가는 글자 수를 반으로 줄입니다. */
/** 높이는 휴대폰 틀(874)의 반이라야 확대 뒤 틀을 꼭 채웁니다(퍼센트 높이는 확대와 함께 계산이 어긋나 고정값을 씁니다). */
/** 글자 크게(200%) 흉내. 안의 공통 버튼은 mockups.css의 .mk-large 규칙으로 글이 잘리지 않고 두 줄로 내려가요. */
export const LargeText = ({children}: {children: ReactNode}) => <div className="mk-large" style={{zoom: 2, height: 437}}>{children}</div>;

/** 목록 묶음(inset list): 바깥 선과 모서리만, 줄 사이는 선. */
export function InsetList({children}: {children: ReactNode}) {
  return (
    <div style={{border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', overflow: 'hidden', backgroundColor: 'var(--color-background-surface, #fff)'}}>
      {children}
    </div>
  );
}
export function ListRow({lead, title, sub, trail, isLast, minHeight = 56, isPressed}: {lead?: ReactNode; title: ReactNode; sub?: ReactNode; trail?: ReactNode; isLast?: boolean; minHeight?: number; isPressed?: boolean}) {
  return (
    <Row gap="component" style={{minHeight, paddingInline: SP.gutter, paddingBlock: SP.component, borderBottom: isLast ? undefined : '1px solid var(--color-border)', backgroundColor: isPressed ? 'var(--color-background-muted)' : undefined}}>
      {lead}
      <Col gap="tight" style={{flex: 1}}>
        {typeof title === 'string' ? <T role="label" weight="bold">{title}</T> : title}
        {sub && (typeof sub === 'string' ? <T role="caption" tone="secondary" isMultiline>{sub}</T> : sub)}
      </Col>
      {trail}
    </Row>
  );
}

/** 작은 진행 원(16). 시안은 정지 그림이고, 운영에서는 지금 Spinner를 씁니다. */
export function Spinner({size = 16}: {size?: number}) {
  return (
    <span role="img" aria-label="가져오는 중" style={{width: size, height: size, borderRadius: size, border: '2px solid var(--color-border)', borderTopColor: 'var(--color-accent)', display: 'inline-block', flexShrink: 0}} />
  );
}
