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
  address: {road: string; jibun?: string};
  coord: {lat: number; lng: number};
  station: {name: string; line: string; exit?: string; meters?: number; walkMinutes: number};
  hours: {weekly: HoursDay[]; holiday?: string; note?: string};
  phone: string | null;
  naverPlaceId: string | null;
  naverPlaceUrl: string | null;
  menu: {name: string; price: number | null; priceText: string; description?: string; isSignature?: boolean; photo?: string}[];
  menuUpdatedAt?: string;
  budget: {min: number; max: number; label: string};
  rating: number | null;
  visitorReviewCount: number | null;
  blogReviewCount: number | null;
  keywords: {label: string; count: number}[];
  reviews: {text: string; date?: string; visitCount?: number; keywords?: string[]; photo?: string}[];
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
    confirmType?: 'approval' | 'instant';
    products: BookingProduct[];
    timeSlots?: string[];
    notice?: string;
  };
  news?: {title: string; body: string; date?: string; photo?: string}[];
  busyHours?: {day: string; time: string; average?: string};
  photos: {file: string; kind: string; width?: number; height?: number; sourceUrl?: string; noFaceChecked?: boolean}[];
  source: {fetchedAt: string; pages: string[]; note?: string};
  /** C1이 넣은 예시 가게입니다. R1 데이터가 오면 사라집니다. 화면은 이 값이 있으면 '예시'를 표시할 수 있습니다. */
  sample?: boolean;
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
