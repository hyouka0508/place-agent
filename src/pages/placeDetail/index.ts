/**
 * 음식점 상세 화면의 탭 목록입니다(2026-12-15 C5: 모든 가게가 상세를 엽니다).
 *
 * - 손작업 세 곳(구구당 강남본점, 자매수산, 할머니의 부뚜막 강남역점)은 예전 화면을 그대로 씁니다.
 *   탭마다 파일 하나(<가게>/<탭>Tab.tsx)이고, 홈 탭 파일은 탭 줄 위의 가게 머리 부분(HomeHeader)도 내보냅니다.
 *   피그마 탭 줄(홈 소식 메뉴 예약 리뷰 사진 주변 정보)에 맞춰 '사진' 탭을 리뷰와 주변 사이에 더했습니다.
 *   사진은 그 가게 탭들이 이미 쓰는 사진에서 고릅니다. 나머지 탭은 바꾸지 않았습니다.
 * - 그 밖의 가게는 장소 데이터로 그리는 공통 상세 화면(generic/)을 씁니다.
 * - 가게는 id(`<hub>-<slug>`)로 찾고, 손작업 세 곳은 id나 이름이 맞으면 손작업 화면을 엽니다(R1 데이터로 id가 바뀌어도 열림).
 */
import {createElement, type ComponentType} from 'react';
import {homePhotos as gugudangHome} from '../../assets/places/gugudang/photos/home';
import {menuPhotos as gugudangMenu} from '../../assets/places/gugudang/photos/menu';
import {reviewPhotos as gugudangReview} from '../../assets/places/gugudang/photos/review';
import {homePhotos as halmeoniHome} from '../../assets/places/halmeoni/photos/home';
import {menuPhotos as halmeoniMenu} from '../../assets/places/halmeoni/photos/menu';
import {reviewPhotos as halmeoniReview} from '../../assets/places/halmeoni/photos/review';
import {homePhotos as jamaesusanHome} from '../../assets/places/jamaesusan/photos/home';
import {menuPhotos as jamaesusanMenu} from '../../assets/places/jamaesusan/photos/menu';
import {reviewPhotos as jamaesusanReview} from '../../assets/places/jamaesusan/photos/review';
import {PLACES, type PlaceId} from '../../shared/places';
import type {PlaceRecord} from '../../shared/v2/placeSchema';
import {genericDetail} from './generic';
import {pickGalleryPhotos} from './generic/data';
import {LegacyPhotoTab} from './generic/PhotoTab';
import GugudangAround from './gugudang/AroundTab';
import GugudangBooking from './gugudang/BookingTab';
import GugudangHome, {HomeHeader as GugudangHeader} from './gugudang/HomeTab';
import GugudangInfo from './gugudang/InfoTab';
import GugudangMenu from './gugudang/MenuTab';
import GugudangNews from './gugudang/NewsTab';
import GugudangReview from './gugudang/ReviewTab';
import HalmeoniAround from './halmeoni/AroundTab';
import HalmeoniBooking from './halmeoni/BookingTab';
import HalmeoniHome, {HomeHeader as HalmeoniHeader} from './halmeoni/HomeTab';
import HalmeoniInfo from './halmeoni/InfoTab';
import HalmeoniMenu from './halmeoni/MenuTab';
import HalmeoniNews from './halmeoni/NewsTab';
import HalmeoniReview from './halmeoni/ReviewTab';
import JamaesusanAround from './jamaesusan/AroundTab';
import JamaesusanBooking from './jamaesusan/BookingTab';
import JamaesusanCoupon from './jamaesusan/CouponTab';
import JamaesusanHome, {HomeHeader as JamaesusanHeader} from './jamaesusan/HomeTab';
import JamaesusanInfo from './jamaesusan/InfoTab';
import JamaesusanMenu from './jamaesusan/MenuTab';
import JamaesusanNews from './jamaesusan/NewsTab';
import JamaesusanReview from './jamaesusan/ReviewTab';

/** 상세 화면을 여는 가게 id입니다. 2판부터 모든 가게(PLACES)가 상세를 엽니다. */
export type PlaceDetailKey = PlaceId;
/** 손작업 상세 화면이 있는 세 곳입니다. */
export type LegacyDetailKey = 'gugudang' | 'jamaesusan' | 'halmeoni';
export type PlaceDetailTab = {key: string; label: string; Content: ComponentType};
export type PlaceDetail = {name: string; Header: ComponentType; tabs: PlaceDetailTab[]; record?: PlaceRecord};

