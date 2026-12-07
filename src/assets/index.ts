/**
 * 화면에서 쓰는 그림과 영상을 한곳에서 불러옵니다.
 * 어디에서 가져왔는지와 어떻게 줄였는지는 같은 폴더의 README.md에 적었습니다.
 */
import mascotCallingImage from './mascot/calling.webp';
import mascotCallingVideo from './mascot/calling.mp4';
import mascotDefaultImage from './mascot/default.webp';
import mascotDefaultVideo from './mascot/default.mp4';
import mascotEnjoyingImage from './mascot/enjoying.webp';
import mascotEnjoyingVideo from './mascot/enjoying.mp4';
import mascotNoticingImage from './mascot/noticing.webp';
import mascotNoticingVideo from './mascot/noticing.mp4';
import mascotPayingImage from './mascot/paying.webp';
import mascotPayingVideo from './mascot/paying.mp4';
import mascotTalkingImage from './mascot/talking.webp';
import mascotTalkingVideo from './mascot/talking.mp4';
import mascotThinkingImage from './mascot/thinking.webp';
import mascotThinkingVideo from './mascot/thinking.mp4';
import mascotTiredImage from './mascot/tired.webp';
import mascotTiredVideo from './mascot/tired.mp4';
import mascotTypingImage from './mascot/typing.webp';
import mascotTypingVideo from './mascot/typing.mp4';

import gugudangPhoto from './places/gugudang.webp';
import halmeoniPhoto from './places/halmeoni.webp';
import jamaesusanPhoto from './places/jamaesusan.webp';

import blogIcon from './services/blog.svg';
import cafeIcon from './services/cafe.webp';
import calendarIcon from './services/calendar.svg';
import contactsIcon from './services/contacts.png';
import payIcon from './services/pay.svg';
import reservationIcon from './services/reservation.webp';

import coffeeIcon from './onboarding/icon-coffee.svg';
import mapPinIcon from './onboarding/icon-map-pin.svg';
import jamaesusanReview07 from './places/jamaesusan/photos/review-07.webp';
import jamaesusanReview25 from './places/jamaesusan/photos/review-25.webp';
import jamaesusanReview12 from './places/jamaesusan/photos/review-12.webp';
import jamaesusanReview01 from './places/jamaesusan/photos/review-01.webp';
import gugudangReview03 from './places/gugudang/photos/review-03.webp';
import gugudangReview04 from './places/gugudang/photos/review-04.webp';
import gugudangReview02 from './places/gugudang/photos/review-02.webp';
import gugudangReview12 from './places/gugudang/photos/review-12.webp';
import halmeoniReview01 from './places/halmeoni/photos/review-01.webp';
import halmeoniReview06 from './places/halmeoni/photos/review-06.webp';
import halmeoniReview07 from './places/halmeoni/photos/review-07.webp';
import halmeoniReview09 from './places/halmeoni/photos/review-09.webp';
import introImage from './onboarding/intro.webp';

import chevronMoreIcon from './ui/chevron-more.svg';
import regionMapImage from './ui/region-map.svg';
import sendActiveIcon from './ui/send-active.svg';
import sendIdleIcon from './ui/send-idle.svg';
import statusBarImage from './ui/status-bar.svg';
import userPlusIcon from './ui/user-plus.svg';

/** 캐릭터 상태 이름입니다. 피그마 Mascot 컴포넌트(681:1201)의 State 이름과 같습니다. */
export const mascotStates = [
  'Default',
  'Thinking',
  'Noticing',
  'Enjoying',
  'Paying',
  'Talking',
  'Typing',
  'Calling',
  'Tired',
] as const;
export type MascotState = (typeof mascotStates)[number];

/**
 * 상태마다 반복 영상과 정지 그림이 하나씩 있습니다.
 * 영상은 소리 없이 반복 재생하고, 정지 그림은 영상을 불러오기 전과
 * 휴대폰의 '동작 줄이기'가 켜져 있을 때 보여 줍니다.
 */
