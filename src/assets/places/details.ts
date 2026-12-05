/**
 * 음식점 상세 화면(네이버 플레이스 모양)의 탭별 캡처 조각입니다.
 * 팀 피그마의 완성 화면에서 내보냈고, 위에서 아래 순서로 이어 붙이면 한 탭의 화면이 됩니다.
 * width와 height는 402px 화면 기준 크기입니다. 파일은 2배 해상도로 저장했습니다.
 *
 * 이 파일은 scripts/figma-assets/details.py로 만들었습니다. 직접 고치지 않습니다.
 */
import gugudangHome01 from './gugudang/home-01.webp';
import gugudangHome02 from './gugudang/home-02.webp';
import gugudangHome03 from './gugudang/home-03.webp';
import gugudangHome04 from './gugudang/home-04.webp';
import gugudangHome05 from './gugudang/home-05.webp';
import gugudangHome06 from './gugudang/home-06.webp';
import gugudangHome07 from './gugudang/home-07.webp';
import gugudangHome08 from './gugudang/home-08.webp';
import gugudangNews01 from './gugudang/news-01.webp';
import gugudangNews02 from './gugudang/news-02.webp';
import gugudangNews03 from './gugudang/news-03.webp';
import gugudangNews04 from './gugudang/news-04.webp';
import gugudangNews05 from './gugudang/news-05.webp';
import gugudangMenu01 from './gugudang/menu-01.webp';
import gugudangMenu02 from './gugudang/menu-02.webp';
import gugudangMenu03 from './gugudang/menu-03.webp';
import gugudangMenu04 from './gugudang/menu-04.webp';
import gugudangMenu05 from './gugudang/menu-05.webp';
import gugudangBooking01 from './gugudang/booking-01.webp';
import gugudangBooking02 from './gugudang/booking-02.webp';
import gugudangReview01 from './gugudang/review-01.webp';
import gugudangReview02 from './gugudang/review-02.webp';
import gugudangReview03 from './gugudang/review-03.webp';
import gugudangReview04 from './gugudang/review-04.webp';
import gugudangAround01 from './gugudang/around-01.webp';
import gugudangAround02 from './gugudang/around-02.webp';
import gugudangAround03 from './gugudang/around-03.webp';
import gugudangAround04 from './gugudang/around-04.webp';
import gugudangInfo01 from './gugudang/info-01.webp';
import jamaesusanHome01 from './jamaesusan/home-01.webp';
import jamaesusanHome02 from './jamaesusan/home-02.webp';
import jamaesusanHome03 from './jamaesusan/home-03.webp';
import jamaesusanHome04 from './jamaesusan/home-04.webp';
import jamaesusanHome05 from './jamaesusan/home-05.webp';
import jamaesusanHome06 from './jamaesusan/home-06.webp';
import jamaesusanHome07 from './jamaesusan/home-07.webp';
import jamaesusanCoupon01 from './jamaesusan/coupon-01.webp';
import jamaesusanNews01 from './jamaesusan/news-01.webp';
import jamaesusanNews02 from './jamaesusan/news-02.webp';
import jamaesusanNews03 from './jamaesusan/news-03.webp';
import jamaesusanNews04 from './jamaesusan/news-04.webp';
import jamaesusanNews05 from './jamaesusan/news-05.webp';
import jamaesusanNews06 from './jamaesusan/news-06.webp';
import jamaesusanNews07 from './jamaesusan/news-07.webp';
import jamaesusanNews08 from './jamaesusan/news-08.webp';
import jamaesusanMenu01 from './jamaesusan/menu-01.webp';
import jamaesusanMenu02 from './jamaesusan/menu-02.webp';
import jamaesusanMenu03 from './jamaesusan/menu-03.webp';
import jamaesusanMenu04 from './jamaesusan/menu-04.webp';
import jamaesusanBooking01 from './jamaesusan/booking-01.webp';
import jamaesusanReview01 from './jamaesusan/review-01.webp';
import jamaesusanReview02 from './jamaesusan/review-02.webp';
import jamaesusanReview03 from './jamaesusan/review-03.webp';
import jamaesusanReview04 from './jamaesusan/review-04.webp';
import jamaesusanReview05 from './jamaesusan/review-05.webp';
import jamaesusanReview06 from './jamaesusan/review-06.webp';
import jamaesusanReview07 from './jamaesusan/review-07.webp';
import jamaesusanAround01 from './jamaesusan/around-01.webp';
import jamaesusanAround02 from './jamaesusan/around-02.webp';
import jamaesusanAround03 from './jamaesusan/around-03.webp';
import jamaesusanAround04 from './jamaesusan/around-04.webp';
import jamaesusanAround05 from './jamaesusan/around-05.webp';
import jamaesusanInfo01 from './jamaesusan/info-01.webp';
import jamaesusanInfo02 from './jamaesusan/info-02.webp';

export type PlaceDetailSlice = {src: string; width: number; height: number};
export type PlaceDetailTab = {key: string; label: string; slices: PlaceDetailSlice[]};

