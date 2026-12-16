/**
 * 지역·후보 지도 대역(G5, G7, G14 전용). 공통 MapStandIn(_shared/parts.tsx)은 고치지 않고 여기서 따로 그립니다.
 * - 바탕·경로·점 크기는 지도 토큰(--pa-color-map-*, --pa-map-dot-*)만 씁니다.
 * - 팀 결정: 모임 지역 이름표는 초록(--pa-color-map-center), 후보 지도 1순위 이름표는 파랑(--color-accent).
 * - 지도 위 글자는 micro 12/16 굵게. 이름표 높이 24, 흰 바탕 + 그림자 1.
 */
import type {CSSProperties, ReactNode} from 'react';
import {AppIcon, GlassIconButton} from '../../../index';
import {PopScale} from '../../_shared/motion';
import {T} from '../../_shared/parts';
import {HUB_XY, ORIGIN_XY, STATION_XY, type XY} from './data';

/** 토큰에 없는 값(이유와 함께). */
const RAW = {
  /** 한강 띠. 지도 바탕보다 한 단계 진한 파랑(시안 전용, 토큰 후보). */
  water: '#D6E4F5',
  /** 도로. 지도 바탕 위 흰 선. */
  road: '#FFFFFF',
} as const;

type LabelTone = 'plain' | 'center' | 'first' | 'dark';
const LABEL: Record<LabelTone, {bg: string; fg: string}> = {
  plain: {bg: 'var(--color-background-surface, #fff)', fg: 'var(--color-text-primary)'},
  center: {bg: 'var(--pa-color-map-center)', fg: 'var(--color-on-accent, #fff)'},
  first: {bg: 'var(--color-accent)', fg: 'var(--color-on-accent, #fff)'},
  dark: {bg: 'var(--color-text-primary)', fg: 'var(--color-on-accent, #fff)'},
};

/** 지도 이름표(높이 24, 알약). */
export function MapLabel({text, tone = 'plain', icon}: {text: string; tone?: LabelTone; icon?: 'subway' | 'walk' | 'car'}) {
  const look = LABEL[tone];
  return (
    <span
      style={{
        height: 24,
        paddingInline: 'var(--pa-space-between-chips)',
        borderRadius: 'var(--pa-radius-full)',
        backgroundColor: look.bg,
        color: look.fg,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--pa-icon-gap-sm)',
        boxShadow: 'var(--pa-shadow-1)',
        whiteSpace: 'nowrap',
      }}
    >
      {icon && <AppIcon name={icon} size="xs" />}
      <T role="micro" weight="bold" tone={tone === 'plain' ? 'primary' : 'onAccent'}>{text}</T>
    </span>
  );
}

const at = (p: XY): CSSProperties => ({position: 'absolute', left: `${p.x * 100}%`, top: `${p.y * 100}%`, transform: 'translate(-50%, -50%)'});

/** 지도 점(테두리 흰 3). */
function Dot({size, color, thin}: {size: string; color: string; thin?: boolean}) {
  return <span aria-hidden style={{display: 'block', width: size, height: size, borderRadius: '50%', backgroundColor: color, border: `${thin ? '2px' : 'var(--pa-map-dot-border, 3px)'} solid #fff`, boxShadow: 'var(--pa-shadow-1)', boxSizing: 'border-box'}} />;
}

export type MapHub = {id: 'gyodae' | 'sadang' | 'gangnam'; label: string; isOn?: boolean; labelAt?: 'below' | 'above' | 'right' | 'left'};
export type MapPin = {n: number; at: XY; name?: string; isOn?: boolean; isDim?: boolean; sub?: string};

