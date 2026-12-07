/**
 * 구구당 강남본점 리뷰 탭입니다. 네이버 플레이스 리뷰 탭 캡처(gugudang-review)를 컴포넌트로 옮겼습니다.
 * 맨 위 광고 띠(리니지M 쿠폰)는 옮기지 않았습니다. 캡처는 네 번째 리뷰(31)의 가게 답글 상자 위쪽에서 끝나서,
 * 내용이 보이지 않는 그 상자는 넣지 않았습니다.
 * 리뷰 글, 이름, 날짜, 숫자는 캡처 그대로입니다(말줄임표로 잘린 글은 잘린 그대로).
 */
import {reviewPhotos as p} from '../../../assets/places/gugudang/photos/review';
import {
  KeywordSummary,
  PhotoVideoReviews,
  ReviewKindToggle,
  ReviewList,
  ReviewListHeader,
  WriteReviewPrompt,
  type KeywordStat,
  type ReviewData,
  type ReviewKeyword,
  type VisitInfo,
} from '../sections/review';
import {BlogReviews} from '../sections/home';
import {BLOG_TOTAL, BLOGS} from './blogs';

const keywordStats: KeywordStat[] = [
  {emoji: '😋', label: '음식이 맛있어요', count: 4283},
  {emoji: '🛋️', label: '인테리어가 멋져요', count: 1983},
  {emoji: '🧑‍🍳', label: '특별한 메뉴가 있어요', count: 1672},
  {emoji: '👀', label: '매장이 넓어요', count: 1465},
  {emoji: '🌿', label: '재료가 신선해요', count: 1198},
];

/** 리뷰 키워드 칩입니다. 그림 글자는 캡처 속 네이버 그림과 가장 비슷한 이모지로 바꿨습니다. */
const k = {
  tasty: {emoji: '😋', label: '음식이 맛있어요'},
  fresh: {emoji: '🌿', label: '재료가 신선해요'},
  kind: {emoji: '💗', label: '친절해요'},
  interior: {emoji: '🛋️', label: '인테리어가 멋져요'},
  cozy: {emoji: '☺️', label: '아늑해요'},
  group: {emoji: '👥', label: '단체모임 하기 좋아요'},
  concept: {emoji: '💡', label: '컨셉이 독특해요'},
  wide: {emoji: '👀', label: '매장이 넓어요'},
  clean: {emoji: '✨', label: '매장이 청결해요'},
  special: {emoji: '🧑‍🍳', label: '특별한 메뉴가 있어요'},
} satisfies Record<string, ReviewKeyword>;

const visit = (time: VisitInfo['time'], reservation: string, purpose: string, companion: string): VisitInfo => ({
  time,
  reservation,
  wait: '바로 입장',
  purpose,
  companion,
});

/** 사진 크기(402px 화면 기준)입니다. 세로 사진은 173.5, 정사각형 사진은 217입니다. */
const TALL = 173.5;
const PHOTO_HEIGHT = 217;
const OWNER = '구구당 강남본점';

