/**
 * 지역·후보·지도 시안(G5, G7, G14)만 쓰는 부품입니다. 공통 부품(_shared)은 읽기만 합니다.
 * 규칙: 간격은 --pa-space-*, 글자는 T 역할, 아이콘은 SEED 12·16·20·24, 누르는 것은 44 이상, 유리는 떠 있는 것에만.
 */
import type {CSSProperties, ReactNode} from 'react';
import {motion} from 'motion/react';
import {AppIcon, type AppIconName} from '../../../index';
import {photo} from '../../_fixtures/data';
import {Avatar, Col, ConditionCount, Photo, RankDot, Row, T, Tag, TextBtn} from '../../_shared/parts';
import {DUR, Press, useMotion} from '../../_shared/motion';
import {EASE_WORD, ease, legDetail, type Candidate, type Hub, type Leg} from './data';

/* ---------- 누르는 줄 ---------- */

/** 줄 전체가 눌리는 버튼(높이 44 이상). 모양 없이 내용만 감쌉니다. 누르면 Press(card 0.985)로 살짝 작아집니다. */
export function PressRow({label, children, style, minHeight = 'var(--pa-touch-target)'}: {label?: string; children: ReactNode; style?: CSSProperties; minHeight?: number | string}) {
  return (
    <Press kind="card" label={label} style={{display: 'flex', alignItems: 'center', gap: 'var(--pa-space-component)', width: '100%', minHeight, ...style}}>
      {children}
    </Press>
  );
}

/* ---------- 지역 카드 ---------- */

const EASE_TONE = {good: 'positive', check: 'secondary', bad: 'critical'} as const;
const BAR = {good: 'var(--pa-color-map-route)', check: 'var(--color-icon-secondary)', bad: 'var(--pa-color-critical)'} as const;

/**
 * 사람 한 줄(G5 B): 얼굴 28 · 이름/출발지와 이동 방법 · 오른쪽 분(굵게, 고정폭 숫자).
 * 아래 4px 막대는 가장 긴 시간 대비 길이(어디가 먼지 한눈에). 편해요는 글로 쓰지 않고 막대 색으로만 둡니다.
 */