/** 점과 이름표 묶음. 이름표는 점 아래가 기본이고 겹치면 위·옆으로 옮깁니다. */
function Marker({p, dot, label, labelAt = 'below'}: {p: XY; dot: ReactNode; label?: ReactNode; labelAt?: MapHub['labelAt']}) {
  const dir: Record<NonNullable<MapHub['labelAt']>, CSSProperties> = {
    below: {top: '100%', left: '50%', transform: 'translate(-50%, 4px)'},
    above: {bottom: '100%', left: '50%', transform: 'translate(-50%, -4px)'},
    right: {left: '100%', top: '50%', transform: 'translate(4px, -50%)'},
    left: {right: '100%', top: '50%', transform: 'translate(-4px, -50%)'},
  };
  return (
    <div style={{...at(p), zIndex: 1}}>
      <div style={{position: 'relative'}}>
        {dot}
        {label && <div style={{position: 'absolute', width: 'max-content', ...dir[labelAt]}}>{label}</div>}
      </div>
    </div>
  );
}

/** 후보 핀: 숫자 원. 1순위 파랑, 나머지 검정. 고른 핀은 28에서 PopScale 1.15로 '톡' 커지고(약 32) 이름표가 붙습니다. */
function Pin({pin}: {pin: MapPin}) {
  const size = pin.isOn ? 28 : 24;
  const bg = pin.isDim ? 'var(--color-icon-secondary, #8A8F98)' : pin.n === 1 ? 'var(--color-accent)' : 'var(--color-text-primary)';
  return (
    <Marker
      p={pin.at}
      dot={
        <PopScale selected={!!pin.isOn} origin="50% 50%">
        <span
          aria-label={`${pin.n}순위${pin.name ? ` ${pin.name}` : ''}`}
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            backgroundColor: bg,
            border: '2px solid #fff',
            boxShadow: 'var(--pa-shadow-1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
          }}
        >
          <T role={pin.isOn ? 'body' : 'micro'} weight="bold" tone="onAccent" style={{fontVariantNumeric: 'tabular-nums'}}>{pin.n}</T>
        </span>
        </PopScale>
      }
      label={pin.name ? <MapLabel text={pin.sub ? `${pin.name} · ${pin.sub}` : pin.name} tone={pin.isOn ? (pin.n === 1 ? 'first' : 'dark') : pin.n === 1 && !pin.isDim ? 'first' : 'plain'} /> : undefined}
    />
  );
}

/**
 * 지도 대역.
 * - mode 'region': 세 출발지 + 모임 지역(초록) + 점선 경로. 다른 지역 후보도 흰 점으로 그릴 수 있습니다.
 * - mode 'places': 교대역(역 아이콘) + 후보 핀. ring을 주면 역에서 걷는 거리 원을 그립니다.
 */
