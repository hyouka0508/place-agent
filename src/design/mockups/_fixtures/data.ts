/**
 * 시안에 쓰는 고정 값입니다. 명세(screen-specs.md)의 사당·정담은 예시 대신,
 * 개발 서버에서 실제로 흐름을 돌려 나온 값(2026-12-16, 재원 잠실·민지 안양 자동차·서연 수유)을 옮겼습니다.
 * 지역 값은 src/shared/v2/travel.ts의 rankHubs로 세 사람을 넣어 계산한 결과입니다(모두 거리로 계산한 예상 시간).
 * 값을 바꾸면 docs/design/mockups.md의 "고정 값" 표도 같이 고칩니다.
 */
import {placePhotos} from '../../../assets';
import {photosOf} from '../../../pages/placeDetail/generic/data';
import {PLACES, type PlaceId} from '../../../shared/places';

/** 카드 대표 사진(src/cards/cardHelpers.ts의 placePhoto와 같은 규칙, 대화 상태 없이). */
export function photo(id: PlaceId): string | undefined {
  if (id in placePhotos) return placePhotos[id as keyof typeof placePhotos];
  const record = PLACES[id]?.record;
  return record ? photosOf(record, ['food', 'interior', 'exterior'])[0]?.src : undefined;
}

export type Mode = 'subway' | 'car';
export type Leg = {who: 'me' | 'minji' | 'seoyeon'; name: string; origin: string; mode: Mode; minutes: number; transfers: number; route?: string};
export type Hub = {id: string; name: string; station: string; longest: number; gap: number; transfers: number; placeCount: number; legs: Leg[]};

export const PEOPLE = {
  me: {name: '재원', letter: '재', origin: '잠실역', mode: '대중교통'},
  minji: {name: '민지', letter: '민', origin: '안양역', mode: '자동차'},
  seoyeon: {name: '서연', letter: '서', origin: '수유역', mode: '대중교통'},
} as const;

export const HUBS: Hub[] = [
  {id: 'gyodae', name: '교대', station: '교대역', longest: 44, gap: 22, transfers: 1, placeCount: 25, legs: [
    {who: 'seoyeon', name: '서연', origin: '수유역', mode: 'subway', minutes: 44, transfers: 1, route: '4호선→3호선'},
    {who: 'minji', name: '민지', origin: '안양역', mode: 'car', minutes: 32, transfers: 0},
    {who: 'me', name: '재원', origin: '잠실역', mode: 'subway', minutes: 22, transfers: 0, route: '2호선'},
  ]},
  {id: 'sadang', name: '사당', station: '사당역', longest: 45, gap: 20, transfers: 0, placeCount: 25, legs: [
    {who: 'seoyeon', name: '서연', origin: '수유역', mode: 'subway', minutes: 45, transfers: 0, route: '4호선'},
    {who: 'me', name: '재원', origin: '잠실역', mode: 'subway', minutes: 33, transfers: 0, route: '2호선'},
    {who: 'minji', name: '민지', origin: '안양역', mode: 'car', minutes: 25, transfers: 0},
  ]},
  {id: 'gangnam', name: '강남', station: '강남역', longest: 47, gap: 27, transfers: 1, placeCount: 25, legs: [
    {who: 'seoyeon', name: '서연', origin: '수유역', mode: 'subway', minutes: 47, transfers: 1, route: '4호선→2호선'},
    {who: 'minji', name: '민지', origin: '안양역', mode: 'car', minutes: 35, transfers: 0},
    {who: 'me', name: '재원', origin: '잠실역', mode: 'subway', minutes: 20, transfers: 0, route: '2호선'},
  ]},
];

/** 사람별 편함 기준(명세 G5 B): 가장 짧은 사람보다 10분 이상이면 조금 멀어요, 20분 이상이면 멀어요. 코드 값이라 바뀌면 여기만 고칩니다. */
export function ease(hub: Hub, leg: Leg): 'good' | 'check' | 'bad' {
  const fastest = Math.min(...hub.legs.map((l) => l.minutes));
  const over = leg.minutes - fastest;
  return over >= 20 ? 'bad' : over >= 10 ? 'check' : 'good';
}
/** 평균 이동 시간(반올림 전). 두 지역 차이는 반올림 전 값끼리 빼고 마지막에 반올림합니다. */
export const avg = (hub: Hub) => hub.legs.reduce((s, l) => s + l.minutes, 0) / hub.legs.length;