export function PersonTime({leg, hub, max, hasBar = true}: {leg: Leg; hub: Hub; max: number; hasBar?: boolean}) {
  const tone = ease(hub, leg);
  return (
    <Col gap="text" style={{paddingBlock: 'var(--pa-space-tight)'}}>
      <Row gap="component" style={{minHeight: 'var(--pa-touch-target)'}}>
        <Avatar who={leg.who} letter={leg.name.slice(0, 1)} />
        <Col gap="tight" style={{flex: 1}}>
          <T role="label" weight="bold">{leg.name}</T>
          <Row gap="text">
            <AppIcon name={leg.mode === 'car' ? 'car' : 'subway'} size="sm" tone="secondary" />
            <T role="caption" tone="secondary">{`${leg.origin} · ${legDetail(leg)}`}</T>
          </Row>
        </Col>
        <Col gap="tight" style={{alignItems: 'flex-end'}}>
          <T role="label" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${leg.minutes}분`}</T>
          {tone !== 'good' && <T role="caption" weight="medium" tone={EASE_TONE[tone]}>{EASE_WORD[tone]}</T>}
        </Col>
      </Row>
      {hasBar && (
        <div aria-hidden style={{height: 4, borderRadius: 4, backgroundColor: 'var(--color-background-muted)', marginInlineStart: 'calc(28px + var(--pa-space-component))'}}>
          <div style={{width: `${Math.round((leg.minutes / max) * 100)}%`, height: '100%', borderRadius: 4, backgroundColor: BAR[tone]}} />
        </div>
      )}
    </Col>
  );
}

/** 아직 조건을 고르는 사람(점선 얼굴). */
export function WaitingPerson({who, name, origin}: {who: Leg['who']; name: string; origin: string}) {
  return (
    <Row gap="component" style={{minHeight: 'var(--pa-touch-target)'}}>
      <Avatar who={who} letter={name.slice(0, 1)} isWaiting />
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight="bold" tone="secondary">{name}</T>
        <T role="caption" tone="secondary">{`${origin} · 조건을 고르고 있어요`}</T>
      </Col>
      <T role="caption" tone="secondary">기다리는 중</T>
    </Row>
  );
}

/** 이동 시간 계산 실패 줄. 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법. */
export function FailedPerson({who, name, origin}: {who: Leg['who']; name: string; origin: string}) {
  return (
    <Row gap="component" align="flex-start" style={{minHeight: 'var(--pa-touch-target)'}}>
      <Avatar who={who} letter={name.slice(0, 1)} />
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight="bold">{name}</T>
        <T role="caption" tone="secondary">{`${origin}에서 오는 시간을 계산하지 못했어요.`}</T>
        <div style={{alignSelf: 'flex-start'}}><TextBtn label="다시 계산하기" icon="refresh" center={false} /></div>
      </Col>
      <T role="label" weight="bold" tone="secondary">-</T>
    </Row>
  );
}

/* ---------- 불러오는 중·오류·알림 ---------- */

/** 자리 표시 막대(움직이지 않음, 줄이기 설정과 무관). */
export const Skel = ({w = '100%', h = 14, r = 6, style}: {w?: number | string; h?: number | string; r?: number; style?: CSSProperties}) => (
  <span aria-hidden style={{display: 'block', width: w, height: h, borderRadius: r, backgroundColor: 'var(--color-background-muted)', flexShrink: 0, ...style}} />
);

/** 카드 안 오류(아이콘 20 + 무엇이 안 됐는지 + 바뀐 것 없음 + 다시 하는 버튼). */
export function CardError({title, body, action}: {title: string; body: string; action: string}) {
  return (
    <Col gap="component" style={{alignItems: 'center', paddingBlock: 'var(--pa-space-block)', textAlign: 'center'}}>
      <AppIcon name="warning" size="lg" tone="secondary" />
      <Col gap="text" style={{alignItems: 'center'}}>
        <T role="label" weight="bold">{title}</T>
        <T role="body" tone="secondary" isMultiline>{body}</T>
      </Col>
      <TextBtn label={action} icon="refresh" />
    </Col>
  );
}

/**
 * 되돌리기 알림(불투명 어두운 면, 48). 유리 토스트와 달리 누를 것이 있어 읽기 쉬운 불투명 면을 씁니다.
 * 위치: 입력창 위(아래 132). 4초 뒤 사라짐(시안에서는 고정).
 */
export function SnackBar({text, action, icon = 'checkCircle'}: {text: string; action?: string; icon?: AppIconName}) {
  return (
    <div role="status" style={{position: 'absolute', insetInline: 'var(--pa-space-gutter)', bottom: 132, zIndex: 6, minHeight: 48, borderRadius: 'var(--pa-radius-photo)', backgroundColor: 'var(--color-text-primary)', boxShadow: 'var(--pa-glass-shadow)', display: 'flex', alignItems: 'center', gap: 'var(--pa-space-component)', paddingInline: 'var(--pa-space-gutter)', paddingInlineEnd: action ? 'var(--pa-space-between-chips)' : undefined}}>
      <AppIcon name={icon} size="sm" tone="onAccent" isFilled />
      <T role="body" weight="medium" tone="onAccent" style={{flex: 1}}>{text}</T>
      {action && (
        <button type="button" style={{minHeight: 'var(--pa-touch-target)', minWidth: 'var(--pa-touch-target)', paddingInline: 'var(--pa-space-between-chips)', border: 0, background: 'none', color: 'var(--pa-color-person-blue-bg)', cursor: 'pointer'}}>
          <T role="body" weight="bold" style={{color: 'inherit'}}>{action}</T>
        </button>
      )}
    </div>
  );
}

/* ---------- 후보 ---------- */

/**
 * 가게 위치·가격 한 줄. 세 묶음(G5·G7·G14)이 같은 모양을 씁니다: "6번 출구에서 걸어서 2분 · 1인 2만~3만 원".
 * 앱 글 walkText("교대역에서 걸어서 3분")와 같은 말투에 출구만 앞에 둡니다. 좁으면 자르지 않고 두 줄로 내립니다.
 */
export const walkLine = (c: Candidate) => `${c.exit}에서 걸어서 ${c.walk}분`;
export const metaLine = (c: Candidate) => `${walkLine(c)} · ${c.price}`;
/**
 * 메타 글: 가운뎃점 사이 조각은 한 덩어리(inline-block)라 줄이 넘치면 가운뎃점 자리에서 내립니다("1인 2만~" / "3만 원"처럼 갈리지 않게).
 * 조각 하나가 한 줄보다 길면(200% 글자) 그 조각 안에서만 줄을 바꿉니다.
 */
export function Meta({parts, role = 'caption'}: {parts: string[]; role?: 'caption' | 'body'}) {
  return (
    <T role={role} tone="secondary">
      {parts.map((p, i) => (
        <span key={p}>
          {/* 가운뎃점은 앞 조각 끝에 붙여, 줄이 바뀌어도 새 줄이 점으로 시작하지 않게 합니다. */}
          <span style={{display: 'inline-block', maxWidth: '100%'}}>{i < parts.length - 1 ? `${p} ·` : p}</span>
          {i < parts.length - 1 && ' '}
        </span>
      ))}
    </T>
  );
}
export const metaParts = (c: Candidate, withCategory?: boolean) => [...(withCategory ? [c.category] : []), walkLine(c), c.price];
/** 예전 이름(1차 시안). 지금은 metaLine과 같습니다. */
export const metaShort = metaLine;

/**
 * 조건 충족 줄: 공통 부품 ConditionCount(정한 것 14)를 그대로 씁니다. "조건 7/9 충족" + "미리 알아둘 점 2개".
 * 표기·색·체크 위치는 공통 부품이 정하므로 여기서 따로 그리지 않습니다.
 */
export function FitLine({c}: {c: Candidate}) {
  const total = c.ok + c.check + c.no;
  return <ConditionCount ok={c.ok} total={total} notes={total - c.ok} size="sm" />;
}

/**
 * 이름 위 이유 한 줄. 파랑은 고름·누르는 것에만 쓰므로(정한 것 14) 뜻에 따라 색을 나눕니다.
 * 다른 점("…달라요")은 주황 + 느낌표 16, 맞는 점("…맞아요")은 초록 + 체크 16, 그 밖의 사실("가장 저렴해요")은 회색.
 */
export function ReasonLine({text}: {text: string}) {
  const kind = /달라요$/.test(text) ? 'diff' : /맞아요$/.test(text) ? 'fit' : 'plain';
  const tone = kind === 'diff' ? 'caution' : kind === 'fit' ? 'positive' : 'secondary';
  return (
    <Row gap="text" style={{gap: 'var(--pa-icon-gap-md)'}}>
      {kind !== 'plain' && <AppIcon name={kind === 'diff' ? 'warning' : 'checkCircle'} size="sm" tone={tone} style={{flexShrink: 0}} />}
      <T role="caption" weight="medium" tone={tone}>{text}</T>
    </Row>
  );
}

/** 두 줄에서 자르는 이름(긴 가게 이름). */
export const clamp2: CSSProperties = {display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', whiteSpace: 'normal'};
export const clamp1: CSSProperties = {overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'};

/** 2·3순위 줄(G7 B): 썸네일 64(1:1, 모서리 8) + 이유/이름/메타 + 꺾쇠. 줄 전체가 상세로 갑니다. 높이 80(위아래 8). */
export function CandRow({c, rank, noPhoto, name, badge}: {c: Candidate; rank: number; noPhoto?: boolean; name?: string; badge?: ReactNode}) {
  const n = name ?? c.name;
  return (
    <PressRow label={`${rank}순위 ${n} 상세보기`} minHeight={80} style={{alignItems: 'flex-start', flexWrap: 'wrap', paddingBlock: 'var(--pa-space-between-chips)'}}>
      <Thumb c={c} rank={rank} noPhoto={noPhoto} name={n} />
      {/* 글자를 크게 해 옆 칸이 120보다 좁아지면 글 묶음이 사진 아래로 내려갑니다. */}
      <Col gap="tight" style={{flex: '1 1 120px', minWidth: 0}}>
        {badge ?? <ReasonLine text={c.reason} />}
        <T role="label" weight="bold" style={clamp2}>{n}</T>
        <Meta parts={metaParts(c)} />
      </Col>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" style={{alignSelf: 'center'}} />
    </PressRow>
  );
}

/** 썸네일 64(1:1, 모서리 8) + 순위 원 20. G7 B 줄과 G14 C 가게 카드가 같은 것을 씁니다. */
export const Thumb = ({c, rank, noPhoto, name}: {c: Candidate; rank: number; noPhoto?: boolean; name?: string}) => (
  <Photo src={noPhoto ? undefined : photo(c.id)} alt={`${name ?? c.name} 사진`} size={64} radius="var(--pa-place-radius)">
    <RankDot n={rank} style={{position: 'absolute', left: 4, top: 4}} />
  </Photo>
);

/** 새로 찾은 곳 이름표 + 이유(한 줄에). */
export const NewBadge = ({c}: {c: Candidate}) => (
  <Col gap="tight">
    <div><Tag label="새로 찾은 곳" /></div>
    <ReasonLine text={c.reason} />
  </Col>
);

/** 순위 바뀜 표시(아이콘 12 + micro). */
export const RankMoved = ({down}: {down?: boolean}) => (
  <Row gap="tight" style={{gap: 'var(--pa-icon-gap-sm)'}}>
    <AppIcon name="chevronDown" size="xs" tone="secondary" style={down ? undefined : {transform: 'rotate(180deg)'}} />
    <T role="micro" weight="bold" tone="secondary">{down ? '순위 내려감' : '순위 올라감'}</T>
  </Row>
);

/** 이유 줄(카드 A): 누구의 어떤 조건에 맞는지. 이름은 굵게 하지 않고 한 문장으로 씁니다. */
export const FOR_WHOM: Record<string, string> = {
  'gyodae-05': '재원 님 한식·고기, 민지 님 국물에 맞아요',
  'gyodae-09': '재원 님 한식, 서연 님 예산에 맞아요',
  'gyodae-21': '세 곳 중 가장 저렴하고 역에서 2분이에요',
  'gyodae-22': '재원 님 조건에 모두 맞아요',
  'gyodae-01': '서연 님 회·해산물에 맞아요',
};

/** 사진 위 작은 글 알약(어두운 반투명, 사진 개수 자리와 같은 색). */
export const PhotoPill = ({text, style}: {text: string; style?: CSSProperties}) => (
  <span style={{position: 'absolute', height: 24, paddingInline: 'var(--pa-space-between-chips)', borderRadius: 'var(--pa-radius-full)', backgroundColor: 'var(--pa-color-photo-count-bg)', display: 'inline-flex', alignItems: 'center', ...style}}>
    <T role="micro" weight="bold" tone="onAccent" style={{fontVariantNumeric: 'tabular-nums'}}>{text}</T>
  </span>
);

/** 가로 넘기기의 '다음 카드 끝자락'(넘침 없이 화면 안에서 잘린 모양만 그립니다). */
export function PeekEdge({c, width = 20, height}: {c: Candidate; width?: number; height: number | string}) {
  const src = photo(c.id);
  return (
    <div aria-hidden style={{width, height, flexShrink: 0, borderRadius: 'var(--radius-page, 16px) 0 0 var(--radius-page, 16px)', border: '1px solid var(--color-border)', borderRight: 0, overflow: 'hidden', backgroundColor: 'var(--color-background-surface, #fff)'}}>
      <div style={{height: '46%', backgroundColor: 'var(--pa-color-photo-empty)', backgroundImage: src ? `url(${src})` : undefined, backgroundSize: 'cover', backgroundPosition: 'left center'}} />
    </div>
  );
}

/** 넘기기 위치 점(현재 하나만 길게). 넘기면 점 길이가 300ms(standard)로 옮겨 갑니다. */
export function PageDots({count, at}: {count: number; at: number}) {
  const {tr} = useMotion();
  return (
    <Row style={{justifyContent: 'center', gap: 'var(--pa-icon-gap-sm)'}} aria-hidden>
      {Array.from({length: count}, (_, i) => (
        <motion.span key={i} initial={false} animate={{width: i === at ? 16 : 6}} transition={tr.standard(DUR.large)} style={{height: 6, borderRadius: 6, backgroundColor: i === at ? 'var(--color-text-primary)' : 'var(--pa-color-radio-border)'}} />
      ))}
    </Row>
  );
}
