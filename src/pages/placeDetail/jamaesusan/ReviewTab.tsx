/**
 * 자매수산 리뷰 탭입니다. 네이버 플레이스 리뷰 탭 캡처(jamaesusan-review)를 컴포넌트로 옮겼습니다.
 * 맨 위 광고 띠(까르띠에), 리뷰 사이의 '관심 있을만한 상품' 광고와 뷔페 할인 띠는 옮기지 않았습니다.
 * 리뷰 글, 이름, 날짜, 숫자는 캡처 그대로입니다(말줄임표로 잘린 글은 잘린 그대로).
 */
import {reviewPhotos as p} from '../../../assets/places/jamaesusan/photos/review';
import {
  KeywordRatingReviews,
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
  {emoji: '😋', label: '음식이 맛있어요', count: 775},
  {emoji: '🌿', label: '재료가 신선해요', count: 529},
  {emoji: '👀', label: '매장이 넓어요', count: 261},
  {emoji: '👥', label: '단체모임 하기 좋아요', count: 226},
  {emoji: '💗', label: '친절해요', count: 202},
];

/** 리뷰 키워드 칩입니다. 그림 글자는 캡처 속 네이버 그림과 가장 비슷한 이모지로 바꿨습니다. */
const k = {
  tasty: {emoji: '😋', label: '음식이 맛있어요'},
  fresh: {emoji: '🌿', label: '재료가 신선해요'},
  talk: {emoji: '🗣️', label: '대화하기 좋아요'},
  room: {emoji: '🪑', label: '룸이 잘 되어있어요'},
  menu: {emoji: '💚', label: '메뉴 구성이 알차요'},
  clean: {emoji: '✨', label: '매장이 청결해요'},
  kind: {emoji: '💗', label: '친절해요'},
  wide: {emoji: '👀', label: '매장이 넓어요'},
  group: {emoji: '👥', label: '단체모임 하기 좋아요'},
  worth: {emoji: '💎', label: '비싼 만큼 가치있어요'},
  cozy: {emoji: '☺️', label: '아늑해요'},
  photo: {emoji: '📸', label: '사진이 잘 나와요'},
  plenty: {emoji: '🍚', label: '양이 많아요'},
  special: {emoji: '🧑‍🍳', label: '특별한 메뉴가 있어요'},
} satisfies Record<string, ReviewKeyword>;

const visit = (time: VisitInfo['time'], purpose: string, companion: string): VisitInfo => ({
  time,
  reservation: '예약 후 이용',
  wait: '바로 입장',
  purpose,
  companion,
});

/** 사진 크기(402px 화면 기준)입니다. 세로 사진은 169.5, 정사각형 사진은 212입니다. */
const TALL = 169.5;
const SQUARE = 212;
const PHOTO_HEIGHT = 212;

