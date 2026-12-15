/**
 * 공통 상세 화면이 장소 데이터(PlaceRecord, R1 스키마)를 화면 글로 바꾸는 함수입니다.
 * 데이터가 비어 있어도 화면이 깨지지 않게, 없는 값은 빈 값이나 undefined로 돌려줍니다.
 */
import type {PlaceRecord} from '../../../shared/v2/placeSchema';
import type {PlacePhotoData} from '../parts';
import type {MenuItem} from '../sections/menu';

/**
 * 사진 주소입니다. R1 사진 파일(<hub>/<slug>/photos/…)은 public/places/<가게 id>/에 옮겨 둡니다
 * (src/pages/placeDetail/tools/import-place-photos.mjs). 빌드 묶음에 넣지 않고 그대로 내보냅니다.
 * file이 http(s)나 /로 시작하면 그대로 씁니다.
 */
export function photoUrl(record: PlaceRecord, file: string): string {
  if (/^(https?:)?\/\//.test(file) || file.startsWith('/')) return file;
  const clean = file.replace(/^\.?\//, '');
  // R1 자료는 사진 경로를 지역 폴더 기준('01/photos/19.webp')으로 적습니다. data/places/<지역>/에서 그대로 내보냅니다(vite.config.ts placePhotos).
  if (clean.startsWith(`${record.slug}/`)) return `${import.meta.env.BASE_URL}places/${record.hub}/${clean}`;
  return `${import.meta.env.BASE_URL}places/${record.id}/${clean}`;
}

export const PHOTO_KINDS: {kind: string; label: string}[] = [
  {kind: 'food', label: '음식'},
  {kind: 'interior', label: '내부'},
  {kind: 'exterior', label: '외부'},
  {kind: 'menuBoard', label: '메뉴판'},
  {kind: 'news', label: '소식'},
];

function kindLabel(kind: string): string {
  return PHOTO_KINDS.find((item) => item.kind === kind)?.label ?? '사진';
}

/** 가게 사진입니다. kinds를 주면 그 종류만 고릅니다. */
export function photosOf(record: PlaceRecord, kinds?: string[]): (PlacePhotoData & {kind: string})[] {
  return record.photos
    .filter((photo) => !kinds || kinds.includes(photo.kind))
    .map((photo, index) => ({src: photoUrl(record, photo.file), alt: `${record.name} ${kindLabel(photo.kind)} 사진 ${index + 1}`, kind: photo.kind}));
}

/** 리뷰·메뉴·소식에 붙은 사진 한 장입니다. */
export function photoOf(record: PlaceRecord, file: string | undefined, alt: string): PlacePhotoData | undefined {
  return file ? {src: photoUrl(record, file), alt} : undefined;
}

export function formatCount(value: number | null | undefined): string | undefined {
  return value === null || value === undefined ? undefined : value.toLocaleString('ko-KR');
}

/** '방문자 리뷰 1,234 · 블로그 리뷰 56'입니다. 둘 다 없으면 '리뷰 없음'입니다. */
export function reviewLine(record: PlaceRecord): string {
  const parts: string[] = [];
  const visitor = formatCount(record.visitorReviewCount);
  const blog = formatCount(record.blogReviewCount);
  if (visitor) parts.push(`방문자 리뷰 ${visitor}`);
  if (blog) parts.push(`블로그 리뷰 ${blog}`);
  return parts.length ? parts.join(' · ') : '리뷰 없음';
}

/* ---------- 영업시간 ---------- */

const DAYS = ['일', '월', '화', '수', '목', '금', '토'];

function toMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + (m || 0);
}

/**
 * 지금 영업 상태입니다(예: 영업 중 · 23:00에 영업 종료). 보는 기기의 시각으로 셉니다.
 * 영업시간 데이터가 없으면 undefined입니다.
 */
export function hoursStatus(record: PlaceRecord, now = new Date()): {status: string; detail: string} | undefined {
  const weekly = record.hours.weekly;
  if (!weekly.length) return undefined;
  const today = weekly.find((d) => d.day === DAYS[now.getDay()]);
  const tomorrow = weekly.find((d) => d.day === DAYS[(now.getDay() + 1) % 7]);
  const nextOpen = tomorrow && !tomorrow.closed && tomorrow.open ? `내일 ${tomorrow.open}에 영업 시작` : '영업시간을 확인해 주세요';
  if (!today) return undefined;
  if (today.closed || !today.open || !today.close) return {status: '오늘 휴무', detail: nextOpen};
  const at = now.getHours() * 60 + now.getMinutes();
  const open = toMinutes(today.open);
  let close = toMinutes(today.close);
  if (close <= open) close += 24 * 60;
  if (at < open) return {status: '영업 전', detail: `${today.open}에 영업 시작`};
  if (at >= close) return {status: '영업 종료', detail: nextOpen};
  if (today.breakTime) {
    const [from, to] = today.breakTime.split('-');
    if (from && to && toMinutes(from) <= at && at < toMinutes(to)) return {status: '브레이크타임', detail: `${to}에 영업 시작`};
  }
  if (today.lastOrder && at < toMinutes(today.lastOrder)) return {status: '영업 중', detail: `${today.lastOrder}에 라스트오더`};
  return {status: '영업 중', detail: `${today.close}에 영업 종료`};
}

/** 요일별 영업시간 줄입니다(정보 탭). */
export function weeklyLines(record: PlaceRecord): {title: string; sub?: string}[] {
  return record.hours.weekly.map((d) => {
    if (d.closed || !d.open || !d.close) return {title: `${d.day} 정기휴무`};
    const extra = [d.breakTime ? `${d.breakTime} 브레이크타임` : '', d.lastOrder ? `${d.lastOrder} 라스트오더` : ''].filter(Boolean).join(', ');
    return {title: `${d.day} ${d.open} - ${d.close}`, sub: extra || undefined};
  });
}

/* ---------- 역, 거리 ---------- */

export function stationLine(record: PlaceRecord): string {
  const {station} = record;
  // R1 자료는 출구를 '11번 출구'처럼 적고, 예전 예시 자료는 '11'만 적었습니다.
  const exit = station.exit ? ` ${/출구$/.test(String(station.exit)) ? station.exit : `${station.exit}번 출구`}` : '';
  const meters = station.meters ? `에서 ${station.meters.toLocaleString('ko-KR')}m` : '';
  const walk = station.walkMinutes !== undefined ? `, 걸어서 ${station.walkMinutes}분` : meters || exit ? '' : ' 근처';
  return `${station.name}${exit}${meters}${walk}`;
}

/** 두 좌표 사이 거리(m)입니다. */
export function distanceMeters(a: {lat: number; lng: number}, b: {lat: number; lng: number}): number {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371000 * Math.asin(Math.sqrt(h));
}

export function distanceText(meters: number): string {
  return meters < 1000 ? `${Math.max(10, Math.round(meters / 10) * 10)}m` : `${(meters / 1000).toFixed(1)}km`;
}

/* ---------- 리뷰 키워드 ---------- */

const KEYWORD_EMOJI: [RegExp, string][] = [
  [/맛|음식|요리|고기|국물|신선/, '😋'],
  [/양|푸짐|배부/, '🍚'],
  [/친절|서비스|응대/, '😊'],
  [/분위기|인테리어|감성|뷰|사진/, '✨'],
  [/가성비|가격|저렴/, '💰'],
  [/깨끗|청결|위생/, '🧼'],
  [/단체|모임|대화|넓/, '👥'],
  [/주차/, '🚗'],
  [/술|안주|맥주|소주/, '🍻'],
  [/재료/, '🥬'],
  [/빨리|빠르|회전/, '⚡'],
];

export function keywordEmoji(label: string): string {
  return KEYWORD_EMOJI.find(([pattern]) => pattern.test(label))?.[1] ?? '👍';
}

/* ---------- 예약 ---------- */

/** 예약 상품 id입니다. 서버(reducer.ts의 productIdOf)와 같은 규칙입니다. 데이터에 id가 없으면 'p순서'를 씁니다. */
export function productIdOf(product: {id?: string}, index: number): string {
  return product.id ?? `p${index}`;
}

export function isReservable(record: PlaceRecord): boolean {
  return record.amenities.reservation !== false && (record.booking?.products.length ?? 0) > 0;
}

export function confirmLabel(record: PlaceRecord): string {
  return record.booking?.confirmType === 'instant' ? '바로확정' : '신청후확정';
}

export function capacityOf(product: {capacity?: string; minPeople?: number; maxPeople?: number}): string {
  if (product.capacity) return product.capacity;
  if (product.minPeople && product.maxPeople) return `${product.minPeople}~${product.maxPeople}명`;
  return '인원 제한 없음';
}

/** '19:00' → '오후 7:00'입니다. 예약 상태(Booking.time)와 같은 모양입니다. */
export function timeLabel(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const half = h < 12 ? '오전' : '오후';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${half} ${hour}:${String(m || 0).padStart(2, '0')}`;
}

export const DEFAULT_TIME_SLOTS = ['17:00', '18:00', '19:00', '20:00', '21:00'];

/** 예약 날짜 후보입니다. 모임 날짜(12월 19일 토요일)를 가운데 두고 앞뒤 며칠을 보여 줍니다. */
export type BookingDate = {month: number; day: number; weekday: string; label: string; isMeeting: boolean};

export const BOOKING_YEAR = 2026;
export const MEETING_DAY = {month: 12, day: 19};

export function bookingDates(before = 2, after = 4): BookingDate[] {
  const base = new Date(BOOKING_YEAR, MEETING_DAY.month - 1, MEETING_DAY.day);
  const dates: BookingDate[] = [];
  for (let offset = -before; offset <= after; offset += 1) {
    const date = new Date(base);
    date.setDate(base.getDate() + offset);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekday = DAYS[date.getDay()];
    dates.push({month, day, weekday, label: `${month}월 ${day}일(${weekday})`, isMeeting: offset === 0});
  }
  return dates;
}

/**
 * 상세 화면의 날짜 칩 글자입니다(예: '12. 15. (오늘)', '12. 16. (수)'). 오늘부터 모임 날짜 뒤 하루까지 이어 보여 주고,
 * 모임 날짜 칸의 번호를 돌려줍니다. 첫 칸이 오늘이면 흐리게(예약 못 하는 날) 그립니다.
 * 1판 3곳은 캡처를 찍은 날(12월 5일)의 날짜가 박혀 있어 모임 날짜가 안 보였습니다(V2 흐름 검수 §3). 같은 함수로 바꿨습니다.
 */
export function chipDates(now = new Date()): {labels: string[]; meetingIndex: number} {
  const meeting = new Date(BOOKING_YEAR, MEETING_DAY.month - 1, MEETING_DAY.day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isBefore = today < meeting;
  const start = isBefore ? today : new Date(BOOKING_YEAR, MEETING_DAY.month - 1, MEETING_DAY.day - 2);
  const labels: string[] = [];
  let meetingIndex = 0;
  for (let index = 0; index < 12; index += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    if (date.getTime() === meeting.getTime()) meetingIndex = index;
    const isToday = isBefore && index === 0;
    labels.push(`${date.getMonth() + 1}. ${date.getDate()}. (${isToday ? '오늘' : DAYS[date.getDay()]})`);
    if (date > meeting && labels.length >= 5) break;
  }
  return {labels, meetingIndex};
}

/* ---------- 메뉴, 사진 묶음 ---------- */

/** 대표 메뉴를 앞에 두고 메뉴 줄로 바꿉니다. */
export function menuItems(record: PlaceRecord): MenuItem[] {
  const sorted = [...record.menu].sort((a, b) => Number(Boolean(b.isSignature)) - Number(Boolean(a.isSignature)));
  return sorted.map((item) => ({
    name: item.name,
    description: item.description,
    price: item.priceText || (item.price ? `${item.price.toLocaleString('ko-KR')}원` : '변동'),
    photo: photoOf(record, item.photo, item.name),
    isSignature: item.isSignature,
  }));
}

/** 사진 묶음에서 사진 탭에 넣을 사진만 고릅니다. 잘린 사진(…Cut), 안내 그림('그림'), 같은 사진은 뺍니다. */
export function pickGalleryPhotos(groups: Record<string, PlacePhotoData>[], keyPattern?: RegExp): PlacePhotoData[] {
  const seen = new Set<string>();
  const picked: PlacePhotoData[] = [];
  for (const group of groups) {
    for (const [key, photo] of Object.entries(group)) {
      if (keyPattern && !keyPattern.test(key)) continue;
      if (/Cut$/.test(key) || photo.alt.includes('그림') || seen.has(photo.src)) continue;
      seen.add(photo.src);
      picked.push(photo);
    }
  }
  return picked;
}
