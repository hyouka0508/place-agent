/**
 * 할머니의 부뚜막 강남역점 예약 탭입니다. 팀 피그마 12주차_화면의 예약 캡처(795:2992)를 옮겼습니다.
 * 위에서부터 쿠폰 상자, 검색칸, '방문예약 1' 제목, 예약 상품 카드 한 개입니다.
 * 이 상품은 캡처에 별점이 없어서 '2~8명 · 리뷰 1'만 씁니다.
 */
import {chipDates} from '../generic/data';
import {VStack} from '@astryxdesign/core/Stack';
import {bookingPhotos} from '../../../assets/places/halmeoni/photos/booking';
import {BookingProductList, BookingSearch, BookingTitle, CouponBox, TabBody} from '../sections/news';
import type {BookingProductData, CouponData} from '../sections/news';

// 날짜 칩은 오늘부터 모임 날짜(12월 19일)까지입니다. 모임 날짜를 골라 둡니다(2026-12-15 C5).
const {labels: dates, meetingIndex: selectedDate} = chipDates();

const coupons: CouponData[] = [{photo: bookingPhotos.eggCoupon, title: '들기름 계란후라이 쿠폰', tag: '알림받기'}];

const products: BookingProductData[] = [
  {
    photo: bookingPhotos.visit,
    photoHeight: 187,
    badge: '바로확정',
    title: '할머니의 부뚜막 강남역점',
    capacity: '2~8명',
    reviews: 1,
    description: '오전, 오후 첫 타임 한정 예약 상품입니다. 그 외 시간대는 예약이 불가합니다. 예약 관련 궁금하신 사항은 매장으로 문의 부탁드립니다.',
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