const reviews: ReviewData[] = [
  {
    author: '채채322',
    reviewCount: 59,
    photoCount: 83,
    photos: [
      {photo: p.chaechae1, width: TALL},
      {photo: p.chaechae2, width: TALL},
      {photo: p.chaechae3Cut, width: 45.5, isCut: true},
    ],
    visit: visit('dinner', '친목', '지인·동료'),
    body: '방어회랑 광어회 먹으러 방문했는데 전체적으로 너무 만족스러웠어요! 🥰 회도 신선하고 쫄깃해서 식감이 정말 좋았고, 두 가지를 함께 즐길 수 있어서 더 좋았습니다. 양도 넉넉해서 여럿이서 푸짐하게 먹기 좋…',
    keywords: [k.tasty, k.fresh, k.talk, k.room],
    meta: ['11.24.화', '1번째 방문', '영수증'],
  },
  {
    author: '우주정복3363',
    reviewCount: 63,
    photoCount: 123,
    photos: [
      {photo: p.ujujeongbok1, width: SQUARE},
      {photo: p.ujujeongbok2Cut, width: 174, isCut: true},
    ],
    booking: '4~7인 예약 (3인 이하는 예약없이 방문)',
    visit: visit('dinner', '친목', '친구'),
    body: '겨울에 방문한 자매수산 콜키지프리에 방어까지 엄청 싱싱합니다. 추가적으로 예약 필수인거같은데, 예약 필수이고요. 저희는 금요일 저녁 방문했고 분위기 너무 핫합니다! 추가적으로 2시간 이용예약가능하오…',
    keywords: [k.tasty, k.fresh],
    meta: ['12.4.금', '1번째 방문', '예약'],
  },
  {
    author: 'NyongC',
    reviewCount: 31,
    photoCount: 56,
    photos: [
      {photo: p.nyongc1, width: TALL},
      {photo: p.nyongc2, width: TALL},
      {photo: p.nyongc3Cut, width: 45.5, isCut: true},
    ],
    booking: '4~7인 예약',
    visit: visit('dinner', '친목', '지인·동료'),
    body: '강남역 방어 맛집으로 유명한 자매수산 예약하고 방문했어요!! 콜키지 한병까지 무료여서 동료들하고 너무 맛있고 즐겁게 잘 먹었습니다. 다음에 또 방문할 것 같아요!…',
    keywords: [k.tasty, k.menu, k.clean],
    meta: ['11.18.수', '1번째 방문', '예약'],
  },
  {
    author: '무너링',
    reviewCount: 34,
    photoCount: 37,
    photos: [
      {photo: p.muneoring1, width: TALL},
      {photo: p.muneoring2, width: TALL},
    ],
    booking: '4~7인 예약',
    visit: visit('lunch', '친목', '친구'),
    body: '대학친구들 청모로 방문했어요 강남역이랑 가까워서 먼 곳에서 온 친구들과 약속 장소 잡기에도 좋습니다 방어랑 광어 셋트로 주문했는데 다른 곳에서 먹는거랑은 다르게 너어어무 맛있네요 미리 예약해서 기다…',
    keywords: [k.tasty, k.kind],
    meta: ['11.29.일', '1번째 방문', '예약'],
  },
  {
    author: '양갱1282',
    reviewCount: 43,
    photoCount: 50,
    photos: [
      {photo: p.yanggaeng1, width: SQUARE},
      {photo: p.yanggaeng2, width: 169},
    ],
    visit: visit('lunch', '친목', '친구'),
    body: '방어 진짜 맛있어요!!! 날씨가 별로 안추워서 맛있을까 싶었는데 아.. 너무 맛있더라고요.. 가격이 아깝지 않은 맛이었습니다. 아귀간이랑 명란젓이 같이 나오는데 아귀간이 같이 찍어먹으니까 진짜 맛있드라고요.…',
    keywords: [k.tasty, k.fresh, k.talk, k.wide],
    meta: ['11.29.일', '1번째 방문', '영수증'],
  },
  {
    author: '유딘짱',
    reviewCount: 30,
    photoCount: 26,
    photos: [
      {photo: p.yudinjjang1, width: TALL},
      {photo: p.yudinjjang2, width: TALL},
    ],
    booking: '2~3인 예약',
    visit: visit('lunch', '친목', '친구'),
    body: '방어 맛집으로 유명한 자매수산에서 청첩장 모임을 진행했어요! 🐟\n\n소중한 사람들과 함께하는 자리라 어디서 모일지 고민했는데, 겨울 …',
    keywords: [k.tasty, k.fresh, k.menu, k.group],
    meta: ['11.29.일', '1번째 방문', '예약'],
  },
  {
    author: '사랑2833',
    reviewCount: 21,
    photoCount: 25,
    photos: [
      {photo: p.sarang1, width: TALL},
      {photo: p.sarang2, width: TALL},
      {photo: p.sarang3Cut, width: 45.5, isCut: true},
    ],
    booking: '2~3인 예약',
    visit: visit('lunch', '친목', '친구'),
    body: '서울 방어 맛집이라고 해서 2주 전에 예약하고 왔어요! 점심도 저녁도 아닌 애매한 시간에 왔는데도 사람이 엄청 많아요! 역시 소문난 맛집..! 방어2인분에 안키모도 나와서 너무 좋아요💕 콜키지 가능해서 멋진…',
    keywords: [k.worth, k.group, k.cozy, k.photo, k.clean],
    meta: ['11.28.토', '1번째 방문', '예약'],
  },
  {
    author: '정혜빈0',
    reviewCount: 21,
    photoCount: 33,
    photos: [
      {photo: p.jeonghyebin1, width: TALL},
      {photo: p.jeonghyebin2, width: TALL},
    ],
    booking: '4~7인 예약',
    visit: visit('lunch', '친목', '친구'),
    body: '청모때문에 바로 예약풀리자마자 예약했는데\n역시 유명한곳은 다른가봐요 회 퀄리티도 장난아니고 친구들이 다 만족해해서 뿌듯했어요!💗💗…',
    keywords: [k.tasty, k.fresh, k.worth, k.group, k.clean],
    meta: ['11.21.토', '1번째 방문', '예약'],
  },
  {
    author: 'sin****',
    reviewCount: 24,
    photoCount: 29,
    photos: [
      {photo: p.sin1, width: TALL},
      {photo: p.sin2, width: TALL},
    ],
    booking: '4~7인 예약',
    visit: visit('lunch', '친목', '친구'),
    body: '친구들이랑 청첩장 모임 장소로 왔는데\n강남에서 예약도 되고 회도 정말 신선하고 맛있습니다!\n방어랑 도미 다 맛있더라구요~…',
    keywords: [k.tasty, k.fresh, k.group, k.kind],
    meta: ['11.28.토', '1번째 방문', '예약'],
  },
  {
    author: '파랑288',
    reviewCount: 56,
    photoCount: 29,
    photos: [
      {photo: p.parang1, width: SQUARE},
      {photo: p.parang2, width: TALL},
    ],
    visit: visit('dinner', '회식', '지인·동료'),
    body: '방어 먹으러 방문했는데 너무 만족스러웠어요! 방어도 신선하고 기름기가 적당히 올라와서 고소하고 맛있었어요. 콜키지도 가능해서 좋아하는 술이랑 함께 즐길 수 있는 점도 좋았습니다. 방어 생각날 때 또 방문…',
    keywords: [k.tasty, k.fresh, k.plenty, k.special],
    meta: ['11.19.목', '1번째 방문', '영수증'],
  },
];

