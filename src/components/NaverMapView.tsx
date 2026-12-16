/**
 * 네이버 지도입니다(react-naver-maps). 지도 키는 VITE_NAVER_MAP_KEY_ID에 넣습니다.
 *
 * - 지도 키(Client ID)는 원래 브라우저에서 지도를 부를 때 주소에 실리는 값이라 VITE_를 붙입니다.
 *   네이버 클라우드 콘솔에 등록한 Web 서비스 URL에서만 지도가 뜹니다. Client Secret은 쓰지 않습니다.
 * - 키가 없거나 인증에 실패하면(주소 미등록 등) 지도 대신 fallback을 보여 줍니다.
 * - 대화 화면 안에 들어가는 지도라서 끌기와 확대를 막았습니다. 손가락으로 대화를 넘길 때 지도가 움직이지 않습니다.
 * - 이름표는 지역 카드의 이름표와 같은 StatusChip입니다. 점이 없으면 좌표의 가운데에, 점이 있으면 점 바로 위에 둡니다.
 * - 지역 카드에는 출발 장소에서 만남 지역까지 점선을 그립니다. 실제 이동 경로가 아니라 곧은 선입니다(피그마 지역 지도와 같음).
 */
import {Component, createContext, useContext, useCallback, useState, type CSSProperties, type ReactNode} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Container, CustomOverlay, NaverMap, NavermapsProvider, Polyline} from 'react-naver-maps';
import type {LatLng} from '../shared/locations';
import {StatusChip} from './chips';

const KEY_ID = import.meta.env.VITE_NAVER_MAP_KEY_ID as string | undefined;

/** 지도를 그릴 수 있는지입니다. 키가 없거나 인증에 실패하면 false입니다. */
const MapAvailable = createContext(false);

/** 앱 바깥에 한 번 둡니다. 지도 스크립트는 처음 지도를 그릴 때 불러옵니다. */
export function MapProvider({children}: {children: ReactNode}) {
  const [isFailed, setIsFailed] = useState(false);
  if (!KEY_ID || window.location.hostname === '127.0.0.1') return <MapAvailable.Provider value={false}>{children}</MapAvailable.Provider>;
  return (
    <NavermapsProvider ncpKeyId={KEY_ID} onAuthFailure={() => setIsFailed(true)}>
      <MapAvailable.Provider value={!isFailed}>{children}</MapAvailable.Provider>
    </NavermapsProvider>
  );
}

/**
 * 지도 스크립트를 불러오지 못하면(네트워크, 차단) react-naver-maps가 오류를 던집니다.
 * 잡지 않으면 앱 전체가 하얗게 비므로(2026-12-16 검수에서 재현), 지도 자리에서만 fallback으로 바꿉니다.
 */
class MapBoundary extends Component<{fallback: ReactNode; children: ReactNode}, {isBroken: boolean}> {
  state = {isBroken: false};
  static getDerivedStateFromError() {
    return {isBroken: true};
  }
  componentDidCatch() {
    console.warn('[map] 네이버 지도를 그리지 못해 대신 목록을 보여 줍니다.');
  }
  render() {
    return this.state.isBroken ? this.props.fallback : this.props.children;
  }
}

export type MapMarker = {
  key: string;
  position: LatLng;
  label: string;
  isCenter?: boolean;
  /** 후보 지도의 1순위입니다. 이름표를 파란 바탕으로 그립니다. */
  isFirst?: boolean;
  /** true이면 좌표에 점을 찍고 이름표를 점 위(또는 아래)에 둡니다(지역 카드의 출발 장소와 만남 지역). */
  hasDot?: boolean;
  /** 고르지 않은 지역입니다. 점을 회색으로 작게 그립니다. */
  isMuted?: boolean;
  /** 점이 있을 때 이름표 자리입니다. 서로 겹치지 않게 나눌 때 씁니다(기본: 위). */
  labelAt?: LabelAt;
};
export type LabelAt = 'above' | 'below' | 'left' | 'right';

/** 두 점을 잇는 점선입니다(지역 카드의 출발 장소 → 만남 지역). 실제 이동 경로가 아니라 곧은 선입니다. */
export type MapRoute = {key: string; from: LatLng; to: LatLng};