const legacyHeaderPhotos = /^(header|visitor)\d/;
const gugudangPhotos = [...pickGalleryPhotos([gugudangHome], legacyHeaderPhotos), ...pickGalleryPhotos([gugudangMenu, gugudangReview])];
const halmeoniPhotos = [...pickGalleryPhotos([halmeoniHome], legacyHeaderPhotos), ...pickGalleryPhotos([halmeoniMenu, halmeoniReview])];
const jamaesusanPhotos = [...pickGalleryPhotos([jamaesusanHome], legacyHeaderPhotos), ...pickGalleryPhotos([jamaesusanMenu, jamaesusanReview])];
const GugudangPhoto = () => createElement(LegacyPhotoTab, {photos: gugudangPhotos});
const HalmeoniPhoto = () => createElement(LegacyPhotoTab, {photos: halmeoniPhotos});
const JamaesusanPhoto = () => createElement(LegacyPhotoTab, {photos: jamaesusanPhotos});

export const placeDetails: Record<LegacyDetailKey, PlaceDetail> = {
  gugudang: {
    name: '구구당 강남본점',
    Header: GugudangHeader,
    tabs: [
      {key: 'home', label: '홈', Content: GugudangHome},
      {key: 'news', label: '소식', Content: GugudangNews},
      {key: 'menu', label: '메뉴', Content: GugudangMenu},
      {key: 'booking', label: '예약', Content: GugudangBooking},
      {key: 'review', label: '리뷰', Content: GugudangReview},
      {key: 'photo', label: '사진', Content: GugudangPhoto},
      {key: 'around', label: '주변', Content: GugudangAround},
      {key: 'info', label: '정보', Content: GugudangInfo},
    ],
  },
  jamaesusan: {
    name: '자매수산',
    Header: JamaesusanHeader,
    tabs: [
      {key: 'home', label: '홈', Content: JamaesusanHome},
      {key: 'coupon', label: '쿠폰', Content: JamaesusanCoupon},
      {key: 'news', label: '소식', Content: JamaesusanNews},
      {key: 'menu', label: '메뉴', Content: JamaesusanMenu},
      {key: 'booking', label: '예약', Content: JamaesusanBooking},
      {key: 'review', label: '리뷰', Content: JamaesusanReview},
      {key: 'photo', label: '사진', Content: JamaesusanPhoto},
      {key: 'around', label: '주변', Content: JamaesusanAround},
      {key: 'info', label: '정보', Content: JamaesusanInfo},
    ],
  },
  // 2026-12-07 팀 피그마 12주차_화면의 '홈화면 3' 줄(795:2890 등)입니다. 탭 줄은 피그마 순서대로 사진 탭을 더해 8개입니다.
  halmeoni: {
    name: '할머니의 부뚜막 강남역점',
    Header: HalmeoniHeader,
    tabs: [
      {key: 'home', label: '홈', Content: HalmeoniHome},
      {key: 'news', label: '소식', Content: HalmeoniNews},
      {key: 'menu', label: '메뉴', Content: HalmeoniMenu},
      {key: 'booking', label: '예약', Content: HalmeoniBooking},
      {key: 'review', label: '리뷰', Content: HalmeoniReview},
      {key: 'photo', label: '사진', Content: HalmeoniPhoto},
      {key: 'around', label: '주변', Content: HalmeoniAround},
      {key: 'info', label: '정보', Content: HalmeoniInfo},
    ],
  },
};

/** 손작업 화면을 여는 가게입니다. 예시 데이터의 id와 실제 이름 둘 다로 찾습니다. */
const LEGACY_BY_ID: Record<string, LegacyDetailKey> = {
  'gangnam-gugudang': 'gugudang',
  'gangnam-jamaesusan': 'jamaesusan',
  'gangnam-halmeoni': 'halmeoni',
};
const LEGACY_BY_NAME: Record<string, LegacyDetailKey> = {
  '구구당 강남본점': 'gugudang',
  자매수산: 'jamaesusan',
  '할머니의 부뚜막 강남역점': 'halmeoni',
};

function legacyKeyOf(id: PlaceId): LegacyDetailKey | undefined {
  const name = PLACES[id]?.record.name;
  return LEGACY_BY_ID[id] ?? (name ? LEGACY_BY_NAME[name] : undefined);
}

const genericCache = new Map<PlaceId, PlaceDetail>();

/** 가게 id로 상세 화면을 찾습니다. 장소 데이터에 없는 id면 undefined입니다. */
export function getPlaceDetail(id: PlaceId): PlaceDetail | undefined {
  const info = PLACES[id];
  if (!info) return undefined;
  const legacy = legacyKeyOf(id);
  if (legacy) return {...placeDetails[legacy], record: info.record};
  let detail = genericCache.get(id);
  if (!detail) {
    detail = genericDetail(info.record);
    genericCache.set(id, detail);
  }
  return detail;
}

/** 상세 화면을 열 수 있는 가게인지입니다. 장소 데이터에 있는 가게는 모두 엽니다. */
export function hasPlaceDetail(id: PlaceId): boolean {
  return id in PLACES;
}
