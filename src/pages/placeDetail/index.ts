/**
 * 음식점 상세 화면의 탭 목록입니다. 상세 화면은 구구당 강남본점, 자매수산, 할머니의 부뚜막 강남역점에 있습니다.
 * 탭마다 파일 하나(<가게>/<탭>Tab.tsx)이고, 홈 탭 파일은 탭 줄 위에 놓는 가게 머리 부분(HomeHeader)도 내보냅니다.
 * 탭 순서와 이름은 캡처 속 탭 줄과 같습니다. 캡처에 '사진' 탭 화면은 없어서 넣지 않았습니다.
 */
import type {ComponentType} from 'react';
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

export type PlaceDetailKey = 'gugudang' | 'jamaesusan' | 'halmeoni';
export type PlaceDetailTab = {key: string; label: string; Content: ComponentType};
export type PlaceDetail = {name: string; Header: ComponentType; tabs: PlaceDetailTab[]};

export const placeDetails: Record<PlaceDetailKey, PlaceDetail> = {
  gugudang: {
    name: '구구당 강남본점',
    Header: GugudangHeader,
    tabs: [
      {key: 'home', label: '홈', Content: GugudangHome},
      {key: 'news', label: '소식', Content: GugudangNews},
      {key: 'menu', label: '메뉴', Content: GugudangMenu},
      {key: 'booking', label: '예약', Content: GugudangBooking},
      {key: 'review', label: '리뷰', Content: GugudangReview},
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
      {key: 'around', label: '주변', Content: JamaesusanAround},
      {key: 'info', label: '정보', Content: JamaesusanInfo},
    ],
  },
  // 2026-12-07 팀 피그마 12주차_화면의 '홈화면 3' 줄(795:2890 등)입니다. 탭 줄은 캡처처럼 '사진' 없이 7개입니다.
  halmeoni: {
    name: '할머니의 부뚜막 강남역점',
    Header: HalmeoniHeader,
    tabs: [
      {key: 'home', label: '홈', Content: HalmeoniHome},
      {key: 'news', label: '소식', Content: HalmeoniNews},
      {key: 'menu', label: '메뉴', Content: HalmeoniMenu},
      {key: 'booking', label: '예약', Content: HalmeoniBooking},
      {key: 'review', label: '리뷰', Content: HalmeoniReview},
      {key: 'around', label: '주변', Content: HalmeoniAround},
      {key: 'info', label: '정보', Content: HalmeoniInfo},
    ],
  },
};