const FRAME: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: 'var(--pa-map-height)',
  borderRadius: 'var(--pa-radius-photo)',
  backgroundColor: 'var(--pa-color-map-bg)',
  overflow: 'hidden',
};
// CustomOverlay는 요소의 왼쪽 위를 좌표에 맞춥니다. 이름표의 가운데가 좌표에 오도록 옮깁니다.
const LABEL: CSSProperties = {transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap'};
// 점이 있으면 이름표를 점의 위, 아래, 옆에 둡니다.
const GAP = 'var(--spacing-3)';
const LABEL_AT: Record<LabelAt, string> = {
  above: `translate(-50%, calc(-100% - ${GAP}))`,
  below: `translate(-50%, ${GAP})`,
  left: `translate(calc(-100% - ${GAP}), -50%)`,
  right: `translate(${GAP}, -50%)`,
};
// 피그마 지역 지도의 점과 같은 모양입니다(파란 점 지름 16, 초록 점 지름 24, 흰 테두리).
const DOT: CSSProperties = {
  transform: 'translate(-50%, -50%)',
  width: 'var(--pa-map-dot-size)',
  height: 'var(--pa-map-dot-size)',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-color-map-route)',
  border: 'var(--pa-map-dot-border) solid var(--color-background-surface)',
  boxShadow: 'var(--pa-shadow-tag)',
  boxSizing: 'border-box',
};
const DOT_CENTER: CSSProperties = {
  ...DOT,
  width: 'var(--pa-map-dot-center-size)',
  height: 'var(--pa-map-dot-center-size)',
  backgroundColor: 'var(--pa-color-map-center)',
};

const DOT_MUTED: CSSProperties = {...DOT, backgroundColor: 'var(--color-icon-secondary)'};
const dotOf = (marker: MapMarker) => (marker.isCenter ? DOT_CENTER : marker.isMuted ? DOT_MUTED : DOT);
const labelOf = (marker: MapMarker): CSSProperties => (marker.hasDot ? {transform: LABEL_AT[marker.labelAt ?? 'above'], whiteSpace: 'nowrap'} : LABEL);
const chipOf = (marker: MapMarker) => <StatusChip label={marker.label} kind={marker.isFirst ? 'mapFirst' : marker.isCenter ? 'mapCenter' : 'map'} />;

/** 배경 길입니다(가로·세로 100 기준). */
const ROADS = ['M0 74 L100 34', 'M40 0 L58 100', 'M0 60 L100 58', 'M82 0 L74 100'];

/**
 * 지도를 그릴 수 없거나 불러오는 동안 보여 주는 위치 그림입니다(G5 C). 실제 좌표로 동서남북 자리만 맞추고, 축척은 맞추지 않습니다.
 * 강과 길은 지도처럼 보이게 하는 배경이고 실제 모양이 아닙니다. 한강 띠만 실제 위도(37.525 근처)에 놓습니다.
 */
function MapSketch({markers, routes, label, style}: {markers: MapMarker[]; routes: MapRoute[]; label: string; style: CSSProperties}) {
  const lats = markers.map((marker) => marker.position.lat);
  const lngs = markers.map((marker) => marker.position.lng);
  const spread = (value: number, values: number[]) => (value - Math.min(...values)) / (Math.max(...values) - Math.min(...values) || 1);
  const at = (point: LatLng) => ({x: 16 + spread(point.lng, lngs) * 68, y: 80 - spread(point.lat, lats) * 62});
  const river = Math.max(-20, Math.min(120, at({lat: 37.525, lng: 127}).y));
  return (
    <VStack role="img" aria-label={label} style={style}>
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden style={{position: 'absolute', inset: 0}}>
        <path d={`M0 ${river - 2} C 25 ${river - 6}, 45 ${river + 5}, 70 ${river} S 100 ${river + 1}, 100 ${river + 1}`} fill="none" stroke="var(--pa-color-map-water)" strokeWidth="6" />
        <g fill="none" stroke="var(--pa-color-map-road)" strokeWidth="4">
          {ROADS.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}
        </g>
      </svg>
      <svg width="100%" height="100%" aria-hidden style={{position: 'absolute', inset: 0}}>
        {routes.map((item) => {
          const [from, to] = [at(item.from), at(item.to)];
          return <line key={item.key} x1={`${from.x}%`} y1={`${from.y}%`} x2={`${to.x}%`} y2={`${to.y}%`} stroke="var(--pa-color-map-route)" strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />;
        })}
      </svg>
      {markers.map((marker) => {
        const {x, y} = at(marker.position);
        const spot: CSSProperties = {position: 'absolute', insetInlineStart: `${x}%`, insetBlockStart: `${y}%`, zIndex: marker.isCenter ? 2 : 1};
        return (
          <VStack key={marker.key} aria-hidden style={{...spot, width: 0, height: 0}}>
            {marker.hasDot && <VStack style={{...dotOf(marker), position: 'absolute'}} />}
            <HStack style={{...labelOf(marker), position: 'absolute'}}>{chipOf(marker)}</HStack>
          </VStack>
        );
      })}
    </VStack>
  );
}

