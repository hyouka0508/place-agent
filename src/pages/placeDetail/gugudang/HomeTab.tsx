/**
 * 구구당 강남본점 홈 탭입니다. 네이버 플레이스 홈 탭 캡처(gugudang-home)를 컴포넌트로 옮겼습니다.
 * 글은 캡처에 있는 그대로 적었고, 말줄임표로 잘린 글은 잘린 그대로 두었습니다.
 * 광고(카모아, 네이버지도 예약 띠)는 옮기지 않았습니다. 구역 모양은 sections/home.tsx에 있습니다.
 * 클립 두 번째 사진은 사람 얼굴이 보여서 회색 칸으로 두었습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {homePhotos as p} from '../../../assets/places/gugudang/photos/home';
import {PLACE_LOCATIONS} from '../../../shared/locations';
import {
  AiBriefing,
  AroundSection,
  BlogReviews,
  BookingSection,
  ClipSection,
  EditSuggestion,
  HomeHeaderView,
  InfoRows,
  MapSection,
  MenuSection,
  PlaceCardGrid,
  RelatedLinks,
  ReviewPrompt,
  StatsSection,
  ThemeListSection,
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
  name: '구구당 강남본점',
  category: '퓨전음식',
  reviews: '리뷰 1.4만',
  tv: '생방송투데이',
  photos: [
    {photo: p.header1, width: 196},
    {photo: p.header2, width: 129, isVideo: true},
    {photo: p.header3, width: 129},
  ],
};

const DATES = ['12. 5. (오늘)', '12. 6. (일)', '12. 7. (월)', '12. 8. (화)', '12. 9. (수)'];
const SUBWAY: SubwayData = {line: '9', text: '신논현역 6번 출구에서 279m'};
const DIRECTIONS = '강남역/신논현역에서 도보로 10분이내 강남역 11번 출구에서 강남 CGV 건물 골목사이로 우측하여 약 260m 이동';

const INFO: InfoData = {
  address: '서울 강남구 강남대로102길 35 구구당 강남본점',
  subway: SUBWAY,
  directions: DIRECTIONS,
  hours: {status: '영업 중', detail: '20:50에 라스트오더'},
  phone: '0507-1362-1979',
  url: 'https://app.catchtable.co.kr/ct/shop/gugudang',
  links: ['인스타그램'],
  tv: '생방송투데이 3388회, 치킨차오멘/큐브스테이크/멘보샤/...',
  amenities: '예약, 남/녀 화장실 구분, 단체 이용 가능, 무선 인터넷, 대기공간...',
};

const STATS: StatsData = {
  menus: ['M홍콩파스타', '멘보샤1/2', '우육탕면'],
  day: '토요일',
  time: '오후 12시',
  bars: [{height: 6, label: '10'}, {height: 23}, {height: 56, label: '12', isPeak: true}, {height: 46}, {height: 18, label: '14'}],
  average: '5만원대',
};

const AI: AiBriefingData = {
  intro: '사용자 리뷰를 요약하면 다음과 같습니다.',
  points: [
    {text: '구구당 강남본점은 홍콩 요리와 양식이 조화된 메뉴를 제공하는 레스토랑입니다.', who: '맛칠라', more: '+2'},
    {
      text: '인기 메뉴로는 매콤한 마라크림 파스타, 바삭한 멘보샤, 부드러운 우육탕면 등이 있으며, 넓은 매장과 쾌적한 환경으로 단체 모임이나 데이트 장소로 인기가 높습니다.',
      who: '맛난 것만 쏙쏙',
      more: '+2',
    },
    {text: '테이블마다 태블릿이 배치되어 있어 주문이 편리합니다.', who: '맛난 것만 쏙쏙', more: '+2'},
  ],
  sources: '출처 8건 전체보기',
  cards: [
    {name: '맛칠라', date: '26.09.03.', quote: '홍콩파스타 소고기가 듬뿍 들어간 매콤하고 알싸한 구구당 특제 마라...'},
    // 캡처에서 오른쪽이 화면 밖으로 잘려 첫 줄 끝을 읽을 수 없습니다. 보이는 두 줄을 이어 적었습니다.
    {name: '밍키', date: '26.02.19.', quote: '이게무친놈이에여 구구당 근처메뉴 각종 체인점과 뜨내기'},
  ],
};

const KEYWORDS: Keyword[] = [
  {emoji: '😋', label: '음식이 맛있어요', count: 4283},
  {emoji: '🛋️', label: '인테리어가 멋져요', count: 1983},
  {emoji: '🧑‍🍳', label: '특별한 메뉴가 있어요', count: 1672},
  {emoji: '👀', label: '매장이 넓어요', count: 1465},
  {emoji: '🍃', label: '재료가 신선해요', count: 1198},
];

const TASTY = {emoji: '😋', label: '음식이 맛있어요'};
const OWNER = '구구당 강남본점';
const REVIEWS: VisitorReview[] = [
  {
    name: '박지현3750',
    meta: '12.3 · 1번째 방문 · 영수증',
    text: '친한쌤하고 26년도가 가기전에 얼굴보기로하고 맛집검색하다가 평이 좋아서 예약했는데 역시나 맛있고 매장분위기도좋고 저희가 만나는 시간대가 애...',
    photo: p.review1,
    photoCount: 3,
    keyword: {emoji: '💗', label: '친절해요'},
    more: '+4',
    reply: {
      name: OWNER,
      date: '12.3.목',
      text: '안녕하세요😊 소중한 분과의 반가운 만남을 위해 구구당을 찾아주셔서 정말 감사합니다. 치킨차오멘과 우육탕면도 맛있게 드시고, 매장 분위기와 편안한 이용 시간까지 만족하셨다니 더욱 기...',
    },
  },
  {
    name: '선이0',
    meta: '12.4 · 1번째 방문 · 영수증',
    text: '홍콩식을 한국식 베이스로 해석한 퓨전 다이닝입니다-! 매콤함이 깔려있어 물리지않고 계속 먹을 수 있구 메뉴들도 익숙한듯 신박한 느낌이라 회전문식 ...',
    photo: p.review2,
    photoCount: 3,
    keyword: TASTY,
    more: '+4',
  },
  {
    name: '필이63',
    meta: '11.20 · 1번째 방문 · 영수증',
    text: '강남에 맛집검색하다가 구구당이라는 식당이 보여서 방문했습니다 예약을 하지못해서 워크인했는데 운좋게 웨이팅없이 입장할수있어서 좋았습니다 직원분...',
    photo: p.review3,
    photoCount: 3,
    keyword: TASTY,
    more: '+4',
    reply: {
      name: OWNER,
      date: '11.21.토',
      text: '안녕하세요!😊 강남 맛집을 찾으시다가 구구당을 방문해 주셨다니 정말 반갑고 감사합니다! 소중한 데이트의 순간과 즐거웠던 시간을 정성스럽게 리뷰로 남겨주셔서 더욱 감사드립니다. 🥰 웨...',
    },
  },
];

const BLOGS: BlogReview[] = [
  {
    name: '갱수',
    blog: '우당탕탕 갱수라이프',
    title: '[강남] 데이트코스, 모임장소 추천 홍콩식 퓨전요리 맛집 구구당 강남본점 후기',
    text: '구구당 강남본점 11:30~21:30 L.O 20:50 오늘은 오랜만에 강남 나들이 ! 친한 동생과 저녁먹고 차 ...',
    photo: p.blog1,
    photoCount: 17,
    date: '11.29.일',
  },
  {
    name: '동동맘',
    blog: '행복한 육아 기록장',
    title: '강남역 맛집 구구당 강남본점, 홍콩 여행 온 듯한 분위기 속 꾸덕한 홍콩 파스타 후기',
    text: '안녕하세요. 오늘은 강남역 근처에서 이국적인 분위기와 특별한 퓨전 중식을 즐길 수 있는 구구당 강...',
    photo: p.blog2,
    photoCount: 7,
    date: '11.27.금',
  },
  {
    name: '먹마',
    blog: '먹고 마시는 여행자, ...',
    title: '강남역 맛집 구구당 강남본점 홍콩 파스타 치킨 차오멘 멘보샤 퓨전 중식',
    text: '강남역 맛집 구구당 강남본점 홍콩 파스타 치킨 차오멘 멘보샤 퓨전 중식 안녕하세요 먹고 마시는 여행...',
    photo: p.blog3,
    photoCount: 11,
    date: '11.26.목',
  },
];

const SIMILAR: PlaceCard[] = [
  {
    photo: p.similar1,
    isPlacePlus: true,
    name: '치스타리에 강남역점',
    line: {text: '요즘 뜨는 이색파스타 핫플', isHighlight: true},
    category: '양식 · 강남구 역삼동',
    status: '영업 중',
    reviews: '리뷰 6,060',
    distance: '이 장소에서 140m',
  },
  {
    photo: p.similar2,
    name: '다슬음 강남점',
    line: {text: '청첩장 모임 회식 단체 룸술집', isHighlight: true},
    category: '요리주점 · 강남구 역삼동',
    status: '영업 전',
    reviews: '리뷰 2,319',
    distance: '이 장소에서 1.5km',
  },
  {
    photo: p.similar3,
    isPlacePlus: true,
    name: '매드후라이치킨 선릉점',
    line: {text: '분위기좋은술집,데이트코스', isHighlight: true},
    category: '치킨,닭강정 · 강남구 대치동',
    status: '영업 전',
    reviews: '리뷰 1,842',
    distance: '이 장소에서 2.2km',
  },
  {
    photo: p.similar4,
    isPlacePlus: true,
    name: '도르도뉴',
    line: {text: '네이버 예약시 테이블당 콜키지1병 ...'},
    category: '양식 · 강남구 삼성동',
    status: '영업 중',
    reviews: '리뷰 363',
    distance: '이 장소에서 2.7km',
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
    distance: '이 장소에서 2.6km',
  },
  {
    photo: p.cafe2,
    name: '크리미숑',
    line: {text: '퇴사케이크 맛집', isHighlight: true},
    category: '케이크전문 · 서초구 서초동',
    status: '영업 중',
    reviews: '리뷰 1,275',
    distance: '이 장소에서 950m',
  },
  {
    photo: p.cafe3,
    name: '오르오프',
    category: '카페,디저트 · 강남구 대치동',
    status: '영업 중',
    reviews: '리뷰 184',
    distance: '이 장소에서 2.8km',
  },
  {
    photo: p.cafe4,
    isPlacePlus: true,
    name: '심재 청담',
    line: {text: '오늘도 편하게,맛있게 머무는곳', isHighlight: true},
    category: '카페,디저트 · 강남구 논현동',
    status: '곧 영업 시작',
    reviews: '리뷰 377',
    distance: '이 장소에서 2.0km',
  },
];

const AROUND: AroundPlace[] = [
  {
    name: '고베규카츠 서울 강남점',
    badges: ['booking'],
    category: '돈가스',
    status: '영업 중',
    reviews: '리뷰 2.1만',
    distance: '이 장소에서 50m',
    photos: [
      {photo: p.gobe1, caption: '숨니', isPlacePlus: true},
      {photo: p.gobe2, caption: '도윤'},
      {photo: p.gobe3, caption: '즐거운봄'},
      {photo: p.gobe4, caption: '미유'},
    ],
  },
  {
    name: '연남토마 강남점',
    badges: [],
    category: '퓨전음식',
    status: '영업 중',
    reviews: '리뷰 3,613',
    distance: '이 장소에서 100m',
    photos: [
      {photo: p.yeonnam1, caption: 'jamong...'},
      {photo: p.yeonnam2, caption: '2'},
      {photo: p.yeonnam3, caption: '유반야'},
      {photo: p.yeonnam4, caption: '봄치럼'},
    ],
  },
  {
    name: '미도인 강남',
    badges: ['booking', 'talk'],
    category: '양식',
    status: '영업 중',
    reviews: '리뷰 1.4만',
    isAccessible: true,
    distance: '이 장소에서 140m',
    photos: [
      {photo: p.midoin1, caption: '봉쥬르니...', isPlacePlus: true},
      {photo: p.midoin2, caption: '병아리'},
      {photo: p.midoin3, caption: '쭈니'},
      {photo: p.midoin4, caption: '혜진이의 ...'},
    ],
  },
];

export default function HomeTab() {
  return (
    <VStack>
      <BookingSection
        count="2"
        items={[
          {photo: p.booking1, title: '구구당 점심 예약', meta: '2~22명 · 리뷰 95'},
          {photo: p.booking2, title: '구구당 저녁 예약', meta: '2~22명 · 리뷰 17'},
        ]}
        dates={DATES}
      />
      <InfoRows data={INFO} />
      <StatsSection data={STATS} />
      <MenuSection
        count="26"
        items={[
          {photo: p.menu1, name: '홍육면', price: '16,900원', isMain: true},
          {photo: p.menu2, name: '홍콩 파스타', price: '18,900원', isMain: true},
          {photo: p.menu3, name: '구구당 멘보샤', price: '8,900원', isMain: true},
        ]}
      />
      <AiBriefing data={AI} />
      <ClipSection
        items={[
          {photo: p.clip1, caption: '맛집남자foo...', isVerified: true},
          {photo: null, caption: '스타톡톡'},
          {photo: p.clip3, caption: '크루리링'},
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
      <ReviewPrompt name="구구당 강남본점" illustration={p.reviewIllust} />
      <VisitorReviews total="6,951" keywords={KEYWORDS} reviews={REVIEWS} />
      <ThemeListSection
        count="1"
        data={{
          title: '오라, 서울 맵칼 중독자들이여',
          author: '삼빈',
          places: '장소 9',
          views: '3423',
          photos: [
            {photo: p.theme1, label: '구구당'},
            {photo: p.theme2, label: '킹콩부대찌개 광...'},
            {photo: p.theme3, label: '해담'},
          ],
          more: '+7 곳',
          note: '특이점 : 매장 정말 넓고 인테리어 신경쓴 게 느껴짐. 그만큼 저녁에 방문하면 웨이팅 기본으로 있음. 주말 저녁 피크타...',
        }}
      />
      <BlogReviews total="7,477" items={BLOGS} />
      <MapSection
        data={{
          name: '구구당 강남본점',
          position: PLACE_LOCATIONS.gugudang!,
          address: '서울 강남구 강남대로102길 35 구구당 강남본점',
          subway: SUBWAY,
          directions: DIRECTIONS,
        }}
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

/** 탭 줄 위에 놓는 가게 머리 부분입니다(이름, 분류, 방송 출연, 버튼, 사진). */
export function HomeHeader() {
  return <HomeHeaderView data={HEADER} />;
}