export function PlacesMap({
  mode,
  height = 'var(--pa-map-height, 170px)',
  radius = 'var(--pa-radius-photo)',
  label,
  hubs = [],
  routesTo,
  pins = [],
  ring,
  showOrigins = true,
  expandLabel,
  isMini,
  children,
  style,
}: {
  mode: 'region' | 'places';
  height?: number | string;
  radius?: string | number;
  label: string;
  hubs?: MapHub[];
  routesTo?: MapHub['id'];
  pins?: MapPin[];
  ring?: {r: number; label: string};
  showOrigins?: boolean;
  /** 오른쪽 아래 '지도 크게 보기' 유리 버튼(카드 안 지도일 때만). */
  expandLabel?: string;
  /** 72 썸네일: 이름표를 빼고 점만 그립니다. */
  isMini?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  const target = routesTo ? HUB_XY[routesTo] : undefined;
  return (
    <div role="img" aria-label={label} style={{position: 'relative', height, borderRadius: radius, overflow: 'hidden', backgroundColor: 'var(--pa-color-map-bg)', flexShrink: 0, ...style}}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}} aria-hidden>
        <defs>
          <pattern id="pl-blocks" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M6 0H0V6" fill="none" stroke="rgba(0,0,0,.035)" strokeWidth="0.4" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#pl-blocks)" />
        {mode === 'region' ? (
          <>
            {/* 한강(출발지 수유와 남쪽 사이). 위치는 어림입니다. */}
            <path d="M0 44 C 25 40, 45 50, 70 45 S 100 46, 100 46" fill="none" stroke={RAW.water} strokeWidth="5" />
            <path d="M0 74 L100 34" stroke={RAW.road} strokeWidth="1.4" vectorEffect="non-scaling-stroke" style={{strokeWidth: 4}} />
            <path d="M40 0 L58 100" stroke={RAW.road} strokeWidth="1.4" vectorEffect="non-scaling-stroke" style={{strokeWidth: 4}} />
            <path d="M0 60 L100 58" stroke={RAW.road} strokeWidth="1" vectorEffect="non-scaling-stroke" style={{strokeWidth: 3}} />
          </>
        ) : (
          <>
            <path d="M0 50 L100 50" stroke={RAW.road} vectorEffect="non-scaling-stroke" style={{strokeWidth: 8}} />
            <path d="M48 0 L48 100" stroke={RAW.road} vectorEffect="non-scaling-stroke" style={{strokeWidth: 8}} />
            <path d="M0 20 L100 26 M0 82 L100 78 M20 0 L16 100 M78 0 L82 100" stroke={RAW.road} vectorEffect="non-scaling-stroke" style={{strokeWidth: 3}} />
          </>
        )}
        {mode === 'region' && target && showOrigins &&
          Object.values(ORIGIN_XY).map((o) => (
            <line key={o.label} x1={o.x * 100} y1={o.y * 100} x2={target.x * 100} y2={target.y * 100} stroke="var(--pa-color-map-route)" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" style={{strokeWidth: 1.5}} />
          ))}
      </svg>

      {mode === 'places' && ring && (
        <div aria-hidden style={{...at(STATION_XY), width: ring.r * 2, height: ring.r * 2, borderRadius: '50%', border: '1.5px dashed var(--pa-color-map-route)', backgroundColor: 'rgba(43,123,247,.06)'}}>
          <div style={{position: 'absolute', left: '50%', top: 0, transform: 'translate(-50%, -50%)'}}>
            <MapLabel text={ring.label} />
          </div>
        </div>
      )}

      {mode === 'region' && showOrigins &&
        Object.values(ORIGIN_XY).map((o) => (
          <Marker key={o.label} p={o} dot={<Dot size={isMini ? '10px' : 'var(--pa-map-dot-size, 16px)'} color="var(--pa-color-map-route)" thin={isMini} />} label={isMini ? undefined : <MapLabel text={o.label} />} labelAt={o.label === '수유역' ? 'right' : 'below'} />
        ))}

      {mode === 'region' &&
        hubs.map((h) => (
          <Marker
            key={h.id}
            p={HUB_XY[h.id]}
            labelAt={h.labelAt}
            dot={h.isOn ? <Dot size={isMini ? '16px' : 'var(--pa-map-dot-center-size, 24px)'} color="var(--pa-color-map-center)" thin={isMini} /> : <Dot size="var(--pa-map-dot-size, 16px)" color="var(--color-icon-secondary, #8A8F98)" />}
            label={isMini ? undefined : <MapLabel text={h.label} tone={h.isOn ? 'center' : 'plain'} />}
          />
        ))}

      {mode === 'places' && (
        <Marker
          p={STATION_XY}
          dot={
            <span aria-label="교대역" style={{width: 24, height: 24, borderRadius: '50%', backgroundColor: 'var(--pa-color-map-center)', border: '2px solid #fff', boxShadow: 'var(--pa-shadow-1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxSizing: 'border-box'}}>
              <AppIcon name="subway" size="sm" />
            </span>
          }
          label={<MapLabel text="교대역" tone="center" />}
        />
      )}
      {mode === 'places' && pins.map((p) => <Pin key={p.n} pin={p} />)}

      {expandLabel && (
        <div style={{position: 'absolute', right: 'var(--pa-space-component)', bottom: 'var(--pa-space-component)', zIndex: 2}}>
          <GlassIconButton icon="map" label={expandLabel} tone="strong" elevation="floating" iconSize="md" />
        </div>
      )}
      {children}
    </div>
  );
}