export type Candidate = {
  id: PlaceId; name: string; short: string; category: string; exit: string; walk: number; price: string;
  /** 세 분 조건 9개(공개 7 + 비공개 2) 중 맞음·확인 필요·안 맞음 수. */
  ok: number; check: number; no: number;
  /** 이름 위 이유 한 줄(명세 G7 B, 25자 안). */
  reason: string;
  /** 확인해 보세요 줄(다른 점). 비공개 조건은 내용을 쓰지 않습니다. */
  diffs: string[];
  isNew?: boolean;
};

/** 교대 후보(실제 추천 순서와 근거, 2026-12-16 개발 서버). 지금 화면 문구 "조건 9개 중 7개 충족"의 수와 같습니다. */
export const CANDIDATES: Candidate[] = [
  {id: 'gyodae-05', name: '유성옥 돼지국밥 서초본점', short: '유성옥', category: '국물·탕·찌개', exit: '6번 출구', walk: 2, price: '1인 2만~3만 원', ok: 7, check: 1, no: 1, reason: '서연 님 회·해산물만 달라요',
    diffs: ['서연 님은 회·해산물을 원했어요. 이곳은 돼지국밥집이에요.', '서연 님 비공개 조건 1개는 확인이 필요해요.']},
  {id: 'gyodae-09', name: '다선칼국수 교대직영점', short: '다선칼국수', category: '한식', exit: '14번 출구', walk: 3, price: '1인 2만~3만 원', ok: 4, check: 4, no: 1, reason: '민지 님 주차 조건이 달라요',
    diffs: ['민지 님은 차로 와요. 이곳은 주차할 수 없어요.', '재원 님 조용한 곳 조건은 확인이 필요해요.', '예산이 1인 3.5만 원까지 나올 수 있어요.']},
  {id: 'gyodae-21', name: '가츠오 교대본점', short: '가츠오', category: '일식', exit: '13번 출구', walk: 2, price: '1인 1.5만~2만 원', ok: 6, check: 1, no: 2, reason: '세 곳 중 가장 저렴해요',
    diffs: ['민지 님은 국물 요리를 원했어요.', '서연 님은 회·해산물을 원했어요.', '민지 님 주차는 확인이 필요해요.']},
  {id: 'gyodae-22', name: '미테이블 교대직영점', short: '미테이블', category: '양식·파스타', exit: '9번 출구', walk: 5, price: '1인 2만~3만 원', ok: 6, check: 1, no: 2, reason: '재원 님 조건에 모두 맞아요', isNew: true,
    diffs: ['민지 님은 국물 요리를 원했어요.', '서연 님은 회·해산물을 원했어요.']},
  {id: 'gyodae-01', name: '바다사랑생태찌개', short: '바다사랑', category: '해산물·회', exit: '10번 출구', walk: 2, price: '1인 3만~4만 원', ok: 3, check: 4, no: 2, reason: '서연 님 회·해산물에 맞아요', isNew: true,
    diffs: ['재원 님은 한식·고기를 원했어요.', '예산이 1인 3만~4만 원이에요.']},
];
export const total = (c: Candidate) => c.ok + c.check + c.no;

/** 실제 흐름의 투표 결과: 유성옥 2표(재원·민지), 다선칼국수 1표(서연). 최종도 유성옥, 가장 먼 분(서연) 44분. */
export const FINAL = CANDIDATES[0];
export const VOTES = [{c: CANDIDATES[0], n: 2, who: '재원·민지'}, {c: CANDIDATES[1], n: 1, who: '서연'}, {c: CANDIDATES[2], n: 0, who: ''}];
/** 예약과 출발 알림(지금 완료 화면 값: 오후 6:26 출발, 잠실역→교대역 약 24분). 후보 다섯 곳 모두 가게가 확인한 뒤 확정되는 곳(confirmType approval)입니다. */
export const BOOKING = {date: '12월 19일(토)', time: '오후 7:00', people: 3, product: '방문 예약', leaveAt: '오후 6:26', ride: '잠실역에서 2호선 약 22분', walk: 2};