/** 상세 화면은 구구당 강남본점과 자매수산에만 있습니다. */
export const placeDetails = {
  gugudang: [
    {key: 'home', label: '홈', slices: [
      {src: gugudangHome01, width: 402, height: 1138},
      {src: gugudangHome02, width: 402, height: 1138},
      {src: gugudangHome03, width: 402, height: 1138},
      {src: gugudangHome04, width: 402, height: 1138},
      {src: gugudangHome05, width: 402, height: 1138},
      {src: gugudangHome06, width: 402, height: 1138},
      {src: gugudangHome07, width: 402, height: 1138},
      {src: gugudangHome08, width: 402, height: 1082},
    ]},
    {key: 'news', label: '소식', slices: [
      {src: gugudangNews01, width: 402, height: 1110},
      {src: gugudangNews02, width: 402, height: 1110},
      {src: gugudangNews03, width: 402, height: 1110},
      {src: gugudangNews04, width: 402, height: 1110},
      {src: gugudangNews05, width: 402, height: 1051},
    ]},
    {key: 'menu', label: '메뉴', slices: [
      {src: gugudangMenu01, width: 402, height: 1128},
      {src: gugudangMenu02, width: 402, height: 1128},
      {src: gugudangMenu03, width: 402, height: 1128},
      {src: gugudangMenu04, width: 402, height: 1128},
      {src: gugudangMenu05, width: 402, height: 1071},
    ]},
    {key: 'booking', label: '예약', slices: [
      {src: gugudangBooking01, width: 402, height: 665},
      {src: gugudangBooking02, width: 402, height: 665},
    ]},
    {key: 'review', label: '리뷰', slices: [
      {src: gugudangReview01, width: 402, height: 1022},
      {src: gugudangReview02, width: 402, height: 1022},
      {src: gugudangReview03, width: 402, height: 1022},
      {src: gugudangReview04, width: 402, height: 964},
    ]},
    {key: 'around', label: '주변', slices: [
      {src: gugudangAround01, width: 402, height: 1143},
      {src: gugudangAround02, width: 402, height: 1143},
      {src: gugudangAround03, width: 402, height: 1143},
      {src: gugudangAround04, width: 402, height: 839},
    ]},
    {key: 'info', label: '정보', slices: [
      {src: gugudangInfo01, width: 402, height: 1417},
    ]},
  ],
  jamaesusan: [
    {key: 'home', label: '홈', slices: [
      {src: jamaesusanHome01, width: 402, height: 1230},
      {src: jamaesusanHome02, width: 402, height: 1230},
      {src: jamaesusanHome03, width: 402, height: 1230},
      {src: jamaesusanHome04, width: 402, height: 1230},
      {src: jamaesusanHome05, width: 402, height: 1230},
      {src: jamaesusanHome06, width: 402, height: 1230},
      {src: jamaesusanHome07, width: 402, height: 1232},
    ]},
    {key: 'coupon', label: '쿠폰', slices: [
      {src: jamaesusanCoupon01, width: 402, height: 871},
    ]},
    {key: 'news', label: '소식', slices: [
      {src: jamaesusanNews01, width: 402, height: 1229},
      {src: jamaesusanNews02, width: 402, height: 1229},
      {src: jamaesusanNews03, width: 402, height: 1229},
      {src: jamaesusanNews04, width: 402, height: 1229},
      {src: jamaesusanNews05, width: 402, height: 1229},
      {src: jamaesusanNews06, width: 402, height: 1229},
      {src: jamaesusanNews07, width: 402, height: 1229},
      {src: jamaesusanNews08, width: 402, height: 1173},
    ]},
    {key: 'menu', label: '메뉴', slices: [
      {src: jamaesusanMenu01, width: 402, height: 1081},
      {src: jamaesusanMenu02, width: 402, height: 1081},
      {src: jamaesusanMenu03, width: 402, height: 1081},
      {src: jamaesusanMenu04, width: 402, height: 1024},
    ]},
    {key: 'booking', label: '예약', slices: [
      {src: jamaesusanBooking01, width: 402, height: 971},
    ]},
    {key: 'review', label: '리뷰', slices: [
      {src: jamaesusanReview01, width: 402, height: 1137},
      {src: jamaesusanReview02, width: 402, height: 1137},
      {src: jamaesusanReview03, width: 402, height: 1137},
      {src: jamaesusanReview04, width: 402, height: 1137},
      {src: jamaesusanReview05, width: 402, height: 1137},
      {src: jamaesusanReview06, width: 402, height: 1137},
      {src: jamaesusanReview07, width: 402, height: 1139},
    ]},
    {key: 'around', label: '주변', slices: [
      {src: jamaesusanAround01, width: 402, height: 1160},
      {src: jamaesusanAround02, width: 402, height: 1160},
      {src: jamaesusanAround03, width: 402, height: 1160},
      {src: jamaesusanAround04, width: 402, height: 1160},
      {src: jamaesusanAround05, width: 402, height: 1160},
    ]},
    {key: 'info', label: '정보', slices: [
      {src: jamaesusanInfo01, width: 402, height: 1041},
      {src: jamaesusanInfo02, width: 402, height: 984},
    ]},
  ],
} satisfies Record<string, PlaceDetailTab[]>;