const reviews: ReviewData[] = [
  {
    author: '박지현3750',
    reviewCount: 78,
    photoCount: 27,
    photos: [
      {photo: p.parkjihyun1, width: TALL},
      {photo: p.parkjihyun2, width: TALL},
      {photo: p.parkjihyun3Cut, width: 37, isCut: true},
    ],
    visit: visit('lunch', '예약 후 이용', '친목', '친구, 지인·동료'),
    body: '친한쌤하고 26년도가 가기전에 얼굴보기로하고 맛집검색하다가 평이 좋아서 예약했는데 역시나 맛있고 매장분위기도좋고\n저희가 만나는 시간대가 애매했는데 브레이크타임도 없어서 이용…',
    keywords: [k.kind, k.interior, k.cozy, k.tasty, k.fresh],
    meta: ['12.3.목', '1번째 방문', '영수증'],
    reaction: {emoji: '😍', label: '1명'},
    reply: {
      name: OWNER,
      date: '12.3.목',
      body: '안녕하세요😊\n\n소중한 분과의 반가운 만남을 위해 구구당을 찾아주셔서 정말 …',
    },
  },
  {
    author: '선이0',
    reviewCount: 123,
    photoCount: 134,
    photos: [
      {photo: p.suni1, width: 217},
      {photo: p.suni2Cut, width: 169, isCut: true},
    ],
    visit: visit('dinner', '예약 없이 이용', '친목', '친구'),
    body: '홍콩식을 한국식 베이스로 해석한 퓨전 다이닝입니다-! 매콤함이 깔려있어 물리지않고 계속 먹을 수 있구 메뉴들도 익숙한듯 신박한 느낌이라 회전문식 입점이 많은 강남에서 오래 살아남는데는 이유가 …',
    keywords: [k.tasty, k.group, k.cozy, k.concept, k.kind],
    meta: ['12.4.금', '1번째 방문', '영수증'],
  },
  {
    author: '필이63',
    reviewCount: 37,
    photoCount: 54,
    photos: [
      {photo: p.pili1, width: TALL},
      {photo: p.pili2, width: TALL},
      {photo: p.pili3Cut, width: 37, isCut: true},
    ],
    visit: visit('lunch', '예약 없이 이용', '데이트', '연인·배우자'),
    body: '강남에 맛집검색하다가 구구당이라는 식당이 보여서 방문했습니다 예약을 하지못해서 워크인했는데 운좋게 웨이팅없이 입장할수있어서 좋았습니다 직원분들도 엄청친절하시구 음식도 너무맛있어요ㅎㅎ …',
    keywords: [k.tasty, k.interior, k.wide, k.kind, k.clean],
    meta: ['11.20.금', '1번째 방문', '영수증'],
    reply: {
      name: OWNER,
      date: '11.21.토',
      body: '안녕하세요!😊\n\n강남 맛집을 찾으시다가 구구당을 방문해 주셨다니 정말 반갑…',
    },
  },
  {
    author: '31',
    reviewCount: 20,
    photoCount: 23,
    photos: [
      {photo: p.thirtyone1, width: TALL},
      {photo: p.thirtyone2, width: TALL},
      {photo: p.thirtyone3Cut, width: 37, isCut: true},
    ],
    visit: visit('lunch', '예약 후 이용', '친목', '친구'),
    body: '강남에서 맛집 찾다가 방문했는데 정말 만족스러웠어요! 😊 음식도 깔끔하고 맛있었고, 재료도 신선해서 더 좋았습니다. 매장 분위기도 좋고 직원분들도 친절하게 응대해 주셔서 기분 좋게 식사하고 왔어…',
    keywords: [k.tasty, k.special, k.interior, k.group, k.cozy],
    meta: ['11.22.일', '1번째 방문', '영수증'],
  },
];

/** 방문자 리뷰 내용을 전환 아래에 둡니다. 블로그 리뷰 내용은 아직 넘기지 않아서, 블로그 리뷰를 골라도 전환 모양만 바뀝니다. */
export default function ReviewTab() {
  return (
    <ReviewKindToggle blog={<BlogReviews total={BLOG_TOTAL} items={BLOGS} hasBand={false} />}>
      <KeywordSummary total={5086} totalLabel="5,086회" people="4,870명 참여" items={keywordStats} />
      <PhotoVideoReviews
        size={187}
        clips={[
          {photo: p.clip1, width: 187},
          {photo: p.clip2, width: 187},
        ]}
      />
      <WriteReviewPrompt placeName="구구당 강남본점" art={p.writeArt} />
      <ReviewListHeader
        count="5,480"
        menuFilters={[
          ['파스타', '997'],
          ['멘보샤', '578'],
          ['꿔바로우', '235'],
          ['우육면', '230'],
        ]}
        featureFilters={[
          ['맛', '4,075'],
          ['만족도', '2,367'],
          ['분위기', '668'],
          ['서비스', '512'],
        ]}
      />
      <ReviewList reviews={reviews} photoHeight={PHOTO_HEIGHT} />
    </ReviewKindToggle>
  );
}
