/**
 * 구구당의 블로그 리뷰 글입니다(캡처 그대로). 홈 탭의 블로그 리뷰 구역과 리뷰 탭의 '블로그 리뷰' 전환이 함께 씁니다.
 */
import {homePhotos as p} from '../../../assets/places/gugudang/photos/home';
import type {BlogReview} from '../sections/home';

/** 블로그 리뷰 수입니다. */
export const BLOG_TOTAL = '7,477';

export const BLOGS: BlogReview[] = [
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
