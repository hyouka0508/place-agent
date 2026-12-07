/**
 * 자매수산 소식 탭입니다. 네이버 플레이스 소식 탭 캡처의 글 20개를 순서대로 옮겼습니다.
 * 본문은 캡처에 보이는 만큼만 적었고, 말줄임표로 잘린 글은 잘린 그대로 두었습니다.
 * '웨이팅 관련 공지'의 거리 사진은 사람 얼굴이 보여서 회색 칸으로 두었습니다.
 */
import {newsPhotos as p} from '../../../assets/places/jamaesusan/photos/news';
import {NewsList} from '../sections/news';
import type {NewsAccount, NewsImage, NewsPostData} from '../sections/news';

const account: NewsAccount = {name: '자매수산', avatar: p.avatar};

/** 캡처 속 사진 크기입니다(정사각형 225, 세로로 긴 사진 225×281). */
const square = (photo?: NewsImage['photo']): NewsImage => ({photo, width: 225, height: 225});
const tall = (photo?: NewsImage['photo']): NewsImage => ({photo, width: 225, height: 281});

const posts: NewsPostData[] = [
  {
    isNotice: true,
    images: [square(p.seats)],
    label: '알림',
    title: '강남역 청모·회식, 몇 분이 함께 앉으시나요?',
    body: '자매수산은 모임 인원에 맞춰 자리를 안내해 드립니다.\n\n5~7명 · 한 테이블에 함께 앉는 전용석...',
    hasMore: true,
    likes: 1,
    date: '2026.11.09.',
  },
  {
    isNotice: true,
    images: [square(p.hanssam)],
    label: '알림',
    title: '자매수산만의 특별한 방어 즐기기',
    body: '자매수산에서는 첫 한두 점을 쌈 없이 드셔보시길 권합니다. 먼저 회 본연의 맛과 식감을 느껴보세요.\n...',
    hasMore: true,
    date: '2026.11.05.',
  },
  {
    images: [square(p.groupSeats)],
    label: '알림',
    title: '[청모부터 단체 회식까지, 인원에 맞는 자리 안내]',
    body: '강남역 자매수산에서 함께 앉아 회 한 접시 즐겨보세요.\n\n5~7인: 전용 테이블...',
    hasMore: true,
    date: '2026.11.02.',
  },
  {
    images: [square(p.weekendHours)],
    label: '알림',
    title: '11월(10/31)부터 주말·공휴일 낮 12시에 문 엽니다',
    body: '겨울 방어를 조금 더 이른 시간에 즐기세요.\n\n자매수산은 2026년 10월 31일 부터 2027년 1월까지, 주말과 공휴...',
    hasMore: true,
    date: '2026.10.26.',
  },
  {
    images: [square(p.yearEnd)],
    label: '알림',
    title: '송년회 예약 받습니다',
    body: '강남역 11번 출구 쪽, 봉은사로18길 90에 있는 자매수산입니다.\n\n올해도 연말 모임 예약을 받습니다. 활어회와 대방어 한쌈으로 상을 ...',
    hasMore: true,
    date: '2026.10.22.',
  },
  {
    images: [square(p.bangeoArrived)],
    label: '알림',
    title: '대방어 들어왔습니다',
    body: '어제 올겨울 첫 대방어가 들어왔습니다.\n\n날짜를 미리 못 박지 않았던 건, 첫 물건이 기대만 못하면 안 내보내...',
    hasMore: true,
    likes: 2,
    date: '2026.10.16.',
  },
  {
    images: [tall(p.wedding)],
    label: '알림',
    title: '청첩장 모임을 축하합니다! 단새우안키모 증정',
    body: '자매수산에서 청첩장모임(청모)를 2~3회 연속으로 하시는 분들이 많습니다.\n...',
    hasMore: true,
    date: '2026.10.12.',
  },
  {
    images: [square(p.openAllYear)],
    label: '알림',
    title: '10월 연휴, 저희는 연중무휴입니다',
    body: '10월에 연휴가 두 번 있습니다.\n\n개천절은 3일 토요일, 대체공휴일은 5일 월요일입니다. 한글날은 9...',
    hasMore: true,
    date: '2026.10.03.',
  },
  {
    images: [tall(p.chuseok)],
    label: '알림',
    title: '추석 연휴 정상 영업합니다 (9/24~27)',
    body: '추석 연휴에도 평소와 똑같이 문을 엽니다.\n9월 24일(목)부터 27일(일)까지 쉬는 날 없습니다.\n...',
    hasMore: true,
    period: '2026.09.24. ~ 2026.09.27.',
    date: '2026.09.24.',
  },
  {
    images: [tall(p.jeoneoCombo)],
    label: '알림',
    title: '가을 전어회_특별하게 드셔보세요',
    body: '전어는 지금이 기름이 가장 잘 오를 때라\n그냥 드시면 고소함이 금방 지나갑니다.\n자매수산에서는 두 가지로 싸서 드십니다....',
    hasMore: true,
    date: '2026.09.18.',
  },
  {
    images: [tall(p.shrimp)],
    label: '알림',
    title: '대물 새우 입고',
    body: '500g 17미 였는데, 현재 10미 대물 새우들 입고',
    date: '2026.09.11.',
  },
  {
    images: [tall(p.jeoneoSale)],
    label: '알림',
    title: '가을 전어회 절찬 판매중(한정 판매중)',
    body: '하루 6~10접시 한정 판매 중',
    date: '2026.09.11.',
  },
  {
    label: '알림',
    title: '대방어 개시',
    body: '10/17(금) 부터 대방어 개시 합니다.',
    date: '2025.10.17.',
  },
  {
    images: [tall(p.december)],
    label: '알림',
    title: '12월 예약관련',
    body: '12월을 맞이하여 많은 분들이 자매수산을 찾아주고 계십니다. 5인 이상 단체는 하기와 같은 시간대에 한하여 전화 예약(02-501-5534)이 가능하시니 참조하시어 문의 부탁 드립니다....',
    hasMore: true,
    likes: 4,
    date: '2024.12.02.',
  },
  {
    images: [tall()],
    label: '알림',
    title: '웨이팅 관련 공지..기다리시는 분들께',
    body: '대방어철을 맞이해 감사하게도 많은 분들이 자매수산을 찾아주고 계십니다.\n너무 많은 분들이 특정시간에 몰리시는 관계로, 자매수산은 캐치테이...',
    hasMore: true,
    likes: 1,
    date: '2024.11.14.',
  },
  {
    label: '알림',
    title: '영업시간 변경',
    body: '11월~1월 : 주말 (토/일) 영업시간이 변경 됩니다.\n토/일 및 공휴일 : 12:00~24:00',
    period: '2024.10.31. ~ 2025.01.31.',
    date: '2024.10.31.',
  },
  {
    images: [square(p.bangeoTop5)],
    label: '알림',
    title: '대방어 판매 시작!',
    body: '서울 5대 대방어 맛집 자매수산에서\n대방어 판매를 시작합니다.\n자매수산에서 맛있는 대방어를 드셔보세요~',
    likes: 3,
    date: '2024.10.14.',
  },
  {
    images: [square(p.marchEvent)],
    label: 'EVENT',
    title: '자매수산 3월 이벤트',
    body: '여자가...소맥을?!\n3월을 맞이하여 여성고객들을 위한 소맥서비스이벤트를 진행합니다!!\n인스타그램 게시글을 참고하시어 필수미션만 수행하시면...',
    hasMore: true,
    period: '2022.03.03. ~ 2022.03.31.',
    likes: 3,
    date: '2022.03.03.',
  },
  {
    images: [
      {photo: p.ganbuFront, width: 211, height: 213},
      {photo: p.ganbuPrize, width: 174, height: 213},
    ],
    label: '알림',
    title: '★강남역자매수산1호점 깐부이벤트★',
    body: '강남역자매수산 1호점의 깐부가 되어주세요!\n\n자매수산1호점 공식인스타그램 오픈이벤트를 진행중입니다!...',
    hasMore: true,
    period: '2022.02.18. ~ 2022.02.25.',
    likes: 3,
    date: '2022.02.18.',
  },
  {
    images: [square(p.instagram)],
    label: '알림',
    title: '강남역자매수산1호점 인스타그램 친구추가 이벤트 중!',
    body: '강남역No.1횟집! 강남역 자매수산 1호점 인스타그램 개설!',
    likes: 2,
    date: '2022.01.25.',
  },
];

export default function NewsTab() {
  return <NewsList account={account} posts={posts} />;
}