/** 모든 점이 보이도록 위아래, 왼쪽 오른쪽에 여백을 둔 영역입니다. */
function boundsOf(points: LatLng[]) {
  const lats = points.map((point) => point.lat);
  const lngs = points.map((point) => point.lng);
  const latPad = (Math.max(...lats) - Math.min(...lats)) * 0.15;
  const lngPad = (Math.max(...lngs) - Math.min(...lngs)) * 0.15;
  return {
    south: Math.min(...lats) - latPad,
    north: Math.max(...lats) + latPad,
    west: Math.min(...lngs) - lngPad,
    east: Math.max(...lngs) + lngPad,
  };
}

/**
 * 지도 SDK는 선 색에 CSS 변수를 받지 않으므로, 화면에 적용된 팀 테마 값을 읽어서 넘깁니다.
 * 처음 그릴 때는 아직 값을 읽지 못해서 선을 그리지 않고, 읽은 뒤에 그립니다.
 */
function useRouteColor(isNeeded: boolean) {
  const [color, setColor] = useState<string | null>(null);
  const ref = useCallback((element: HTMLElement | null) => {
    if (isNeeded && element) setColor(getComputedStyle(element).getPropertyValue('--pa-color-map-route').trim() || null);
  }, [isNeeded]);
  return {color, ref};
}

type NaverMapViewProps = {
  markers: MapMarker[];
  routes?: MapRoute[];
  /** 화면 읽기 프로그램이 읽는 지도 설명입니다. 예: '후보 음식점 위치 지도' */
  label: string;
  /** 지도를 그릴 수 없을 때와 불러오는 동안 보여 줄 것입니다. 없으면 아무것도 보여 주지 않습니다. */
  fallback?: ReactNode;
  /** 지도를 그릴 수 없으면 같은 자리에 위치 그림을 그립니다(지역 카드). */
  hasSketch?: boolean;
  /** 카드 위쪽 끝까지 채웁니다. 모서리는 카드를 따르고 높이는 200입니다. */
  isBleed?: boolean;
};

export default function NaverMapView({markers, routes = [], label, fallback: given = null, hasSketch = false, isBleed = false}: NaverMapViewProps) {
  const frame = isBleed ? {...FRAME, height: 200, borderRadius: 0} : FRAME;
  const fallback = hasSketch ? <MapSketch markers={markers} routes={routes} label={label} style={frame} /> : given;
  const isAvailable = useContext(MapAvailable);
  const route = useRouteColor(isAvailable && routes.length > 0);
  if (!isAvailable || markers.length === 0) return <>{fallback}</>;
  const isSingle = markers.length === 1;

  return (
    <MapBoundary fallback={fallback}>
    <Container ref={route.ref} role="img" aria-label={label} style={frame} fallback={fallback}>
      <NaverMap
        {...(isSingle ? {defaultCenter: markers[0].position, defaultZoom: 16} : {defaultBounds: boundsOf(markers.map((marker) => marker.position))})}
        draggable={false}
        scrollWheel={false}
        pinchZoom={false}
        keyboardShortcuts={false}
        disableDoubleClickZoom
        disableDoubleTapZoom
        disableTwoFingerTapZoom
        zoomControl={false}
        scaleControl={false}
        mapDataControl={false}>
        {route.color &&
          routes.map((item) => (
            <Polyline
              key={item.key}
              path={[item.from, item.to]}
              strokeColor={route.color ?? undefined}
              strokeWeight={3}
              strokeStyle="shortdash"
              strokeLineCap="round"
            />
          ))}
        {markers.map((marker) =>
          marker.hasDot ? (
            <CustomOverlay key={`${marker.key}-dot`} position={marker.position} zIndex={marker.isCenter ? 2 : 1}>
              <VStack style={dotOf(marker)} />
            </CustomOverlay>
          ) : null,
        )}
        {markers.map((marker) => (
          <CustomOverlay key={marker.key} position={marker.position} zIndex={marker.isCenter || marker.isFirst ? 4 : 3}>
            <HStack style={labelOf(marker)}>{chipOf(marker)}</HStack>
          </CustomOverlay>
        ))}
      </NaverMap>
    </Container>
    </MapBoundary>
  );
}
