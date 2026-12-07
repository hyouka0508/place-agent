/**
 * 할머니의 부뚜막 강남역점 리뷰 탭입니다. 팀 피그마 12주차_화면의 리뷰 캡처(795:3013)를 컴포넌트로 옮겼습니다.
 * 캡처는 리뷰 목록까지 내린 화면이라 메뉴·특징 필터 칩부터 시작합니다. 그 위의 방문자/블로그 리뷰 전환, 키워드 막대,
 * 리뷰 수와 정렬 줄은 캡처에 없어서 넣지 않았습니다.
 * 리뷰 사이의 '관심 있을 만한 상품' 광고와 N예약 할인 띠, '표정을 눌러 반응을 남겨 보세요!' 안내 말풍선은 옮기지 않았습니다.
 * 필터 칩 줄 끝에서 잘린 칩(메뉴 다섯째, 특징 '위…')은 이름을 알 수 없어서 넣지 않았습니다.
 * 리뷰 글, 이름, 날짜, 숫자는 캡처 그대로입니다(말줄임표로 잘린 글은 잘린 그대로).
 */
import {VStack} from '@astryxdesign/core/Stack';
import {reviewPhotos as p} from '../../../assets/places/halmeoni/photos/review';
import {
  KeywordRatingReviews,
  ReviewFilterBar,
  ReviewList,
  type ReviewData,
  type ReviewKeyword,
  type VisitInfo,
} from '../sections/review';

/** 리뷰 키워드 칩입니다. 그림 글자는 캡처 속 네이버 그림과 가장 비슷한 이모지로 바꿨습니다(다른 가게와 같은 이름은 같은 이모지). */
const k = {
  tasty: {emoji: '😋', label: '음식이 맛있어요'},
  value: {emoji: '🪙', label: '가성비가 좋아요'},
  sides: {emoji: '🍱', label: '반찬이 잘 나와요'},
  fresh: {emoji: '🌿', label: '재료가 신선해요'},
  kind: {emoji: '💗', label: '친절해요'},
  interior: {emoji: '🛋️', label: '인테리어가 멋져요'},
  clean: {emoji: '✨', label: '매장이 청결해요'},
  fast: {emoji: '⏱️', label: '음식이 빨리 나와요'},
  special: {emoji: '🧑‍🍳', label: '특별한 메뉴가 있어요'},
  talk: {emoji: '🗣️', label: '대화하기 좋아요'},
  menu: {emoji: '💚', label: '메뉴 구성이 알차요'},
  healthy: {emoji: '🌿', label: '건강한 맛이에요'},
  solo: {emoji: '🍙', label: '혼밥하기 좋아요'},
  plenty: {emoji: '🍚', label: '양이 많아요'},
  parking: {emoji: '🅿️', label: '주차하기 편해요'},
} satisfies Record<string, ReviewKeyword>;

const visit = (
  time: VisitInfo['time'],
  reservation: string,
  purpose: string | undefined,
  companion: string,
  wait = '바로 입장',
): VisitInfo => ({time, reservation, wait, purpose, companion});

/** 사진 크기(402px 화면 기준)입니다. 사진 줄 높이는 210이고, 너비는 캡처에서 잰 값입니다. */
const PHOTO_HEIGHT = 210;
const WIDE = 211;
const NARROW = 169;

