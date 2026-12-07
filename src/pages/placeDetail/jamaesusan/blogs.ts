/**
 * 자매수산의 블로그 리뷰 글입니다(캡처 그대로). 홈 탭의 블로그 리뷰 구역과 리뷰 탭의 '블로그 리뷰' 전환이 함께 씁니다.
 */
import {homePhotos as p} from '../../../assets/places/jamaesusan/photos/home';
import type {BlogReview} from '../sections/home';

/** 블로그 리뷰 수입니다. */
export const BLOG_TOTAL = '1,076';

export const BLOGS: BlogReview[] = [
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
