/**
 * 할머니의 부뚜막 강남역점 소식 탭입니다. 팀 피그마 12주차_화면의 소식 캡처(795:2938)의 글 24개를 순서대로 옮겼습니다.
 * 본문은 캡처에 보이는 만큼만 적었고, 말줄임표로 잘린 글은 잘린 그대로 두었습니다.
 * 날짜도 캡처 그대로입니다(최근 글 세 개는 '9시간 전'처럼 지난 시간으로 씁니다).
 * 두 번째 글 아래의 광고 띠(맛동여지도 연말특집)는 옮기지 않았습니다.
 */
import {newsPhotos as p} from '../../../assets/places/halmeoni/photos/news';
import {NewsList} from '../sections/news';
import type {NewsAccount, NewsImage, NewsPostData} from '../sections/news';

const account: NewsAccount = {name: '할머니의 부뚜막 강남역점', avatar: p.avatar};

/** 캡처 속 사진 크기입니다(세로로 긴 사진 225×281, 가로로 긴 사진 317×211, 정사각형 225). */
const tall = (photo: NewsImage['photo']): NewsImage => ({photo, width: 225, height: 281});
const wide = (photo: NewsImage['photo']): NewsImage => ({photo, width: 317, height: 211});
const square = (photo: NewsImage['photo']): NewsImage => ({photo, width: 225, height: 225});

/** 반찬 라인업 글의 본문입니다. 맨 앞 세 글은 빈 줄로 시작하고 말줄임표 한 줄로 끝납니다. */
const SHORT_BODY = '\n오늘도 정성 가득한 반찬리스트입니다😊\n...';
const DAILY_BODY = '오늘도 정성 가득한 반찬리스트입니다😊\n\n따뜻한 밥 한 끼가 생각나는 날,...';

/** '오늘의 반찬 라인업' 글입니다. 사진은 모두 세로로 긴 칠판 사진입니다. */
const lineup = (day: string, photo: NewsImage['photo'], date: string, extra: Partial<NewsPostData> = {}): NewsPostData => ({
  images: [tall(photo)],
  label: '알림',
  title: `🍚${day} 오늘의 반찬 라인업`,
  body: DAILY_BODY,
  hasMore: true,
  date,
  ...extra,
});

const posts: NewsPostData[] = [
  lineup('12/7(월)', p.dec7, '9시간 전', {isNotice: true, body: SHORT_BODY}),
  lineup('12/3(목)', p.dec3, '5일 전', {isNotice: true}),
  lineup('12/1(화)', p.dec1, '6일 전', {isNotice: true, body: SHORT_BODY}),
  lineup('11/30(월)', p.nov30, '2026.11.30.'),
  lineup('11/28(토)', p.nov28, '2026.11.28.'),
  lineup('11/27일(금)', p.nov27, '2026.11.27.'),
  lineup('11/26일(목)', p.nov26, '2026.11.26.'),
  lineup('11/25일(수)', p.nov25, '2026.11.24.'),
  lineup('11/24일(화)', p.nov24, '2026.11.24.'),
  lineup('11/23일(월)', p.nov23, '2026.11.23.'),
  lineup('11/22일(일)', p.nov22, '2026.11.22.'),
  lineup('11/21일(토)', p.nov21, '2026.11.20.'),
  lineup('11/20일(금)', p.nov20, '2026.11.19.'),
  lineup('11/19일(목)', p.nov19, '2026.11.18.'),
  lineup('11/18일(수)', p.nov18, '2026.11.17.', {
    body: '강남역 한식 맛집 할머니의 부뚜막 강남역점🍚\n\n오늘도 정성 가득한 반찬리스트입니다😊...',
  }),
  {
    images: [wide(p.nov17)],
    label: '알림',
    title: '11/17일(화) 오늘의 반찬 라인업🍚',
    body: '강남역 맛집 할머니의 부뚜막 강남역점 반찬 라인업🍚\n\n11월17일 화요일 반찬 라인업...',
    hasMore: true,
    date: '2026.11.16.',
  },
  {
    images: [wide(p.nov9)],
    label: '알림',
    title: '할머니의 부뚜막 강남역점 오늘의 반찬🍚',
    body: '11/9(월) 할머니의 부뚜막 강남역점 반찬라인업🍚\n\n잘익은 깍두기...',
    hasMore: true,
    date: '2026.11.08.',
  },
  {
    images: [tall(p.octHoliday)],
    label: '알림',
    title: '📢강남역 한식 맛집! 10월 초, 연휴 정상영업 합니다!',
    body: '강남역 한식 맛집 할머니의 부뚜막 강남역점입니다.\n\n항상 할머니의 부뚜막 강남역점을 찾아주시는 고객님들께 감사드립...',
    hasMore: true,
    date: '2026.10.02.',
  },
  {
    images: [tall(p.chuseok)],
    label: '알림',
    title: '🌕 2026 추석 한가위 정상영업 안내',
    body: '풍성하고 행복한 한가위 보내세요!\n\n추석 연휴에도...',
    hasMore: true,
    date: '2026.09.09.',
  },
  {
    images: [wide(p.rainy)],
    label: '알림',
    title: '☔장마철 공식[육전+ 마약파무침 + 막걸리] = 힐링',
    body: '\n비가 오면 생각나는 그 조합, 다들 아시죠?\n강남역에서 방황하지 마세요....',
    hasMore: true,
    period: '2026.07.06. ~ 2026.07.18.',
    date: '2026.07.06.',
  },
  {
    images: [tall(p.july)],
    label: '알림',
    title: '💌7월, 할머니의 정성으로 여름나기🌊 ☀️',
    body: '무더위가 기승을 부리는 7월, 잘 챙겨 드셔야죠?\n할머니의 부뚜막 강남역점은\n여름철 입맛을 돋우는 구수한 청국장과 정갈한 반찬으로...',
    hasMore: true,
    date: '2026.06.28.',
  },
  {
    images: [square(p.breakTime)],
    label: '알림',
    title: '📮할머니의 부뚜막 강남역점 브레이크 타임 안내',
    body: '안녕하세요, 강남역한식 맛집\n할머니의 부뚜막 강남역점을 찾아주시는 고객 여러분께 진심으로 감사드립니다.🙇🏻‍♀️...',
    hasMore: true,
    likes: 2,
    date: '2026.05.18.',
  },
  {
    images: [square(p.march)],
    label: '알림',
    title: '🌸 2월의 온기를 이어, 더 따스한 3월을 맞이합니다.',
    body: '"강남역의 빌딩 숲 사이, 저희를 찾아주셔서 고맙습니다."\n유난히 춥고 짧게 느껴졌던 지난 2월,\n그 차가운 바람을 뚫고 할머니의 부뚜막 강남역점을 찾아주신 모든 ...',
    hasMore: true,
    likes: 3,
    date: '2026.03.08.',
  },
  {
    images: [wide(p.seollal)],
    label: '알림',
    title: '할머니의 부뚜막 강남역점 설날 연휴 정상영업 안내❤️',
    body: '[설날에도 밥 먹으러 오세요! 🍲]\n\n고객님, 안녕하세요! 할머니의 부뚜막 강남역점입니다....',
    hasMore: true,
    likes: 3,
    date: '2026.02.07.',
  },
];

export default function NewsTab() {
  return <NewsList account={account} posts={posts} />;
}
