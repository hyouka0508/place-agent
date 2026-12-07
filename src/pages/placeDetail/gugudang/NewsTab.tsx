/**
 * 구구당 강남본점 소식 탭입니다. 네이버 플레이스 소식 탭 캡처의 글 10개를 순서대로 옮겼습니다.
 * 본문은 캡처에 보이는 만큼만 적었고, 빈 줄과 말줄임표도 캡처 그대로 두었습니다.
 * 드라마 '서초동' 촬영지 안내 그림은 배우 얼굴이 보여서 회색 칸으로 두었습니다.
 */
import {newsPhotos as p} from '../../../assets/places/gugudang/photos/news';
import {NewsList} from '../sections/news';
import type {NewsAccount, NewsImage, NewsPostData} from '../sections/news';

const account: NewsAccount = {name: '구구당 강남본점', avatar: p.avatar};

/** 캡처 속 사진 크기입니다(정사각형 230, 세로로 긴 사진 230×288). */
const square = (photo?: NewsImage['photo']): NewsImage => ({photo, width: 230, height: 230});
const tall = (photo?: NewsImage['photo']): NewsImage => ({photo, width: 230, height: 288});

const posts: NewsPostData[] = [
  {
    images: [tall(p.chuseok2026)],
    label: '알림',
    title: '🌕 추석 연휴 영업 안내',
    body: '\n📅 9/24(목) ~ 9/27(일)\n...',
    hasMore: true,
    period: '2026.09.18. ~ 2026.09.27.',
    likes: 1,
    date: '2026.09.18.',
  },
  {
    images: [square(p.hongyukmyeon)],
    label: '알림',
    title: '🍜 구구당 신메뉴「홍육면」출시 ✨',
    body: '\n좋은 재료는 아끼지 않습니다.\n맛에 대한 뚝심은 더하지도, 덜하지도 않습니다....',
    hasMore: true,
    likes: 2,
    date: '2026.09.08.',
  },
  {
    images: [square(p.naengyukmyeon)],
    label: '알림',
    title: '🍜 2026 여름 신메뉴「구구당 냉육면」출시',
    body: '올여름, 구구당이 새롭게 선보이는 특별한 한 그릇을 만나보세요.\n\n100% 진짜 소고기만을 고집해 오랜 시간 깊게 우려낸 육수....',
    hasMore: true,
    likes: 2,
    date: '2026.08.07.',
  },
  {
    images: [square(p.closedDay)],
    label: '임시휴무',
    title: '임시 휴무 안내',
    body: '\n매장 사정으로 인해\n오늘 하루만 임시 휴무합니다....',
    hasMore: true,
    period: '2026.06.29.',
    date: '2026.06.29.',
  },
  {
    images: [square(p.lunarNewYear)],
    label: '알림',
    title: '✨ 구구당 구정 연휴 안내 ✨',
    body: '\n\n안녕하세요, 구구당입니다....',
    hasMore: true,
    date: '2026.02.13.',
  },
  {
    images: [square(p.chuseok2025)],
    label: '알림',
    title: '🌕✨ 구구당 추석 연휴 공지 ✨🌕',
    body: '안녕하세요, 구구당입니다.\n추석 연휴 영업 일정을 안내드립니다.\n...',
    hasMore: true,
    period: '2025.10.03. ~ 2025.10.09.',
    likes: 1,
    date: '2025.10.03.',
  },
  {
    images: [square(p.reviewEvent)],
    label: 'EVENT',
    title: '📣 [이벤트 연장] 지금 리뷰하면 “보코치니치즈샐러드” 증정 🎁',
    body: '보코치니 치즈 샐러드 정품 증정 이벤트,\n\n고객님의 뜨거운 성원에 힘입어 2026년에도 이어집니다! 🎉...',
    hasMore: true,
    period: '2026.02.28.',
    likes: 2,
    date: '2025.08.03.',
  },
  {
    images: [tall()],
    label: '알림',
    title: '드라마 <서초동> 주형💚희지 커플 선언한 그 곳‼️',
    body: '📍『서초동』드라마 촬영 성지, 구구당💚\n주형과 희지가 커플이 된 바로 그 곳~!!\n인생샷 찍고, 드라마 속 주인공이 되어보세요~ 🙌🏻😋...',
    hasMore: true,
    likes: 2,
    date: '2025.08.01.',
  },
  {
    images: [square(p.flowerBuns)],
    label: 'EVENT',
    title: '*7월 영수증 리뷰 Event~*',
    body: '*7월 영수증 리뷰 Event*\n영수증 리뷰 작성시 맛있는 연유꽃빵튀김 증정',
    period: '2025.07.04. ~ 2025.07.31.',
    likes: 1,
    date: '2025.07.04.',
  },
  {
    images: [square(p.chuseok2021)],
    label: '알림',
    title: '추석 연휴 매장안내',
    likes: 6,
    date: '2021.09.16.',
  },
];

export default function NewsTab() {
  return <NewsList account={account} posts={posts} />;
}