/** 방문자 리뷰 내용을 전환 아래에 둡니다. 블로그 리뷰 내용은 아직 넘기지 않아서, 블로그 리뷰를 골라도 전환 모양만 바뀝니다. */
export default function ReviewTab() {
  return (
    <ReviewKindToggle blog={<BlogReviews total={BLOG_TOTAL} items={BLOGS} hasBand={false} />}>
      <KeywordSummary
        total={949}
        totalLabel="949회"
        people="913명 참여"
        items={keywordStats}
        rating={{score: '4.76', detail: '657개 평점(648명 참여)'}}
      />
      <PhotoVideoReviews
        size={182.5}
        clips={[
          {photo: p.clip1, width: 183},
          {photo: p.clip2, width: 183},
          {photo: p.clip3Cut, width: 11.5, isCut: true},
        ]}
      />
      <WriteReviewPrompt placeName="자매수산" art={p.writeArt} />
      <ReviewListHeader
        count="908"
        menuFilters={[
          ['방어', '241'],
          ['대방어', '61'],
          ['매운탕', '43'],
          ['라면', '39'],
          ['광어', '35'],
        ]}
        featureFilters={[
          ['맛', '582'],
          ['만족도', '430'],
          ['서비스', '138'],
          ['음식량', '66'],
        ]}
      />
      <ReviewList reviews={reviews} photoHeight={PHOTO_HEIGHT} hasMore />
      <KeywordRatingReviews count="232" />
    </ReviewKindToggle>
  );
}
