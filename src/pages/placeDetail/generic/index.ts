/**
 * 데이터로 그리는 공통 상세 화면입니다(2026-12-15, C5). 장소 데이터(PlaceRecord, R1 스키마)만 있으면 어느 가게든 열립니다.
 * 탭은 팀 피그마 상세 화면의 탭 줄과 같은 8개, 같은 순서입니다: 홈 소식 메뉴 예약 리뷰 사진 주변 정보.
 * 데이터가 비어 있는 탭은 안내 글을 보여 주고, 탭은 빼지 않습니다(어느 가게든 같은 탭 구조).
 * 탭 내용은 상세 화면 틀이 건네는 가게 데이터(detailContext)를 읽습니다.
 */
import type {PlaceRecord} from '../../../shared/v2/placeSchema';
import type {PlaceDetail} from '../index';
import AroundTab from './AroundTab';
import BookingTab from './BookingTab';
import HomeTab, {HomeHeader} from './HomeTab';
import InfoTab from './InfoTab';
import MenuTab from './MenuTab';
import NewsTab from './NewsTab';
import PhotoTab from './PhotoTab';
import ReviewTab from './ReviewTab';

export const GENERIC_TABS: PlaceDetail['tabs'] = [
  {key: 'home', label: '홈', Content: HomeTab},
  {key: 'news', label: '소식', Content: NewsTab},
  {key: 'menu', label: '메뉴', Content: MenuTab},
  {key: 'booking', label: '예약', Content: BookingTab},
  {key: 'review', label: '리뷰', Content: ReviewTab},
  {key: 'photo', label: '사진', Content: PhotoTab},
  {key: 'around', label: '주변', Content: AroundTab},
  {key: 'info', label: '정보', Content: InfoTab},
];

export function genericDetail(record: PlaceRecord): PlaceDetail {
  return {name: record.name, Header: HomeHeader, tabs: GENERIC_TABS, record};
}
