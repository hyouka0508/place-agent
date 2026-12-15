/**
 * 장소 데이터 한 곳의 모양입니다. R1(place-agent/data/places/SCHEMA.md, schemaVersion 1)과 같습니다.
 * 순위(engine.ts)가 쓰는 필드는 꼭 있어야 하고, 상세 화면(C5)이 쓰는 나머지는 있으면 씁니다.
 * R3(BOOKING-SPEC §7)이 제안한 booking.confirmType·products[].id/minPeople/maxPeople·timeSlots·notice도 받습니다.
 */
export const CATEGORIES = ['korean', 'soup', 'seafood', 'bbq', 'shabu', 'chinese', 'japanese', 'western', 'snack', 'pub'] as const;
export type Category = (typeof CATEGORIES)[number];
export const FOOD_TAGS = ['soup', 'raw', 'rawOptional', 'seafood', 'meat', 'spicy', 'noodle', 'vegetarianOk', 'drinks'] as const;
export type FoodTag = (typeof FOOD_TAGS)[number];

export type HoursDay = {day: string; open: string | null; close: string | null; lastOrder?: string | null; breakTime?: string | null; closed: boolean};

export type BookingProduct = {
  id?: string;
  title: string;
  capacity?: string;
  minPeople?: number;
  maxPeople?: number;
  description?: string;
};

export type PlaceRecord = {
  schemaVersion: 1;
  id: string;
  slug: string;
  hub: string;
  name: string;
  category: Category;
  categoryLabel: string;
  foodTags: FoodTag[];
  intro?: string;
  address: {road?: string; jibun?: string};
  /** R1 데이터는 좌표가 없을 수 있습니다(네이버 지도를 열 수 없어서). */
  coord: {lat: number; lng: number} | null;
  station: {name: string; line: string; exit?: string; meters?: number; walkMinutes?: number};
  hours: {weekly: HoursDay[]; holiday?: string; note?: string; known?: boolean};
  phone: string | null;
  naverPlaceId: string | null;
  naverPlaceUrl: string | null;
  menu: {name: string; price: number | null; priceText: string; description?: string; isSignature?: boolean; photo?: string}[];
  menuUpdatedAt?: string;
  /** R1 데이터에 예산이 없는 가게가 있습니다. */
  budget?: {min: number; max: number; label: string};
  rating: number | null;
  visitorReviewCount: number | null;
  blogReviewCount: number | null;
  /** count가 없으면(R1 요약) 수는 보이지 않고 순서만 씁니다. */
  keywords: {label: string; count?: number}[];
  reviews: {text: string; summary?: boolean; date?: string; visitCount?: number; keywords?: string[]; photo?: string}[];
  amenities: {
    parking: 'free' | 'paid' | 'none' | 'unknown' | null;
    parkingNote?: string;
    groupSeating: boolean | null;
    reservation: boolean | null;
    privateRoom?: boolean | null;
    raw?: string[];
  };
  payments?: string[];
  booking?: {
    naverBooking?: boolean;
    confirmType?: 'approval' | 'instant';
    products: BookingProduct[];
    timeSlots?: string[];
    notice?: string;
  };
  news?: {title: string; body: string; date?: string; photo?: string}[];
  busyHours?: {day: string; time: string; average?: string};
  photos: {file: string; kind: string; dish?: string | null; width?: number; height?: number; sourceUrl?: string; noFaceChecked?: boolean}[];
  source: {fetchedAt: string; pages: string[]; note?: string};
  /** C1이 넣은 예시 가게입니다. R1 데이터가 오면 사라집니다. 화면은 이 값이 있으면 '예시'를 표시할 수 있습니다. */
  sample?: boolean;
  /** R1 정보 상태입니다. thin이면 기본 후보 3곳에 넣지 않습니다(places.ts isDemoted). */
  dataQuality?: 'good' | 'partial' | 'thin';
  /** 찾은 정보가 이 지점의 것인지입니다. false면 다른 지점 정보뿐입니다. */
  sameBranch?: boolean | null;
  branchNote?: string | null;
  scenarioRole?: string | null;
  ratingSource?: string | null;
};

/** 토요일 저녁 7시에 열었는지 봅니다. 영업시간이 없으면 연 것으로 봅니다. */
export function isOpenSaturday7pm(place: PlaceRecord): boolean {
  const sat = place.hours.weekly.find((d) => d.day === '토');
  if (!sat) return true;
  if (sat.closed || !sat.open || !sat.close) return false;
  const toMin = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };
  const at = 19 * 60;
  if (toMin(sat.open) > at || toMin(sat.close) <= at) return false;
  if (sat.breakTime) {
    const [a, b] = sat.breakTime.split('-');
    if (a && b && toMin(a) <= at && at < toMin(b)) return false;
  }
  return true;
}
