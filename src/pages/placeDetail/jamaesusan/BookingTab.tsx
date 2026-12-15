/**
 * 자매수산 예약 탭입니다. 네이버 플레이스 예약 탭 캡처를 옮겼습니다.
 * 위에서부터 쿠폰 상자, 검색칸, '방문예약 1' 제목, 예약 상품 카드 한 개입니다.
 */
import {chipDates} from '../generic/data';
import {VStack} from '@astryxdesign/core/Stack';
import {bookingPhotos} from '../../../assets/places/jamaesusan/photos/booking';
import {couponPhotos} from '../../../assets/places/jamaesusan/photos/coupon';
import {BookingProductList, BookingSearch, BookingTitle, CouponBox, TabBody} from '../sections/news';
import type {BookingProductData, CouponData} from '../sections/news';

// 날짜 칩은 오늘부터 모임 날짜(12월 19일)까지입니다. 모임 날짜를 골라 둡니다(2026-12-15 C5).
const {labels: dates, meetingIndex: selectedDate} = chipDates();

const coupons: CouponData[] = [
  {photo: couponPhotos.wedding, title: '[청첩장모임] 대박 서비스 쿠폰'},
  {photo: couponPhotos.corkage, title: '콜키지프리 와인/위스키/사케 쿠폰', tag: '알림받기'},
];

const products: BookingProductData[] = [
  {
    photo: bookingPhotos.visit,
    photoHeight: 190,
    badge: '신청후확정',
    title: '4~7인 예약 (3인 이하는 예약없이 방문)',
    capacity: '4~7명',
    rating: '1.5',
    reviews: 2,
    description: '예약은 전체 좌석의 25%만 받습니다. 8인 이상은 전화문의',
    dates,
    selectedDate,
  },
];

export default function BookingTab() {
  return (
    <TabBody>
      <VStack paddingInline={4}>
        <CouponBox coupons={coupons} />
      </VStack>
      <BookingSearch />
      <VStack gap={5} paddingBlockStart={1}>
        <BookingTitle title="방문예약" count={1} />
        <BookingProductList products={products} />
      </VStack>
    </TabBody>
  );
}
