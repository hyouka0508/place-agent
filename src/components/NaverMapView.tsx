/**
 * 네이버 지도입니다(react-naver-maps). 지도 키는 VITE_NAVER_MAP_KEY_ID에 넣습니다.
 *
 * - 지도 키(Client ID)는 원래 브라우저에서 지도를 부를 때 주소에 실리는 값이라 VITE_를 붙입니다.
 *   네이버 클라우드 콘솔에 등록한 Web 서비스 URL에서만 지도가 뜹니다. Client Secret은 쓰지 않습니다.
 * - 키가 없거나 인증에 실패하면(주소 미등록 등) 지도 대신 fallback을 보여 줍니다.
 * - 대화 화면 안에 들어가는 지도라서 끌기와 확대를 막았습니다. 손가락으로 대화를 넘길 때 지도가 움직이지 않습니다.
 * - 이름표는 지역 카드의 이름표와 같은 StatusChip이고, 좌표의 가운데에 오도록 반씩 옮겼습니다.
 */
import {createContext, useContext, useState, type CSSProperties, type ReactNode} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {Container, CustomOverlay, NaverMap, NavermapsProvider} from 'react-naver-maps';
import type {LatLng} from '../shared/locations';
import {StatusChip} from './chips';

const KEY_ID = import.meta.env.VITE_NAVER_MAP_KEY_ID as string | undefined;

/** 지도를 그릴 수 있는지입니다. 키가 없거나 인증에 실패하면 false입니다. */
const MapAvailable = createContext(false);

/** 앱 바깥에 한 번 둡니다. 지도 스크립트는 처음 지도를 그릴 때 불러옵니다. */
export function MapProvider({children}: {children: ReactNode}) {
  const [isFailed, setIsFailed] = useState(false);
  if (!KEY_ID) return <MapAvailable.Provider value={false}>{children}</MapAvailable.Provider>;
  return (
    <NavermapsProvider ncpKeyId={KEY_ID} onAuthFailure={() => setIsFailed(true)}>
      <MapAvailable.Provider value={!isFailed}>{children}</MapAvailable.Provider>
    </NavermapsProvider>
  );
}

export type MapMarker = {key: string; position: LatLng; label: string; isCenter?: boolean};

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

type NaverMapViewProps = {
  markers: MapMarker[];
  /** 화면 읽기 프로그램이 읽는 지도 설명입니다. 예: '후보 음식점 위치 지도' */
  label: string;
  /** 지도를 그릴 수 없을 때와 불러오는 동안 보여 줄 것입니다. 없으면 아무것도 보여 주지 않습니다. */
  fallback?: ReactNode;
};

export default function NaverMapView({markers, label, fallback = null}: NaverMapViewProps) {
  const isAvailable = useContext(MapAvailable);
  if (!isAvailable || markers.length === 0) return <>{fallback}</>;
  const isSingle = markers.length === 1;

  return (
    <Container role="img" aria-label={label} style={FRAME} fallback={fallback}>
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
        {markers.map((marker) => (
          <CustomOverlay key={marker.key} position={marker.position} zIndex={marker.isCenter ? 2 : 1}>
            <HStack style={LABEL}>
              <StatusChip label={marker.label} kind={marker.isCenter ? 'mapCenter' : 'map'} />
            </HStack>
          </CustomOverlay>
        ))}
      </NaverMap>
    </Container>
  );
}
