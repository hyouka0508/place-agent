/**
 * 지도에 쓰는 좌표입니다(위도, 경도).
 *
 * - 음식점 주소는 네이버 플레이스 캡처(src/assets/places)에 나온 주소입니다. 할머니의 부뚜막은 캡처가 없어서 카카오맵의 주소를 썼습니다.
 * - 좌표는 2026-12-05에 OpenStreetMap에서 주소로 찾은 값입니다. 신촌과 강남은 2호선 역 자리입니다.
 * - '새 후보(이름 미정)'는 주소가 없어서 지도에 나오지 않습니다.
 */
import type {UserId} from './people.js';
import type {PlaceId} from './places.js';

export type LatLng = {lat: number; lng: number};

export const PLACE_LOCATIONS: Partial<Record<PlaceId, LatLng & {address: string}>> = {
  jamaesusan: {lat: 37.5008535, lng: 127.0277005, address: '서울 강남구 봉은사로18길 90'},
  gugudang: {lat: 37.5032822, lng: 127.027881, address: '서울 강남구 강남대로102길 35'},
  halmeoni: {lat: 37.4947815, lng: 127.0285871, address: '서울 서초구 강남대로 359'},
};

/** 참가자의 출발 장소(PEOPLE의 start)입니다. */
export const START_LOCATIONS: Record<UserId, LatLng> = {
  ara: {lat: 37.3985874, lng: 127.2520406}, // 경기광주역
  jaeyeon: {lat: 37.6031689, lng: 127.0135211}, // 정릉역
  jiwon: {lat: 37.555134, lng: 126.936893}, // 신촌역(2호선)
};

/** 만남 지역(D02)의 가운데입니다. */
export const GANGNAM: LatLng = {lat: 37.497952, lng: 127.027619};
