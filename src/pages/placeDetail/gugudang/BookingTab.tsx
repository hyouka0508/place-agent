/**
 * 구구당 강남본점 예약 탭입니다. 네이버 플레이스 예약 탭 캡처를 옮겼습니다.
 * 위에서부터 검색칸, '방문예약 2' 제목, 점심 예약과 저녁 예약 카드입니다.
 */
import {chipDates} from '../generic/data';
import {VStack} from '@astryxdesign/core/Stack';
import {bookingPhotos} from '../../../assets/places/gugudang/photos/booking';
import {BookingProductList, BookingSearch, BookingTitle, TabBody} from '../sections/news';
import type {BookingProductData} from '../sections/news';

// 날짜 칩은 오늘부터 모임 날짜(12월 19일)까지입니다. 모임 날짜를 골라 둡니다(2026-12-15 C5).
const {labels: dates, meetingIndex: selectedDate} = chipDates();

const products: BookingProductData[] = [
  {
    photo: bookingPhotos.lunch,
    photoHeight: 192,
    badge: '바로확정',
    title: '구구당 점심 예약',
    capacity: '2~22명',
    rating: '4.54',
    reviews: 95,
    description: '예약이 마감되면 예약이 안되오니 참고 해주세요. 남은 좌석은 현장에서 순서대로 안내해 드립니다',
    dates,
    selectedDate,
  },
  {
    photo: bookingPhotos.dinner,
    photoHeight: 192,
    badge: '바로확정',
    title: '구구당 저녁 예약',
    capacity: '2~22명',
    rating: '4.75',
    reviews: 17,
    description: '예약이 마감되면 예약이 안되오니 참고 해주세요 남은 좌석은 현장에서 순서대로 안내해 드립니다',
    dates,
    selectedDate,
  },
];

export default function BookingTab() {
  return (
    <TabBody>
      <BookingSearch />
      <VStack gap={5} paddingBlockStart={1}>
        <BookingTitle title="방문예약" count={2} />
        <BookingProductList products={products} />
      </VStack>
    </TabBody>
  );
}
