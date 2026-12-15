/**
 * 지도에 쓰는 좌표입니다(위도, 경도).
 *
 * - 가게 좌표는 장소 데이터(src/shared/v2/data/places.ts)의 coord입니다. 예시 가게(sample)의 좌표는 역 근처로 어림한 값입니다.
 * - 1판 화면이 쓰던 키(jamaesusan, gugudang, halmeoni)도 같은 가게를 가리키게 남겨 둡니다.
 */
import {PEOPLE, USER_IDS, type UserId} from './people.js';
import {PLACES, type PlaceId} from './places.js';
import {HUBS, ORIGINS, type HubId} from './v2/travel.js';

export type LatLng = {lat: number; lng: number};

const byId: Partial<Record<PlaceId, LatLng & {address: string}>> = Object.fromEntries(
  // 좌표가 없는 가게(R1 자료 일부)는 지도에서 뺍니다.
  Object.values(PLACES).flatMap((p) =>
    p.record.coord ? [[p.id, {lat: p.record.coord.lat, lng: p.record.coord.lng, address: p.record.address.road ?? p.record.address.jibun ?? ''}]] : [],
  ),
);

/** 1판 상세 화면 키입니다. C5가 공통 상세 화면을 만들면 지웁니다. */
const LEGACY: Record<string, PlaceId> = {
  jamaesusan: 'gangnam-jamaesusan',
  gugudang: 'gangnam-gugudang',
  halmeoni: 'gangnam-halmeoni',
};

export const PLACE_LOCATIONS: Partial<Record<PlaceId, LatLng & {address: string}>> = {
  ...byId,
  ...Object.fromEntries(Object.entries(LEGACY).flatMap(([key, id]) => (byId[id] ? [[key, byId[id]]] : []))),
};

/** 참가자의 출발 장소입니다. 응답자(me)는 고른 출발지가 있으면 그 좌표를 씁니다(startOf). */
export const START_LOCATIONS: Record<UserId, LatLng> = Object.fromEntries(
  USER_IDS.map((id) => {
    const origin = PEOPLE[id].conditions?.start ?? 'jamsil';
    return [id, {lat: ORIGINS[origin].lat, lng: ORIGINS[origin].lng}];
  }),
) as Record<UserId, LatLng>;

/** 만날 지역(허브)의 가운데입니다. */
export const HUB_LOCATIONS: Record<HubId, LatLng> = Object.fromEntries(
  Object.entries(HUBS).map(([id, hub]) => [id, {lat: hub.lat, lng: hub.lng}]),
) as Record<HubId, LatLng>;

/** 1판 화면이 쓰던 강남역 좌표입니다. */
export const GANGNAM: LatLng = HUB_LOCATIONS.gangnam;