const reviews: ReviewData[] = [
  {
    author: 'dsk****',
    reviewCount: 49,
    photoCount: 121,
    photos: [
      {photo: p.dsk1, width: WIDE},
      {photo: p.dsk2, width: NARROW},
      {photo: p.dsk3Cut, width: 3, isCut: true},
    ],
    visit: visit('lunch', '예약 없이 이용', undefined, '혼자'),
    body: '진정한 집밥을 원하신다면?꼭 한번 들러보세요 정겨운 분위기 속에 정갈한 반찬들과 구수한 청국장 불향 나는 간장 불백까지 간도 적절하고 너무 맛있어요 혼밥 하러 와도 좋고 일행들과 다른 메뉴들 다 시켜 먹…',
    keywords: [k.tasty, k.value, k.sides],
    meta: ['11.30.월', '1번째 방문', '영수증'],
  },
  {
    author: '이번엔 꽃님이',
    reviewCount: 177,
    photoCount: 612,
    statsText: '리뷰 177 · 사진 612 · 팔로워 3',
    photos: [
      {photo: p.flower1, width: NARROW},
      {photo: p.flower2, width: NARROW},
    ],
    visit: visit('lunch', '예약 없이 이용', '친목', '친구'),
    body: '오 맛있어요\n\n일반적인 가정식 백반이라고 생각하실 수 있는데…',
    keywords: [k.tasty, k.fresh, k.value, k.kind],
    meta: ['11.23.월', '1번째 방문', '영수증'],
  },
  {
    author: 'kimsy6458',
    reviewCount: 110,
    photoCount: 101,
    photos: [
      {photo: p.kimsy1, width: WIDE},
      {photo: p.kimsy2Cut, width: 174, isCut: true},
    ],
    visit: visit('lunch', '예약 없이 이용', '일상', '혼자'),
    body: '진짜 맛있어요!\n감기 기운 올라오길래 청국장 먹고 싶었는데 딱 이에요\n진짜 진짜 맛있어요ㅠㅠ…',
    keywords: [k.tasty, k.fresh, k.interior, k.clean, k.fast],
    meta: ['11.21.토', '1번째 방문', '영수증'],
  },
  {
    author: '듀듀2841',
    reviewCount: 84,
    photoCount: 144,
    statsText: '리뷰 84 · 사진 144 · 팔로워 1',
    photos: [
      {photo: p.dudu1, width: NARROW},
      {photo: p.dudu2, width: NARROW},
      {photo: p.dudu3Cut, width: 45, isCut: true},
    ],
    visit: visit('lunch', '예약 없이 이용', '친목', '친구, 지인·동료'),
    body: '오징어 불백 주문했는데 양념이 정말 맛있어요! 😍\n오징어도 쫄깃하고 양념이 잘 배어 있어서 밥이랑 같이 먹기 딱 좋았어요. 매콤달콤한 양념 덕분에 입맛도 살아나고 밥 한 그릇 뚝딱하게 되…',
    keywords: [k.tasty, k.fresh, k.special, k.kind, k.talk],
    meta: ['11.18.수', '1번째 방문', '영수증'],
  },
  {
    author: 'rn****',
    reviewCount: 43,
    photoCount: 49,
    photos: [
      {photo: p.rn1, width: NARROW},
      {photo: p.rn2, width: NARROW},
    ],
    visit: visit('lunch', '예약 후 이용', '친목', '지인·동료'),
    body: '정식이랑 육전먹었는데 양도 꽤 많고 맛있었습니다. 파절이랑 고기가 잘어울렸고 반찬들도 골고루 먹을 수 있어 좋았어요! 같이간 동료들도 다 맛있다고 하고 또 와야겠다했어요ㅎㅎ 날 쌀쌀할때 따뜻한 청국장…',
    keywords: [k.menu, k.healthy, k.tasty, k.fresh, k.value],
    meta: ['11.7.토', '1번째 방문', '영수증'],
  },
  {
    author: 'jy6****',
    reviewCount: 63,
    photoCount: 134,
    photos: [
      {photo: p.jy1, width: NARROW},
      {photo: p.jy2, width: NARROW},
    ],
    visit: visit('lunch', '예약 없이 이용', '데이트', '연인·배우자'),
    body: '음식도 정갈하게 차려져 있어 하나하나 맛보는 즐거움이 있었고, 집밥처럼 편안하면서도 정성이 느껴지는 한 끼였어요. 익숙하고 친근한 맛이라 더욱 만족스러웠답니다….',
    keywords: [k.interior, k.solo, k.fresh, k.tasty, k.value],
    meta: ['11.15.일', '1번째 방문', '영수증'],
  },
  {
    author: '밍크의 여행일기',
    reviewCount: 6709,
    photoCount: 33563,
    statsText: '리뷰 6,709 · 사진 33,563 · 팔로워 692 · 테마 2',
    photos: [
      {photo: p.mink1, width: NARROW},
      {photo: p.mink2, width: NARROW},
      {photo: p.mink3Cut, width: 45, isCut: true},
    ],
    // 동행 칸은 캡처에서 줄 끝이 잘려 '지인…'까지만 보입니다.
    visit: visit('lunch', '예약 없이 이용', '일상, 비즈니스', '지인…'),
    body: '💜 할머니의 부뚜막 강남역점 : 지인 소개로 같이왔는데 청국장과 같이 돼지블백이 은쟁반에 나오는데 특별한 점심 한상이었습니다.\n…',
    keywords: [k.tasty, k.value, k.sides, k.interior, k.clean],
    meta: ['10.2.금', '1번째 방문', '영수증'],
    reaction: {emoji: '😮', label: '1명'},
  },
  {
    author: 'eunbinl',
    reviewCount: 1378,
    photoCount: 3342,
    statsText: '리뷰 1,378 · 사진 3,342',
    photos: [
      {photo: p.eunbin1, width: 317},
      {photo: p.eunbin2Cut, width: 68, isCut: true},
    ],
    visit: visit('lunch', '예약 후 이용', '일상', '친구', '10분 이내'),
    body: '강남대로 대우도시에빛 주상복합 건물\n뒷편에 있어요.\n…',
    keywords: [k.tasty, k.plenty, k.special, k.value, k.parking],
    meta: ['10.16.금', '1번째 방문', '영수증'],
  },
  {
    author: '꼼숙',
    reviewCount: 322,
    photoCount: 3079,
    statsText: '리뷰 322 · 사진 3,079 · 팔로워 1',
    photos: [
      {photo: p.kkom1, width: NARROW},
      {photo: p.kkom2, width: NARROW},
      {photo: p.kkom3Cut, width: 45, isCut: true},
    ],
    visit: visit('dinner', '예약 없이 이용', '친목', '친구'),
    body: '오랜만에 만난 친구들하고 청국장\n먹으러 왔어요!!\n개나다에서 온 친구가 한국음식이…',
    keywords: [k.tasty, k.fresh, k.value, k.solo, k.clean],
    meta: ['10.16.금', '1번째 방문', '영수증'],
  },
];

export default function ReviewTab() {
  return (
    <VStack>
      <ReviewFilterBar
        menuFilters={[
          ['청국장', '533'],
          ['백반', '260'],
          ['가정식백반', '182'],
          ['불백', '114'],
        ]}
        featureFilters={[
          ['맛', '1,312'],
          ['만족도', '712'],
          ['서비스', '157'],
          ['음식량', '106'],
        ]}
      />
      <ReviewList reviews={reviews} photoHeight={PHOTO_HEIGHT} hasMore />
      <KeywordRatingReviews count="42" />
    </VStack>
  );
}