export const mascotMedia: Record<MascotState, {video: string; image: string}> = {
  Default: {video: mascotDefaultVideo, image: mascotDefaultImage},
  Thinking: {video: mascotThinkingVideo, image: mascotThinkingImage},
  Noticing: {video: mascotNoticingVideo, image: mascotNoticingImage},
  Enjoying: {video: mascotEnjoyingVideo, image: mascotEnjoyingImage},
  Paying: {video: mascotPayingVideo, image: mascotPayingImage},
  Talking: {video: mascotTalkingVideo, image: mascotTalkingImage},
  Typing: {video: mascotTypingVideo, image: mascotTypingImage},
  Calling: {video: mascotCallingVideo, image: mascotCallingImage},
  Tired: {video: mascotTiredVideo, image: mascotTiredImage},
};

/**
 * 음식점 대표 사진입니다. 후보 카드(120×120, 72×72)와 최종 확정 카드(정사각형, 옆으로 넘기는 사진의 첫 장)에 씁니다.
 * 구구당 강남본점은 팀 피그마의 사진입니다. 자매수산과 할머니의 부뚜막 강남역점은 2026-12-07에 팀이 준 사진입니다.
 * 재탐색에서 나온 새 후보는 사진이 없어서 회색 칸으로 보여 줍니다.
 */
export const placePhotos = {
  gugudang: gugudangPhoto,
  jamaesusan: jamaesusanPhoto,
  halmeoni: halmeoniPhoto,
} as const;

/**
 * 최종 확정 카드에서 옆으로 넘겨 보는 매장 사진입니다. 대표 사진 다음에 붙습니다.
 * 음식점 상세 화면의 방문자 리뷰 사진 중 사람 얼굴이나 손이 크게 나오지 않는 것만 골랐습니다.
 */
export const placeGalleryPhotos = {
  jamaesusan: [
    {src: jamaesusanReview07, alt: '방어회 한 상'},
    {src: jamaesusanReview25, alt: '레몬을 올린 방어회'},
    {src: jamaesusanReview12, alt: '방어회와 곁들임 반찬'},
    {src: jamaesusanReview01, alt: '냄비 요리'},
  ],
  gugudang: [
    {src: gugudangReview03, alt: '구구당 매장 입구'},
    {src: gugudangReview04, alt: '구구당 매장 안'},
    {src: gugudangReview02, alt: '파스타'},
    {src: gugudangReview12, alt: '고기 국수'},
  ],
  halmeoni: [
    {src: halmeoniReview01, alt: '가정식 백반 한 상과 청국장'},
    {src: halmeoniReview06, alt: '은쟁반에 차린 불백 정식'},
    {src: halmeoniReview07, alt: '나무 천장과 꽃무늬 벽지가 있는 매장 안'},
    {src: halmeoniReview09, alt: '두부를 넣은 청국장'},
  ],
} as const;

/** 네이버 서비스 연결 화면의 아이콘입니다. 화면에는 24×24로 보입니다. */
export const naverServiceIcons = {
  calendar: calendarIcon,
  contacts: contactsIcon,
  reservation: reservationIcon,
  pay: payIcon,
  cafe: cafeIcon,
  blog: blogIcon,
} as const;

/*
 * 음식점 상세 화면의 사진은 탭 파일(src/pages/placeDetail/<가게>/<탭>Tab.tsx)이
 * places/<가게>/photos/<탭>.ts에서 바로 불러옵니다. 사진 수가 많아서 여기에 모으지 않았습니다.
 */

/** 첫 화면(A01)의 추천 줄 아이콘과 서비스 소개 화면(A02)의 큰 그림입니다. */
export const onboardingImages = {
  intro: introImage,
  mapPinIcon,
  coffeeIcon,
} as const;

/**
 * 여러 화면에서 함께 쓰는 그림입니다.
 * - statusBar: 헤더 위쪽 상태 표시줄(9:41, 신호, 와이파이, 배터리), 402×52
 * - sendIdle, sendActive: 입력창의 보내기 버튼, 32×32. 글자가 없을 때는 연한 파란색입니다.
 * - userPlus: '초대하기' 버튼 아이콘, 20×20
 * - chevronMore: 파란 '더 보기' 화살표, 14×14(지금은 쓰는 곳이 없습니다)
 * - regionMap: 지역 카드(D02)의 지도 그림, 330×170. 이름표(재연, 아라, 강남)는 코드에서 위에 얹습니다.
 */
export const uiImages = {
  statusBar: statusBarImage,
  sendIdle: sendIdleIcon,
  sendActive: sendActiveIcon,
  userPlus: userPlusIcon,
  chevronMore: chevronMoreIcon,
  regionMap: regionMapImage,
} as const;
