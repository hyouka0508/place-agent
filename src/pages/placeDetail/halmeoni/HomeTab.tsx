/**
 * 할머니의 부뚜막 강남역점 홈 탭입니다. 팀 피그마 12주차_화면 '홈화면 3'(795:2890)의 캡처를 컴포넌트로 옮겼습니다.
 * 글은 캡처에 있는 그대로 적었고, 말줄임표로 잘린 글은 잘린 그대로 두었습니다.
 * 캡처 맨 위의 지도와 검색창, 광고(맛동여지도 띠), connect+ 안내, 아래 고정 버튼 줄, 캡처 앱 띠는 옮기지 않았습니다.
 * 구역 모양은 sections/home.tsx에 있습니다.
 *
 * 아직 만들지 않은 것: AI 브리핑 아래(클립, 방문자 사진, 리뷰, 블로그 리뷰, 지도, 비슷한 맛집 등).
 * 피그마의 선명한 캡처가 AI 브리핑까지만 있어서, 팀이 아래쪽 캡처를 다시 넣으면 이어서 만듭니다(2026-12-07).
 */
import {chipDates} from '../generic/data';
import {VStack} from '@astryxdesign/core/Stack';
import {homePhotos as p} from '../../../assets/places/halmeoni/photos/home';
import {
  AiBriefing,
  BookingSection,
  CouponBox,
  HomeHeaderView,
  InfoRows,
  MenuSection,
  StatsSection,
  type AiBriefingData,
  type HomeHeaderData,
  type InfoData,
  type StatsData,
} from '../sections/home';

const HEADER: HomeHeaderData = {
  name: '할머니의 부뚜막 강남역점',
  category: '한식',
  rating: '4.89',
  reviews: '리뷰 1,949',
  hasCoupon: true,
  hours: {status: '영업 중', detail: '20:20에 라스트오더'},
  distance: {value: '13km', area: '서울 서초구'},
  photos: [
    {photo: p.header1, width: 294},
    {photo: p.header2, width: 129},
  ],
};

// 날짜 칩은 오늘부터 모임 날짜(12월 19일)까지 이어 보여 주고 모임 날짜를 골라 둡니다(2026-12-15 C5).
const {labels: DATES, meetingIndex: MEETING_INDEX} = chipDates();

const INFO: InfoData = {
  address: '서울 서초구 강남대로 359 대우도씨에빛2 1층 112, 113호',
  subway: {line: '2', text: '강남역 5번 출구에서 55m'},
  directions: '강남역 한식 맛집 할머니의 부뚜막 강남역점 [오시는 길] ...',
  hours: {status: '영업 중', detail: '20:20에 라스트오더'},
  phone: '0507-1378-0965',
  url: 'https://www.grandmabuttumak.com',
  links: [],
  amenities: '단체 이용 가능, 무선 인터넷, 남/녀 화장실 구분, 포장, 유아의자...',
};

const STATS: StatsData = {
  menus: ['부뚜막정식', '청국장백반', '방앗간 들기름계란...'],
  day: '월요일',
  time: '오전 11시',
  bars: [{height: 6, label: '9'}, {height: 6}, {height: 55, label: '11', isPeak: true}, {height: 40}, {height: 26, label: '13'}],
  average: '2만원대',
};

const AI: AiBriefingData = {
  intro: '사용자 리뷰를 바탕으로 매력 포인트를 요약했습니다.',
  points: [
    {
      text: '할머니의 부뚜막 강남역점은 강남역에서 접근성 좋은 한식 맛집으로, 부뚜막 정식부터 직화오징어볶음까지 다양한 메뉴를 제공합니다.',
      who: '밍밍이',
      more: '+2',
    },
    {
      text: '내부 인테리어는 따뜻한 우드톤과 꽃무늬 벽지로 정겨운 분위기를 연출하며, 단체석과 바테이블 등 좌석 옵션이 다양해 혼밥부터 단체 모임까지 모두 적합합니다.',
      who: 'Bin',
      more: '+2',
    },
  ],
  sources: '출처 6건 전체보기',
  cards: [
    {name: '밍밍이', date: '26.03.11.', quote: '강남역맛집 할머니의부뚜막 부뚜막정식2인 또 먹어도 맛있는 또간...'},
    // 캡처에서 오른쪽이 화면 밖으로 잘려 첫 줄 끝을 읽을 수 없습니다. 보이는 두 줄을 이어 적었습니다.
    {name: '띠디', date: '26.09.02.', quote: '강남역에서 점심 메뉴를 고 있다면 강남역맛집 할머니의'},
  ],
};

export default function HomeTab() {
  return (
    <VStack>
      <CouponBox photo={p.coupon} label="알림받기한 고객님들께 드려요" title="들기름 계란후라이 쿠폰" />
      <BookingSection items={[{photo: p.booking, title: '할머니의 부뚜막 강남역점', meta: '2~8명 · 리뷰 1'}]} dates={DATES} selectedDate={MEETING_INDEX} />
      <InfoRows data={INFO} />
      <StatsSection data={STATS} />
      <MenuSection
        count="6"
        items={[
          {photo: p.menu1, name: '부뚜막 정식', price: '14,000원', isMain: true},
          {photo: p.menu2, name: '청국장 백반', price: '10,000원', isMain: true},
          {photo: p.menu3, name: '직화오징어불백(2인)', price: '32,000원', isMain: true},
        ]}
      />
      <AiBriefing data={AI} />
    </VStack>
  );
}

/** 탭 줄 위에 놓는 가게 머리 부분입니다(이름, 별점, 영업 상태, 버튼, 사진). */
export function HomeHeader() {
  return <HomeHeaderView data={HEADER} />;
}
