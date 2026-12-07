/**
 * 자매수산 홈 탭입니다. 네이버 플레이스 홈 탭 캡처(jamaesusan-home)를 컴포넌트로 옮겼습니다.
 * 글은 캡처에 있는 그대로 적었고, 말줄임표로 잘린 글은 잘린 그대로 두었습니다.
 * 광고(카모아, 네이버지도 예약 띠)는 옮기지 않았습니다. 구역 모양은 sections/home.tsx에 있습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {homePhotos as p} from '../../../assets/places/jamaesusan/photos/home';
import {PLACE_LOCATIONS} from '../../../shared/locations';
import {
  AiBriefing,
  AroundSection,
  BlogReviews,
  BookingSection,
  ClipSection,
  CouponAndNotice,
  EditSuggestion,
  HomeHeaderView,
  InfoRows,
  MapSection,
  MenuSection,
  PlaceCardGrid,
  RelatedLinks,
  ReviewPrompt,
  StatsSection,
  VisitorMedia,
  VisitorReviews,
  type AiBriefingData,
  type AroundPlace,
  type BlogReview,
  type HomeHeaderData,
  type InfoData,
  type Keyword,
  type PlaceCard,
  type StatsData,
  type SubwayData,
  type VisitorReview,
} from '../sections/home';

const HEADER: HomeHeaderData = {
  name: '자매수산',
  category: '생선회',
  rating: '4.76',
  reviews: '리뷰 2,214',
  summary: '강남역 근처 최고의 방어집',
  photos: [
    {photo: p.header1, width: 196},
    {photo: p.header2, width: 129, isVideo: true},
    {photo: p.header3, width: 129},
  ],
};

const DATES = ['12. 5. (오늘)', '12. 6. (일)', '12. 7. (월)', '12. 8. (화)', '12. 9. (수)'];
const SUBWAY: SubwayData = {line: '2', text: '강남역 11번 출구에서 322m'};
const DIRECTIONS =
  '[지하철] 2호선, 신분당선 강남역 11번 출구에서 걸어서 5분입 니다. 11번 출구로 나온 방향 그대로, 신논현역 쪽으로 직진하세 요. 8seconds 매장을 끼고 오른쪽 언덕길로 200미터...';

const INFO: InfoData = {
  address: '서울 강남구 봉은사로18길 90',
  subway: SUBWAY,
  directions: DIRECTIONS,
  hours: {status: '곧 영업 시작', detail: '12:00에 영업 시작'},
  phone: '0507-1309-5534',
  url: 'https://jamae-susan-gangnam-hanssam.fondrat8.chat...',
  links: ['블로그', '인스타그램'],
  amenities: '예약, 포장, 남/녀 화장실 구분, 단체 이용 가능, 무선 인터넷, 주차',
};

const STATS: StatsData = {
  menus: ['방어 2인', '자매특선 해물라면 ...', '방어 3인'],
  day: '토요일',
  time: '오후 7시',
  bars: [{height: 41, label: '17'}, {height: 39}, {height: 42, label: '19', isPeak: true}, {height: 38}, {height: 22, label: '21'}],
  average: '12만원대',
};

const AI: AiBriefingData = {
  intro: '사용자 리뷰를 요약해 드립니다.',
  points: [
    {text: '자매수산은 신선한 해산물과 다양한 메뉴로 유명한 횟집입니다.', who: 'ejdhsjs', more: '+1'},
    {
      text: '대방어, 참돔, 광어 등 다양한 회 메뉴와 함께 오징어통찜, 육회낙지탕탕이, 해물라면 등 다양한 안주류도 제공합니다.',
      who: '냥쿼',
      more: '+2',
    },
    {text: '매장 내부는 넓고 쾌적하며, 테이블마다 태블릿 키오스크가 있어 주문이 편리합니다.', who: '제니', more: '+1'},
    {text: '청첩장 모임이나 단체 모임에 적합한 공간으로, 친절한 서비스와 활기찬 분위기가 특징입니다.', who: '링나나', more: '+2'},
  ],
  sources: '출처 10건 전체보기',
  cards: [
    {name: 'ejdhsjs', date: '26.06.26.', quote: '가격 대비 양도 많고 회도 신선해서 너무 맛있어요!! 단체로 와서 회...'},
    // 캡처에서 오른쪽이 화면 밖으로 잘려 첫 줄 끝 글자를 읽을 수 없습니다. 보이는 두 줄을 이어 적었습니다.
    {name: 'qwer64', date: '26.11.27.', quote: '자매수산 처음 방문인데 사람도 많고 방어가 아주 신선했어요'},
  ],
};

const KEYWORDS: Keyword[] = [
  {emoji: '😋', label: '음식이 맛있어요', count: 775},
  {emoji: '🍃', label: '재료가 신선해요', count: 529},
  {emoji: '👀', label: '매장이 넓어요', count: 261},
  {emoji: '👥', label: '단체모임 하기 좋아요', count: 226},
  {emoji: '💗', label: '친절해요', count: 202},
];

const TASTY = {emoji: '😋', label: '음식이 맛있어요'};
const REVIEWS: VisitorReview[] = [
  {
    name: '채채322',
    meta: '11.24 · 1번째 방문 · 영수증',
    text: '방어회랑 광어회 먹으러 방문했는데 전체적으로 너무 만족스러웠어요! 🥰 회도 신선하고 쫄깃해서 식감이 정말 좋았고, 두 가지를 함께 즐길 수 있어서 ...',
    photo: p.review1,
    photoCount: 4,
    keyword: TASTY,
    more: '+3',
  },
  {
    name: '우주정복3363',
    meta: '12.4 · 1번째 방문 · 예약',
    text: '겨울에 방문한 자매수산 콜키지프리에 방어까지 엄청 싱싱합니다. 추가적으로 예약 필수인거같은데, 예약 필수이고요. 저희는 금요일 저녁 방문했고 분위...',
    photo: p.review2,
    photoCount: 2,
    keyword: TASTY,
    more: '+1',
  },
  {
    name: 'NyongC',
    meta: '11.18 · 1번째 방문 · 예약',
    text: '강남역 방어 맛집으로 유명한 자매수산 예약하고 방문했어요!! 콜키지 한병까지 무료여서 동료들하고 너무 맛있고 즐겁게 잘 먹었습니다. 다음에 또 방문...',
    photo: p.review3,
    photoCount: 4,
    keyword: TASTY,
    more: '+2',
  },
];

const BLOGS: BlogReview[] = [
  {
    name: '현서 or 서현',
    title: '강남 자매수산 방어 웨이팅 내돈내산 후기, 서울 3대 방어 맛집 솔직 리뷰',
    text: "서울 5대 강남 방어 맛집 '자매수산' 위치: 서울 강남구 봉은사로18길 90 영업시간: 매일 14:00-24:0...",
    photo: p.blog1,
    photoCount: 21,
    date: '12.3.목',
  },
  {
    name: '무민',
    blog: '무민이 이것저것 리뷰',
    title: '강남 자매수산 서울 대방어 5대 맛집',
    text: '올 겨울 첫방어 먹으러 자매수산 다녀옴 위치 서울특별시 강남구 봉은사로 18길 90 ⏰영업시간 14:0...',
    photo: p.blog2,
    photoCount: 9,
    date: '11.27.금',
  },
  {
    name: '지니뷰',
    blog: 'Daily Archive',
    title: '서울 3대횟집 대방어 자매수산 방어 대방어 맛집 웨이팅 꿀팁 신논현점 분점 솔직 방문 후기',
    text: '안녕하세요 지니뷰입니다:) 드디어 기다리고 기다리던 대방어의 계절이 돌아왔어요! 오늘은 서울 3대 ...',
    photo: p.blog3,
    photoCount: 18,
    date: '11.27.금',
  },
];

const SIMILAR: PlaceCard[] = [
  {
    photo: p.similar1,
    isPlacePlus: true,
    name: '수담 한정식 강남점',
    line: {text: '영수증 리뷰 디저트 증정 쿠폰'},
    category: '한정식 · 강남구 삼성동',
    status: '영업 중',
    reviews: '리뷰 6,718',
    distance: '이 장소에서 1.9km',
  },
  {
    photo: p.similar2,
    isPlacePlus: true,
    name: '사랑호 막회',
    line: {text: '쫀득한 겨울별미 과메기 한상!', isHighlight: true},
    category: '생선회 · 서초구 방배동',
    status: '영업 중',
    reviews: '리뷰 162',
    distance: '이 장소에서 3.2km',
  },
  {
    photo: p.similar3,
    isPlacePlus: true,
    name: '머무를 정 세이로무시 선릉점',
    line: {text: '개별룸에서 즐기는 일식 코스', isHighlight: true},
    category: '일식당 · 강남구 대치동',
    status: '영업 중',
    reviews: '리뷰 4,469',
    distance: '이 장소에서 2.1km',
  },
  {
    photo: p.similar4,
    isPlacePlus: true,
    name: '부안육비',
    line: {text: '탄산음료 1개 제공 쿠폰 외'},
    category: '한식 · 서초구 서초동',
    status: '영업 중',
    reviews: '리뷰 2,434',
    distance: '이 장소에서 1.4km',
  },
];

const CAFES: PlaceCard[] = [
  {
    photo: p.cafe1,
    name: '앤써 서울',
    line: {text: '삼성동 코엑스 카페성지', isHighlight: true},
    category: '카페,디저트 · 강남구 삼성동',
    status: '영업 중',
    reviews: '리뷰 284',
    distance: '이 장소에서 2.7km',
  },
  {
    photo: p.cafe2,
    name: '크리미숑',
    line: {text: '퇴사케이크 맛집', isHighlight: true},
    category: '케이크전문 · 서초구 서초동',
    status: '영업 중',
    reviews: '리뷰 1,275',
    distance: '이 장소에서 680m',
  },
  {
    photo: p.cafe3,
    name: '컴프리마',
    line: {text: '양재천카페거리 건강 브런치카페', isHighlight: true},
    category: '브런치카페 · 강남구 도곡동',
    status: '영업 중',
    reviews: '리뷰 1,659',
    distance: '이 장소에서 2.5km',
  },
  {
    photo: p.cafe4,
    name: '그린스터디카페',
    category: '스터디카페 · 강남구 삼성동',
    status: '영업 중',
    reviews: '리뷰 73',
    distance: '이 장소에서 2.1km',
  },
];

const AROUND: AroundPlace[] = [
  {
    name: '소보키 강남점',
    badges: ['npay', 'booking', 'talk', 'coupon'],
    category: '요리주점',
    description: '생일/청모 시 하이볼 2잔 쿠폰 외',
    status: '영업 중',
    reviews: '리뷰 1.3만',
    distance: '이 장소에서 90m',
    photos: [
      {photo: p.soboki1, caption: '여루미', isPlacePlus: true},
      {photo: p.soboki2, caption: '치와바타'},
      {photo: p.soboki3, caption: '준픽'},
      {photo: p.soboki4, caption: '메링메리'},
    ],
  },
  {
    name: '29펍 강남역점 UK Classic',
    badges: ['booking', 'talk'],
    category: '양식',
    status: '영업 전',
    reviews: '리뷰 2,213',
    distance: '이 장소에서 100m',
    photos: [
      {photo: p.pub291, caption: '윻'},
      {photo: p.pub292, caption: '부자할비'},
      {photo: p.pub293, caption: '리뷰로거'},
      {photo: p.pub294, caption: 'SeoulFo...'},
    ],
  },
  {
    name: '단성무이 강남점',
    badges: ['coupon'],
    category: '요리주점',
    description: '청첩장모임 5% 할인 쿠폰 외',
    status: '영업 전',
    reviews: '리뷰 1,874',
    distance: '이 장소에서 120m',
    photos: [
      {photo: p.danseong1, caption: '유울'},
      {photo: p.danseong2, caption: '블루애플'},
      {photo: p.danseong3, caption: '온온이'},
      {photo: p.danseong4, caption: '소소한 서랍'},
    ],
  },
];

export default function HomeTab() {
  return (
    <VStack>
      <CouponAndNotice
        coupon={{photo: p.coupon, title: '[청첩장모임] 대박 서비스 쿠폰 외 1개'}}
        notice={{photo: p.notice, date: '2026.11.09.', title: '강남역 청모·회식, 몇 분이 함께 앉으시나요?'}}
      />
      <BookingSection items={[{photo: p.booking, title: '4~7인 예약 (3인 이하는 예약없이 방문)', meta: '4~7명 · 리뷰 2'}]} dates={DATES} />
      <InfoRows data={INFO} />
      <StatsSection data={STATS} />
      <MenuSection
        count="24"
        items={[
          {photo: p.menu1, name: '대방어 한쌈', price: '66,000원', isMain: true},
          {photo: p.menu2, name: '와인/사케/위스키 콜키지프리 1병', price: '무료'},
          {photo: p.menu3, name: '청첩장모임(청모) 대박 서비스', price: '무료'},
        ]}
      />
      <AiBriefing data={AI} />
      <ClipSection
        items={[
          {photo: p.clip1, caption: '에이프릴'},
          {photo: p.clip2, caption: 'hihelloimff'},
          {photo: p.clip3, caption: 'dududu22'},
        ]}
      />
      <VisitorMedia
        items={[
          {photo: p.visitor1, isVideo: true},
          {photo: p.visitor2},
          {photo: p.visitor3},
          {photo: p.visitor4, isVideo: true},
          {photo: p.visitor5},
          {photo: p.visitor6},
          {photo: p.visitor7, isVideo: true},
          {photo: p.visitor8},
          {photo: p.visitor9},
        ]}
      />
      <ReviewPrompt name="자매수산" illustration={p.reviewIllust} />
      <VisitorReviews total="1,140" keywords={KEYWORDS} reviews={REVIEWS} />
      <BlogReviews total="1,076" items={BLOGS} />
      <MapSection
        data={{name: '자매수산', position: PLACE_LOCATIONS.jamaesusan!, address: '서울 강남구 봉은사로18길 90', subway: SUBWAY, directions: DIRECTIONS, hasMore: true}}
      />
      <PlaceCardGrid title="이 장소와 비슷한 맛집" cards={SIMILAR} />
      <PlaceCardGrid title="함께 가볼만한 카페" cards={CAFES} />
      <EditSuggestion illustration={p.editIllust} />
      <AroundSection places={AROUND} />
      <RelatedLinks
        links={[
          {icon: p.siksin, label: '식신에서 보기'},
          {icon: p.diningcode, label: '다이닝코드에서 보기'},
        ]}
      />
    </VStack>
  );
}

/** 탭 줄 위에 놓는 가게 머리 부분입니다(이름, 별점, 버튼, 사진). */
export function HomeHeader() {
  return <HomeHeaderView data={HEADER} />;
}
