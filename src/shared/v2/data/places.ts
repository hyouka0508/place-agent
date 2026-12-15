/**
 * 장소 자료입니다. scripts/import-data.mjs가 R1(place-agent/data/places)에서 만들었습니다. 손으로 고치지 않습니다.
 */
import type {PlaceRecord} from '../placeSchema.js';

export const PLACES_SOURCE = 'R1 import (2026-12-15), 75곳';

export const PLACE_RECORDS: PlaceRecord[] = [
 {
  "schemaVersion": 1,
  "id": "gangnam-01",
  "slug": "01",
  "hub": "gangnam",
  "name": "해담 아구찜&해물찜",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "seafood",
   "soup",
   "spicy"
  ],
  "scenarioRole": "★ 둘 다 맞음: 익힌 해산물 + 국물 (민지 국물, 서연 해산물)",
  "intro": "강남역 11번 출구 근처 2층에서 아귀찜·해물찜과 해물탕 같은 탕 요리를 내는 곳이에요. 맵기를 단계별로 고를 수 있어요.",
  "address": {
   "road": "서울특별시 강남구 강남대로96길 11 2층",
   "jibun": "서울특별시 강남구 역삼동 817-12"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "17:00",
     "close": "21:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "12:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "12:00",
     "close": "22:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 주간표(12/16~12/21) 기준. 화요일만 17:00~21:40으로 표시돼 일시적일 수 있음. 브레이크타임 표시 없음. 라스트오더는 블로그마다 '마감 20분 전' 또는 22:20으로 달라 비움. 블로그의 옛 전화번호 02-556-5989는 쓰지 않음.",
   "known": true
  },
  "phone": "0507-1337-5990",
  "naverPlaceId": "1256984199",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1256984199",
  "menu": [
   {
    "name": "아구찜(소)",
    "price": 39000,
    "priceText": "39,000원",
    "description": "매운 양념에 쪄낸 아귀찜, 중 52,000·대 65,000",
    "isSignature": true,
    "photo": "01/photos/27.webp"
   },
   {
    "name": "순살아구찜(소)",
    "price": 42000,
    "priceText": "42,000원",
    "description": "뼈 없이 먹기 편한 아귀찜, 중 57,000·대 72,000",
    "isSignature": false,
    "photo": "01/photos/27.webp"
   },
   {
    "name": "해물찜(소)",
    "price": 47000,
    "priceText": "47,000원",
    "description": "여러 해산물을 넣은 찜, 중 64,000·대 79,000",
    "isSignature": true,
    "photo": "01/photos/01.webp"
   },
   {
    "name": "알곤이찜(소)",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "낙지찜(소)",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "해물탕(소)",
    "price": 42000,
    "priceText": "42,000원",
    "description": "국물 요리, 대 79,000",
    "isSignature": true,
    "photo": "01/photos/03.webp"
   },
   {
    "name": "아구지리탕(소)",
    "price": 42000,
    "priceText": "42,000원",
    "description": "맑은 아귀탕, 대 79,000",
    "isSignature": false
   },
   {
    "name": "꽃게탕(소)",
    "price": 42000,
    "priceText": "42,000원",
    "description": "대 79,000",
    "isSignature": false
   },
   {
    "name": "점심아구찜정식",
    "price": 16000,
    "priceText": "16,000원",
    "description": "점심 1인 메뉴",
    "isSignature": false,
    "photo": "01/photos/27.webp"
   },
   {
    "name": "해물부추전",
    "price": 18000,
    "priceText": "18,000원",
    "description": "블로그 가격",
    "isSignature": false
   },
   {
    "name": "돌솥볶음밥",
    "price": 4000,
    "priceText": "4,000원",
    "description": "찜 양념에 볶는 밥(블로그 가격)",
    "isSignature": false,
    "photo": "01/photos/05.webp"
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "1인 2.5~3.5만원"
  },
  "rating": 3.4,
  "ratingSource": "diningcode (3 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "맵기 조절돼요"
   },
   {
    "label": "양이 푸짐해요"
   },
   {
    "label": "해물탕도 있어요"
   },
   {
    "label": "단체석·룸 있어요"
   },
   {
    "label": "볶음밥이 인기예요"
   }
  ],
  "reviews": [
   {
    "text": "양념이 맵고 감칠맛 있다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/02.webp"
   },
   {
    "text": "양이 넉넉하고 순살 메뉴가 먹기 편하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/05.webp"
   },
   {
    "text": "마지막에 돌솥볶음밥을 꼭 추가하라는 추천이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/12.webp"
   },
   {
    "text": "자리가 넓어 회식 장소로 괜찮다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/15.webp"
   },
   {
    "text": "응대가 불친절했다는 아쉬운 리뷰도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/18.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "블로그 1곳에 주차 불가로 표시(페이지엔 정보 없음).",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "예약 가능",
    "창가 좌식석·단체 테이블(블로그)",
    "룸 사전예약(블로그)",
    "대관 가능(블로그)",
    "콜키지 병당 20,000원(블로그)",
    "포장·배달 가능",
    "맵기 5단계 선택"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "01/photos/27.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 800,
    "height": 600,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/01.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/02.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/03.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/04.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/05.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/06.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/07.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/08.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/11.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/12.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/13.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/14.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/15.webp",
    "kind": "food",
    "dish": "계란찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/16.webp",
    "kind": "food",
    "dish": "아구지리·아구찜",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/17.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/18.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/19.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/20.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/21.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/22.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/23.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/24.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/25.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/26.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/28.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/29.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/30.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/31.webp",
    "kind": "food",
    "dish": "아구찜 상차림",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/32.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/34.webp",
    "kind": "food",
    "dish": "주먹밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/35.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/36.webp",
    "kind": "food",
    "dish": "아구찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/37.webp",
    "kind": "food",
    "dish": "기본 반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/38.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1256984199",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남대로96길 11 2층(역삼동), 강남역 11번 출구 인근 — 강남 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=4HHoGyaviVsz"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 리뷰 3건뿐이라 상세 정보 상당수가 페이지에 인용된 블로그 후기 기준. 라스트오더·마감시간이 출처마다 다름. 위생 평점 낮음(1건 기준)."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-02",
  "slug": "02",
  "hub": "gangnam",
  "name": "삼해수산 강남본점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "raw",
   "seafood",
   "drinks"
  ],
  "scenarioRole": "★ 서연만 맞음: 회 위주 (민지 날것 X)",
  "intro": "강남역 11번 출구 가까이에서 수족관 활어를 바로 잡아 회로 내는 횟집이에요. 새벽까지 열어 늦은 술자리에도 갈 수 있어요.",
  "address": {
   "road": "서울특별시 강남구 강남대로94길 9 1층"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": "15:00-15:30",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": "15:00-15:30",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": "15:00-15:30",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": "15:00-15:30",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": "15:00-15:30",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "05:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "14:00",
     "close": "23:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "티타임 기사(2026-11-07 확인) 기준: 월~토 11:30~새벽 5:00, 평일 15:00~15:30 브레이크, 일요일 14:00~23:40. 토요일 브레이크 여부·라스트오더는 출처 없음.",
   "known": true
  },
  "phone": "0507-1404-9901",
  "naverPlaceId": "1777288696",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1777288696",
  "menu": [
   {
    "name": "대방어",
    "price": 65000,
    "priceText": "65,000원",
    "description": "겨울 제철 대방어회",
    "isSignature": true
   }
  ],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": 5152,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "활어회가 신선해요"
   },
   {
    "label": "겨울엔 대방어예요"
   },
   {
    "label": "새벽까지 열어요"
   },
   {
    "label": "매장이 넓어요"
   },
   {
    "label": "회식하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "회가 신선하고 맛있다는 반응이 가장 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/05.webp"
   },
   {
    "text": "겨울철 방어회를 찾아오는 손님이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/08.webp"
   },
   {
    "text": "매장이 넓어 여럿이 가기 편하다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/11.webp"
   },
   {
    "text": "광어와 오징어도 자주 언급되는 메뉴예요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/15.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "기사에 '주차 가능' 표시, 유무료 미확인.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약 가능",
    "배달 가능",
    "주차 가능",
    "사케 등 주류 구비",
    "매장이 넓다는 키워드 다수"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "02/photos/13.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/04.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/05.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/06.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/07.webp",
    "kind": "food",
    "dish": "모둠회 상차림",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/08.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/09.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/10.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/11.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/12.webp",
    "kind": "food",
    "dish": "물회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/14.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/15.webp",
    "kind": "food",
    "dish": "회무침",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/16.webp",
    "kind": "food",
    "dish": "홍합탕·콘치즈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/17.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/18.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/19.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/20.webp",
    "kind": "food",
    "dish": "셀프 반찬바",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/21.webp",
    "kind": "food",
    "dish": "해물라면",
    "width": 1018,
    "height": 678,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/22.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/23.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/24.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/26.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/28.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/29.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/30.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/31.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 869,
    "height": 869,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/32.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1353,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/33.webp",
    "kind": "food",
    "dish": "참치회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/34.webp",
    "kind": "food",
    "dish": "떡볶이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/35.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/36.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/37.webp",
    "kind": "food",
    "dish": "떡볶이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/38.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/39.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/40.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/41.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/42.webp",
    "kind": "food",
    "dish": "방어회 상차림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/44.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/45.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/46.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/47.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/48.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/49.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/50.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1777288696",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남대로94길 9 1층, 강남역 11번 출구 도보 약 3분 — 강남 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://myteatime.kr/travel-food/?bmode=view&idx=175482392",
    "https://forourtour.com/%EA%B0%95%EB%82%A8-%ED%9A%9F%EC%A7%91/"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 프로필은 내용이 비어 열리지 않음. 메뉴 가격은 대방어 1개만 확인돼 budget을 비워 둠. 기사 키워드 언급 수(방어 508·광어 325·오징어 260)를 리뷰 요약에 반영."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-03",
  "slug": "03",
  "hub": "gangnam",
  "name": "갯마을조개터 논현점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "seafood",
   "soup",
   "drinks"
  ],
  "scenarioRole": "★ 해산물인데 날것 없이도 먹을 수 있는 곳",
  "intro": "신논현역 근처에서 조개구이와 조개전골을 푸짐하게 내는 해산물집이에요. 회 없이도 익힌 해산물로 한 상 즐길 수 있어요.",
  "address": {
   "road": "서울특별시 강남구 봉은사로1길 38 1층",
   "jibun": "서울특별시 강남구 논현동 167-30"
  },
  "coord": null,
  "station": {
   "name": "신논현역",
   "line": "9호선·신분당선",
   "exit": "3번 출구",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "다이닝코드는 매일 00:00~24:00로 표시하지만 블로그 후기엔 이용시간 17:00~22:00로 적혀 있어 서로 맞지 않아 비움. 점심특선(조개 칼국수)은 11:00~15:00 판매로 표시됨. 역·출구·도보는 블로그 기준(신논현·논현역 3번 출구 4~5분).",
   "known": false
  },
  "phone": "02-6205-2411",
  "naverPlaceId": "1961411395",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1961411395",
  "menu": [
   {
    "name": "쟁반듬뿍 조개구이(소)",
    "price": 55000,
    "priceText": "55,000원",
    "description": "쟁반에 담아 직접 구워 먹는 모둠 조개, 중 67,000·대 79,000",
    "isSignature": true,
    "photo": "03/photos/43.webp"
   },
   {
    "name": "한상 듬뿍 조개전골(소)",
    "price": 54000,
    "priceText": "54,000원",
    "description": "조개를 가득 넣은 전골, 중 74,000·대 94,000",
    "isSignature": true
   },
   {
    "name": "대하(소)",
    "price": 45000,
    "priceText": "45,000원",
    "description": "구이용 대하, 중 65,000·대 85,000",
    "isSignature": false
   },
   {
    "name": "낙지탕탕이",
    "price": 30000,
    "priceText": "30,000원",
    "description": "잘게 썬 산낙지",
    "isSignature": false
   },
   {
    "name": "오징어야채초무침",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "크래미 버터 그라탕",
    "price": 6500,
    "priceText": "6,500원",
    "isSignature": false
   },
   {
    "name": "바지락 듬뿍 칼국수",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "조개 듬뿍 칼국수(점심특선)",
    "price": 12000,
    "priceText": "12,000원",
    "description": "2인 이상, 11:00~15:00",
    "isSignature": false
   },
   {
    "name": "찐!오짬라면",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "고기만두",
    "price": 6000,
    "priceText": "6,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "1인 2.5~3.5만원"
  },
  "rating": 4.4,
  "ratingSource": "diningcode (6 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "조개가 신선해요"
   },
   {
    "label": "양이 푸짐해요"
   },
   {
    "label": "칼국수 사리 추천해요"
   },
   {
    "label": "단체석 있어요"
   },
   {
    "label": "직원이 먹는 법 알려줘요"
   }
  ],
  "reviews": [
   {
    "text": "해산물이 신선하고 맛있다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/04.webp"
   },
   {
    "text": "양에 비해 가격이 괜찮다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/11.webp"
   },
   {
    "text": "직원이 친절하게 굽는 법을 안내해 준다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/14.webp"
   },
   {
    "text": "마무리로 칼국수 사리를 꼭 넣으라는 추천이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/17.webp"
   },
   {
    "text": "주말 저녁엔 대기가 생긴다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/21.webp"
   }
  ],
  "amenities": {
   "parking": "paid",
   "parkingNote": "블로그: 발레파킹 5,000원 또는 인근 공영주차장.",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "셀프바",
    "예약·단체 가능(블로그)",
    "넓은 단체석(블로그)",
    "발레파킹 5,000원(블로그)",
    "콜키지 유료(블로그)",
    "키오스크 주문(블로그)",
    "캐치테이블 대기(블로그)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "03/photos/27.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/02.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/04.webp",
    "kind": "food",
    "dish": "바지락칼국수",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/09.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1061,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/10.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/11.webp",
    "kind": "food",
    "dish": "생굴",
    "width": 1080,
    "height": 1015,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/12.webp",
    "kind": "food",
    "dish": "굴찜",
    "width": 1080,
    "height": 1026,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/13.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 1080,
    "height": 891,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/14.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/15.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1063,
    "height": 708,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/16.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/17.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/18.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/20.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/21.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 949,
    "height": 632,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/22.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/23.webp",
    "kind": "food",
    "dish": "새우 소금구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/24.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/25.webp",
    "kind": "food",
    "dish": "굴찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/26.webp",
    "kind": "food",
    "dish": "굴찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/28.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/29.webp",
    "kind": "food",
    "dish": "계란찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/30.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/31.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/32.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/33.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/35.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/36.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/37.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/38.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/41.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/42.webp",
    "kind": "food",
    "dish": "굴찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/43.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1961411395",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "봉은사로1길 38(논현동), 신논현역 인근 — 강남 허브(신논현·논현) 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=lILJTkKQtvDM"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 2026-10 스냅샷. 메뉴는 일부만 표시됨(메뉴 더보기 있음). 영업시간 출처 충돌로 null 처리."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-04",
  "slug": "04",
  "hub": "gangnam",
  "name": "우아한감 강남점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup",
   "meat"
  ],
  "scenarioRole": "★ 민지만 맞음: 국물",
  "address": {},
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "출처 없음.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "1226300580",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1226300580",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "04/photos/31.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1000,
    "height": 1500,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/12.webp",
    "kind": "food",
    "dish": "기본 반찬",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/13.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/14.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/15.webp",
    "kind": "food",
    "dish": "매콤뼈찜",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/16.webp",
    "kind": "food",
    "dish": "매콤뼈찜",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/17.webp",
    "kind": "food",
    "dish": "뼈찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/18.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/19.webp",
    "kind": "food",
    "dish": "매콤뼈찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/20.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/21.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/22.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/23.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/24.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/25.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/26.webp",
    "kind": "food",
    "dish": "매콤뼈찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/27.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/28.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/29.webp",
    "kind": "food",
    "dish": "매콤뼈찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/32.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/33.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/34.webp",
    "kind": "food",
    "dish": "로제뼈찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/35.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/36.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/37.webp",
    "kind": "food",
    "dish": "기본 반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/38.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/39.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/40.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/41.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1226300580",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "네이버 이외 공개 출처(다이닝코드·뽈레·식신·블로그·뉴스)에서 이 상호를 찾지 못해 위치·지점 확인 불가.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 검색어 '우아한감', '우아한 감 감자탕', '우아한감 강남점' 등으로 여러 번 찾았으나 일치하는 페이지 없음(신규 개점이거나 상호 표기가 다를 가능성). foodTags는 입력 카테고리(감자탕)에서만 추정. 네이버 플레이스 페이지를 직접 확인하거나 상호 철자 확인 필요. [2차 조사 2026-12-15] '강남역 감자탕 우아한감' 검색 결과·블라인드 추천글에도 없음. '우아한 감자탕' 표기 검색은 검색 한도 소진으로 못 함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-05",
  "slug": "05",
  "hub": "gangnam",
  "name": "미례국밥 강남삼성타운직영점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup",
   "meat"
  ],
  "scenarioRole": null,
  "intro": "강남역 6번 출구 바로 근처에서 돼지국밥을 내는 국밥집이에요. 카운터석이 넉넉해 혼밥하기에도 편해요.",
  "address": {
   "jibun": "서울특별시 서초구 서초동 1327"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "6번 출구",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "일본어 방문기(아메바 블로그, 2026년 가을 추정) 기준 11:00~22:00, 라스트오더 21:00. 요일별 차이·휴무는 출처 없음.",
   "known": true
  },
  "phone": "02-523-1002",
  "naverPlaceId": "2032313117",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2032313117",
  "menu": [
   {
    "name": "돼지국밥",
    "price": 12500,
    "priceText": "12,500원",
    "description": "얇게 썬 고기를 넣은 돼지국밥, 공깃밥 포함",
    "isSignature": true,
    "photo": "05/photos/13.webp"
   }
  ],
  "budget": {
   "min": 12500,
   "label": "1인 1.3만원~",
   "max": 12500
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "국물이 진해요"
   },
   {
    "label": "혼밥하기 좋아요"
   },
   {
    "label": "강남역에서 가까워요"
   },
   {
    "label": "점심엔 줄 서요"
   },
   {
    "label": "김치가 매워요"
   }
  ],
  "reviews": [
   {
    "text": "얇게 썬 고기가 맛이 진하다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/07.webp"
   },
   {
    "text": "평일 점심엔 대기가 길어 피크 시간을 피하라는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/11.webp"
   },
   {
    "text": "직원은 바쁘지만 친절하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/15.webp"
   },
   {
    "text": "곁들이는 김치가 꽤 맵다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/19.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "테이블 약 60석·카운터 약 20석",
    "테이블 키오스크 주문·결제(일본어 지원)",
    "혼밥 카운터석",
    "남녀 분리 화장실",
    "외부 대기 의자"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "05/photos/13.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 466,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1621,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/05.webp",
    "kind": "food",
    "dish": "국밥 상차림",
    "width": 1000,
    "height": 671,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/07.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 667,
    "height": 1001,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/08.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1000,
    "height": 667,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/10.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/11.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/12.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/14.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/15.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/16.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/17.webp",
    "kind": "exterior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/18.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/19.webp",
    "kind": "food",
    "dish": "국밥·김치",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/20.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/21.webp",
    "kind": "food",
    "dish": "얼큰국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/22.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/23.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/24.webp",
    "kind": "food",
    "dish": "순대구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/25.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/26.webp",
    "kind": "food",
    "dish": "뚝배기 불고기",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/27.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/28.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/29.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/30.webp",
    "kind": "food",
    "dish": "얼큰국밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/31.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/32.webp",
    "kind": "food",
    "dish": "순대·국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/34.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/36.webp",
    "kind": "food",
    "dish": "순대·국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/37.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/38.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2032313117",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초동 1327(삼성타운 쪽), 강남역 6번 출구 도보 약 2분 — 강남 허브 맞음. 부산 전포동 미례국밥과는 다른 매장.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://ameblo.jp/loadtokorea/entry-12978737995.html",
    "https://www.dongnealba.com/job-ad/6a9bc9ac8a6a6c6e1da21002"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 공개 출처가 방문기 1건뿐이라 메뉴 1개만 확인. 도로명 주소·평점 없음. 리뷰 요약은 해당 방문기 1건 기준이라 대표성 낮음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-06",
  "slug": "06",
  "hub": "gangnam",
  "name": "만원수산",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "raw",
   "seafood",
   "soup",
   "spicy",
   "drinks"
  ],
  "scenarioRole": "★ 둘 다 맞음 후보: 생선 매운탕",
  "intro": "강남역과 신논현역 사이 3층에 있는 가성비 횟집으로, 저녁부터 새벽까지 열어요. 소주가 저렴하고 매운탕도 따로 시킬 수 있어요.",
  "address": {
   "road": "서울특별시 서초구 서초대로77길 37 3층",
   "jibun": "서울특별시 서초구 서초동 1308-10 3층"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "10번 출구",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "16:00",
     "close": "01:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 매일 16:00~01:30. 브레이크·라스트오더·휴무 표시 없음. 역 도보 시간은 블로그 기준(신논현역 7번 출구 약 4분도 언급).",
   "known": true
  },
  "phone": "0507-1388-8184",
  "naverPlaceId": "1098405799",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1098405799",
  "menu": [
   {
    "name": "추천모듬회",
    "price": 61000,
    "priceText": "61,000원",
    "description": "활어 4종 모둠",
    "isSignature": true
   },
   {
    "name": "양만이",
    "price": 95000,
    "priceText": "95,000원",
    "description": "활어 2종과 해산물 5종, 회무침 구성",
    "isSignature": false
   },
   {
    "name": "광우연",
    "price": 50000,
    "priceText": "50,000원",
    "description": "광어·우럭·연어",
    "isSignature": false
   },
   {
    "name": "우광이",
    "price": 40000,
    "priceText": "40,000원",
    "description": "우럭·광어",
    "isSignature": false
   },
   {
    "name": "광연이",
    "price": 40000,
    "priceText": "40,000원",
    "description": "광어·연어",
    "isSignature": false
   },
   {
    "name": "싱싱이",
    "price": 53000,
    "priceText": "53,000원",
    "description": "멍게·해삼·전복·새우·산낙지",
    "isSignature": false
   },
   {
    "name": "막회",
    "price": 42000,
    "priceText": "42,000원",
    "description": "날치알을 올린 뼈 없는 제철회",
    "isSignature": false
   },
   {
    "name": "물회",
    "price": 45000,
    "priceText": "45,000원",
    "description": "날치알 듬뿍 활어 물회",
    "isSignature": false
   },
   {
    "name": "매운탕",
    "price": 12000,
    "priceText": "12,000원",
    "description": "라면 사리 추가 가능",
    "isSignature": true,
    "photo": "06/photos/08.webp"
   },
   {
    "name": "왕새우감자튀김",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "소주",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4.2,
  "ratingSource": "diningcode (16 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "가성비 좋아요"
   },
   {
    "label": "소주가 저렴해요"
   },
   {
    "label": "매운탕 있어요"
   },
   {
    "label": "시끌벅적해요"
   },
   {
    "label": "늦게까지 열어요"
   }
  ],
  "reviews": [
   {
    "text": "회가 신선한데 가격이 저렴하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/03.webp"
   },
   {
    "text": "술모임이나 회식 장소로 자주 찾는다는 후기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/06.webp"
   },
   {
    "text": "매장이 시끄럽고 붐벼 대기가 있을 수 있다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/09.webp"
   },
   {
    "text": "밑반찬·소스를 셀프로 가져오고 차림비가 붙는 점을 아쉬워하는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/17.webp"
   },
   {
    "text": "응대는 평범하다는 의견이 대부분이에요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": false,
   "raw": [
    "예약 가능",
    "단체 이용 가능",
    "포장 가능",
    "칸막이 테이블(블로그)",
    "셀프바 1인 약 2,000원 자동 부과(블로그)",
    "흡연실 있음"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "06/photos/15.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 547,
    "height": 547,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/02.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/03.webp",
    "kind": "food",
    "dish": "모둠회 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/04.webp",
    "kind": "food",
    "dish": "진미채무침",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/05.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/06.webp",
    "kind": "food",
    "dish": "해산물 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/07.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/08.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/09.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/10.webp",
    "kind": "exterior",
    "dish": null,
    "width": 592,
    "height": 589,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/14.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 498,
    "height": 336,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/16.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 624,
    "height": 472,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/17.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 679,
    "height": 629,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/18.webp",
    "kind": "food",
    "dish": "산낙지",
    "width": 467,
    "height": 369,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/19.webp",
    "kind": "food",
    "dish": "멍게·해산물",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/20.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/21.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/22.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/24.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/25.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 949,
    "height": 632,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/26.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/27.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/29.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/30.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/31.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/32.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/33.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/34.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/35.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/36.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/37.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/38.webp",
    "kind": "food",
    "dish": "산낙지",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/41.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/42.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/43.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/44.webp",
    "kind": "food",
    "dish": "광어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/46.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/47.webp",
    "kind": "food",
    "dish": "방어회·콩나물 무침",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/48.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1098405799",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초대로77길 37 3층(서초동), 강남역 10번·신논현역 7번 출구 인근 — 강남 허브 맞음. 다른 지역 지점(연신내·일산 등)과 구분.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=PAxTCHmv4smv"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 2026-10 스냅샷. 블로그별 가격 차이 있음(예: 광연이 37,000원). 매운탕은 사이드 성격이라 회가 중심인 곳."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-07",
  "slug": "07",
  "hub": "gangnam",
  "name": "노랑저고리 한정식",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "soup",
   "seafood",
   "meat",
   "rawOptional"
  ],
  "scenarioRole": null,
  "intro": "강남역 근처 빌딩 5층에서 한 상 차림 한정식과 보리굴비를 내는 곳이에요. 룸이 있어 가족 모임이나 회식 자리로 많이 찾아요.",
  "address": {
   "road": "서울특별시 서초구 서초대로73길 9 타임빌딩 5층",
   "jibun": "서울특별시 서초구 서초동 1316-29"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "9번 출구",
   "meters": 180,
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "설날·추석 당일 휴무(블로그)",
   "note": "다이닝코드 요일별 표 매일 11:00~21:30. 브레이크·라스트오더 표시 없음. 180m는 블로그 1곳 기준이며 다른 후기는 9·10번 출구 도보 3~5분.",
   "known": true
  },
  "phone": "0507-1354-5300",
  "naverPlaceId": "11856990",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/11856990",
  "menu": [
   {
    "name": "점심 한상",
    "price": 21000,
    "priceText": "21,000원",
    "description": "점심 한정식 상차림",
    "isSignature": false
   },
   {
    "name": "점심 한상 특",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "저녁한상",
    "price": 26000,
    "priceText": "26,000원",
    "description": "저녁 한정식 상차림",
    "isSignature": true
   },
   {
    "name": "보리굴비한상",
    "price": 27000,
    "priceText": "27,000원",
    "description": "보리굴비를 중심으로 한 상차림",
    "isSignature": true
   },
   {
    "name": "보리굴비 한상 특",
    "price": 34000,
    "priceText": "34,000원",
    "isSignature": false
   },
   {
    "name": "새댁 회 코스",
    "price": 35000,
    "priceText": "35,000원",
    "description": "회가 포함된 코스",
    "isSignature": false
   },
   {
    "name": "주안상 코스",
    "price": 45000,
    "priceText": "45,000원",
    "description": "술상 코스",
    "isSignature": false
   },
   {
    "name": "노랑 코스",
    "price": 54000,
    "priceText": "54,000원",
    "description": "가장 구성이 많은 코스",
    "isSignature": false
   },
   {
    "name": "일품보쌈",
    "price": 39000,
    "priceText": "39,000원",
    "isSignature": false,
    "photo": "07/photos/06.webp"
   },
   {
    "name": "육회",
    "price": 34000,
    "priceText": "34,000원",
    "isSignature": false
   },
   {
    "name": "통생우럭 매운탕",
    "price": 34000,
    "priceText": "34,000원",
    "description": "우럭 한 마리로 끓인 매운탕",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 26000,
   "max": 45000,
   "label": "1인 2.6~4.5만원"
  },
  "rating": 3.9,
  "ratingSource": "diningcode (14 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "반찬이 푸짐해요"
   },
   {
    "label": "보리굴비가 인기예요"
   },
   {
    "label": "룸 있어요"
   },
   {
    "label": "무료 주차돼요"
   },
   {
    "label": "예약하고 가세요"
   }
  ],
  "reviews": [
   {
    "text": "반찬 가짓수가 많고 푸짐하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/02.webp"
   },
   {
    "text": "보리굴비 상차림을 가장 많이 추천해요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/05.webp"
   },
   {
    "text": "가격 대비 만족스럽다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/08.webp"
   },
   {
    "text": "직원이 친절하다는 평이 자주 보여요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/11.webp"
   },
   {
    "text": "자주 만석이라 예약을 권하는 후기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "건물 기계식 주차, 블로그 기준 점심 1시간·저녁 2시간 무료. 발렛 언급도 있음.",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "무료주차",
    "예약 가능(룸 예약제)",
    "개별룸",
    "단체석",
    "유아의자"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "07/photos/37.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/01.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/02.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/03.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/04.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 864,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/05.webp",
    "kind": "food",
    "dish": "불고기",
    "width": 1080,
    "height": 864,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/06.webp",
    "kind": "food",
    "dish": "보쌈",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/07.webp",
    "kind": "food",
    "dish": "부추전",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/08.webp",
    "kind": "food",
    "dish": "떡갈비",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/09.webp",
    "kind": "food",
    "dish": "문어숙회",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/10.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/11.webp",
    "kind": "food",
    "dish": "모둠튀김",
    "width": 1080,
    "height": 864,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/12.webp",
    "kind": "food",
    "dish": "골뱅이무침",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/13.webp",
    "kind": "food",
    "dish": "장어구이",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/14.webp",
    "kind": "food",
    "dish": "소갈비구이",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/15.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/16.webp",
    "kind": "food",
    "dish": "보쌈",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/21.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/22.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/23.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/24.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/25.webp",
    "kind": "food",
    "dish": "누룽지",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/26.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/27.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/28.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/29.webp",
    "kind": "food",
    "dish": "제육볶음·반찬",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/30.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/31.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/32.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/33.webp",
    "kind": "food",
    "dish": "부추전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/34.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/35.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/36.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/38.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/39.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/40.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/42.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/43.webp",
    "kind": "food",
    "dish": "불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/44.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/45.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/46.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/47.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/48.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/49.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1050,
    "height": 1050,
    "sourceUrl": "https://map.naver.com/p/entry/place/11856990",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초대로73길 9 타임빌딩 5층(서초동), 강남역 9·10번 출구 인근 — 강남 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=2DU8uVDCifB6"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 2026-10 스냅샷. 블로그의 2인 추천 점심 가격은 57,000~59,000원으로 후기마다 달라 메뉴에서 뺌. 위생 평점 3.0."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-08",
  "slug": "08",
  "hub": "gangnam",
  "name": "할머니의 부뚜막 강남역점",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "soup",
   "meat",
   "spicy"
  ],
  "scenarioRole": null,
  "intro": "청국장과 파불고기를 중심으로 집밥 같은 한 상을 내는 백반 프랜차이즈의 강남역 매장이에요. 직화 오징어불백을 강남역점에서 새로 선보였어요.",
  "address": {},
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "강남역점 영업시간 출처 없음.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2058649594",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2058649594",
  "menu": [
   {
    "name": "부뚜막 정식",
    "price": 14000,
    "priceText": "14,000원",
    "description": "청국장과 불고기 등이 함께 나오는 정식(정자점 가격)",
    "isSignature": true
   },
   {
    "name": "청국장 백반",
    "price": 10000,
    "priceText": "10,000원",
    "description": "묵은지와 돼지고기를 넣은 청국장 백반(정자점 가격)",
    "isSignature": true,
    "photo": "08/photos/17.webp"
   },
   {
    "name": "직화오징어불백(2인)",
    "price": 32000,
    "priceText": "32,000원",
    "description": "불에 구운 매콤한 오징어 불백, 강남역점 신메뉴로 소개됨(정자점 가격)",
    "isSignature": true
   },
   {
    "name": "직화오징어볶음(2인)",
    "price": 30000,
    "priceText": "30,000원",
    "description": "정자점 가격",
    "isSignature": false,
    "photo": "08/photos/07.webp"
   },
   {
    "name": "육전 & 소문난 파무침",
    "price": 18000,
    "priceText": "18,000원",
    "description": "소고기 육전과 파무침(정자점 가격)",
    "isSignature": false,
    "photo": "08/photos/09.webp"
   }
  ],
  "budget": {
   "min": 12000,
   "max": 20000,
   "label": "1인 1.2~2만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "집밥 같은 한 상이에요"
   },
   {
    "label": "청국장이 구수해요"
   },
   {
    "label": "오징어불백 신메뉴예요"
   },
   {
    "label": "반찬이 정갈해요"
   },
   {
    "label": "가격이 부담 없어요"
   }
  ],
  "reviews": [
   {
    "text": "(정자점 기준) 직화 오징어 요리의 식감이 좋다는 칭찬이 가장 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "08/photos/03.webp"
   },
   {
    "text": "(정자점 기준) 청국장과 돼지불백을 함께 시키라는 추천이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "08/photos/06.webp"
   },
   {
    "text": "(정자점 기준) 간이 세지 않고 반찬이 깔끔하다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "08/photos/09.webp"
   },
   {
    "text": "(정자점 기준) 가격이 적당하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "08/photos/13.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "08/photos/36.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/27.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/01.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 727,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/03.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 787,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/04.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 600,
    "height": 922,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/05.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/06.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 775,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/07.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 614,
    "height": 872,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/08.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/09.webp",
    "kind": "food",
    "dish": "전",
    "width": 614,
    "height": 922,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/10.webp",
    "kind": "food",
    "dish": "전",
    "width": 1080,
    "height": 723,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/11.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/13.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/15.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 606,
    "height": 913,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/16.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/17.webp",
    "kind": "food",
    "dish": "청국장",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/18.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/19.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/20.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/21.webp",
    "kind": "food",
    "dish": "청국장",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/22.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/23.webp",
    "kind": "food",
    "dish": "청국장",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/24.webp",
    "kind": "food",
    "dish": "잡곡밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/25.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/28.webp",
    "kind": "food",
    "dish": "잡곡밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/29.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/30.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/31.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/32.webp",
    "kind": "food",
    "dish": "잡곡밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/33.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/34.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/35.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/37.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/38.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/39.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/41.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/42.webp",
    "kind": "food",
    "dish": "돼지불고기",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/44.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/45.webp",
    "kind": "food",
    "dish": "된장찌개 정식",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2058649594",
    "noFaceChecked": true
   }
  ],
  "sameBranch": false,
  "branchNote": "강남역점은 2026년 1월 개점 기사만 확인되고 주소·전화·영업시간은 공개 출처에서 찾지 못함(공식 사이트 매장목록 1쪽에도 없음). 메뉴·가격·리뷰는 같은 브랜드 정자직영점(뽈레) 기준 참고값.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.nextdaily.co.kr/news/articleView.html?idxno=246592",
    "https://grandmabuttumak.com/",
    "https://polle.com/place/2Y2Ggr/%ED%95%A0%EB%A8%B8%EB%8B%88%EC%9D%98%20%EB%B6%80%EB%9A%9C%EB%A7%89",
    "https://grandmabuttumak.com/29"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 강남역점 개점 기사 2026-01-29. 메뉴 가격과 리뷰는 정자직영점 것이라 강남역점과 다를 수 있음. 강남역점 주소 확인 필요(공식 매장목록 2쪽은 못 열어 봄). [2차 조사 2026-12-15] 공식 사이트 매장목록 1쪽에 강남역점 없음(가까운 매장은 반포점 서초구 고무래로 6-3, 선릉점 강남구 삼성로95길 24로 강남역점과 다른 매장). 본사 대표번호 1866-0831. 목록 2쪽과 강남역점 주소는 여전히 확인 못함. 검색 한도 소진으로 추가 검색 불가."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-09",
  "slug": "09",
  "hub": "gangnam",
  "name": "무월식탁",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "meat",
   "seafood",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "강남역 근처에서 1인 반상으로 한 끼를 정갈하게 차려 주는 한식당이에요. 한방 보쌈과 간장새우 덮밥이 대표 메뉴예요.",
  "address": {
   "road": "서울특별시 강남구 강남대로102길 23",
   "jibun": "서울특별시 강남구 역삼동 812-15"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 11:00~22:00, 라스트오더 21:00(10/16~21 동일). 10/15(목)이 휴무로 표시돼 있으나 정기휴무 여부는 불명. 브레이크 표시 없음.",
   "known": true
  },
  "phone": "0507-1405-9280",
  "naverPlaceId": "38261837",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/38261837",
  "menu": [
   {
    "name": "한방 보쌈 BBQ 반상",
    "price": 14800,
    "priceText": "14,800원",
    "description": "한방 보쌈을 구워 낸 1인 반상",
    "isSignature": true
   },
   {
    "name": "숙성 간장새우 덮밥",
    "price": 16500,
    "priceText": "16,500원",
    "description": "간장에 숙성한 새우를 올린 덮밥",
    "isSignature": true,
    "photo": "09/photos/22.webp"
   },
   {
    "name": "옛날 소불고기 쌈밥",
    "price": 16500,
    "priceText": "16,500원",
    "isSignature": false
   },
   {
    "name": "직화 제육 쌈밥",
    "price": 14500,
    "priceText": "14,500원",
    "isSignature": false
   },
   {
    "name": "쭈꾸미 삼겹 날치알쌈 덮밥",
    "price": 15500,
    "priceText": "15,500원",
    "isSignature": false
   },
   {
    "name": "미나리 벌교 꼬막 비빔밥",
    "price": 14500,
    "priceText": "14,500원",
    "isSignature": false,
    "photo": "09/photos/33.webp"
   },
   {
    "name": "손두부 강된장 비빔밥",
    "price": 15500,
    "priceText": "15,500원",
    "isSignature": false,
    "photo": "09/photos/33.webp"
   },
   {
    "name": "3인 세트",
    "price": 69000,
    "priceText": "69,000원",
    "description": "반상 3개와 한우 육회, 계란말이, 음료 2잔 구성",
    "isSignature": false
   },
   {
    "name": "한방 보쌈 BBQ(단품)",
    "price": 11500,
    "priceText": "11,500원",
    "isSignature": false
   },
   {
    "name": "한우 육회(단품)",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": false,
    "photo": "09/photos/16.webp"
   },
   {
    "name": "계란말이",
    "price": 7500,
    "priceText": "7,500원",
    "isSignature": false
   },
   {
    "name": "리코타 치즈 막걸리",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 3.7,
  "ratingSource": "diningcode (64 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "반상이 정갈해요"
   },
   {
    "label": "보쌈 반상 있어요"
   },
   {
    "label": "간장새우가 인기예요"
   },
   {
    "label": "점심 모임하기 좋아요"
   },
   {
    "label": "막걸리 종류 많아요"
   }
  ],
  "reviews": [
   {
    "text": "한 상 차림이라 제대로 된 집밥 같다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/03.webp"
   },
   {
    "text": "간장새우 덮밥과 한방 보쌈을 자주 추천해요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/13.webp"
   },
   {
    "text": "가격에 비해 반찬은 평범하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/16.webp"
   },
   {
    "text": "음식이 빨리 나온다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/19.webp"
   },
   {
    "text": "서비스는 대체로 무난하지만 아쉬웠다는 리뷰도 일부 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/22.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "사용자 태그에 주차불가·발렛·무료주차가 섞여 있어 판단 불가.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "2인석·바 좌석(리뷰)",
    "1인 1반상 주문(블로그)",
    "보리차 무료 제공(블로그)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "09/photos/07.webp",
    "kind": "food",
    "dish": "간장새우 비빔밥 정식",
    "width": 1000,
    "height": 690,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/43.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/01.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/03.webp",
    "kind": "food",
    "dish": "보쌈 정식",
    "width": 805,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/04.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/05.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 851,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/12.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 1621,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/13.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 805,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/14.webp",
    "kind": "food",
    "dish": "한상 차림",
    "width": 1080,
    "height": 1621,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/15.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 1620,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/16.webp",
    "kind": "food",
    "dish": "육회",
    "width": 800,
    "height": 1144,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/17.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1546,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/18.webp",
    "kind": "food",
    "dish": "간장새우 비빔밥 정식",
    "width": 1080,
    "height": 1920,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/19.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/20.webp",
    "kind": "food",
    "dish": "도시락",
    "width": 1080,
    "height": 660,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/21.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/22.webp",
    "kind": "food",
    "dish": "간장새우",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/23.webp",
    "kind": "food",
    "dish": "두부덮밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/24.webp",
    "kind": "food",
    "dish": "간장새우",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/25.webp",
    "kind": "food",
    "dish": "두부덮밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/26.webp",
    "kind": "food",
    "dish": "두부덮밥",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/28.webp",
    "kind": "food",
    "dish": "계란후라이 밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/29.webp",
    "kind": "food",
    "dish": "보쌈 정식",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/30.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/31.webp",
    "kind": "food",
    "dish": "막걸리·보쌈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/32.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/33.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/34.webp",
    "kind": "food",
    "dish": "두부덮밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/35.webp",
    "kind": "food",
    "dish": "불고기 정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/36.webp",
    "kind": "food",
    "dish": "제육덮밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/37.webp",
    "kind": "food",
    "dish": "간장새우",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/38.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/39.webp",
    "kind": "food",
    "dish": "스팸·제육볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/40.webp",
    "kind": "food",
    "dish": "제육덮밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/41.webp",
    "kind": "food",
    "dish": "보쌈 정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/42.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/44.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/45.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/46.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/47.webp",
    "kind": "food",
    "dish": "불고기·보쌈 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/49.webp",
    "kind": "food",
    "dish": "두부덮밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/50.webp",
    "kind": "food",
    "dish": "제육볶음 정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38261837",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남대로102길 23(역삼동), 강남역 인근 — 강남 허브 맞음. 코엑스 파르나스점과는 다른 매장.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=DePmGSlC6ull"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 2026-10 스냅샷. 메뉴 일부만 표시(메뉴 더보기). 간장새우는 날것에 가까운 숙성 새우지만 메뉴 중심은 익힌 음식이라 raw 태그 안 붙임. 꼬막 요리 관련 위생 불만 리뷰 1건 있음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-10",
  "slug": "10",
  "hub": "gangnam",
  "name": "유니네 고깃간 강남역점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat",
   "noodle",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "강남역 11번 출구 쪽 골목에서 1등급 한돈을 직원이 직접 구워 주는 고깃집이에요. 세트로 시키면 삼겹살과 목살을 골고루 맛볼 수 있어요.",
  "address": {
   "road": "서울특별시 강남구 강남대로98길 12 1층",
   "jibun": "서울특별시 강남구 역삼동 817-2"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구",
   "meters": 310,
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "14:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "14:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "14:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "14:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "14:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "12:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "12:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 평일 14:00~23:00, 주말 12:00~23:00. 브레이크·라스트오더 표시 없음. 한 SNS 게시물은 매일 14:00~23:00·연중무휴라고 적어 주말 오픈 시간이 다름(다이닝코드 기준 사용). 310m는 블로그 1곳 기준이며 도보 10~15분이라는 후기도 있음.",
   "known": true
  },
  "phone": "0507-1345-1806",
  "naverPlaceId": "1115671675",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1115671675",
  "menu": [
   {
    "name": "커플세트(400g)",
    "price": 45000,
    "priceText": "45,000원",
    "description": "삼겹살·목살 등 모둠 세트",
    "isSignature": true
   },
   {
    "name": "패밀리세트(700g)",
    "price": 79000,
    "priceText": "79,000원",
    "description": "여럿이 먹는 모둠 세트",
    "isSignature": true
   },
   {
    "name": "1등급 한돈 생삼겹살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "1등급 한돈 특목살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": true
   },
   {
    "name": "1등급 한돈 가브리살",
    "price": 19000,
    "priceText": "19,000원",
    "isSignature": false
   },
   {
    "name": "유니표 육회",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false,
    "photo": "10/photos/24.webp"
   },
   {
    "name": "국내산 키조개관자구이",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "구워먹는 임실치즈",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "명품 청장뚝배기",
    "price": 9000,
    "priceText": "9,000원",
    "description": "된장 베이스 찌개",
    "isSignature": false
   },
   {
    "name": "김치말이냉국수",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "유니비빔국수",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "하이볼",
    "price": 8000,
    "priceText": "8,000원",
    "description": "논알콜 가능",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 4.3,
  "ratingSource": "diningcode (13 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "고기를 구워줘요"
   },
   {
    "label": "목살이 부드러워요"
   },
   {
    "label": "콜키지 무료예요"
   },
   {
    "label": "김치말이국수 맛있어요"
   },
   {
    "label": "회식하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "직원이 끝까지 고기를 구워 줘서 편하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/03.webp"
   },
   {
    "text": "목살과 삼겹살이 부드럽다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/06.webp"
   },
   {
    "text": "김치말이냉국수와 청장찌개 같은 곁들임도 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/10.webp"
   },
   {
    "text": "매장이 깔끔하고 가성비가 괜찮다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/13.webp"
   },
   {
    "text": "주말 저녁엔 웨이팅이 있고 주차가 어렵다는 점을 아쉬워해요.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "다이닝코드 태그 '주차불가', 블로그는 인근 공영주차장 권장.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "직원이 고기를 구워줌",
    "콜키지 무료(태그)",
    "대형룸 언급(태그 1회)",
    "이용 시간 2시간 제한 언급(블로그)",
    "주차불가"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "10/photos/07.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/02.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/03.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/04.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/05.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/06.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/08.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/09.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/10.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/11.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/12.webp",
    "kind": "food",
    "dish": "생 삼겹살·목살",
    "width": 300,
    "height": 300,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/13.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/14.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/15.webp",
    "kind": "food",
    "dish": "찌개 라면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/16.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/17.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/18.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/19.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/20.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/21.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/22.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/23.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/24.webp",
    "kind": "food",
    "dish": "육회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/25.webp",
    "kind": "food",
    "dish": "소주·육회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/26.webp",
    "kind": "food",
    "dish": "육회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/27.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/28.webp",
    "kind": "food",
    "dish": "생 삼겹살·목살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/30.webp",
    "kind": "food",
    "dish": "새송이·삼겹살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/31.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/32.webp",
    "kind": "food",
    "dish": "김치찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/33.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/34.webp",
    "kind": "food",
    "dish": "생 삼겹살·목살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/35.webp",
    "kind": "food",
    "dish": "돼지고기 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/36.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/37.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/38.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/39.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/40.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/41.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/42.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/43.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/44.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/45.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/46.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/47.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/48.webp",
    "kind": "food",
    "dish": "생 삼겹살·목살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/49.webp",
    "kind": "food",
    "dish": "생 삼겹살·목살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/50.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1115671675",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남대로98길 12(역삼동), 강남역 11번 출구 인근 — 강남 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=aNzgmVhU6NS6"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 2026-10 스냅샷. SNS 게시물은 커플세트를 500g·49,000원으로 적어 다이닝코드(400g·45,000원)와 다름 — 다이닝코드 기준. 예약 여부 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-11",
  "slug": "11",
  "hub": "gangnam",
  "name": "풍년참숯갈비 강남점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "intro": "강남역 5번 출구 가까이에서 참숯에 돼지갈비와 생고기를 구워 먹는 고깃집이에요. 점심에는 찌개와 비빔밥 같은 식사 메뉴도 내요.",
  "address": {
   "road": "서울특별시 서초구 서초대로74길 29 서초파라곤 102호",
   "jibun": "서울특별시 서초구 서초동 1327-29"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "5번 출구",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:00-16:00",
     "closed": false
    }
   ],
   "note": "다이닝코드 표기 기준 매일 10:00~22:00. 정기 휴무 표기 없음. 개점 시각은 방문 전 확인 권장.",
   "known": true
  },
  "phone": "02-566-6630",
  "naverPlaceId": "36936443",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/36936443",
  "menu": [
   {
    "name": "돼지갈비",
    "price": 20000,
    "priceText": "20,000원",
    "description": "숯불에 굽는 양념 돼지갈비",
    "isSignature": true,
    "photo": "11/photos/04.webp"
   },
   {
    "name": "갈비살",
    "price": 48000,
    "priceText": "48,000원",
    "isSignature": true
   },
   {
    "name": "생목살 한접시",
    "price": 36000,
    "priceText": "36,000원",
    "isSignature": false,
    "photo": "11/photos/05.webp"
   },
   {
    "name": "생삼겹살 반접시",
    "price": 19000,
    "priceText": "19,000원",
    "isSignature": false,
    "photo": "11/photos/07.webp"
   },
   {
    "name": "생항정살 한접시",
    "price": 39000,
    "priceText": "39,000원",
    "description": "국내산",
    "isSignature": false
   },
   {
    "name": "모듬",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "육회",
    "price": 26000,
    "priceText": "26,000원",
    "isSignature": false
   },
   {
    "name": "차돌된장",
    "price": 9000,
    "priceText": "9,000원",
    "description": "점심 메뉴",
    "isSignature": false
   },
   {
    "name": "생고기김치찌개",
    "price": 10000,
    "priceText": "10,000원",
    "description": "점심 메뉴",
    "isSignature": false,
    "photo": "11/photos/08.webp"
   },
   {
    "name": "육회비빔밥",
    "price": 11000,
    "priceText": "11,000원",
    "description": "점심 메뉴",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 2.8,
  "ratingSource": "diningcode (3명 평가)",
  "visitorReviewCount": 3,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "숯불 향이 나요"
   },
   {
    "label": "역에서 가까워요"
   },
   {
    "label": "점심 찌개 메뉴"
   },
   {
    "label": "회식하기 좋아요"
   },
   {
    "label": "반찬이 푸짐해요"
   }
  ],
  "reviews": [
   {
    "text": "역 바로 앞이라 고기에 술 한잔하러 가기 편하다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/05.webp"
   },
   {
    "text": "숯불 향과 곁들이는 반찬 구성을 좋게 본 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/08.webp"
   },
   {
    "text": "양념갈비 간이 애매하고 고기 질이 평범하다는 아쉬운 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/11.webp"
   },
   {
    "text": "강남치고 무난한 가격이라는 의견과 비싸다는 의견이 갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "블로그 후기에만 주차 언급, 매장 정보로는 확인 안 됨",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "단체 회식 방문 태그",
    "룸 언급 1건",
    "유아의자 태그",
    "숯불 직화"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "11/photos/04.webp",
    "kind": "food",
    "dish": "양념돼지갈비 한상",
    "width": 1080,
    "height": 876,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/02.webp",
    "kind": "food",
    "dish": "돼지고기 한상",
    "width": 1080,
    "height": 855,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/05.webp",
    "kind": "food",
    "dish": "목살",
    "width": 1080,
    "height": 1004,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/06.webp",
    "kind": "food",
    "dish": "고추장불고기",
    "width": 1080,
    "height": 1128,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/07.webp",
    "kind": "food",
    "dish": "삼겹살",
    "width": 1080,
    "height": 994,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/08.webp",
    "kind": "food",
    "dish": "김치찌개",
    "width": 1080,
    "height": 1072,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/09.webp",
    "kind": "food",
    "dish": "삼겹살",
    "width": 1080,
    "height": 1037,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/10.webp",
    "kind": "food",
    "dish": "삼겹살",
    "width": 1080,
    "height": 1053,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/11.webp",
    "kind": "food",
    "dish": "양념돼지갈비",
    "width": 1080,
    "height": 1087,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/12.webp",
    "kind": "food",
    "dish": "뚝배기불고기",
    "width": 1080,
    "height": 958,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/13.webp",
    "kind": "food",
    "dish": "김치찌개",
    "width": 1080,
    "height": 1079,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/14.webp",
    "kind": "food",
    "dish": "돼지갈비 구이",
    "width": 1080,
    "height": 860,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/15.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 540,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/17.webp",
    "kind": "food",
    "dish": "숯불 목살 구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/18.webp",
    "kind": "food",
    "dish": "목살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/19.webp",
    "kind": "food",
    "dish": "삼겹살",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/20.webp",
    "kind": "food",
    "dish": "양념돼지갈비",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/23.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/24.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/26.webp",
    "kind": "food",
    "dish": "숯불 양념갈비",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/27.webp",
    "kind": "food",
    "dish": "양념돼지갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/28.webp",
    "kind": "food",
    "dish": "숯불 돼지고기 구이",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/29.webp",
    "kind": "food",
    "dish": "돼지갈비 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/30.webp",
    "kind": "food",
    "dish": "밑반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/31.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/32.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/33.webp",
    "kind": "food",
    "dish": "밑반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/34.webp",
    "kind": "food",
    "dish": "밑반찬",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/35.webp",
    "kind": "food",
    "dish": "밑반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/36.webp",
    "kind": "food",
    "dish": "밑반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/37.webp",
    "kind": "food",
    "dish": "돼지갈비 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/38.webp",
    "kind": "food",
    "dish": "양념돼지갈비 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36936443",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초구 서초동 강남역 5번 출구 쪽 매장으로 강남 허브 범위 안. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=ZnS2dzrfa3Di"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 평가는 3건뿐이라 대표성이 낮음. 역 도보 1~2분은 다이닝코드에 실린 블로그 발췌 기준. 메뉴판·당근·메뉴판닷컴은 읽지 못함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-12",
  "slug": "12",
  "hub": "gangnam",
  "name": "일편등심 강남점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "intro": "1++ 9등급 한우를 직원이 직접 구워 주는 강남역 한우 전문점이에요. 룸과 칸막이 좌석이 있어 회식이나 접대 자리로 많이 찾아요.",
  "address": {
   "road": "서울특별시 강남구 테헤란로1길 20 지하1층",
   "jibun": "서울특별시 강남구 역삼동 818"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:00",
     "breakTime": "15:00-16:00",
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "공식 홈페이지와 다이닝코드 모두 매일 11:00~23:00, 브레이크 15:00~16:00, 라스트오더 22:00. 평일 점심 메뉴는 14시까지.",
   "known": true
  },
  "phone": "0507-1324-7677",
  "naverPlaceId": "1703147169",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1703147169",
  "menu": [
   {
    "name": "1++(9) 한우 특등심",
    "price": 46000,
    "priceText": "46,000원",
    "description": "대표 부위",
    "isSignature": true
   },
   {
    "name": "1++(9) 한우 특부채살",
    "price": 43000,
    "priceText": "43,000원",
    "isSignature": true
   },
   {
    "name": "1++(9) 한우 특안심",
    "price": 48000,
    "priceText": "48,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "1++(9) 갈비살",
    "price": 41000,
    "priceText": "41,000원",
    "isSignature": false
   },
   {
    "name": "1++(9) 한우 치마살",
    "price": 49000,
    "priceText": "49,000원",
    "isSignature": false
   },
   {
    "name": "등심스페셜 350g",
    "price": 168000,
    "priceText": "168,000원",
    "description": "식사 1개 포함",
    "isSignature": false
   },
   {
    "name": "1++ 한우육회",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "한우된장밥",
    "price": 12000,
    "priceText": "12,000원",
    "description": "마무리 식사로 많이 찾음",
    "isSignature": true
   },
   {
    "name": "한우된장찌개",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "매콤냉면",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "런치 Set",
    "price": 84000,
    "priceText": "84,000원",
    "description": "평일 14시까지, 등심 220g과 식사",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 50000,
   "max": 70000,
   "label": "1인 5~7만원"
  },
  "rating": 4.8,
  "ratingSource": "diningcode (7명 평가)",
  "visitorReviewCount": 7,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "직원이 구워줘요"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "콜키지 무료"
   },
   {
    "label": "반찬이 다양해요"
   },
   {
    "label": "접대하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "마블링 좋은 한우 맛에 만족했다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "12/photos/04.webp"
   },
   {
    "text": "처음부터 끝까지 직원이 구워 줘서 대화에 집중하기 좋았다는 후기가 이어져요.",
    "summary": true,
    "keywords": [],
    "photo": "12/photos/07.webp"
   },
   {
    "text": "반찬 가짓수가 많고 마무리 된장밥을 꼭 먹어보라는 추천이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "12/photos/10.webp"
   },
   {
    "text": "등급을 생각하면 납득할 가격이지만 부담스럽다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "12/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "YBM강남센터빌딩 주차장 테이블당 1대 2시간 지원, 주차장 22시 마감 (공식 홈페이지)",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸·대형룸 태그",
    "콜키지 무료(와인 2인당 1병 등 조건)",
    "직원이 구워 줌",
    "캐치테이블·전화 예약",
    "한정 메뉴는 예약 불가"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "12/photos/13.webp",
    "kind": "food",
    "dish": "한우 꽃등심",
    "width": 639,
    "height": 481,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 610,
    "height": 799,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/02.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/03.webp",
    "kind": "exterior",
    "dish": null,
    "width": 640,
    "height": 640,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/04.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 640,
    "height": 640,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/05.webp",
    "kind": "food",
    "dish": "한우 모둠 한상",
    "width": 1080,
    "height": 1672,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/06.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1797,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/07.webp",
    "kind": "food",
    "dish": "한우 등심",
    "width": 1080,
    "height": 1714,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/08.webp",
    "kind": "food",
    "dish": "한우 등심",
    "width": 1080,
    "height": 1675,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/09.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/10.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 758,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/11.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1699,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/12.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/14.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 581,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/15.webp",
    "kind": "food",
    "dish": "한우 꽃등심",
    "width": 470,
    "height": 587,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/17.webp",
    "kind": "food",
    "dish": "밑반찬 한상",
    "width": 473,
    "height": 607,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/18.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 627,
    "height": 575,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/19.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 659,
    "height": 653,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/20.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 574,
    "height": 535,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/23.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/24.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/25.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/26.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/27.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/28.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/29.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/30.webp",
    "kind": "food",
    "dish": "파인애플 셔벗",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/31.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/32.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/33.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/34.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/35.webp",
    "kind": "food",
    "dish": "파인애플 셔벗",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/36.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/37.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/38.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/39.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/40.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/42.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/44.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/45.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/46.webp",
    "kind": "food",
    "dish": "한우 모둠 함",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/47.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/48.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1703147169",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 역삼동 테헤란로1길, 강남역 인근 매장. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://ilpyeon-gangnam.com/",
    "https://www.diningcode.com/profile.php?rid=r3rkplp2r0bL"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 태그에 무료주차와 주차불가가 함께 있으나 공식 홈페이지의 주차 지원 안내를 따름. 출구·도보시간은 출처에 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-13",
  "slug": "13",
  "hub": "gangnam",
  "name": "강남역 룸 이자카야 요이",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": "회가 섞인 이자카야면 더 좋음",
  "address": {},
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 확인할 수 있는 출처를 읽지 못함.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2072541516",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2072541516",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "13/photos/09.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 613,
    "height": 409,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/42.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/03.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 712,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/04.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 718,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/05.webp",
    "kind": "food",
    "dish": "참치 사시미",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/06.webp",
    "kind": "food",
    "dish": "연어알 테마키",
    "width": 794,
    "height": 529,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/07.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/08.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 798,
    "height": 594,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/10.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 712,
    "height": 475,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/11.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 665,
    "height": 443,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/12.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 771,
    "height": 514,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/13.webp",
    "kind": "food",
    "dish": "모둠 초밥",
    "width": 796,
    "height": 594,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/14.webp",
    "kind": "food",
    "dish": "광어 사시미",
    "width": 793,
    "height": 590,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/15.webp",
    "kind": "food",
    "dish": "스키야키 나베",
    "width": 707,
    "height": 471,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/16.webp",
    "kind": "food",
    "dish": "닭튀김",
    "width": 791,
    "height": 588,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/17.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 798,
    "height": 594,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/18.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 798,
    "height": 595,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/19.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 798,
    "height": 598,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/20.webp",
    "kind": "food",
    "dish": "참치 김초밥",
    "width": 798,
    "height": 594,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/21.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/26.webp",
    "kind": "food",
    "dish": "꼬치구이",
    "width": 1018,
    "height": 678,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/27.webp",
    "kind": "food",
    "dish": "해산물 샐러드",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/29.webp",
    "kind": "food",
    "dish": "테마키",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/30.webp",
    "kind": "food",
    "dish": "꼬치구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/31.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/32.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/33.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/34.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/35.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/37.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/38.webp",
    "kind": "food",
    "dish": "고등어봉초밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/39.webp",
    "kind": "food",
    "dish": "새우 롤",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/40.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/41.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/44.webp",
    "kind": "food",
    "dish": "참치 타르타르",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/45.webp",
    "kind": "food",
    "dish": "계란죽 나베",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/46.webp",
    "kind": "food",
    "dish": "계란죽 나베",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/47.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/48.webp",
    "kind": "food",
    "dish": "흰살생선 사시미",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/49.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/50.webp",
    "kind": "food",
    "dish": "광어 사시미",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2072541516",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "허용된 출처에서 매장 정보를 확인하지 못함. 다이닝코드 상세 페이지가 계속 오류로 읽히지 않음.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드(rid=cQ4BjQdTcvBi) 3회 모두 오류. 검색에서 나온 keyzard 페이지는 네이버 블로그 글을 옮겨 놓은 사이트라 브리프의 미러 금지에 해당한다고 보고 그 내용(주소·룸 구성 등)은 쓰지 않음. foodTags의 drinks는 업종(이자카야)만 근거로 함. 다른 가게로 교체를 고려. [2차 조사 2026-12-15] 검색 한도 소진으로 추가 검색 못 함. 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-14",
  "slug": "14",
  "hub": "gangnam",
  "name": "문익점",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks",
   "seafood"
  ],
  "scenarioRole": null,
  "intro": "메뉴 이름을 재치 있게 붙인 퓨전 한식 안주와 전통주를 내는 강남역 요리주점이에요. 넓고 깔끔한 공간이라 모임 장소로 찾는 사람이 많아요.",
  "address": {
   "road": "서울특별시 강남구 강남대로98길 20 2층",
   "jibun": "서울특별시 강남구 역삼동 817-36"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구",
   "walkMinutes": 6
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "16:00",
     "close": "23:40",
     "lastOrder": "22:40",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "16:00",
     "close": "23:40",
     "lastOrder": "22:40",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "16:00",
     "close": "23:40",
     "lastOrder": "22:40",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "16:00",
     "close": "23:40",
     "lastOrder": "22:40",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "15:00",
     "close": "00:40",
     "lastOrder": "23:40",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "15:00",
     "close": "23:40",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드 기준. 토요일 라스트오더 표기 없음, 브레이크타임 표기 없음.",
   "known": true
  },
  "phone": "0507-1490-1521",
  "naverPlaceId": "1033857501",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1033857501",
  "menu": [
   {
    "name": "맞아요, 두부김치",
    "price": 23000,
    "priceText": "23,000원",
    "description": "두부김치",
    "isSignature": true,
    "photo": "14/photos/07.webp"
   },
   {
    "name": "크크크 새우",
    "price": 25000,
    "priceText": "25,000원",
    "description": "큰 새우 요리",
    "isSignature": true
   },
   {
    "name": "사심있는 육회",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false,
    "photo": "14/photos/28.webp"
   },
   {
    "name": "골뱅이야, 들리니?",
    "price": 28000,
    "priceText": "28,000원",
    "description": "골뱅이 요리",
    "isSignature": false
   },
   {
    "name": "홍게 어묵탕",
    "price": 26000,
    "priceText": "26,000원",
    "description": "국물 안주",
    "isSignature": false
   },
   {
    "name": "해물 파전",
    "price": 19000,
    "priceText": "19,000원",
    "isSignature": false
   },
   {
    "name": "치즈 김치전",
    "price": 19000,
    "priceText": "19,000원",
    "isSignature": false
   },
   {
    "name": "계탄날",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "유쾌한 면",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "먹태와 김부각",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "미미소소 스파클링 탁주",
    "price": 25000,
    "priceText": "25,000원",
    "description": "전통주",
    "isSignature": false
   },
   {
    "name": "이제 배 스파클링 과실주",
    "price": 12000,
    "priceText": "12,000원",
    "description": "전통주",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 4.3,
  "ratingSource": "diningcode (3명 평가)",
  "visitorReviewCount": 3,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "전통주가 많아요"
   },
   {
    "label": "메뉴 이름이 재밌어요"
   },
   {
    "label": "매장이 넓어요"
   },
   {
    "label": "모임하기 좋아요"
   },
   {
    "label": "분위기가 깔끔해요"
   }
  ],
  "reviews": [
   {
    "text": "매장이 넓고 깔끔해서 모임이나 데이트에 어울린다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "14/photos/02.webp"
   },
   {
    "text": "두부김치와 새우 요리를 맛있게 먹었다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "14/photos/07.webp"
   },
   {
    "text": "안주 양이 조금 적다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "14/photos/10.webp"
   },
   {
    "text": "전통주 선택지가 많아 술 고르는 재미가 있다는 반응이에요.",
    "summary": true,
    "keywords": [],
    "photo": "14/photos/13.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약가능 태그",
    "대관 태그",
    "QR 주문",
    "전통주·하이볼·칵테일 다양",
    "계단·엘리베이터"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "14/photos/06.webp",
    "kind": "food",
    "dish": "퓨전 한식 한상",
    "width": 1080,
    "height": 744,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/01.webp",
    "kind": "food",
    "dish": "한식 퓨전 요리 한상",
    "width": 1025,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/02.webp",
    "kind": "food",
    "dish": "퓨전 한식 안주",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/04.webp",
    "kind": "food",
    "dish": "전통주",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/05.webp",
    "kind": "food",
    "dish": "퓨전 한식 안주",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/07.webp",
    "kind": "food",
    "dish": "두부김치",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/08.webp",
    "kind": "food",
    "dish": "퓨전 한식 한상",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/09.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 675,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/10.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/11.webp",
    "kind": "food",
    "dish": "빙수",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/12.webp",
    "kind": "food",
    "dish": "퓨전 한식 코스",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/13.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/14.webp",
    "kind": "food",
    "dish": "유린기",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/15.webp",
    "kind": "food",
    "dish": "퓨전 한식 안주",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/16.webp",
    "kind": "food",
    "dish": "퓨전 한식 한상",
    "width": 853,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/20.webp",
    "kind": "food",
    "dish": "두부김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/21.webp",
    "kind": "food",
    "dish": "가지구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/22.webp",
    "kind": "food",
    "dish": "김 카나페",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/23.webp",
    "kind": "food",
    "dish": "관자 샐러드",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/24.webp",
    "kind": "food",
    "dish": "돈가스",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/26.webp",
    "kind": "food",
    "dish": "관자구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/27.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/28.webp",
    "kind": "food",
    "dish": "육회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/29.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/31.webp",
    "kind": "food",
    "dish": "김 카나페",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/32.webp",
    "kind": "food",
    "dish": "사케",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/33.webp",
    "kind": "food",
    "dish": "새우 요리",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/34.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/35.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/36.webp",
    "kind": "food",
    "dish": "시저 샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/37.webp",
    "kind": "food",
    "dish": "새우 요리",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/38.webp",
    "kind": "food",
    "dish": "꽃게 나베",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/40.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/42.webp",
    "kind": "food",
    "dish": "떡볶이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1033857501",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남역 11번 출구 뒤편 역삼동 매장. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=FI3WsK2nlMl0"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 도보 5~6분은 다이닝코드에 실린 블로그 발췌 기준이라 6분으로 기록. 다이닝코드 평가 3건뿐. 메뉴 목록은 일부일 수 있음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-15",
  "slug": "15",
  "hub": "gangnam",
  "name": "역전포장마차 강남",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks",
   "soup",
   "meat",
   "spicy",
   "seafood"
  ],
  "scenarioRole": "해물 포차면 더 좋음",
  "intro": "실내 포장마차 콘셉트로 곱도리탕과 전골, 다양한 안주를 내는 강남역 술집이에요. 소주와 생맥주 값이 낮아 부담 없이 모이기 좋아요.",
  "address": {
   "road": "서울특별시 강남구 강남대로96길 11-4 2층",
   "jibun": "서울특별시 강남구 역삼동 817-16"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": "00:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": "00:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": "00:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": "00:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "17:00",
     "close": "03:00",
     "lastOrder": "02:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "17:00",
     "close": "03:00",
     "lastOrder": "02:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": "00:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "다이닝코드 기준. 한 SNS 게시물은 금·토 04:00까지라고 적어 다르며, 더 최근으로 보이는 다이닝코드를 따름. 공휴일 전날 연장 영업 언급 있음.",
   "known": true
  },
  "phone": "0507-1342-4245",
  "naverPlaceId": "2017824478",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2017824478",
  "menu": [
   {
    "name": "한우 곱도리탕 원조",
    "price": 33900,
    "priceText": "33,900원",
    "description": "대표 전골",
    "isSignature": true,
    "photo": "15/photos/02.webp"
   },
   {
    "name": "강남닭도리탕",
    "price": 25900,
    "priceText": "25,900원",
    "isSignature": true
   },
   {
    "name": "한우 곱마니 곱창전골",
    "price": 30900,
    "priceText": "30,900원",
    "isSignature": false,
    "photo": "15/photos/21.webp"
   },
   {
    "name": "마장동 한우투뿔육회",
    "price": 24900,
    "priceText": "24,900원",
    "isSignature": false
   },
   {
    "name": "한우투뿔 육회물회",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": false
   },
   {
    "name": "쫄뱅이",
    "price": 24000,
    "priceText": "24,000원",
    "description": "골뱅이와 쫄면",
    "isSignature": false
   },
   {
    "name": "관자새우부추전",
    "price": 19900,
    "priceText": "19,900원",
    "isSignature": false
   },
   {
    "name": "못난이 치즈감자",
    "price": 19900,
    "priceText": "19,900원",
    "isSignature": false
   },
   {
    "name": "역전 오뎅바",
    "price": 14900,
    "priceText": "14,900원",
    "isSignature": false
   },
   {
    "name": "숯불닭발",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": false
   },
   {
    "name": "소주",
    "price": 3900,
    "priceText": "3,900원",
    "isSignature": false
   },
   {
    "name": "생맥주",
    "price": 2900,
    "priceText": "2,900원",
    "isSignature": false,
    "photo": "15/photos/28.webp"
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4.7,
  "ratingSource": "diningcode (3명 평가)",
  "visitorReviewCount": 3,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "술값이 저렴해요"
   },
   {
    "label": "곱도리탕이 대표예요"
   },
   {
    "label": "늦게까지 열어요"
   },
   {
    "label": "야구 보며 마셔요"
   },
   {
    "label": "시끌벅적해요"
   }
  ],
  "reviews": [
   {
    "text": "소주와 생맥주 가격이 착해 가성비가 좋다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "15/photos/04.webp"
   },
   {
    "text": "곱도리탕과 감자 안주가 맛있었다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "15/photos/21.webp"
   },
   {
    "text": "북적이는 분위기라 친구 모임엔 좋지만 테이블 간격이 좁다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "15/photos/24.webp"
   },
   {
    "text": "직원들이 대체로 친절하다는 반응이에요.",
    "summary": true,
    "keywords": [],
    "photo": "15/photos/27.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "주차 불가 (다이닝코드에 실린 블로그 발췌)",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "회식장소 태그",
    "야구 중계 TV",
    "포장 가능",
    "무선 인터넷",
    "남녀 화장실 구분"
   ]
  },
  "payments": [
   "간편결제"
  ],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "15/photos/02.webp",
    "kind": "food",
    "dish": "곱도리탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/01.webp",
    "kind": "food",
    "dish": "곱도리탕",
    "width": 716,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/03.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/04.webp",
    "kind": "food",
    "dish": "곱도리탕 한상",
    "width": 716,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/05.webp",
    "kind": "food",
    "dish": "곱도리탕 한상",
    "width": 716,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/06.webp",
    "kind": "food",
    "dish": "곱도리탕",
    "width": 716,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/21.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/22.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/23.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/24.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/25.webp",
    "kind": "food",
    "dish": "오징어튀김",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/26.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/27.webp",
    "kind": "food",
    "dish": "곱창구이",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/28.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/29.webp",
    "kind": "food",
    "dish": "콘치즈",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/30.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/31.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/32.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/35.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/36.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/37.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/39.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/40.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/42.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/43.webp",
    "kind": "food",
    "dish": "치즈전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/44.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/45.webp",
    "kind": "food",
    "dish": "곱도리탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/46.webp",
    "kind": "food",
    "dish": "라면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/47.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/48.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/49.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/50.webp",
    "kind": "food",
    "dish": "곱창전골",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2017824478",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 상호 '역전포장마차 강남점', 강남역 11번 출구 쪽 역삼동. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=0QsBT7zBFjvD"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 전화·도보시간·주차·결제는 다이닝코드에 실린 블로그 발췌 기준. 해물 메뉴는 일부(골뱅이·관자새우전)라 해물 포차라고 보긴 어려움. 소주 무료 등 예약 혜택은 시기에 따라 바뀔 수 있어 제외."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-16",
  "slug": "16",
  "hub": "gangnam",
  "name": "퀸즈가든 강남역점",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "soup",
   "meat",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "샤브샤브와 고기구이를 한 상에서 무한리필로 즐기는 강남역 샤브 뷔페예요. 채소와 사리, 월남쌈 재료를 셀프바에서 마음껏 가져다 먹을 수 있어요.",
  "address": {
   "road": "서울특별시 서초구 강남대로53길 7 강남애니타워 지하1층",
   "jibun": "서울특별시 서초구 서초동 1330-20"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "5번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 표기 매일 10:00~22:00. 브레이크·라스트오더·휴무 표기 없음, 방문 전 확인 권장.",
   "known": true
  },
  "phone": "0507-1361-0531",
  "naverPlaceId": "36860188",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/36860188",
  "menu": [
   {
    "name": "우삼겹구이 & 샤브 무한리필 (디너)",
    "price": 28900,
    "priceText": "28,900원",
    "description": "구이와 샤브를 함께 무한리필",
    "isSignature": true,
    "photo": "16/photos/33.webp"
   },
   {
    "name": "삼겹구이 & 샤브 무한리필 (디너)",
    "price": 26900,
    "priceText": "26,900원",
    "isSignature": true
   },
   {
    "name": "퀸즈가든 디너 (단품)",
    "price": 17900,
    "priceText": "17,900원",
    "isSignature": false
   },
   {
    "name": "퀸즈가든 스페셜",
    "price": 32900,
    "priceText": "32,900원",
    "isSignature": false
   },
   {
    "name": "우삼겹구이 & 샤브 무한리필 (런치)",
    "price": 26900,
    "priceText": "26,900원",
    "isSignature": false,
    "photo": "16/photos/33.webp"
   },
   {
    "name": "퀸즈가든 런치 (단품)",
    "price": 13900,
    "priceText": "13,900원",
    "isSignature": false
   },
   {
    "name": "닭한마리칼국수 (디너)",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "16/photos/24.webp"
   },
   {
    "name": "셀프바 채소 18종",
    "price": 0,
    "priceText": "0원",
    "description": "무료 무제한",
    "isSignature": false
   },
   {
    "name": "칼국수·물만두·월남쌈 등",
    "price": 0,
    "priceText": "0원",
    "description": "무료 무제한",
    "isSignature": false,
    "photo": "16/photos/24.webp"
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4,
  "ratingSource": "diningcode (8명 평가)",
  "visitorReviewCount": 8,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "무한리필이에요"
   },
   {
    "label": "구이랑 샤브 같이"
   },
   {
    "label": "셀프바가 넓어요"
   },
   {
    "label": "가성비 좋아요"
   },
   {
    "label": "단체로 가기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "고기 무한리필 구성이 만족스럽고 가성비가 좋다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/07.webp"
   },
   {
    "text": "채소와 사리를 무제한으로 먹을 수 있어 좋다는 후기가 이어져요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/14.webp"
   },
   {
    "text": "육수는 자극적이지 않고 무난하다는 의견이에요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/18.webp"
   },
   {
    "text": "바닥이 미끄러워 조심해야 한다는 지적이 있었어요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/23.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "다이닝코드 무료주차 태그 2건, 조건 미상",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "셀프바 무제한",
    "학생 20% 할인(학생증)",
    "회식·가족외식 태그",
    "넓은 매장"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "16/photos/02.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브 고기 모둠",
    "width": 820,
    "height": 863,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 644,
    "height": 533,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/05.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 818,
    "height": 843,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 719,
    "height": 540,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/07.webp",
    "kind": "food",
    "dish": "샤브샤브 고기 모둠",
    "width": 807,
    "height": 764,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/09.webp",
    "kind": "food",
    "dish": "샤브샤브와 삼겹구이",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/11.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 817,
    "height": 605,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/14.webp",
    "kind": "food",
    "dish": "샤브샤브와 우삼겹구이",
    "width": 834,
    "height": 782,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/15.webp",
    "kind": "food",
    "dish": "샤브샤브와 삼겹구이",
    "width": 843,
    "height": 872,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/17.webp",
    "kind": "food",
    "dish": "샤브샤브 고기 모둠",
    "width": 851,
    "height": 835,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/18.webp",
    "kind": "food",
    "dish": "샤브샤브 고기 모둠",
    "width": 821,
    "height": 839,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/19.webp",
    "kind": "food",
    "dish": "샐러드바",
    "width": 812,
    "height": 762,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/20.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 835,
    "height": 746,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/23.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/24.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/25.webp",
    "kind": "food",
    "dish": "닭백숙",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/26.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/27.webp",
    "kind": "food",
    "dish": "샤브샤브 육수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/28.webp",
    "kind": "food",
    "dish": "샤브샤브 육수",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/30.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/31.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/32.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 604,
    "height": 617,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/33.webp",
    "kind": "food",
    "dish": "우삼겹",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/34.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/35.webp",
    "kind": "food",
    "dish": "샤브샤브 고기 모둠",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/36.webp",
    "kind": "food",
    "dish": "월남쌈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/37.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/38.webp",
    "kind": "food",
    "dish": "샤브샤브와 삼겹구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/39.webp",
    "kind": "food",
    "dish": "월남쌈",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/40.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1920,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/41.webp",
    "kind": "food",
    "dish": "샤브샤브와 삼겹구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/43.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/44.webp",
    "kind": "food",
    "dish": "샐러드바",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/45.webp",
    "kind": "food",
    "dish": "샤브샤브 육수",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/46.webp",
    "kind": "food",
    "dish": "샤브샤브 고기 모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/47.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/48.webp",
    "kind": "food",
    "dish": "훈제오리 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/49.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/50.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36860188",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초구 서초동 강남애니타워 지하, 강남역 5번 출구 쪽. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=DVqzGFATDqk3"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 5번 출구 도보 2~5분은 블로그 발췌라 범위만 기록(walkMinutes null). 셀프바 항목은 가격 0원(무료)로 기록. 매장 사이트와 당근 페이지는 읽지 못함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-17",
  "slug": "17",
  "hub": "gangnam",
  "name": "소보키 강남점",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "soup",
   "drinks",
   "spicy"
  ],
  "scenarioRole": "국물",
  "intro": "전골과 전, 퓨전 안주를 전통주·하이볼과 곁들이는 강남역 한식주점이에요. 넓은 매장에 룸도 있어 단체 모임 자리로 자주 찾아요.",
  "address": {
   "road": "서울특별시 강남구 봉은사로18길 80",
   "jibun": "서울특별시 강남구 역삼동 619-23"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구",
   "walkMinutes": 6
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": "14:00-15:00",
     "closed": false
    }
   ],
   "note": "다이닝코드 주간표 기준 11:30~23:00, 브레이크 14:00~15:00, 라스트오더 22:30. 같은 페이지에 15:00~00:00 표기와 휴무일 하루가 있으나 요일이 불명확하고, 블로그 발췌는 매일 11:30~24:00이라 서로 다름. 방문 전 확인 필요.",
   "known": true
  },
  "phone": "02-6949-0091",
  "naverPlaceId": "1972778938",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1972778938",
  "menu": [
   {
    "name": "미나리 누룽지 닭전골",
    "price": 32000,
    "priceText": "32,000원",
    "description": "미나리와 누룽지를 넣은 닭전골",
    "isSignature": true
   },
   {
    "name": "차돌 마라전골",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "곱창 전골",
    "price": 34000,
    "priceText": "34,000원",
    "isSignature": false
   },
   {
    "name": "명란 어묵탕",
    "price": 29000,
    "priceText": "29,000원",
    "isSignature": false
   },
   {
    "name": "칼집 돼지갈비",
    "price": 29000,
    "priceText": "29,000원",
    "isSignature": true
   },
   {
    "name": "치즈 베이컨 감자채전",
    "price": 22000,
    "priceText": "22,000원",
    "isSignature": true,
    "photo": "17/photos/03.webp"
   },
   {
    "name": "미나리 육전",
    "price": 24000,
    "priceText": "24,000원",
    "isSignature": false,
    "photo": "17/photos/10.webp"
   },
   {
    "name": "차돌 떡볶이",
    "price": 24000,
    "priceText": "24,000원",
    "isSignature": false,
    "photo": "17/photos/42.webp"
   },
   {
    "name": "명란 닭튀김",
    "price": 21000,
    "priceText": "21,000원",
    "isSignature": false
   },
   {
    "name": "명란 크림파스타",
    "price": 21000,
    "priceText": "21,000원",
    "isSignature": false
   },
   {
    "name": "3인 세트",
    "price": 69000,
    "priceText": "69,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 4.2,
  "ratingSource": "diningcode (28명 평가)",
  "visitorReviewCount": 28,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "전골이 대표예요"
   },
   {
    "label": "단체 모임 좋아요"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "하이볼이 다양해요"
   },
   {
    "label": "실내가 좀 시끄러워요"
   }
  ],
  "reviews": [
   {
    "text": "음식이 정갈하고 맛이 괜찮다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/03.webp"
   },
   {
    "text": "공간이 넓어 회식이나 청첩장 모임으로 자주 간다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/09.webp"
   },
   {
    "text": "손님이 많을 때 소리가 울려 시끄럽다는 의견이 반복돼요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/12.webp"
   },
   {
    "text": "가격은 보통이거나 조금 높다는 반응이에요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "paid",
   "parkingNote": "폴레는 유료주차, 다이닝코드 태그는 주차불가 2·무료주차 1로 엇갈림",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸·대형룸 태그",
    "예약필수 태그",
    "캐치테이블 예약",
    "대기 공간",
    "최소 주문 언급"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "17/photos/37.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 590,
    "height": 332,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/01.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/03.webp",
    "kind": "food",
    "dish": "감자채전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/04.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/07.webp",
    "kind": "food",
    "dish": "감자채전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/09.webp",
    "kind": "food",
    "dish": "홍시 디저트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/10.webp",
    "kind": "food",
    "dish": "육전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/11.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/12.webp",
    "kind": "food",
    "dish": "약과 디저트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/13.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/15.webp",
    "kind": "food",
    "dish": "치즈 닭볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/16.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/17.webp",
    "kind": "food",
    "dish": "육전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/18.webp",
    "kind": "food",
    "dish": "육전과 약과 디저트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/19.webp",
    "kind": "food",
    "dish": "한식주점 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/20.webp",
    "kind": "food",
    "dish": "마라 전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/22.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1048,
    "height": 698,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/23.webp",
    "kind": "food",
    "dish": "우삼겹 전골",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/25.webp",
    "kind": "food",
    "dish": "깐풍기",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/29.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/30.webp",
    "kind": "food",
    "dish": "숙주 불고기",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/31.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/32.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/34.webp",
    "kind": "food",
    "dish": "꽈리고추 소고기볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/35.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/36.webp",
    "kind": "food",
    "dish": "갈비찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/38.webp",
    "kind": "food",
    "dish": "홍시 디저트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/39.webp",
    "kind": "food",
    "dish": "감자채전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/40.webp",
    "kind": "food",
    "dish": "돼지고기 전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/41.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/42.webp",
    "kind": "food",
    "dish": "떡볶이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/43.webp",
    "kind": "food",
    "dish": "감자채전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/44.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/46.webp",
    "kind": "food",
    "dish": "우삼겹 전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/47.webp",
    "kind": "food",
    "dish": "닭 전골과 육전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/48.webp",
    "kind": "food",
    "dish": "치즈 닭볶음",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/49.webp",
    "kind": "food",
    "dish": "감자채전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/50.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1972778938",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 역삼동 봉은사로18길, 강남역 11번 출구와 신논현역 사이. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=1TqnCzn1FbRy",
    "https://polle.com/place/15hB3A/%EC%86%8C%EB%B3%B4%ED%82%A4"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 층수 상충: 다이닝코드 1층, 폴레(2026-12 최신) 지하1층이라 도로명에서 층을 뺌. 전화 상충: 다이닝코드 0507-1353-0094, 폴레 02-6949-0091 → 최신인 폴레 채택. 폴레 평점 3.6(17개 리뷰)도 있음. 도보 6분은 블로그 발췌 기준(신논현역 6번 출구 약 381m라는 언급도 있음)."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-18",
  "slug": "18",
  "hub": "gangnam",
  "name": "아방궁",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "seafood",
   "noodle",
   "spicy"
  ],
  "scenarioRole": null,
  "intro": "강남역 4번 출구 근처에서 거의 24시간 문을 여는 룸 위주의 중식당이에요. 짜장·짬뽕 같은 식사부터 요리와 점심 코스까지 갖췄어요.",
  "address": {
   "road": "서울특별시 강남구 역삼로1길 18",
   "jibun": "서울특별시 강남구 역삼동 831-32"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "4번 출구",
   "meters": 250,
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "00:00",
     "close": "21:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "월~토 24시간, 일 00:00~21:00 (다이닝코드 상단 표기와 블로그 발췌 기준). 다이닝코드 주간표에는 일부 날짜가 휴무로 보여 정렬이 불확실함. 라스트오더·브레이크 표기 없음.",
   "known": true
  },
  "phone": "0507-1402-0794",
  "naverPlaceId": "35553533",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/35553533",
  "menu": [
   {
    "name": "간짜장",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": true,
    "photo": "18/photos/18.webp"
   },
   {
    "name": "삼선볶음밥",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": true
   },
   {
    "name": "차돌짬뽕",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "18/photos/05.webp"
   },
   {
    "name": "강남짜장",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "사천탕수육 (소)",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false,
    "photo": "18/photos/30.webp"
   },
   {
    "name": "깐풍관자 (소)",
    "price": 65000,
    "priceText": "65,000원",
    "isSignature": false
   },
   {
    "name": "유린기",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false,
    "photo": "18/photos/03.webp"
   },
   {
    "name": "양장피",
    "price": 50000,
    "priceText": "50,000원",
    "isSignature": false
   },
   {
    "name": "크림새우 (소)",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "멘보샤",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false,
    "photo": "18/photos/11.webp"
   },
   {
    "name": "아방궁 A코스 (3인 이상, 1인)",
    "price": 20000,
    "priceText": "20,000원",
    "description": "월~토 11:00~15:00",
    "isSignature": false
   },
   {
    "name": "아방궁 B코스 (3인 이상, 1인)",
    "price": 25000,
    "priceText": "25,000원",
    "description": "월~토 11:00~15:00",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 35000,
   "max": 50000,
   "label": "1인 3.5~5만원"
  },
  "rating": 4.1,
  "ratingSource": "diningcode (12명 평가)",
  "visitorReviewCount": 12,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "24시간 열어요"
   },
   {
    "label": "룸이 많아요"
   },
   {
    "label": "간짜장이 맛있어요"
   },
   {
    "label": "점심 코스 있어요"
   },
   {
    "label": "회식하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "간짜장과 삼선볶음밥이 맛있다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/04.webp"
   },
   {
    "text": "룸 위주라 회식이나 모임 장소로 쓰기 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/07.webp"
   },
   {
    "text": "강남역치고 요리 가격이 다소 높다는 의견이 있어 코스를 추천하는 사람도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/10.webp"
   },
   {
    "text": "홀 좌석은 좁고 시끄럽다는 지적이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "무료주차 태그, 가게 앞 2대 정도라는 리뷰. 주차 불가라는 블로그도 있음",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸 태그 7건",
    "대형룸 태그 2건",
    "룸 대부분 오픈형이라는 리뷰",
    "24시간 영업"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "18/photos/02.webp",
    "kind": "food",
    "dish": "동파육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/03.webp",
    "kind": "food",
    "dish": "유린기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/04.webp",
    "kind": "food",
    "dish": "중식 한상",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/05.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/06.webp",
    "kind": "food",
    "dish": "동파육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/07.webp",
    "kind": "food",
    "dish": "동파육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/08.webp",
    "kind": "food",
    "dish": "해삼 요리",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/09.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/10.webp",
    "kind": "food",
    "dish": "고추잡채",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/11.webp",
    "kind": "food",
    "dish": "멘보샤",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/12.webp",
    "kind": "food",
    "dish": "해물누룽지탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/14.webp",
    "kind": "food",
    "dish": "가지튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/15.webp",
    "kind": "food",
    "dish": "고추잡채와 꽃빵",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/16.webp",
    "kind": "food",
    "dish": "동파육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/17.webp",
    "kind": "food",
    "dish": "동파육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/18.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/19.webp",
    "kind": "food",
    "dish": "멘보샤",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/20.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/21.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/22.webp",
    "kind": "food",
    "dish": "팔보채",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/24.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/26.webp",
    "kind": "food",
    "dish": "맥주",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/27.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/28.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/29.webp",
    "kind": "food",
    "dish": "중국냉면",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/30.webp",
    "kind": "food",
    "dish": "탕수육",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/31.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/32.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/33.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/34.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/35.webp",
    "kind": "food",
    "dish": "군만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/36.webp",
    "kind": "food",
    "dish": "팔보채",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/37.webp",
    "kind": "food",
    "dish": "팔보채",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/38.webp",
    "kind": "food",
    "dish": "중식 요리 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/39.webp",
    "kind": "food",
    "dish": "탕수육",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/40.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/41.webp",
    "kind": "food",
    "dish": "군만두와 짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/42.webp",
    "kind": "food",
    "dish": "군만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/43.webp",
    "kind": "food",
    "dish": "군만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/44.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/45.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/47.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/48.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/49.webp",
    "kind": "food",
    "dish": "단무지와 양파",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/50.webp",
    "kind": "food",
    "dish": "간짜장과 군만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/35553533",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 역삼동 역삼로1길, 강남역 4번 출구 인근. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=cZkRLGgFXDNH"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 4번 출구 약 250m는 다이닝코드에 실린 블로그 발췌 기준. 코스 가격은 1인 기준으로 표기된 것으로 보임. 메뉴판·망고플레이트는 읽지 못함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-19",
  "slug": "19",
  "hub": "gangnam",
  "name": "하우마라탕",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "soup",
   "spicy",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "강남역 먹자골목 2층에서 마라탕과 마라샹궈, 꿔바로우를 파는 중식당이에요. 혼밥하기 편하고 강남치고 가격이 착한 편이에요.",
  "address": {
   "road": "서울특별시 강남구 강남대로94길 23 2층"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선",
   "exit": "11번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "요일별 영업시간을 확인한 출처 없음. 폴레 태그상 연중무휴.",
   "known": false
  },
  "phone": "02-6082-7071",
  "naverPlaceId": "1594423995",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1594423995",
  "menu": [
   {
    "name": "소고기마라탕",
    "price": 9000,
    "priceText": "9,000원",
    "description": "재료를 골라 담는 마라탕",
    "isSignature": true,
    "photo": "19/photos/03.webp"
   },
   {
    "name": "꿔바로우 (소)",
    "price": 9900,
    "priceText": "9,900원",
    "isSignature": true,
    "photo": "19/photos/05.webp"
   },
   {
    "name": "마라룽샤",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "계란볶음밥",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false,
    "photo": "19/photos/04.webp"
   },
   {
    "name": "멘보샤 (5피스)",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "연유꽃빵튀김 (4개)",
    "price": 4000,
    "priceText": "4,000원",
    "isSignature": false
   },
   {
    "name": "마라샹궈 덮밥",
    "price": 8000,
    "priceText": "8,000원",
    "description": "리뷰 언급 가격",
    "isSignature": false,
    "photo": "19/photos/02.webp"
   },
   {
    "name": "마파두부 덮밥",
    "price": 6000,
    "priceText": "6,000원",
    "description": "리뷰 언급 가격",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 10000,
   "max": 20000,
   "label": "1인 1~2만원"
  },
  "rating": 3.5,
  "ratingSource": "polle",
  "visitorReviewCount": 10,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "혼밥하기 좋아요"
   },
   {
    "label": "토핑이 다양해요"
   },
   {
    "label": "맵기 조절돼요"
   },
   {
    "label": "가격이 착해요"
   },
   {
    "label": "매장이 넓어요"
   }
  ],
  "reviews": [
   {
    "text": "마라탕 맛은 무난하고 깔끔하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/04.webp"
   },
   {
    "text": "연근 당면이나 순대처럼 흔치 않은 재료가 있어 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/13.webp"
   },
   {
    "text": "마라샹궈가 자극이 덜해 먹기 편했다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/20.webp"
   },
   {
    "text": "꿔바로우는 바삭함과 단맛에 대한 평가가 엇갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/24.webp"
   },
   {
    "text": "가게가 골목 안쪽이라 찾기 조금 어렵다는 말이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/28.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "폴레 주차 불가",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "포장 가능",
    "배달 가능",
    "네이버 예약 표기",
    "셀프 코너(밥·짜사이 등)",
    "위생등급 우수 언급"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "19/photos/02.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 750,
    "height": 938,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/03.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/04.webp",
    "kind": "food",
    "dish": "계란볶음밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/05.webp",
    "kind": "food",
    "dish": "꿔바로우",
    "width": 1080,
    "height": 1081,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/06.webp",
    "kind": "food",
    "dish": "꿔바로우",
    "width": 1080,
    "height": 783,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/13.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/14.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/16.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/19.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/20.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/21.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/22.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/23.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 568,
    "height": 711,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/24.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/25.webp",
    "kind": "food",
    "dish": "마라탕 재료 셀프바",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/26.webp",
    "kind": "food",
    "dish": "마라샹궈 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/27.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/28.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/29.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/31.webp",
    "kind": "food",
    "dish": "백탕 마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/32.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/33.webp",
    "kind": "food",
    "dish": "마라샹궈 한상",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/34.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/35.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/37.webp",
    "kind": "food",
    "dish": "공기밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/38.webp",
    "kind": "food",
    "dish": "마라샹궈와 꿔바로우",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1594423995",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 강남대로94길, 강남역 11번 출구 쪽 먹자골목. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/1rAxet/%ED%95%98%EC%9A%B0%EB%A7%88%EB%9D%BC%ED%83%95"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 페이지는 내용 없이 읽혀 사용 못 함. 마라탕은 무게당 가격일 수 있으나 출처는 소고기마라탕 9,000원만 표기. 리뷰 수 10은 폴레 화면 표시 기준(평가 분포 합계는 14). 지번 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-20",
  "slug": "20",
  "hub": "gangnam",
  "name": "대진 도원참치 강남역점",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "raw",
   "seafood"
  ],
  "scenarioRole": "날것",
  "intro": "참다랑어 정식과 무한리필 코스, 초밥과 회덮밥을 파는 강남역 참치 전문점이에요. 룸이 있고 콜키지가 무료라 모임 자리로도 써요.",
  "address": {
   "road": "서울특별시 강남구 테헤란로 113 목화밀라트 지하1층"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 확인한 출처 없음. 일부 메뉴는 점심 한정.",
   "known": false
  },
  "phone": "02-556-4588",
  "naverPlaceId": "1008611365",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1008611365",
  "menu": [
   {
    "name": "참치무한리필 대진 (1인)",
    "price": 52000,
    "priceText": "52,000원",
    "description": "참치 무한리필",
    "isSignature": true
   },
   {
    "name": "참치무한리필 일품 (1인)",
    "price": 61000,
    "priceText": "61,000원",
    "isSignature": false
   },
   {
    "name": "갓가성비 최상급 혼마정식 (1인)",
    "price": 41900,
    "priceText": "41,900원",
    "isSignature": true
   },
   {
    "name": "참꽃정식 (1인)",
    "price": 27900,
    "priceText": "27,900원",
    "isSignature": false
   },
   {
    "name": "최상급 참치일품초밥",
    "price": 28900,
    "priceText": "28,900원",
    "isSignature": false
   },
   {
    "name": "최상급 참치혼도로초밥",
    "price": 34900,
    "priceText": "34,900원",
    "isSignature": false
   },
   {
    "name": "폭탄회덮밥",
    "price": 15900,
    "priceText": "15,900원",
    "description": "회를 두 배로 올린 덮밥",
    "isSignature": true
   },
   {
    "name": "참치물회",
    "price": 17900,
    "priceText": "17,900원",
    "isSignature": false
   },
   {
    "name": "복지리탕",
    "price": 17900,
    "priceText": "17,900원",
    "isSignature": false
   },
   {
    "name": "알이 가득 폭탄 알탕",
    "price": 15900,
    "priceText": "15,900원",
    "isSignature": false
   },
   {
    "name": "홍게라면",
    "price": 12900,
    "priceText": "12,900원",
    "isSignature": false
   },
   {
    "name": "도원A (2인세트)",
    "price": 89900,
    "priceText": "89,900원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 40000,
   "max": 60000,
   "label": "1인 4~6만원"
  },
  "rating": 3.6,
  "ratingSource": "polle",
  "visitorReviewCount": 5,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "참치 무한리필"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "콜키지 무료"
   },
   {
    "label": "회덮밥이 푸짐해요"
   },
   {
    "label": "점심 메뉴 있어요"
   }
  ],
  "reviews": [
   {
    "text": "룸에서 조용히 먹을 수 있고 와인을 가져갈 수 있어 모임에 좋다는 평이에요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/05.webp"
   },
   {
    "text": "회덮밥에 회가 넉넉하게 올라간다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/09.webp"
   },
   {
    "text": "코스에 참다랑어 비중이 높아 만족했다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/12.webp"
   },
   {
    "text": "부위가 최상급까지는 아니었다는 아쉬운 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/17.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "폴레 '주차 가능' 표기, 유무료 미상",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "룸 있음",
    "다찌석·오픈 주방",
    "콜키지 프리",
    "유아의자",
    "반려견 동반 가능 표기",
    "포장·배달"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "20/photos/35.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1050,
    "height": 1400,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/04.webp",
    "kind": "food",
    "dish": "대게와 생선조림",
    "width": 865,
    "height": 790,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/05.webp",
    "kind": "food",
    "dish": "참치 모둠 코스",
    "width": 833,
    "height": 580,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/06.webp",
    "kind": "food",
    "dish": "참치 김말이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/08.webp",
    "kind": "food",
    "dish": "참치 모둠 코스",
    "width": 1080,
    "height": 689,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/09.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 530,
    "height": 530,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/10.webp",
    "kind": "food",
    "dish": "참치 초밥",
    "width": 1080,
    "height": 1235,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/11.webp",
    "kind": "food",
    "dish": "초밥과 회덮밥",
    "width": 1080,
    "height": 1090,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/12.webp",
    "kind": "food",
    "dish": "모둠 초밥",
    "width": 1080,
    "height": 727,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/15.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 851,
    "height": 797,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/16.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 1080,
    "height": 1079,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/17.webp",
    "kind": "food",
    "dish": "참치 코스",
    "width": 1080,
    "height": 1087,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/18.webp",
    "kind": "food",
    "dish": "참치 코스와 사케",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/21.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/22.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/24.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/25.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 720,
    "height": 1272,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/26.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/27.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/28.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/29.webp",
    "kind": "food",
    "dish": "참치 모둠 코스",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/30.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/31.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/32.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 900,
    "height": 1200,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/33.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 900,
    "height": 675,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/34.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 900,
    "height": 1200,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/36.webp",
    "kind": "food",
    "dish": "참치 초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/37.webp",
    "kind": "food",
    "dish": "전복 버터구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/38.webp",
    "kind": "food",
    "dish": "전복 버터구이",
    "width": 900,
    "height": 1200,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/39.webp",
    "kind": "food",
    "dish": "참치 모둠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/40.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 900,
    "height": 675,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/41.webp",
    "kind": "food",
    "dish": "콘치즈와 밑반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1008611365",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 테헤란로 113 목화밀라트 지하, 강남역~역삼 사이. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/5rgVu6/%EB%8C%80%EC%A7%84%20%EB%8F%84%EC%9B%90%EC%B0%B8%EC%B9%98"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 식신·망고플레이트는 읽지 못함. 지번·출구·영업시간 미확인. 폴레 리뷰 5건뿐."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-21",
  "slug": "21",
  "hub": "gangnam",
  "name": "오모시로이규카츠",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 확인할 수 있는 출처를 읽지 못함.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2028441918",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2028441918",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "21/photos/08.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/04.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/05.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/06.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 463,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/09.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 1080,
    "height": 1621,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/10.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/11.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/12.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/13.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/14.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/15.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/16.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/17.webp",
    "kind": "food",
    "dish": "규카츠 화로구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/18.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/19.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/20.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/21.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/22.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/23.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/24.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/26.webp",
    "kind": "food",
    "dish": "우설 규카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/27.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/28.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 1080,
    "height": 1918,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/29.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/30.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/31.webp",
    "kind": "food",
    "dish": "규카츠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/32.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/33.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/34.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/37.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/38.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/39.webp",
    "kind": "food",
    "dish": "규카츠 정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2028441918",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "식신 검색 결과 제목에 '서울, 강남구, 역삼동'으로만 확인됨. 상세 페이지는 오류로 읽지 못해 주소·영업 여부 미확인.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 식신(P/1829873) 2회 오류. 다이닝코드·폴레·캐치테이블 검색에서 이 상호를 찾지 못함. foodTags는 상호의 '규카츠'(소고기 커틀릿)만 근거. 다른 가게로 교체를 고려. [2차 조사 2026-12-15] 검색 한도 소진으로 추가 검색 못 함. 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-22",
  "slug": "22",
  "hub": "gangnam",
  "name": "브리비트 강남역",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "noodle"
  ],
  "scenarioRole": null,
  "intro": "신논현역과 강남역 사이 골목의 파스타·뇨끼 레스토랑이에요. 분위기가 좋아 데이트나 소개팅 장소로 많이 찾아요.",
  "address": {
   "road": "서울특별시 강남구 강남대로102길 31 1층",
   "jibun": "서울특별시 강남구 역삼동 617-4"
  },
  "coord": null,
  "station": {
   "name": "신논현역",
   "line": "9호선·신분당선",
   "exit": "6번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "21:15",
     "lastOrder": "20:30",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 매일 11:30~21:15, 라스트오더 20:30. 한 블로그는 마감을 20:30으로 적음. 브레이크·휴무 표기 없음.",
   "known": true
  },
  "phone": "0507-1351-9197",
  "naverPlaceId": "1818558157",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1818558157",
  "menu": [
   {
    "name": "연어 스테이크 파스타",
    "price": 19900,
    "priceText": "19,900원",
    "isSignature": true
   },
   {
    "name": "잠봉 매콤 리조또",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": true,
    "photo": "22/photos/17.webp"
   },
   {
    "name": "대파크림 옥수수 뇨끼",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": true,
    "photo": "22/photos/05.webp"
   },
   {
    "name": "브리비트 시그니처 스테이크",
    "price": 37900,
    "priceText": "37,900원",
    "isSignature": false
   },
   {
    "name": "매콤 봉골레 오일 파스타",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": false
   },
   {
    "name": "포르치니 새우 뇨끼",
    "price": 17900,
    "priceText": "17,900원",
    "isSignature": false,
    "photo": "22/photos/48.webp"
   },
   {
    "name": "베이컨 크림 파스타",
    "price": 18900,
    "priceText": "18,900원",
    "isSignature": false
   },
   {
    "name": "겉바속촉! 매콤 가지튀김",
    "price": 10900,
    "priceText": "10,900원",
    "isSignature": false
   },
   {
    "name": "트러플 감자튀김",
    "price": 10900,
    "priceText": "10,900원",
    "isSignature": false
   },
   {
    "name": "그릭 요거트 & 토마토 샐러드",
    "price": 11900,
    "priceText": "11,900원",
    "isSignature": false
   },
   {
    "name": "시그니처 버터 하이볼",
    "price": 6900,
    "priceText": "6,900원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4.5,
  "ratingSource": "diningcode (21명 평가)",
  "visitorReviewCount": 21,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "데이트하기 좋아요"
   },
   {
    "label": "뇨끼가 유명해요"
   },
   {
    "label": "여러 메뉴 나눠 먹어요"
   },
   {
    "label": "주말엔 웨이팅 있어요"
   },
   {
    "label": "직원이 친절해요"
   }
  ],
  "reviews": [
   {
    "text": "연어 스테이크 파스타와 잠봉 리조또를 추천하는 후기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/04.webp"
   },
   {
    "text": "가지튀김이 바삭하고 소스와 잘 어울린다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/07.webp"
   },
   {
    "text": "분위기가 좋아 데이트나 기념일에 어울린다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/11.webp"
   },
   {
    "text": "주말엔 기다려야 해서 예약을 권하는 후기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/15.webp"
   },
   {
    "text": "연어 메뉴가 다소 느끼하다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "주차 불가, 근처 공영주차장 이용 권장 후기",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "네이버·캐치테이블 예약",
    "테라스형 야외 좌석",
    "현장 웨이팅",
    "와이파이",
    "콜키지·반려동물 불가"
   ]
  },
  "payments": [
   "간편결제"
  ],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "22/photos/16.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 609,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/18.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/01.webp",
    "kind": "food",
    "dish": "유럽식 한상",
    "width": 872,
    "height": 872,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/03.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/04.webp",
    "kind": "food",
    "dish": "토마토 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/05.webp",
    "kind": "food",
    "dish": "옥수수 뇨끼",
    "width": 1080,
    "height": 1082,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/06.webp",
    "kind": "food",
    "dish": "스테이크 플레이트",
    "width": 873,
    "height": 873,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/07.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 811,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/08.webp",
    "kind": "food",
    "dish": "토마토 리가토니",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/09.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/10.webp",
    "kind": "food",
    "dish": "옥수수 뇨끼",
    "width": 932,
    "height": 932,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/11.webp",
    "kind": "food",
    "dish": "새우 크림 뇨끼",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/12.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/13.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 895,
    "height": 895,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/14.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/15.webp",
    "kind": "food",
    "dish": "스테이크 플레이트",
    "width": 844,
    "height": 844,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/17.webp",
    "kind": "food",
    "dish": "리조또",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/19.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 833,
    "height": 833,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/20.webp",
    "kind": "food",
    "dish": "토마토 리가토니",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/22.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/27.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/28.webp",
    "kind": "food",
    "dish": "크림 수프",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/30.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타와 봉골레",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/31.webp",
    "kind": "food",
    "dish": "에이드",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/32.webp",
    "kind": "food",
    "dish": "에이드",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/33.webp",
    "kind": "food",
    "dish": "에이드",
    "width": 1080,
    "height": 1353,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/34.webp",
    "kind": "food",
    "dish": "옥수수 뇨끼",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/35.webp",
    "kind": "food",
    "dish": "토마토 리가토니",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/36.webp",
    "kind": "food",
    "dish": "파스타와 에이드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/37.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/38.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/39.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/40.webp",
    "kind": "food",
    "dish": "에이드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/41.webp",
    "kind": "food",
    "dish": "스테이크와 치즈 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/42.webp",
    "kind": "food",
    "dish": "뇨끼와 리가토니",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/43.webp",
    "kind": "food",
    "dish": "토마토 리가토니",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/44.webp",
    "kind": "food",
    "dish": "토마토 리가토니",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/45.webp",
    "kind": "food",
    "dish": "봉골레 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/46.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/47.webp",
    "kind": "food",
    "dish": "리조또",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/48.webp",
    "kind": "food",
    "dish": "뇨끼",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/49.webp",
    "kind": "food",
    "dish": "치즈 치킨 파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/50.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1818558157",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 상호 '브리비트 강남역점', 역삼동 강남대로102길로 신논현역에 더 가까움(강남 허브 범위 안). 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=EBHjco44Zr8v"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 신논현역 6번 출구 거리는 블로그마다 약 200m·333m로 달라 비워 둠. 강남역에서는 도보 약 10분이라는 블로그 언급. 결제·단체석·예약은 다이닝코드에 실린 블로그 발췌 기준."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-23",
  "slug": "23",
  "hub": "gangnam",
  "name": "어거스트힐 강남점",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "meat",
   "noodle",
   "seafood"
  ],
  "scenarioRole": null,
  "intro": "스테이크와 파스타를 함께 내는 신논현역 근처 양식 레스토랑이에요. 차분한 분위기라 데이트나 기념일 식사로 많이 찾아요.",
  "address": {
   "road": "서울특별시 강남구 강남대로106길 25",
   "jibun": "서울특별시 강남구 역삼동 616-18"
  },
  "coord": null,
  "station": {
   "name": "신논현역",
   "line": "9호선·신분당선",
   "exit": "5·6번 출구",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:40",
     "breakTime": "16:00-17:00",
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 매일 11:30~22:00, 브레이크 16:00~17:00, 점심 라스트오더 14:40·저녁 20:40. 정기 휴무 표기 없음.",
   "known": true
  },
  "phone": "0507-1478-8013",
  "naverPlaceId": "661051254",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/661051254",
  "menu": [
   {
    "name": "티본스테이크 (700g)",
    "price": 129500,
    "priceText": "129,500원",
    "isSignature": true,
    "photo": "23/photos/10.webp"
   },
   {
    "name": "토마호크 스테이크 (700g)",
    "price": 148400,
    "priceText": "148,400원",
    "isSignature": true,
    "photo": "23/photos/10.webp"
   },
   {
    "name": "안심 스테이크 (220g)",
    "price": 59900,
    "priceText": "59,900원",
    "isSignature": false,
    "photo": "23/photos/10.webp"
   },
   {
    "name": "새우 오일 파스타",
    "price": 21900,
    "priceText": "21,900원",
    "description": "오일 파스타 호평",
    "isSignature": true
   },
   {
    "name": "베샤멜 라구 토마토 파스타",
    "price": 21900,
    "priceText": "21,900원",
    "isSignature": false
   },
   {
    "name": "트러플 크림 리가토니",
    "price": 20900,
    "priceText": "20,900원",
    "isSignature": false
   },
   {
    "name": "문어 먹물 리조또",
    "price": 20900,
    "priceText": "20,900원",
    "isSignature": false,
    "photo": "23/photos/03.webp"
   },
   {
    "name": "랍스터테일 & 쉬림프 플레이트 (하프)",
    "price": 41900,
    "priceText": "41,900원",
    "isSignature": false
   },
   {
    "name": "수제 베이컨 콥샐러드",
    "price": 22900,
    "priceText": "22,900원",
    "isSignature": false
   },
   {
    "name": "스파이시 감자튀김",
    "price": 11900,
    "priceText": "11,900원",
    "isSignature": false
   },
   {
    "name": "까르보나라 파스타 (런치)",
    "price": 11700,
    "priceText": "11,700원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 50000,
   "label": "1인 3~5만원"
  },
  "rating": 4.2,
  "ratingSource": "diningcode (38명 평가)",
  "visitorReviewCount": 38,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "스테이크가 부드러워요"
   },
   {
    "label": "오일 파스타 맛집"
   },
   {
    "label": "기념일에 좋아요"
   },
   {
    "label": "분위기가 차분해요"
   },
   {
    "label": "런치 메뉴 있어요"
   }
  ],
  "reviews": [
   {
    "text": "음식이 정갈하고 특히 오일 파스타가 맛있다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/02.webp"
   },
   {
    "text": "스테이크가 부드럽고 육즙이 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/05.webp"
   },
   {
    "text": "조용하고 고급스러운 분위기라 데이트나 기념일에 어울린다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/09.webp"
   },
   {
    "text": "가격은 강남 기준 적당하다는 평과 다소 비싸다는 평이 섞여 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/12.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "다이닝코드 무료주차 태그 8건·발렛 2건, 블로그마다 대수 다름(2대 등)",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "대형룸·개별룸 태그 각 1건",
    "야외 테라스",
    "유아의자",
    "네이버 예약"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "23/photos/08.webp",
    "kind": "food",
    "dish": "랍스터 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/37.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/01.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1080,
    "height": 1048,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/02.webp",
    "kind": "food",
    "dish": "티본 스테이크",
    "width": 666,
    "height": 661,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/03.webp",
    "kind": "food",
    "dish": "먹물 리조또",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/04.webp",
    "kind": "food",
    "dish": "콥 샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/05.webp",
    "kind": "food",
    "dish": "맥앤치즈",
    "width": 1080,
    "height": 1076,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/06.webp",
    "kind": "food",
    "dish": "부라타 샐러드",
    "width": 1080,
    "height": 1072,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/07.webp",
    "kind": "food",
    "dish": "로제 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/09.webp",
    "kind": "food",
    "dish": "함박 스테이크 플레이트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/10.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/11.webp",
    "kind": "food",
    "dish": "폭립",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/12.webp",
    "kind": "food",
    "dish": "티본 스테이크",
    "width": 1080,
    "height": 905,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/15.webp",
    "kind": "food",
    "dish": "스테이크 한상",
    "width": 587,
    "height": 815,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/16.webp",
    "kind": "food",
    "dish": "랍스터 구이",
    "width": 812,
    "height": 548,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/17.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1080,
    "height": 976,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/18.webp",
    "kind": "food",
    "dish": "랍스터 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/19.webp",
    "kind": "food",
    "dish": "에이드",
    "width": 1058,
    "height": 1411,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/20.webp",
    "kind": "food",
    "dish": "함박 스테이크 플레이트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/21.webp",
    "kind": "food",
    "dish": "로제 파스타",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/22.webp",
    "kind": "food",
    "dish": "안심 스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/23.webp",
    "kind": "food",
    "dish": "랍스터 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/24.webp",
    "kind": "food",
    "dish": "구운 채소",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/25.webp",
    "kind": "food",
    "dish": "스테이크 한상",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/26.webp",
    "kind": "food",
    "dish": "수프",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/27.webp",
    "kind": "food",
    "dish": "디저트",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/28.webp",
    "kind": "food",
    "dish": "로제 파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/29.webp",
    "kind": "food",
    "dish": "철판 볶음밥",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/30.webp",
    "kind": "food",
    "dish": "난",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/31.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1080,
    "height": 1048,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/33.webp",
    "kind": "food",
    "dish": "먹물 리조또",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/34.webp",
    "kind": "food",
    "dish": "로제 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/35.webp",
    "kind": "food",
    "dish": "칵테일",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/36.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/38.webp",
    "kind": "food",
    "dish": "디저트",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/39.webp",
    "kind": "food",
    "dish": "랍스터 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/40.webp",
    "kind": "food",
    "dish": "디저트",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/41.webp",
    "kind": "food",
    "dish": "파스타와 리조또",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/42.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/43.webp",
    "kind": "food",
    "dish": "티본 스테이크",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/45.webp",
    "kind": "food",
    "dish": "크림 파스타와 먹물 리조또",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/46.webp",
    "kind": "food",
    "dish": "크림 파스타와 먹물 리조또",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/47.webp",
    "kind": "food",
    "dish": "크림 파스타와 먹물 리조또",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/49.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/50.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/661051254",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "역삼동 강남대로106길, 신논현역 쪽. 폴레 상호 '어거스트 힐 강남점'과 같은 매장. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=qx6Vfny5KRuZ"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 출구·도보 5분은 다이닝코드에 실린 블로그 발췌 기준(강남역 11번 출구도 이용 가능하다고 함). 메뉴는 일부일 수 있음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-24",
  "slug": "24",
  "hub": "gangnam",
  "name": "심가네칼국수 강남역본점",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "soup",
   "noodle",
   "meat"
  ],
  "scenarioRole": "국물",
  "intro": "사골 국물 칼국수와 닭한마리, 수제 만두를 내는 강남역 칼국수집이에요. 저녁엔 닭한마리에 전을 곁들여 먹는 손님이 많아요.",
  "address": {
   "road": "서울특별시 강남구 강남대로78길 30 1층"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "2호선·신분당선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 확인한 출처 없음(다이닝코드·테이블링·트리플 읽기 실패).",
   "known": false
  },
  "phone": "02-557-7390",
  "naverPlaceId": "1571820138",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1571820138",
  "menu": [
   {
    "name": "[사골] 칼국수",
    "price": 10000,
    "priceText": "10,000원",
    "description": "사골 국물 칼국수",
    "isSignature": true,
    "photo": "24/photos/04.webp"
   },
   {
    "name": "[11호] 닭한마리",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": true
   },
   {
    "name": "[11호] 묵은지 닭한마리",
    "price": 37000,
    "priceText": "37,000원",
    "isSignature": false
   },
   {
    "name": "[11호] 닭볶음탕",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false,
    "photo": "24/photos/39.webp"
   },
   {
    "name": "[수제] 접시만두",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": true,
    "photo": "24/photos/11.webp"
   },
   {
    "name": "[수제] 만두국",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false,
    "photo": "24/photos/11.webp"
   },
   {
    "name": "[명품] 콩국수",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "24/photos/05.webp"
   },
   {
    "name": "[사골] 곰국밥",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "돈수육",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false,
    "photo": "24/photos/10.webp"
   },
   {
    "name": "김치전",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false,
    "photo": "24/photos/42.webp"
   },
   {
    "name": "부추전",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 15000,
   "max": 20000,
   "label": "1인 1.5~2만원"
  },
  "rating": 3.5,
  "ratingSource": "polle",
  "visitorReviewCount": 4,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "사골 국물이 진해요"
   },
   {
    "label": "닭한마리가 인기예요"
   },
   {
    "label": "수제 만두"
   },
   {
    "label": "김치전이 바삭해요"
   },
   {
    "label": "포장도 돼요"
   }
  ],
  "reviews": [
   {
    "text": "닭한마리의 닭이 신선하고 잡내가 없다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/02.webp"
   },
   {
    "text": "칼국수집이지만 닭한마리를 먹으러 오는 사람이 많다는 후기예요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/06.webp"
   },
   {
    "text": "김치전이 얇고 바삭하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/11.webp"
   },
   {
    "text": "닭한마리 가격에 비해 양이 적다는 아쉬움도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/23.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "폴레 '주차 가능' 표기, 유무료 미상",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "네이버 예약 연결",
    "포장 가능",
    "배달 가능"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "24/photos/04.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 711,
    "height": 710,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/01.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/02.webp",
    "kind": "food",
    "dish": "만두전골",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/03.webp",
    "kind": "food",
    "dish": "만둣국",
    "width": 1058,
    "height": 702,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/05.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/06.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 1080,
    "height": 854,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/08.webp",
    "kind": "food",
    "dish": "만두전골 한상",
    "width": 1080,
    "height": 775,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/10.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/11.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/18.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 798,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/21.webp",
    "kind": "food",
    "dish": "얼큰 수제비",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/23.webp",
    "kind": "food",
    "dish": "만두전골",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/25.webp",
    "kind": "food",
    "dish": "만두전골 한상",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/26.webp",
    "kind": "food",
    "dish": "얼큰 만두전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/27.webp",
    "kind": "food",
    "dish": "만두",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/28.webp",
    "kind": "food",
    "dish": "사골국",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/29.webp",
    "kind": "food",
    "dish": "사골국",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/30.webp",
    "kind": "food",
    "dish": "만둣국과 만두",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/31.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/32.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/33.webp",
    "kind": "food",
    "dish": "녹두전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/34.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/35.webp",
    "kind": "food",
    "dish": "만둣국",
    "width": 1079,
    "height": 1079,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/36.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/37.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/38.webp",
    "kind": "food",
    "dish": "얼큰 만두전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/39.webp",
    "kind": "food",
    "dish": "닭볶음탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/40.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/41.webp",
    "kind": "food",
    "dish": "만두전골",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/42.webp",
    "kind": "food",
    "dish": "김치",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/44.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/45.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/47.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/48.webp",
    "kind": "food",
    "dish": "김치",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/49.webp",
    "kind": "food",
    "dish": "얼큰 만두전골",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1571820138",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "강남구 역삼동 강남대로78길, 강남역 인근 본점. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/4Xtcys/%EC%8B%AC%EA%B0%80%EB%84%A4%20%EC%B9%BC%EA%B5%AD%EC%88%98",
    "https://114.co.kr/search/detail?comp_id=9121726&comp_tp_cd=GOV&godata_tp_cd=LOCALDATA&upjong_cd="
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 도로명은 폴레, '지상1층'은 114 검색 결과 제목(공공 인허가 데이터) 기준. 지번은 114에서 가려져 있어 미확인. 폴레 리뷰 4건뿐."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-25",
  "slug": "25",
  "hub": "gangnam",
  "name": "을밀대 강남점",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "noodle",
   "soup",
   "rawOptional"
  ],
  "scenarioRole": null,
  "intro": "마포 을밀대의 평양냉면을 강남역 근처에서 맛볼 수 있는 지점이에요. 냉면과 함께 녹두전, 한우수육을 곁들여 먹는 사람이 많아요.",
  "address": {
   "road": "서울특별시 강남구 테헤란로4길 46 쌍용플래티넘밸류 지하1층 B-147~149호",
   "jibun": "서울특별시 강남구 역삼동 826-37"
  },
  "coord": null,
  "station": {
   "name": "강남역",
   "line": "신분당선",
   "exit": "4번 출구",
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "21:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "다이닝코드 기준 매일 11:00~21:30, 라스트오더 21:00, 브레이크 표기 없음. 연중무휴는 블로그 발췌 기준.",
   "known": true
  },
  "phone": "02-552-1922",
  "naverPlaceId": "13455431",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/13455431",
  "menu": [
   {
    "name": "물냉면",
    "price": 16000,
    "priceText": "16,000원",
    "description": "평양식 물냉면",
    "isSignature": true
   },
   {
    "name": "비빔냉면",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false,
    "photo": "25/photos/03.webp"
   },
   {
    "name": "회냉면",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   },
   {
    "name": "녹두전",
    "price": 13500,
    "priceText": "13,500원",
    "isSignature": true,
    "photo": "25/photos/08.webp"
   },
   {
    "name": "한우수육 (소)",
    "price": 50000,
    "priceText": "50,000원",
    "isSignature": true
   },
   {
    "name": "수육 (대)",
    "price": 100000,
    "priceText": "100,000원",
    "isSignature": false
   },
   {
    "name": "한우양지탕",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   },
   {
    "name": "한우육개장",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   },
   {
    "name": "만둣국",
    "price": 14000,
    "priceText": "14,000원",
    "isSignature": false
   },
   {
    "name": "홍어무침",
    "price": 90000,
    "priceText": "90,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4,
  "ratingSource": "diningcode (60명 평가)",
  "visitorReviewCount": 60,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "평양냉면 입문"
   },
   {
    "label": "수육이 맛있어요"
   },
   {
    "label": "녹두전도 있어요"
   },
   {
    "label": "점심에 붐벼요"
   },
   {
    "label": "혼밥도 괜찮아요"
   }
  ],
  "reviews": [
   {
    "text": "육수와 면, 수육이 좋아 평양냉면 입문용으로 괜찮다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/03.webp"
   },
   {
    "text": "면이 일반 메밀면보다 쫄깃한 편이라는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/09.webp"
   },
   {
    "text": "냉면값이 비싸다는 의견이 꾸준히 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/13.webp"
   },
   {
    "text": "본점보다 육수가 덜 진하다는 비교도 있지만 가까워서 좋다는 반응이에요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "건물 지하주차장, 무료주차 태그 16건이나 주차비가 비싸다는 언급과 주차불가 태그도 있음",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "좌식석 태그",
    "개별룸 3건·대형룸 1건 태그",
    "현장 대기",
    "포장·배달(폴레)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "25/photos/06.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 418,
    "height": 626,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/10.webp",
    "kind": "exterior",
    "dish": null,
    "width": 945,
    "height": 582,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/02.webp",
    "kind": "food",
    "dish": "평양냉면 한상",
    "width": 740,
    "height": 525,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/03.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 600,
    "height": 900,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/05.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/07.webp",
    "kind": "food",
    "dish": "소고기 수육",
    "width": 627,
    "height": 417,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/08.webp",
    "kind": "food",
    "dish": "녹두전",
    "width": 418,
    "height": 626,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/09.webp",
    "kind": "food",
    "dish": "냉면 한상",
    "width": 418,
    "height": 626,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/11.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/12.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/13.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/18.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/19.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/20.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/21.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/22.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/23.webp",
    "kind": "food",
    "dish": "평양냉면과 녹두전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/24.webp",
    "kind": "food",
    "dish": "평양냉면과 비빔냉면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/25.webp",
    "kind": "food",
    "dish": "녹두전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/26.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/27.webp",
    "kind": "food",
    "dish": "평양냉면 한상",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/28.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/29.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/30.webp",
    "kind": "food",
    "dish": "소고기 수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13455431",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "역삼동 테헤란로4길 쌍용플래티넘밸류 지하, 강남역 인근. 같은 브랜드 역삼점(별도 매장)과 혼동 주의. 폐업 공지 없음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=XLwokv3dEb3E",
    "https://polle.com/place/1jGztV/%EC%9D%84%EB%B0%80%EB%8C%80"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 신분당선 4번 출구 도보 4분은 블로그 발췌 기준. 폴레 평점 3.7(평가 분포 합계 147, 리뷰 헤더 92로 불일치)도 있음. 폴레는 '수육 대'를 돼지 수육으로 풀이했으나 확인 안 됨. rawOptional은 회냉면(삭힌 생선회) 때문."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-01",
  "slug": "01",
  "hub": "gyodae",
  "name": "바다사랑생태찌개",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "soup",
   "seafood",
   "spicy",
   "drinks"
  ],
  "scenarioRole": "★ 둘 다 맞음: 익힌 해산물 + 국물 (민지 국물, 서연 해산물)",
  "intro": "교대역 10번 출구 가까이 법원 앞 골목의 생태찌개·해물 요리집이에요. 1인 찌개부터 해물탕·코다리조림 같은 나눠 먹는 메뉴까지 있고 안쪽에 룸이 있어요.",
  "address": {
   "road": "서울 서초구 법원로2길 15 길도빌딩 1층",
   "jibun": "서울 서초구 서초동 1713-4"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "10번 출구",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "10:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드와 블로그(2024-12) 모두 월~토 10:00~22:00, 일요일 휴무. 브레이크·라스트오더 표기 없음.",
   "known": true
  },
  "phone": "0507-1410-8373",
  "naverPlaceId": "31777825",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/31777825",
  "menu": [
   {
    "name": "생태찌개(1인)",
    "price": 20000,
    "priceText": "20,000원",
    "description": "칼칼한 생태찌개, 내장 추가 +10,000원",
    "isSignature": true,
    "photo": "01/photos/19.webp"
   },
   {
    "name": "생태지리(1인)",
    "price": 21000,
    "priceText": "21,000원",
    "description": "맑게 끓인 생태탕, 내장 추가 +10,000원",
    "isSignature": true,
    "photo": "01/photos/35.webp"
   },
   {
    "name": "전복해물탕+고추전",
    "price": 78000,
    "priceText": "78,000원",
    "description": "여럿이 나눠 먹는 해물탕",
    "isSignature": false
   },
   {
    "name": "코다리조림 中(2인)",
    "price": 43000,
    "priceText": "43,000원",
    "isSignature": true,
    "photo": "01/photos/29.webp"
   },
   {
    "name": "코다리조림 大(3~4인)",
    "price": 75000,
    "priceText": "75,000원",
    "isSignature": false,
    "photo": "01/photos/29.webp"
   },
   {
    "name": "해물찜+고추전",
    "price": 75000,
    "priceText": "75,000원",
    "isSignature": false
   },
   {
    "name": "동태찌개(1인)",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false
   },
   {
    "name": "굴 매생이탕(1인)",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": false
   },
   {
    "name": "꼬막전",
    "price": 26000,
    "priceText": "26,000원",
    "isSignature": false
   },
   {
    "name": "해물파전",
    "price": 26000,
    "priceText": "26,000원",
    "isSignature": false
   },
   {
    "name": "보리굴비 정식(1인)",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false
   },
   {
    "name": "멍게비빔밥",
    "price": 13000,
    "priceText": "13,000원",
    "description": "날 멍게가 올라간 비빔밥",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 3.4,
  "ratingSource": "polle",
  "visitorReviewCount": 2,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "국물이 칼칼해요"
   },
   {
    "label": "해장하기 좋아요"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "회식하기 좋아요"
   },
   {
    "label": "코다리조림 추천"
   }
  ],
  "reviews": [
   {
    "text": "생태찌개 국물이 시원하고 칼칼해 해장으로 찾는다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/08.webp"
   },
   {
    "text": "직장인 점심·회식 손님이 많은 곳이라는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/11.webp"
   },
   {
    "text": "코다리조림과 꼬막전이 술안주로 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/14.webp"
   },
   {
    "text": "법원 근처라 가격은 저렴하지 않다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/18.webp"
   },
   {
    "text": "생선 머리가 통째로 나와 처음엔 놀랐다는 후기도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/23.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레·다이닝코드 태그에 발렛파킹, 요금 미확인",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "발렛파킹",
    "예약가능(뽈레)",
    "룸 있음(블로그)",
    "회식 태그",
    "포장"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "01/photos/19.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 800,
    "height": 450,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 600,
    "height": 932,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 600,
    "height": 927,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 600,
    "height": 998,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 700,
    "height": 881,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/07.webp",
    "kind": "food",
    "dish": "산낙지",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/08.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/09.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/10.webp",
    "kind": "food",
    "dish": "보쌈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/11.webp",
    "kind": "food",
    "dish": "굴보쌈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/12.webp",
    "kind": "food",
    "dish": "오징어숙회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/13.webp",
    "kind": "food",
    "dish": "보쌈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/14.webp",
    "kind": "food",
    "dish": "해물전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/15.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/16.webp",
    "kind": "food",
    "dish": "묵무침",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/17.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/18.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/21.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/22.webp",
    "kind": "food",
    "dish": "물김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/23.webp",
    "kind": "food",
    "dish": "김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/24.webp",
    "kind": "food",
    "dish": "두부김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/25.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/26.webp",
    "kind": "food",
    "dish": "부추전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/27.webp",
    "kind": "food",
    "dish": "두부김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/28.webp",
    "kind": "food",
    "dish": "굴비구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/29.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/30.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/31.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/32.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/33.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/34.webp",
    "kind": "food",
    "dish": "알밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/35.webp",
    "kind": "food",
    "dish": "생태지리",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/36.webp",
    "kind": "food",
    "dish": "생태찌개",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/31777825",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "법원로2길 15 길도빌딩 1층(서초동 1713-4), 교대역 10번 출구 쪽.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=TiXuru5kHnWh",
    "https://polle.com/place/4qjgpO/%EB%B0%94%EB%8B%A4%EC%82%AC%EB%9E%91%20%EC%83%9D%ED%83%9C%EC%B0%8C%EA%B0%9C",
    "https://1noon.kr/entry/%EC%84%9C%EC%9A%B8-%EA%B5%90%EB%8C%80%EC%97%AD-10%EB%B2%88-%EC%B6%9C%EA%B5%AC-%EB%A7%9B%EC%A7%91-%ED%95%B4%EC%9E%A5%ED%95%98%EA%B8%B0-%EC%A2%8B%EC%9D%80-%EC%83%9D%ED%83%9C%ED%83%95%EC%B0%8C%EA%B0%9C-%EB%A7%9B%EC%A7%91"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 가격은 다이닝코드·뽈레(최신) 기준. 블로그(2024-12)는 생태찌개 18,000원 등 더 낮은 옛 가격. 뽈레 전화 02-592-8373도 있음. 도보 2분은 블로그 기준(다이닝코드 블로그 인용은 3분). 바다 세트(2~4인) 130,000~175,000원도 있음. 생굴 보쌈·멍게비빔밥 등 날것 메뉴가 일부 있으나 중심은 익힌 국물 요리."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-02",
  "slug": "02",
  "hub": "gyodae",
  "name": "배들어온집 교대본점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "raw",
   "seafood",
   "drinks"
  ],
  "scenarioRole": "★ 서연만 맞음: 회 위주 (민지 날것 X)",
  "intro": "교대역 14번 출구 근처 2층의 숙성회 전문 횟집이에요. 여러 생선을 섞은 모둠회와 멸치회무침이 대표이고, 룸이 있어 회식으로 많이 찾아요.",
  "address": {
   "road": "서울 서초구 반포대로28길 56-3 한라빌딩 2층",
   "jibun": "서울 서초구 서초동 1557-17"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "14번 출구",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "16:30",
     "close": "22:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "16:30",
     "close": "22:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "16:30",
     "close": "22:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "16:30",
     "close": "22:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "16:30",
     "close": "22:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "15:30",
     "close": "21:50",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드 표기: 월~금 16:30~22:50, 토 15:30~21:50, 일 휴무. 브레이크·라스트오더 표기 없음.",
   "known": true
  },
  "phone": "02-522-6669",
  "naverPlaceId": "37197958",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/37197958",
  "menu": [
   {
    "name": "모듬회(소)",
    "price": 65000,
    "priceText": "65,000원",
    "description": "숙성회 모둠",
    "isSignature": true
   },
   {
    "name": "모듬회(대)",
    "price": 85000,
    "priceText": "85,000원",
    "isSignature": true
   },
   {
    "name": "모듬회(특)",
    "price": 105000,
    "priceText": "105,000원",
    "isSignature": false
   },
   {
    "name": "모듬회(왕)",
    "price": 125000,
    "priceText": "125,000원",
    "isSignature": false
   },
   {
    "name": "기장멸치회무침",
    "price": 40000,
    "priceText": "40,000원",
    "description": "참나물과 무친 멸치회",
    "isSignature": true
   },
   {
    "name": "돌문어숙회",
    "price": 40000,
    "priceText": "40,000원",
    "description": "데친 문어",
    "isSignature": false
   },
   {
    "name": "왕새우구이",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "매운탕(소)",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false,
    "photo": "02/photos/21.webp"
   },
   {
    "name": "매운탕(중)",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false,
    "photo": "02/photos/21.webp"
   },
   {
    "name": "매운탕(대)",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false,
    "photo": "02/photos/21.webp"
   }
  ],
  "budget": {
   "min": 35000,
   "max": 45000,
   "label": "1인 3.5~4.5만원"
  },
  "rating": 3.8,
  "ratingSource": "polle",
  "visitorReviewCount": 6,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "숙성회가 맛있어요"
   },
   {
    "label": "모둠회 구성이 다양"
   },
   {
    "label": "기본 반찬이 좋아요"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "예약하고 가요"
   }
  ],
  "reviews": [
   {
    "text": "여러 어종을 섞은 숙성 모둠회가 좋다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/20.webp"
   },
   {
    "text": "멸치회무침과 가자미구이가 맛있었다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/25.webp"
   },
   {
    "text": "미역국·전 같은 기본 반찬이 알차다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/28.webp"
   },
   {
    "text": "매운탕은 맛있다는 평과 평범하다는 평이 갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/32.webp"
   },
   {
    "text": "양이 적은 편이라는 의견이 여러 번 나와요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/36.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레는 주차 가능, 다이닝코드 태그는 주차불가로 엇갈림",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸",
    "예약필수(다이닝코드 태그)",
    "포장",
    "회식 태그"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "02/photos/34.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/08.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1466,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1612,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 638,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 691,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 704,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1553,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 628,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1541,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/14.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/15.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/19.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/20.webp",
    "kind": "food",
    "dish": "해물매운탕",
    "width": 1080,
    "height": 704,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/21.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/22.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/25.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/26.webp",
    "kind": "food",
    "dish": "해물매운탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/27.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/28.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/29.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/30.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/31.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/32.webp",
    "kind": "food",
    "dish": "부추전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/33.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/35.webp",
    "kind": "food",
    "dish": "숙성회 상차림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/36.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/37.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/38.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1414,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/39.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/40.webp",
    "kind": "food",
    "dish": "숙성회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37197958",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "찾은 페이지는 모두 '배들어온집 교대점'(반포대로28길 56-3 한라빌딩 2층, 서초동 1557-17)으로 교대역 14번 출구 쪽. 다이닝코드에 실린 블로그들이 같은 주소를 본점으로 부르지만, 한 블로그는 다른 주소(서초중앙로22길 25, 02-522-9288)를 적어 '교대본점'과 같은 매장인지 확정 못 함.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=BcuyESqndIEA",
    "https://polle.com/place/3fPcm8/%EB%B0%B0%20%EB%93%A4%EC%96%B4%EC%98%A8%20%EC%A7%91",
    "https://www.juntoday.com/397"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 교대본점 여부 미확정(branchNote 참고). 다이닝코드 평점 4.2(3건)도 있음. 한 뽈레 리뷰는 가장 작은 모둠회가 5만원이었다고 적어 시점 차이 있음. 역 출구·도보 3분은 블로그 기준(서초역 2번 출구 5분이라는 언급도 있음)."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-03",
  "slug": "03",
  "hub": "gyodae",
  "name": "영덕집",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "seafood",
   "rawOptional",
   "drinks"
  ],
  "scenarioRole": "★ 해산물인데 날것 없이도 먹을 수 있는 곳",
  "intro": "교대역 근처 법원 앞 건물 지하에 있는 오래된 해산물 정식집이에요. 저녁 코스를 시키면 과메기·대게·장어·생선구이 등이 줄줄이 나와요.",
  "address": {
   "road": "서울 서초구 법원로2길 7-4 동용빌딩 지하2층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함(다이닝코드 페이지 본문이 비어 옴).",
   "known": false
  },
  "phone": "02-594-9944",
  "naverPlaceId": "13574827",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/13574827",
  "menu": [
   {
    "name": "영덕정식(저녁, 1인)",
    "price": 38000,
    "priceText": "38,000원",
    "description": "과메기·세꼬시·대게찜·장어구이 등이 차례로 나오는 코스",
    "isSignature": true
   },
   {
    "name": "갈치조림",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": true
   },
   {
    "name": "고등어조림(점심)",
    "price": 14000,
    "priceText": "14,000원",
    "isSignature": false,
    "photo": "03/photos/06.webp"
   },
   {
    "name": "고등어구이",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "03/photos/15.webp"
   },
   {
    "name": "장어정식",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "붕장어구이",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "포항과메기 중",
    "price": 30000,
    "priceText": "30,000원",
    "description": "반건조 꽁치",
    "isSignature": false
   },
   {
    "name": "가자미세꼬시 중",
    "price": 40000,
    "priceText": "40,000원",
    "description": "뼈째 썬 가자미회",
    "isSignature": false
   },
   {
    "name": "영덕물회",
    "price": 18000,
    "priceText": "18,000원",
    "description": "날 생선이 들어간 물회",
    "isSignature": false
   },
   {
    "name": "회덮밥",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 35000,
   "max": 45000,
   "label": "1인 3.5~4.5만원"
  },
  "rating": 3.8,
  "ratingSource": "polle",
  "visitorReviewCount": 2,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "코스로 푸짐해요"
   },
   {
    "label": "가성비 좋아요"
   },
   {
    "label": "생선조림이 맛있어요"
   },
   {
    "label": "회식·모임에 좋아요"
   },
   {
    "label": "룸이 있어요"
   }
  ],
  "reviews": [
   {
    "text": "코스 하나로 여러 해산물을 맛볼 수 있어 가격 대비 만족스럽다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/04.webp"
   },
   {
    "text": "재료가 신선하고 양이 넉넉하다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/08.webp"
   },
   {
    "text": "갈치조림 같은 조림 요리가 맛있다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/11.webp"
   },
   {
    "text": "회식이나 단체 모임 장소로 잘 맞는다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/16.webp"
   },
   {
    "text": "오래 자리를 지킨 동네 터줏대감 같은 곳이라는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/03.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "배달(뽈레)",
    "룸 있음·홀은 좌식으로 바뀌었다는 리뷰(worldorgs)",
    "단체 모임 언급"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "03/photos/15.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1600,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/03.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 720,
    "height": 1600,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/04.webp",
    "kind": "food",
    "dish": "대게다리",
    "width": 720,
    "height": 1600,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/06.webp",
    "kind": "food",
    "dish": "고등어조림",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/07.webp",
    "kind": "food",
    "dish": "고등어조림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/08.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/09.webp",
    "kind": "food",
    "dish": "부추전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/10.webp",
    "kind": "food",
    "dish": "게딱지볶음밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/11.webp",
    "kind": "food",
    "dish": "고등어조림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/12.webp",
    "kind": "food",
    "dish": "오징어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/13.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/16.webp",
    "kind": "food",
    "dish": "고등어조림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/17.webp",
    "kind": "food",
    "dish": "고등어조림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/13574827",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "교대역 쪽 '영덕집'은 법원로2길 7-4 동용빌딩 지하(서초동)로 확인. 다만 출처들은 생선조림·과메기·대게·물회 위주의 해산물 정식집으로 소개하고 조개구이 메뉴는 확인되지 않아, 검색어(교대역 조개구이)로 고른 곳과 같은지 확인 필요. 강남대로43길 8-3의 다른 '영덕집'은 뽈레에 폐점 표시.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/3Xdg07/%EC%98%81%EB%8D%95%EC%A7%91",
    "https://polle.com/moya95/posts/1097",
    "https://kr.worldorgs.com/%EB%AA%A9%EB%A1%9D/%EC%84%9C%EC%B4%88%EA%B5%AC/%EB%8B%AD%EA%B3%A0%EA%B8%B0-%EC%9A%94%EB%A6%AC-%EC%A0%84%EB%AC%B8%EC%8B%9D%EB%8B%B9/%EC%98%81%EB%8D%95%EC%A7%91",
    "https://polle.com/p/2dX0S7"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 조개구이 메뉴 미확인(branchNote). 다이닝코드 제목은 '교대역 생선조림, 고등어조림 맛집'. worldorgs는 4.2점/리뷰 100개라고 표시하지만 출처 성격이 불분명해 rating에는 뽈레 값 사용. 코스 1인 가격은 리뷰마다 30,000~38,000원으로 달라 메뉴판(뽈레) 38,000원 사용. 세꼬시·물회 등 날것과 조림·구이 등 익힌 메뉴가 섞여 rawOptional. 대게찜은 시가로 가격 미표기."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-04",
  "slug": "04",
  "hub": "gyodae",
  "name": "신사골감자탕 교대점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup",
   "meat",
   "spicy"
  ],
  "scenarioRole": "★ 민지만 맞음: 국물",
  "intro": "교대역 근처 사임당로 1층에 있는 감자탕·뼈해장국 프랜차이즈 매장이에요. 주중에는 24시간 문을 열어 늦은 시간 해장하기 좋아요.",
  "address": {
   "road": "서울 서초구 사임당로 33 1층 1호"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "09:00",
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "00:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "브랜드 공식 매장 목록 기준: 월 09:00 오픈(일요일 22:00 마감 뒤 쉼), 화~토 24시간, 일 22:00 마감. 월요일 마감은 따로 표기되지 않아 비움.",
   "known": true
  },
  "phone": "02-583-4242",
  "naverPlaceId": "1227562809",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1227562809",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "감자탕 전문"
   },
   {
    "label": "뼈해장국"
   },
   {
    "label": "24시간 영업"
   },
   {
    "label": "늦게까지 열어요"
   },
   {
    "label": "국물 요리"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "거의 24시간 영업"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "04/photos/04.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/05.webp",
    "kind": "food",
    "dish": "뼈찜",
    "width": 1080,
    "height": 716,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/06.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 717,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/07.webp",
    "kind": "food",
    "dish": "해장국",
    "width": 1080,
    "height": 718,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/08.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/09.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/10.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/11.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/12.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/13.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/14.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/15.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/16.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/17.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/18.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/19.webp",
    "kind": "food",
    "dish": "등뼈찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/20.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/21.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/22.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/23.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/24.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/26.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/27.webp",
    "kind": "food",
    "dish": "뼈찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/28.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1227562809",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "신사골감자탕 공식 매장 목록의 교대점: 사임당로 33 1층 1호(서초동, 교대역 쪽).",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://sinsagol.com/stores",
    "https://www.diningcode.com/profile.php?rid=unVZq8RlpBPG"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 교대점 페이지는 두 번 시도했지만 본문이 비어 옴. 교대점 메뉴·가격·평점·리뷰를 담은 접근 가능한 출처를 찾지 못해 menu·budget·reviewSummaries 비움(다른 지점 가격은 쓰지 않음; 공식 사이트에는 은행점 뼈해장국 8,500원만 있었음). spicy 태그는 감자탕 일반 특성 기준이라 필요하면 빼도 됨."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-05",
  "slug": "05",
  "hub": "gyodae",
  "name": "유성옥 돼지국밥 서초본점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup",
   "meat",
   "noodle"
  ],
  "scenarioRole": null,
  "intro": "교대역 6번 출구 가까이 건물 1층의 돼지국밥집이에요. 살코기 위주의 맑은 국밥이 대표이고, 저녁엔 수육이나 쟁반 메뉴로 모임도 해요.",
  "address": {
   "road": "서울 서초구 서초대로51길 14 104호",
   "jibun": "서울 서초구 서초동 1695-5"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "6번 출구",
   "meters": 137,
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": "21:25",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드 표기 월~토 11:00~22:00, 라스트오더 21:25, 일요일 휴무. 브레이크타임 15:00~17:00은 블로그 기준.",
   "known": true
  },
  "phone": "0507-1373-8325",
  "naverPlaceId": "1257140055",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1257140055",
  "menu": [
   {
    "name": "돼지국밥",
    "price": 11000,
    "priceText": "11,000원",
    "description": "살코기를 쓴 맑은 국밥",
    "isSignature": true,
    "photo": "05/photos/02.webp"
   },
   {
    "name": "항정국밥",
    "price": 13000,
    "priceText": "13,000원",
    "description": "항정살을 올린 국밥",
    "isSignature": true
   },
   {
    "name": "내장국밥",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false
   },
   {
    "name": "수육 반접시",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false,
    "photo": "05/photos/04.webp"
   },
   {
    "name": "수육 한접시",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": true,
    "photo": "05/photos/04.webp"
   },
   {
    "name": "돈복쟁반",
    "price": 50000,
    "priceText": "50,000원",
    "description": "여럿이 나눠 먹는 쟁반 메뉴",
    "isSignature": false
   },
   {
    "name": "돼지불고기와 참나물무침",
    "price": 23000,
    "priceText": "23,000원",
    "isSignature": false,
    "photo": "05/photos/35.webp"
   },
   {
    "name": "평양냉면",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "05/photos/37.webp"
   },
   {
    "name": "비빔냉면",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "05/photos/37.webp"
   },
   {
    "name": "도토리묵 무침",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "일품명란젓",
    "price": 4000,
    "priceText": "4,000원",
    "description": "국밥에 곁들이는 명란",
    "isSignature": false,
    "photo": "05/photos/05.webp"
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 5,
  "ratingSource": "diningcode",
  "visitorReviewCount": 4,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "국물이 맑고 깔끔해요"
   },
   {
    "label": "살코기 국밥"
   },
   {
    "label": "수육이 맛있어요"
   },
   {
    "label": "점심엔 대기 있어요"
   },
   {
    "label": "무료 주차"
   }
  ],
  "reviews": [
   {
    "text": "국물이 맑고 담백해 부담 없다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/02.webp"
   },
   {
    "text": "기름진 수육 대신 살코기를 써서 깔끔하다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/05.webp"
   },
   {
    "text": "간이 세지 않아 취향대로 맞춰 먹기 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/08.webp"
   },
   {
    "text": "명란젓을 곁들이면 잘 어울린다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/13.webp"
   },
   {
    "text": "진하고 묵직한 국밥을 기대하면 가볍게 느낄 수 있다는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "05/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "건물 내 무료(블로그 기준 2시간)",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "무료주차",
    "회식·단체모임 태그",
    "배달"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "05/photos/11.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/01.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/02.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/03.webp",
    "kind": "food",
    "dish": "수육 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/04.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/05.webp",
    "kind": "food",
    "dish": "명란",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/06.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/07.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1023,
    "height": 1023,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/08.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/09.webp",
    "kind": "food",
    "dish": "소주",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/12.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/13.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/14.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/15.webp",
    "kind": "food",
    "dish": "수육 한상",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/16.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/17.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/18.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/19.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/20.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/22.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/23.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/24.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/25.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/26.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/27.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/28.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/29.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/30.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/31.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/33.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/34.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/35.webp",
    "kind": "food",
    "dish": "불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/36.webp",
    "kind": "food",
    "dish": "수육전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/37.webp",
    "kind": "food",
    "dish": "냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/38.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/39.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/40.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/41.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/42.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/43.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/44.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/45.webp",
    "kind": "food",
    "dish": "공기밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/46.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/47.webp",
    "kind": "food",
    "dish": "수육국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/49.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/50.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1257140055",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초대로51길 14 104호(서초동 1695-5), 교대역 6번 출구 쪽.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=qht6Q9fqPxjU",
    "https://1noon.kr/entry/%EC%84%9C%EC%9A%B8-%EA%B5%90%EB%8C%80%EB%A7%9B%EC%A7%91-%EC%9C%A0%EC%84%B1%EC%98%A5-%EB%8F%BC%EC%A7%80%EA%B5%AD%EB%B0%A5-%EC%A7%80%ED%95%98%EC%B2%A0-6%EB%B2%88%EC%B6%9C%EA%B5%AC-%EC%A0%90%EC%8B%AC%EB%A9%94%EB%89%B4"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 가격은 다이닝코드(2026-09 저장본) 기준; 블로그(2024-11)는 돼지국밥 10,000원 등 옛 가격. 역 출구는 다이닝코드 인용 블로그마다 6/7번으로 다르며 1noon은 6번 출구 137m. 평가 4건뿐이라 5.0점은 표본이 작음. 예산은 수육·쟁반 + 국밥 기준 3인 추정."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-06",
  "slug": "06",
  "hub": "gyodae",
  "name": "일식대서양 서초교대점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "raw",
   "seafood",
   "soup"
  ],
  "scenarioRole": "★ 둘 다 맞음 후보: 생선 매운탕",
  "intro": "교대역과 서초역 사이에 있는 룸 위주의 일식당으로, 점심 정식부터 저녁 코스까지 회와 일식 요리를 냅니다. 조용한 개별룸이 많아 접대나 가족 모임 자리로 자주 찾습니다.",
  "address": {
   "road": "서울 서초구 법원로1길 7 1층, 2층",
   "jibun": "서울 서초구 서초동 1717-1"
  },
  "coord": null,
  "station": {
   "name": "서초역",
   "line": "2호선",
   "exit": "8번 출구",
   "meters": 238,
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": null,
     "breakTime": "15:00-17:20",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "19:00",
     "breakTime": "15:00-17:20",
     "closed": false
    }
   ],
   "note": "다이닝코드 날짜별 표기 기준(평일 11:30-22:00, 주말 11:30-21:00). 한 주에 월요일이 21:00으로 표기된 날이 있었는데 공휴일 영향으로 보여 평일 시간으로 둠. 라스트오더 20:00은 다이닝코드 표기 그대로이며 마감과 차이가 커 확인 필요. 소개 글 한 곳은 주말 11:00 오픈으로 적어 서로 다름.",
   "known": true
  },
  "phone": "02-533-4123",
  "naverPlaceId": "1502328947",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1502328947",
  "menu": [
   {
    "name": "사모님 정식",
    "price": 29000,
    "priceText": "29,000원",
    "description": "점심 정식. 회·초밥·튀김·구이에 식사(서더리탕 등)가 함께 나옴",
    "isSignature": true
   },
   {
    "name": "모듬회 정식",
    "price": 39000,
    "priceText": "39,000원",
    "description": "점심 정식",
    "isSignature": false,
    "photo": "06/photos/21.webp"
   },
   {
    "name": "특 정식",
    "price": 59000,
    "priceText": "59,000원",
    "description": "점심 정식",
    "isSignature": false
   },
   {
    "name": "회 정식 코스",
    "price": 69000,
    "priceText": "69,000원",
    "description": "점심·저녁 같은 가격",
    "isSignature": false,
    "photo": "06/photos/21.webp"
   },
   {
    "name": "인도양 코스",
    "price": 100000,
    "priceText": "100,000원",
    "isSignature": false
   },
   {
    "name": "대서양 코스",
    "price": 130000,
    "priceText": "130,000원",
    "description": "가게 이름을 건 대표 코스",
    "isSignature": true
   },
   {
    "name": "셰프 VIP 코스",
    "price": 170000,
    "priceText": "170,000원",
    "isSignature": false
   },
   {
    "name": "모듬사시미",
    "price": 100000,
    "priceText": "100,000원",
    "isSignature": false
   },
   {
    "name": "참치사시미",
    "price": 130000,
    "priceText": "130,000원",
    "isSignature": false
   },
   {
    "name": "모듬 튀김",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "회무침",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false,
    "photo": "06/photos/21.webp"
   },
   {
    "name": "전복죽",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 69000,
   "max": 130000,
   "label": "1인 7~13만원"
  },
  "rating": 4,
  "ratingSource": "diningcode(방문자 리뷰 평균, 3건)",
  "visitorReviewCount": 3,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "룸이 프라이빗해요"
   },
   {
    "label": "회가 신선해요"
   },
   {
    "label": "점심 정식 가성비"
   },
   {
    "label": "주차가 편해요"
   },
   {
    "label": "접대하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "점심 정식이 구성에 비해 가격이 괜찮다는 평이 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/02.webp"
   },
   {
    "text": "두 명이 가도 룸을 쓸 수 있어 조용히 대화하기 좋다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/06.webp"
   },
   {
    "text": "회가 깔끔하고 튀김류, 특히 생선 튀김 반응이 좋습니다.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/10.webp"
   },
   {
    "text": "직원 응대가 친절하다는 이야기가 이어집니다.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/13.webp"
   },
   {
    "text": "상견례나 접대처럼 격식 있는 자리에 맞는 분위기라는 평입니다.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/21.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "다이닝코드 '무료주차'·발렛 태그, 소개 글에 전용 주차장 언급",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸(2~8인, 10인 이상 대형룸 언급)",
    "예약 필수 태그",
    "무료주차",
    "발렛파킹"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "06/photos/34.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 766,
    "height": 766,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 512,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/01.webp",
    "kind": "food",
    "dish": "모둠회 상차림",
    "width": 1080,
    "height": 820,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/02.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 717,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/04.webp",
    "kind": "food",
    "dish": "해산물 모둠",
    "width": 1080,
    "height": 822,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/05.webp",
    "kind": "food",
    "dish": "생선조림",
    "width": 1080,
    "height": 1073,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/06.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/07.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/09.webp",
    "kind": "food",
    "dish": "초밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/10.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/11.webp",
    "kind": "food",
    "dish": "기본 상차림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/12.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/13.webp",
    "kind": "food",
    "dish": "간장새우",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/14.webp",
    "kind": "food",
    "dish": "알밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/15.webp",
    "kind": "food",
    "dish": "지리국",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/17.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 512,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 512,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 512,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/21.webp",
    "kind": "food",
    "dish": "회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/22.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/23.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/24.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/25.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/26.webp",
    "kind": "food",
    "dish": "모둠회 상차림",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/27.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/28.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/29.webp",
    "kind": "food",
    "dish": "회",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/30.webp",
    "kind": "food",
    "dish": "생선조림",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/31.webp",
    "kind": "food",
    "dish": "회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/32.webp",
    "kind": "food",
    "dish": "참치회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/33.webp",
    "kind": "food",
    "dish": "초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/35.webp",
    "kind": "food",
    "dish": "회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/36.webp",
    "kind": "food",
    "dish": "해산물 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/37.webp",
    "kind": "food",
    "dish": "회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/38.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/39.webp",
    "kind": "food",
    "dish": "회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/40.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/41.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1502328947",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 주소(법원로1길 7, 서초동 1717-1)가 교대역~서초역 사이로 허브와 일치. 지점명 '서초교대점'은 후기 글 기준.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=wXIHO738Fhtb",
    "https://www.ricedamso.co.kr/%EA%B5%90%EB%8C%80%EC%97%AD-%EC%9D%BC%EC%8B%9D%EB%8B%B9-%EC%B6%94%EC%B2%9C-%EC%9D%BC%EC%8B%9D%EB%8C%80%EC%84%9C%EC%96%91/"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 찾은 메뉴판에 단품 '매운탕'은 없음. 정식에 서더리탕이 식사로 따라 나오는 정도라 soup 태그는 약함. 매운탕을 핵심으로 쓰려면 매장 확인 필요. 다이닝코드 페이지는 2026-10 저장본. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-07",
  "slug": "07",
  "hub": "gyodae",
  "name": "서라벌한정식 서초 본점",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "meat",
   "seafood",
   "rawOptional",
   "soup"
  ],
  "scenarioRole": null,
  "intro": "서초역 법조타운 지하에 있는 큰 규모의 한정식집으로, 계절 죽부터 회·구이·찌개까지 차례로 나오는 코스 상차림을 냅니다. 단독룸이 있어 상견례나 가족 모임 장소로 알려져 있습니다.",
  "address": {
   "road": "서울 서초구 법원로3길 6-9 법조빌딩 지하1층",
   "jibun": "서울 서초구 서초동 1706-3"
  },
  "coord": null,
  "station": {
   "name": "서초역",
   "line": "2호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "매주 월요일",
   "note": "공식 사이트(seorabol.kr) 표기. 브레이크타임·라스트오더는 찾은 출처에 없음. 월요일 휴무는 공식 사이트 한 곳만 확인돼 확인 필요.",
   "known": true
  },
  "phone": "02-599-5288",
  "naverPlaceId": "37765648",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/37765648",
  "menu": [
   {
    "name": "평일점심특선",
    "price": 29000,
    "priceText": "29,000원",
    "description": "평일 점심용 한정식 상차림",
    "isSignature": false
   },
   {
    "name": "진(眞)정식",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "서라벌(徐羅伐)정식",
    "price": 49000,
    "priceText": "49,000원",
    "description": "회·잡채·숯불구이·전복구이 등이 차례로 나오는 기본 코스",
    "isSignature": true
   },
   {
    "name": "일품(一品)정식",
    "price": 59000,
    "priceText": "59,000원",
    "isSignature": true
   },
   {
    "name": "명품(名品)정식",
    "price": 85000,
    "priceText": "85,000원",
    "isSignature": false
   },
   {
    "name": "수라상(水剌床)정식",
    "price": 150000,
    "priceText": "150,000원",
    "description": "가장 높은 단계의 상차림",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 45000,
   "max": 59000,
   "label": "1인 4.5~6만원"
  },
  "rating": 3.1,
  "ratingSource": "polle",
  "visitorReviewCount": 1,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "코스로 차려 나와요"
   },
   {
    "label": "단독룸 있어요"
   },
   {
    "label": "상견례하기 좋아요"
   },
   {
    "label": "발렛 주차돼요"
   },
   {
    "label": "가족 모임에 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "가족 모임이나 상견례처럼 격식 있는 자리로 찾는다는 후기가 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/22.webp"
   },
   {
    "text": "차를 가져가면 진입과 주차가 번거로워 발렛을 쓰는 편이 낫다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/29.webp"
   },
   {
    "text": "서초역에서 가까워 대중교통으로 가기를 권하는 의견이 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "발렛파킹 가능(뽈레 태그). 자가 주차는 어렵다는 후기",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "발렛파킹",
    "예약 가능(전화)",
    "유아의자",
    "단독룸(공식 사이트)",
    "매장 430평"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "07/photos/20.webp",
    "kind": "food",
    "dish": "한정식 상차림",
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/14.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/15.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/18.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/21.webp",
    "kind": "food",
    "dish": "공기밥과 찌개",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/22.webp",
    "kind": "food",
    "dish": "한정식 코스",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/23.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/24.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/25.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/26.webp",
    "kind": "exterior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/27.webp",
    "kind": "food",
    "dish": "갈비 전복 철판구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/28.webp",
    "kind": "food",
    "dish": "회와 잡채",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/29.webp",
    "kind": "food",
    "dish": "송이버섯 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/30.webp",
    "kind": "food",
    "dish": "갈비 전복 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/34.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/35.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/36.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/37.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/38.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/39.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/40.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/41.webp",
    "kind": "food",
    "dish": "갈비 전복 철판구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37765648",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "공식 사이트·뽈레 주소(법원로3길 6-9, 서초동 1706-3)가 서초역 법조타운 쪽으로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://seorabol.kr/39",
    "https://seorabol.kr/37",
    "https://polle.com/place/3NvGZY/%EC%84%9C%EB%9D%BC%EB%B2%8C%20%ED%95%9C%EC%A0%95%EC%8B%9D"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드·테이블링·메뉴판·식신 페이지는 열리지 않음. 리뷰 근거가 뽈레 1건뿐이라 reviewSummaries는 3개만 둠(대표성 낮음). 1인 예산은 저녁에 서라벌~일품정식 기준."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-08",
  "slug": "08",
  "hub": "gyodae",
  "name": "감골연탄집 서초교대점",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "meat",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "1990년대 분위기를 살린 연탄구이 프랜차이즈의 교대 지점으로, 고추장 불고기와 삼겹살 같은 돼지고기를 연탄불에 구워 냅니다. 볶음밥·비빔면 같은 곁들임 식사도 있습니다.",
  "address": {},
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "6번 출구",
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "16:30",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "16:30",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "16:30",
     "close": "22:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "교대역 고깃집 순위 사이트(xn--299ayyj02d.com) 한 곳의 표기. 브레이크타임·라스트오더·휴무 정보 없음. 금요일 점심 미영업 표기는 확인 필요.",
   "known": true
  },
  "phone": "0507-1323-1955",
  "naverPlaceId": "2056696617",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2056696617",
  "menu": [
   {
    "name": "고추장 연탄불고기",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "연탄불에 굽는 고추장 양념 돼지고기",
    "isSignature": true,
    "photo": "08/photos/12.webp"
   },
   {
    "name": "연탄 왕소금삼겹",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "굵은 소금으로 굽는 삼겹살",
    "isSignature": true
   },
   {
    "name": "줄줄이 특목살",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "08/photos/10.webp"
   },
   {
    "name": "설화 꼬들살",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "깍둑 연탄볶음밥",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "08/photos/13.webp"
   },
   {
    "name": "해장 순두부찌개",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "08/photos/23.webp"
   },
   {
    "name": "납작비빔면",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "08/photos/14.webp"
   },
   {
    "name": "양념 꼼장어",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "일반소주",
    "price": 3900,
    "priceText": "3,900원",
    "isSignature": false
   },
   {
    "name": "한라산",
    "price": 4900,
    "priceText": "4,900원",
    "isSignature": false
   }
  ],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "연탄불에 구워요"
   },
   {
    "label": "레트로 분위기예요"
   },
   {
    "label": "고추장 불고기가 대표"
   },
   {
    "label": "소주 가격 저렴해요"
   },
   {
    "label": "저녁 위주로 열어요"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "08/photos/13.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1920,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/09.webp",
    "kind": "food",
    "dish": "생삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/10.webp",
    "kind": "food",
    "dish": "목살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/11.webp",
    "kind": "food",
    "dish": "생고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/12.webp",
    "kind": "food",
    "dish": "고추장 연탄불고기",
    "width": 1077,
    "height": 1077,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/14.webp",
    "kind": "food",
    "dish": "비빔면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/21.webp",
    "kind": "food",
    "dish": "삼겹살 김치 구이",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/22.webp",
    "kind": "food",
    "dish": "고추장 불고기",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/23.webp",
    "kind": "food",
    "dish": "찌개",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/24.webp",
    "kind": "food",
    "dish": "연탄 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/25.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/26.webp",
    "kind": "food",
    "dish": "찌개",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/27.webp",
    "kind": "food",
    "dish": "고추장 불고기 구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/28.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/30.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/31.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 834,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/32.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/33.webp",
    "kind": "food",
    "dish": "생삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/34.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/35.webp",
    "kind": "food",
    "dish": "생굴",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/36.webp",
    "kind": "food",
    "dish": "열빙어 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/37.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/38.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/39.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/40.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/41.webp",
    "kind": "food",
    "dish": "생고기",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/42.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/43.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/44.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/45.webp",
    "kind": "food",
    "dish": "생고기 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/46.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/47.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/49.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/50.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2056696617",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "지점명이 '서초교대점'이고 교대역 6번 출구 도보 4분이라는 목록 정보가 있어 허브와 맞는 것으로 봄. 다만 주소는 찾은 출처에서 확인하지 못함.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://xn--299ayyj02d.com/en/seoul-nat-l-univ-of-education-station-korean-bbq",
    "https://www.xn--439a1py41drrdeyk.com/web/index.html",
    "https://www.make2t.kr/2026/10/table-tales-kalbibim-yeontan-restaurants.html"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 이 지점 전용 페이지(감골연탄집 서초교대점 목록)는 열리지 않았고 다이닝코드·뽈레·식신에서 이 지점을 찾지 못해 주소·메뉴 가격·리뷰가 비어 있음. 메뉴 이름은 브랜드 사이트 기준이며 지점별로 다를 수 있음. 참고로 선유도역점 가격은 고기류 14,900~17,900원, 식사류 6,900원(2026-10 글)이지만 이 지점 가격으로 쓰지 않음. 순위 사이트에 평점 4.83·리뷰 1,086/블로그 211이 있으나 지도 플랫폼 수치를 옮긴 것으로 보여 쓰지 않음. 리뷰 근거가 없어 reviewSummaries는 비움. [2차 조사 2026-12-15] 지점 목록 페이지(감골연탄집 서초교대점)·superchart 소개 페이지 모두 열리지 않음. 브랜드 사이트에 매장찾기·가격 텍스트 없음(본사 1899-1029). 주소·가격 미확보 그대로."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-09",
  "slug": "09",
  "hub": "gyodae",
  "name": "다선칼국수 교대직영점",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "noodle",
   "soup",
   "meat",
   "seafood",
   "spicy",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "교대역 근처 주택을 고친 2층 건물에서 해물 칼국수와 보쌈, 낙지 요리를 내는 곳입니다. 점심 칼국수부터 저녁 술자리 한상 세트까지 폭넓게 찾습니다.",
  "address": {
   "road": "서울 서초구 반포대로26길 69 1~2층",
   "jibun": "서울 서초구 서초동 1570-9"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "14번 출구",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "23:00",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴(후기 기준)",
   "note": "다이닝코드 표기. 화요일은 표에서 빠져 있어 다른 평일과 같게 둠. 브레이크타임 없음·연중무휴는 다이닝코드에 실린 후기 기준. 도보 시간은 후기에 3~5분으로 나뉨.",
   "known": true
  },
  "phone": "0507-1430-5623",
  "naverPlaceId": "1948606357",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1948606357",
  "menu": [
   {
    "name": "참다선칼국수",
    "price": 10000,
    "priceText": "10,000원",
    "description": "해물이 넉넉히 들어간 기본 칼국수",
    "isSignature": true,
    "photo": "09/photos/22.webp"
   },
   {
    "name": "칼낙지(2인부터)",
    "price": 16000,
    "priceText": "16,000원",
    "description": "낙지가 들어간 칼국수, 판매 1위 표시",
    "isSignature": true
   },
   {
    "name": "보쌈칼국수정식",
    "price": 15000,
    "priceText": "15,000원",
    "description": "보쌈과 칼국수를 함께",
    "isSignature": false,
    "photo": "09/photos/22.webp"
   },
   {
    "name": "굴보쌈(소)",
    "price": 35000,
    "priceText": "35,000원",
    "description": "대 65,000원",
    "isSignature": true
   },
   {
    "name": "모듬전",
    "price": 27000,
    "priceText": "27,000원",
    "description": "육전·새우·호박",
    "isSignature": false,
    "photo": "09/photos/08.webp"
   },
   {
    "name": "땡초바지락탕",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "연포탕",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "불낙지볶음",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "소라숙회",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": false,
    "photo": "09/photos/23.webp"
   },
   {
    "name": "만두",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false,
    "photo": "09/photos/16.webp"
   },
   {
    "name": "소주한상세트",
    "price": 73000,
    "priceText": "73,000원",
    "description": "판매 2위 표시",
    "isSignature": false
   },
   {
    "name": "막걸리한상세트",
    "price": 69000,
    "priceText": "69,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 35000,
   "label": "1인 2~3만원"
  },
  "rating": 4.3,
  "ratingSource": "diningcode(평가 10건 평균, 점수 74점)",
  "visitorReviewCount": 10,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "양이 넉넉해요"
   },
   {
    "label": "보리밥이 기본으로 나와요"
   },
   {
    "label": "칼낙지가 인기"
   },
   {
    "label": "모임 자리 있어요"
   },
   {
    "label": "직원이 친절해요"
   }
  ],
  "reviews": [
   {
    "text": "자리에 앉으면 보리밥과 무생채가 먼저 나와 반응이 좋습니다.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/04.webp"
   },
   {
    "text": "칼국수 양이 많고 해물이 넉넉하다는 평이 자주 나옵니다.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/07.webp"
   },
   {
    "text": "보쌈과 곁들이는 반찬 구성이 괜찮고 만두가 큼직하다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/10.webp"
   },
   {
    "text": "1~2층에 자리가 나뉘어 있어 저녁 회식이나 모임에 쓰기 좋다는 의견입니다.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/13.webp"
   },
   {
    "text": "붐비는 시간에는 기다려야 할 때가 있다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "다이닝코드·뽈레 '주차불가'. 가게 앞 공간이 있다는 후기도 있어 서로 다름",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸",
    "대형룸",
    "테라스 좌석",
    "1~2층 좌석",
    "예약 가능",
    "포장",
    "배달",
    "셀프바"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "09/photos/02.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/03.webp",
    "kind": "food",
    "dish": "칼국수 상차림",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/04.webp",
    "kind": "food",
    "dish": "해물 모둠 숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/05.webp",
    "kind": "food",
    "dish": "골뱅이 숙회",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/06.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/07.webp",
    "kind": "food",
    "dish": "호박전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/08.webp",
    "kind": "food",
    "dish": "전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/09.webp",
    "kind": "food",
    "dish": "새우전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/10.webp",
    "kind": "food",
    "dish": "전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/11.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/12.webp",
    "kind": "food",
    "dish": "모둠 숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/13.webp",
    "kind": "food",
    "dish": "전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/14.webp",
    "kind": "food",
    "dish": "골뱅이 숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/15.webp",
    "kind": "food",
    "dish": "문어 숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/16.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/17.webp",
    "kind": "food",
    "dish": "화채",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/18.webp",
    "kind": "food",
    "dish": "새우전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/19.webp",
    "kind": "food",
    "dish": "호박전",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/20.webp",
    "kind": "food",
    "dish": "해물 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/21.webp",
    "kind": "food",
    "dish": "전",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/22.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/23.webp",
    "kind": "food",
    "dish": "숙회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/24.webp",
    "kind": "food",
    "dish": "전",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/25.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/27.webp",
    "kind": "food",
    "dish": "수육",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/29.webp",
    "kind": "food",
    "dish": "수육",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/30.webp",
    "kind": "food",
    "dish": "얼큰 해물칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/31.webp",
    "kind": "food",
    "dish": "얼큰 해물칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/32.webp",
    "kind": "food",
    "dish": "보리비빔밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/33.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/34.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/35.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/36.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/37.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/38.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/39.webp",
    "kind": "food",
    "dish": "해물전골",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/40.webp",
    "kind": "food",
    "dish": "칼국수 상차림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/41.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/42.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1948606357",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드·뽈레 주소(반포대로26길 69, 서초동 1570-9)가 교대역 인근으로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=yB9wn8Qmwdf0",
    "https://polle.com/place/2LmqL0/%EB%8B%A4%EC%84%A0%20%EC%B9%BC%EA%B5%AD%EC%88%98"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 평점 3.6(리뷰 3개)도 있음. 다이닝코드 후기에 수육보쌈(중 28,000/대 38,000)·장칼국수 12,000 등 메뉴판 밖 가격이 있으나 시점이 달라 메뉴에는 넣지 않음. 1인 예산은 보쌈·칼낙지 위주 3인 저녁 기준 추정. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-10",
  "slug": "10",
  "hub": "gyodae",
  "name": "탐라도야지 교대역본점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat",
   "soup",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "교대역 14번 출구 쪽에서 24시간 문을 여는 제주 돼지고기 구이집으로, 숙성 오겹살을 돌판에 구워 냅니다. 넓은 홀 덕에 회식 장소로 많이 찾고 점심에는 쌈밥·찌개 식사도 합니다.",
  "address": {
   "road": "서울 서초구 서초대로50길 82 정원빌딩 1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "14번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "00:00",
     "close": "24:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "뽈레 '24시간·연중무휴' 태그와 관광정보 페이지(00:00~24:00) 기준.",
   "known": true
  },
  "phone": "0507-1399-3337",
  "naverPlaceId": "18364648",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/18364648",
  "menu": [
   {
    "name": "제주도 오겹살",
    "price": 17000,
    "priceText": "17,000원",
    "description": "숙성한 제주 오겹살, 돌판에 구움",
    "isSignature": true
   },
   {
    "name": "수제 돼지갈비",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": true
   },
   {
    "name": "제주목살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "제주삼겹살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "꽃살",
    "price": 24000,
    "priceText": "24,000원",
    "isSignature": false,
    "photo": "10/photos/31.webp"
   },
   {
    "name": "갈비살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "제육쌈밥",
    "price": 10000,
    "priceText": "10,000원",
    "description": "24시간 숙성 제육, 된장찌개와 함께",
    "isSignature": true
   },
   {
    "name": "한우사골 순대국",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "차돌부대찌개(2인 이상)",
    "price": 10000,
    "priceText": "10,000원",
    "description": "1인 가격",
    "isSignature": false,
    "photo": "10/photos/47.webp"
   },
   {
    "name": "김치찌개(2인 이상)",
    "price": 10000,
    "priceText": "10,000원",
    "description": "1인 가격",
    "isSignature": false,
    "photo": "10/photos/47.webp"
   },
   {
    "name": "냉김치말이국수",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "술국",
    "price": 19000,
    "priceText": "19,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "1인 2.5~3.5만원"
  },
  "rating": 3.9,
  "ratingSource": "polle",
  "visitorReviewCount": 39,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "24시간 열어요"
   },
   {
    "label": "오겹살이 대표"
   },
   {
    "label": "회식하기 좋아요"
   },
   {
    "label": "반찬이 푸짐해요"
   },
   {
    "label": "가성비가 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "가격에 비해 반찬이 많아 가성비가 좋다는 평이 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/05.webp"
   },
   {
    "text": "숙성 오겹살을 돌판에 구워 주는 점을 좋게 봅니다.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/09.webp"
   },
   {
    "text": "자리가 넓어 회사 회식이나 단체 모임 장소로 자주 언급됩니다.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/22.webp"
   },
   {
    "text": "된장찌개와 김치말이국수 같은 곁들임 메뉴도 만족스럽다는 의견이 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/25.webp"
   },
   {
    "text": "냉면은 심심하다는 반응도 있어 호불호가 갈립니다.",
    "summary": true,
    "keywords": [],
    "photo": "10/photos/28.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "건물 주차장과 발렛파킹 있음(관광정보 페이지·뽈레). 요금 정보 없음",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "발렛파킹",
    "건물 주차장",
    "유아의자",
    "예약 가능",
    "포장",
    "배달",
    "아침식사",
    "24시간",
    "연중무휴",
    "단체 회식 가능한 넓은 홀"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "10/photos/13.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 886,
    "height": 585,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/38.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/02.webp",
    "kind": "food",
    "dish": "흑돼지 모둠 한상",
    "width": 886,
    "height": 1218,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/05.webp",
    "kind": "food",
    "dish": "모둠 구이 한상",
    "width": 1080,
    "height": 1540,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/06.webp",
    "kind": "food",
    "dish": "모둠 구이 한상",
    "width": 1080,
    "height": 1540,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/08.webp",
    "kind": "food",
    "dish": "모둠 구이 한상",
    "width": 886,
    "height": 1270,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/09.webp",
    "kind": "food",
    "dish": "모둠 구이 한상",
    "width": 886,
    "height": 1197,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/12.webp",
    "kind": "food",
    "dish": "소고기 구이",
    "width": 886,
    "height": 1299,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/20.webp",
    "kind": "food",
    "dish": "모둠 구이 한상",
    "width": 886,
    "height": 1188,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/22.webp",
    "kind": "food",
    "dish": "파절이와 반찬",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/23.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/24.webp",
    "kind": "food",
    "dish": "숯불 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/25.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/26.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/27.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/28.webp",
    "kind": "food",
    "dish": "삼겹살 김치 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/29.webp",
    "kind": "food",
    "dish": "고추장찌개",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/31.webp",
    "kind": "food",
    "dish": "소고기 꽃살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/32.webp",
    "kind": "food",
    "dish": "와인",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/33.webp",
    "kind": "food",
    "dish": "짜글이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/34.webp",
    "kind": "food",
    "dish": "삼겹살 김치 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/35.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/36.webp",
    "kind": "food",
    "dish": "소고기 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/37.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/39.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/40.webp",
    "kind": "food",
    "dish": "생삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/41.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/43.webp",
    "kind": "food",
    "dish": "고기 구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/44.webp",
    "kind": "food",
    "dish": "계란찜과 반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/45.webp",
    "kind": "food",
    "dish": "고추장찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/46.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/47.webp",
    "kind": "food",
    "dish": "찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/49.webp",
    "kind": "food",
    "dish": "모둠 생고기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/50.webp",
    "kind": "food",
    "dish": "모둠 생고기",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364648",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "뽈레 '탐라 도야지 본점'과 관광정보 페이지 주소(서초대로50길 82)가 교대역 14번 출구 쪽으로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/4kp2Jx/%ED%83%90%EB%9D%BC%20%EB%8F%84%EC%95%BC%EC%A7%80",
    "https://www.ktourmap.com/spotDetails.jsp?contentId=2860963"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드·식신 페이지는 열리지 않음. 뽈레에는 결제수단으로 현금 아이콘만 보여 payments는 비움(카드 여부 미확인). 고기 1인분 17,000원 기준 3인 저녁(5~6인분+식사·주류) 추정 예산. 지번 주소 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-11",
  "slug": "11",
  "hub": "gyodae",
  "name": "육통령 교대직영점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat",
   "soup",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "교대역 근처에서 오미자로 15일 숙성한 흑돼지를 구워 내는 고깃집으로, 오겹살과 도끼뼈 오겹이 간판 메뉴입니다. 한우 꽃등심·육회와 점심 정식도 함께 냅니다.",
  "address": {
   "road": "서울 서초구 반포대로20길 69 지온빌딩 1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": "22:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "여는·닫는 시간은 찾은 출처에 없음. 라스트오더 22:00은 여행의기술 페이지에 하루치만 보인 값을 모든 요일에 적용한 것이라 확인 필요. 점심 메뉴가 있어 점심 영업은 하는 것으로 보임.",
   "known": false
  },
  "phone": "010-5879-8592",
  "naverPlaceId": "150291462",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/150291462",
  "menu": [
   {
    "name": "광개토흑돼지 오겹살(15일 오미자숙성)",
    "price": 17000,
    "priceText": "17,000원",
    "description": "껍질째 구워 쫄깃한 흑돼지 오겹",
    "isSignature": true
   },
   {
    "name": "흑돼지 명품육겹살",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": true
   },
   {
    "name": "흑돼지 왕도끼뼈오겹",
    "price": 49000,
    "priceText": "49,000원",
    "description": "뼈째 나오는 큰 부위",
    "isSignature": true
   },
   {
    "name": "광개토흑돼지 목살",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "광개토 수제갈비",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": false
   },
   {
    "name": "광개토 삼겹살",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false,
    "photo": "11/photos/24.webp"
   },
   {
    "name": "장수한우 꽃등심",
    "price": 49000,
    "priceText": "49,000원",
    "isSignature": false
   },
   {
    "name": "장수한우 명품 육회",
    "price": 38000,
    "priceText": "38,000원",
    "isSignature": false,
    "photo": "11/photos/09.webp"
   },
   {
    "name": "자체숙성 김치찌개",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false,
    "photo": "11/photos/18.webp"
   },
   {
    "name": "토속된장찌개",
    "price": 8000,
    "priceText": "8,000원",
    "description": "메주로 담근 된장 사용",
    "isSignature": false,
    "photo": "11/photos/29.webp"
   },
   {
    "name": "물/비빔냉면",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "(점심) 수제갈비정식",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 3.9,
  "ratingSource": "polle",
  "visitorReviewCount": 9,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "흑돼지 오겹살이 쫄깃해요"
   },
   {
    "label": "고기가 두툼해요"
   },
   {
    "label": "소스·반찬이 다양해요"
   },
   {
    "label": "된장찌개가 맛있어요"
   },
   {
    "label": "저녁엔 붐벼요"
   }
  ],
  "reviews": [
   {
    "text": "오겹살 껍질 부분이 바삭하고 쫄깃하다는 평이 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/07.webp"
   },
   {
    "text": "고기가 두껍게 나오고 찍어 먹는 소스와 반찬이 여러 가지라 좋다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/10.webp"
   },
   {
    "text": "된장찌개와 밥, 마무리 냉면을 함께 추천하는 후기가 자주 보입니다.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/13.webp"
   },
   {
    "text": "가격은 높은 편이지만 품질을 생각하면 납득된다는 의견입니다.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/16.webp"
   },
   {
    "text": "바쁜 시간에는 반찬 리필이 늦고 응대가 아쉽다는 이야기도 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/19.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레 '주차가능' 표시, 요금 정보 없음",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차가능",
    "예약가능",
    "포장"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "11/photos/03.webp",
    "kind": "food",
    "dish": "생고기 모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/06.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/07.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/08.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/09.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/10.webp",
    "kind": "food",
    "dish": "고기 덮밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/11.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/12.webp",
    "kind": "food",
    "dish": "숯불 삼겹살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/13.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/14.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/15.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/16.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/17.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/18.webp",
    "kind": "food",
    "dish": "김치찌개",
    "width": 1018,
    "height": 678,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/19.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1018,
    "height": 678,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/20.webp",
    "kind": "food",
    "dish": "숯불 삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/21.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/22.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/23.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/24.webp",
    "kind": "food",
    "dish": "삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/25.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1050,
    "height": 1050,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/26.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/27.webp",
    "kind": "food",
    "dish": "목살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/28.webp",
    "kind": "food",
    "dish": "생삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/29.webp",
    "kind": "food",
    "dish": "찌개",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/30.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 499,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/31.webp",
    "kind": "food",
    "dish": "통삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/32.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/33.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/34.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/35.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/36.webp",
    "kind": "food",
    "dish": "삼겹살 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/37.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/38.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/39.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/40.webp",
    "kind": "food",
    "dish": "숯불 구이 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/41.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/150291462",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "뽈레·여행의기술 주소(반포대로20길 69 지온빌딩)가 교대역 인근 서초동으로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/2qycYA/%EC%9C%A1%ED%86%B5%EB%A0%B9",
    "https://www.tel-co.net/food/spot/2454"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 전화번호가 출처마다 다름: 뽈레(2026-11 저장본) 010-5879-8592, 여행의기술 0507-1379-8592. 더 새로운 뽈레 값을 씀. 다이닝코드 페이지는 이번에 내용이 비어 열리지 않음. 역 출구·영업시간·결제수단 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-12",
  "slug": "12",
  "hub": "gyodae",
  "name": "순정한우정육식당 교대점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat",
   "rawOptional",
   "soup",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "교대역 14번 출구 근처의 한우 정육식당으로, 암소 한우를 고르면 상차림비 없이 바로 구워 먹을 수 있습니다. 평일 점심에는 불고기·육회비빔밥·해장국 같은 식사 메뉴도 냅니다.",
  "address": {
   "road": "서울 서초구 서초대로50길 93 1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "14번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "2024-09 지역내일 기사 기준(11:30-22:00, 평일 브레이크 15:00-17:00). 오래된 정보라 확인 필요. 주말 영업 여부와 휴무일은 기사에 없음.",
   "known": true
  },
  "phone": "0507-1358-9518",
  "naverPlaceId": "1742707397",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1742707397",
  "menu": [
   {
    "name": "1++ 순정모듬 (500g)",
    "price": 89000,
    "priceText": "89,000원",
    "description": "등심·갈비살·차돌 등 여러 부위를 모은 한우 모둠",
    "isSignature": true
   },
   {
    "name": "순정특수모둠 (400g)",
    "price": 89000,
    "priceText": "89,000원",
    "description": "살치살·안심·제비추리 등 특수부위 모둠",
    "isSignature": true
   },
   {
    "name": "1++ 순정한우육회 (210g)",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "12/photos/02.webp"
   },
   {
    "name": "갈비살 (100g)",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "살치살 (100g)",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "특등심 (100g)",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "한우곱창전골",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "다이닝코드 대표 메뉴 태그",
    "isSignature": false,
    "photo": "12/photos/49.webp"
   },
   {
    "name": "육회비빔밥(평일 점심)",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "12/photos/02.webp"
   }
  ],
  "budget": {
   "min": 50000,
   "max": 60000,
   "label": "1인 5~6만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "상차림비 없어요"
   },
   {
    "label": "한우 모둠이 대표"
   },
   {
    "label": "룸·단체석 있어요"
   },
   {
    "label": "자리 간격이 넓어요"
   },
   {
    "label": "회식하기 좋아요"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "기사에 주차 가능으로 나옴, 요금 정보 없음",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "주차 가능",
    "단체석",
    "룸",
    "상차림비 없음"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "12/photos/11.webp",
    "kind": "food",
    "dish": "한우 모둠 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/28.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/01.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/02.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/03.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/04.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/05.webp",
    "kind": "food",
    "dish": "떡갈비 비빔밥",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/06.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1439,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/07.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/08.webp",
    "kind": "food",
    "dish": "육회 비빔냉면",
    "width": 1080,
    "height": 1439,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/09.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1439,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/10.webp",
    "kind": "food",
    "dish": "한우 전골",
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/12.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1000,
    "height": 1000,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/13.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1000,
    "height": 1000,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/14.webp",
    "kind": "food",
    "dish": "양념장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/15.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1000,
    "height": 1000,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/16.webp",
    "kind": "food",
    "dish": "양념장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/17.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1000,
    "height": 1000,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/18.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/19.webp",
    "kind": "food",
    "dish": "양념장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/20.webp",
    "kind": "food",
    "dish": "육회 비빔밥",
    "width": 1000,
    "height": 1000,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/21.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/22.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/23.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/24.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/25.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/26.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/27.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/29.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/31.webp",
    "kind": "food",
    "dish": "한우 등심",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/32.webp",
    "kind": "food",
    "dish": "수제 소시지",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/33.webp",
    "kind": "food",
    "dish": "한우 등심",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/34.webp",
    "kind": "food",
    "dish": "반찬 상차림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/36.webp",
    "kind": "food",
    "dish": "한우 꽃등심",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/37.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/38.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/39.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/40.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/41.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/42.webp",
    "kind": "food",
    "dish": "한우 상차림",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/43.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/44.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/45.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/46.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/47.webp",
    "kind": "food",
    "dish": "한우 구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/48.webp",
    "kind": "food",
    "dish": "한우 상차림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/49.webp",
    "kind": "food",
    "dish": "한우",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/50.webp",
    "kind": "food",
    "dish": "한우 갈비살",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1742707397",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "지역내일 기사·블로그 목록 주소(서초대로50길 93)가 교대역 14번 출구 근처로 허브와 일치.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.localnaeil.com/News/View/651885/10",
    "https://soonjung.co.kr/html/menu.html",
    "https://nanudakitchen.com/%EC%84%9C%EC%9A%B8-%EC%84%9C%EC%B4%88%EB%8F%99-%EA%B5%90%EB%8C%80%EC%97%AD-%EB%A7%9B%EC%A7%91-top-10-%EC%A0%90%EC%8B%AC-%EB%A9%94%EB%89%B4/"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 모둠 가격 충돌: 2024 기사 순정한우모둠 500g 79,000원 vs 본사 사이트 1++순정모듬 500g 89,000원. 본사 사이트 값을 씀(시점 미상이나 현재 페이지). 특수모둠 89,000원/400g은 기사 기준. 다이닝코드 교대점 페이지가 이번에 비어 있어 평점·리뷰·곱창전골 가격 미확인, 리뷰 근거가 없어 reviewSummaries는 비움. 1인 예산은 3인이 모둠 2개와 식사를 먹는 경우로 추정."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-13",
  "slug": "13",
  "hub": "gyodae",
  "name": "쇼쿠",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": "회가 섞인 이자카야면 더 좋음",
  "address": {},
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "출처 없음",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2076334608",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2076334608",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "13/photos/05.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1140,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/01.webp",
    "kind": "food",
    "dish": "아스파라거스 파스타",
    "width": 1040,
    "height": 1275,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/02.webp",
    "kind": "food",
    "dish": "새우 파스타",
    "width": 1046,
    "height": 1266,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/03.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/04.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/06.webp",
    "kind": "food",
    "dish": "수란 샐러드",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/07.webp",
    "kind": "food",
    "dish": "치킨 난반",
    "width": 657,
    "height": 989,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/08.webp",
    "kind": "food",
    "dish": "롤",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/09.webp",
    "kind": "food",
    "dish": "오코노미야키",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/11.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/12.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/13.webp",
    "kind": "food",
    "dish": "카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/14.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/15.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/16.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/17.webp",
    "kind": "food",
    "dish": "어묵 나베",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/18.webp",
    "kind": "food",
    "dish": "계란말이와 회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/19.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/20.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/21.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/22.webp",
    "kind": "food",
    "dish": "고등어 봉초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/23.webp",
    "kind": "food",
    "dish": "참치 후토마키",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/24.webp",
    "kind": "food",
    "dish": "고등어 봉초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/25.webp",
    "kind": "food",
    "dish": "참치 롤",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/26.webp",
    "kind": "food",
    "dish": "바질 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/27.webp",
    "kind": "food",
    "dish": "고등어 봉초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/28.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/29.webp",
    "kind": "food",
    "dish": "크림 파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/30.webp",
    "kind": "food",
    "dish": "조개 나베",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/31.webp",
    "kind": "food",
    "dish": "파스타와 고등어 초밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/32.webp",
    "kind": "food",
    "dish": "해물 나베",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/33.webp",
    "kind": "food",
    "dish": "계란말이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/34.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/35.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/36.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/39.webp",
    "kind": "food",
    "dish": "고등어 봉초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/40.webp",
    "kind": "food",
    "dish": "고등어 봉초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2076334608",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "네이버 밖 출처(다이닝코드·뽈레·식신·블로그 목록 등)에서 교대역 일대의 '쇼쿠'를 찾지 못해 지점·위치를 확인하지 못함. 마곡의 '쇼쿠', 양재의 '쇼쿠지'는 다른 가게로 봄.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 플레이스 ID가 최근 번호대라 새로 연 가게일 가능성이 있음. 회가 섞인 이자카야인지도 확인하지 못함. 다른 후보로 바꾸거나 네이버 화면에서 직접 옮겨 적는 것을 권함. [2차 조사 2026-12-15] 다이닝코드 '서초동 이자카야'·'교대역 이자카야' 목록 모두 내용이 비어 읽지 못함. 교대 '쇼쿠'는 여전히 확인 불가."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-14",
  "slug": "14",
  "hub": "gyodae",
  "name": "희현식탁 교대점",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "교대역 근처 지하에 있는 요리주점으로, 한식과 일식을 바탕으로 한 요리를 낸다고 소개됩니다.",
  "address": {
   "road": "서울 서초구 반포대로28길 73 지하1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간 출처 없음. 구인 공고의 근무 교대 시간(10:00-22:00 중 15:00-17:00 휴게, 15:00-01:00)으로 보아 점심·저녁 영업에 늦게까지 여는 것으로 추정되나 영업시간으로 쓰지 않음.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2060644079",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2060644079",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "14/photos/13.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/01.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/03.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/06.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/08.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/11.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1408,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/12.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/18.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/19.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/20.webp",
    "kind": "food",
    "dish": "모둠 안주 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/21.webp",
    "kind": "food",
    "dish": "훈제오리",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/22.webp",
    "kind": "food",
    "dish": "닭구이 샐러드",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/23.webp",
    "kind": "food",
    "dish": "오리 국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/26.webp",
    "kind": "food",
    "dish": "감자전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/27.webp",
    "kind": "food",
    "dish": "모둠 안주",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/28.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/29.webp",
    "kind": "food",
    "dish": "조개술찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/30.webp",
    "kind": "food",
    "dish": "볶음 우동",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/31.webp",
    "kind": "food",
    "dish": "토마토 절임",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/34.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/35.webp",
    "kind": "food",
    "dish": "오리 국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/37.webp",
    "kind": "food",
    "dish": "오리 국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/38.webp",
    "kind": "food",
    "dish": "닭구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/39.webp",
    "kind": "food",
    "dish": "콘치즈",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/40.webp",
    "kind": "food",
    "dish": "비빔면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/41.webp",
    "kind": "food",
    "dish": "비빔면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/42.webp",
    "kind": "food",
    "dish": "볶음 요리",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/43.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/44.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/45.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/46.webp",
    "kind": "food",
    "dish": "오리 국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/47.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/48.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/49.webp",
    "kind": "food",
    "dish": "차슈 비빔면",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/50.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2060644079",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "구인 공고에 적힌 매장 주소(반포대로28길 73 지하1층, 서초동)가 교대역 인근이라 같은 가게로 봄. 다만 공고에는 지점명이 없음.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://freehire.me/jobs/hyihyeonsigtageseo-hamggehal-jubang-jeongjigweon-mic-holjeongjigweon-guhabnida-hyihyeonsigtag-4fibkz3s"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드·뽈레·식신·캐치테이블 검색에서 찾지 못함. 근거가 구인 공고 하나뿐이라 주소도 확인 필요. 메뉴·가격·전화·리뷰 모두 미확인. 플레이스 ID가 최근 번호대라 새로 연 가게일 가능성. [2차 조사 2026-12-15] '희현식탁 교대' 검색에서 일치 결과 없음. 추가 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-15",
  "slug": "15",
  "hub": "gyodae",
  "name": "잠수부네 해산물실내포차 교대직영점",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "seafood",
   "rawOptional",
   "soup",
   "spicy",
   "drinks"
  ],
  "scenarioRole": "해물 포차면 더 좋음",
  "intro": "교대역 근처 지하에 있는 해산물 실내포차로, 조개전골과 해물모듬, 회 세트를 중심으로 술안주를 냅니다. 평일엔 새벽 2시까지 열어 2차 자리로도 찾기 좋습니다.",
  "address": {
   "road": "서울 서초구 서초대로53길 7 효성빌딩 지하1층",
   "jibun": "서울 서초구 서초동 1695-7"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "17:00",
     "close": "02:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "17:00",
     "close": "02:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "17:00",
     "close": "02:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "17:00",
     "close": "02:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "17:00",
     "close": "02:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "17:00",
     "close": "01:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "penhoo 술집 순위 글 기준. 일요일 영업 여부는 출처에 없어 비워 둠(휴무로 단정하지 않음). 라스트오더 정보 없음.",
   "known": true
  },
  "phone": "02-537-6836",
  "naverPlaceId": "38462558",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/38462558",
  "menu": [
   {
    "name": "조개전골(중)",
    "price": 55000,
    "priceText": "55,000원",
    "description": "대 60,000원. 여러 조개를 끓이는 전골",
    "isSignature": true
   },
   {
    "name": "회 셋트",
    "price": 95000,
    "priceText": "95,000원",
    "isSignature": true
   },
   {
    "name": "해물모듬(중)",
    "price": 55000,
    "priceText": "55,000원",
    "description": "대 65,000원",
    "isSignature": true
   },
   {
    "name": "해물 홍게떡볶이",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "통우럭매운탕",
    "price": 50000,
    "priceText": "50,000원",
    "isSignature": false
   },
   {
    "name": "물회",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "돌문어숙회",
    "price": 38000,
    "priceText": "38,000원",
    "isSignature": false,
    "photo": "15/photos/07.webp"
   },
   {
    "name": "멍게 셋트",
    "price": 27000,
    "priceText": "27,000원",
    "isSignature": false
   },
   {
    "name": "바지락술찜",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": false
   },
   {
    "name": "소라골뱅이소면무침",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": false
   },
   {
    "name": "해물계란탕",
    "price": 21000,
    "priceText": "21,000원",
    "isSignature": false
   },
   {
    "name": "홍게해물라면",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 35000,
   "max": 50000,
   "label": "1인 3.5~5만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "조개전골이 대표"
   },
   {
    "label": "해산물 안주가 많아요"
   },
   {
    "label": "회도 먹을 수 있어요"
   },
   {
    "label": "늦게까지 열어요"
   },
   {
    "label": "예약하면 덜 기다려요"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약하면 기다리지 않고 입장 가능(가게 홍보 문구)",
    "방송 출연(가게 홍보 문구)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "15/photos/01.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 730,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/02.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/03.webp",
    "kind": "food",
    "dish": "모둠 해산물",
    "width": 1080,
    "height": 921,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/04.webp",
    "kind": "food",
    "dish": "해물 한상",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/05.webp",
    "kind": "food",
    "dish": "대게 해물찜",
    "width": 1080,
    "height": 798,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/06.webp",
    "kind": "food",
    "dish": "전복 버터구이",
    "width": 1080,
    "height": 860,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/07.webp",
    "kind": "food",
    "dish": "문어숙회",
    "width": 1080,
    "height": 840,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/08.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/09.webp",
    "kind": "food",
    "dish": "모둠 해산물",
    "width": 1080,
    "height": 921,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/10.webp",
    "kind": "food",
    "dish": "해물 한상",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/11.webp",
    "kind": "food",
    "dish": "조개술찜",
    "width": 1080,
    "height": 864,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/12.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 783,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/13.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 915,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/14.webp",
    "kind": "food",
    "dish": "대게 해물찜",
    "width": 1080,
    "height": 792,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/17.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 714,
    "height": 802,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/24.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/25.webp",
    "kind": "food",
    "dish": "가리비 구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/26.webp",
    "kind": "food",
    "dish": "가리비",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/27.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/28.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/29.webp",
    "kind": "food",
    "dish": "대게 해물탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/30.webp",
    "kind": "food",
    "dish": "버터계란밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/31.webp",
    "kind": "food",
    "dish": "대게 해물탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/32.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/33.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/34.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/35.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/36.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/37.webp",
    "kind": "food",
    "dish": "가리비 양념구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/38.webp",
    "kind": "food",
    "dish": "해물모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/39.webp",
    "kind": "food",
    "dish": "양념 해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/40.webp",
    "kind": "food",
    "dish": "뿔소라 숙회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/41.webp",
    "kind": "food",
    "dish": "대게 해물찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38462558",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "술집 순위 글 주소(서초대로53길 7 효성빌딩 지하1층, 서초동 1695-7)가 교대역 인근으로 허브와 일치. 출처에는 '교대역점'으로 표기되며, 양재점과 같은 사장이 운영한다고 함.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://penhoo.com/2094"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 식신·망고플레이트·온라인메뉴 페이지는 열리지 않음. 다이닝코드 목록도 이번에 비어 있음. 다른 블로그 목록 글은 리뷰 요약을 네이버 블로그에서 옮겨 와 쓰지 않았고, 그래서 평점·리뷰 수·reviewSummaries는 비움. 메뉴 가격의 기준 시점은 글에 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-16",
  "slug": "16",
  "hub": "gyodae",
  "name": "샤브보트R 교대점",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "soup",
   "meat",
   "spicy",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "채선당이 만든 1인 샤브샤브 브랜드의 매장으로, 자리마다 개인 냄비를 두고 각자 샤브를 끓여 먹는 방식입니다. 스키야키·규동·파스타 같은 곁들임 메뉴도 있습니다.",
  "address": {},
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "지점 출처 없음. 브랜드 소개에 점심 11:30-13:00, 저녁 17:00-20:00이 붐비는 시간이라고만 나옴.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2047476946",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2047476946",
  "menu": [
   {
    "name": "시그니처 1인 샤브",
    "price": 7900,
    "priceText": "7,900원",
    "description": "개인 인덕션에서 끓여 먹는 1인 샤브. 7,900~9,900원대(브랜드 사이트)",
    "isSignature": true
   },
   {
    "name": "얼큰 소고기 샤브샤브",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false,
    "photo": "16/photos/05.webp"
   },
   {
    "name": "마라 샤브",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "토마토 샤브",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "관서식 스키야끼",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": true
   },
   {
    "name": "시그니처 규동",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "국물떡볶이",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "모히토 하이볼",
    "price": null,
    "priceText": "가격 정보 없음",
    "isSignature": false
   },
   {
    "name": "가쓰오 샤브",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "브랜드 공통 메뉴",
    "isSignature": false
   },
   {
    "name": "쌀국수 샤브",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "브랜드 공통 메뉴",
    "isSignature": false
   },
   {
    "name": "관동식 스키야끼",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "브랜드 공통 메뉴",
    "isSignature": false
   },
   {
    "name": "트러플 크림 파스타",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "브랜드 공통 메뉴",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 10000,
   "max": 15000,
   "label": "1인 1~1.5만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "혼자 먹기 좋아요"
   },
   {
    "label": "개인 냄비로 먹어요"
   },
   {
    "label": "국물 종류가 여러 가지"
   },
   {
    "label": "가격 부담이 적어요"
   },
   {
    "label": "빨리 먹고 나와요"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "1인석·개인 인덕션(브랜드 공통)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "16/photos/03.webp",
    "kind": "food",
    "dish": "샤브샤브 한상",
    "width": 400,
    "height": 400,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/02.webp",
    "kind": "food",
    "dish": "샤브샤브 한상",
    "width": 400,
    "height": 400,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/04.webp",
    "kind": "food",
    "dish": "스키야키 한상",
    "width": 400,
    "height": 400,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/05.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 475,
    "height": 455,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/06.webp",
    "kind": "food",
    "dish": "샤브샤브와 사이드",
    "width": 400,
    "height": 400,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/07.webp",
    "kind": "food",
    "dish": "스키야키",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/08.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/09.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/10.webp",
    "kind": "food",
    "dish": "샤브샤브 육수",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/11.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/13.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/14.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/15.webp",
    "kind": "food",
    "dish": "샤브샤브 재료",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/16.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/17.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/18.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/19.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/21.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/22.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/23.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/24.webp",
    "kind": "food",
    "dish": "샤브샤브 세트",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/25.webp",
    "kind": "food",
    "dish": "스키야키",
    "width": 1080,
    "height": 1351,
    "sourceUrl": "https://map.naver.com/p/entry/place/2047476946",
    "noFaceChecked": true
   }
  ],
  "sameBranch": false,
  "branchNote": "서울 교대역 일대의 샤브보트R 매장을 확인하지 못함. 브랜드 창업 사이트 매장 현황에 '교대'로는 '부산교대'만 있고 서울 교대 매장은 없음. 채선당 매장찾기·신규 매장 기사(강남 뱅뱅사거리점 2026-03)에도 서울 교대점 언급 없음. 입력 지점은 부산 교대점일 가능성이 높아 허브(서울 교대)와 맞지 않는 것으로 봄. 메뉴는 브랜드 공통.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://shabuboatr.co.kr/",
    "https://www.sbroad.co.kr/",
    "https://www.shinailbo.co.kr/news/articleView.html?idxno=5005610"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 지점 주소·전화·영업시간·리뷰를 찾지 못해 브랜드 공통 정보만 씀. 메뉴 가격은 브랜드 사이트의 1인 샤브 시작가만 있고 매장마다 다를 수 있음. 1인 예산은 1인 샤브+음료·사이드 기준 추정. 채선당 매장 찾기 페이지는 열리지 않음. [2차 조사 2026-12-15] 창업 사이트 매장 현황(신촌·경희대·강남·길동·부산교대·노량진·대전)에서 교대는 부산교대뿐. 브랜드 사이트 메뉴판에 가격 없음(본사 1644-5300은 매장 번호가 아니라 phone에 넣지 않음). 채선당 매장찾기·당근 매장 목록은 열리지 않음. 서울 교대 후보로 바꾸는 것을 권함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-17",
  "slug": "17",
  "hub": "gyodae",
  "name": "희열 서초교대점",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "meat",
   "soup",
   "rawOptional",
   "seafood",
   "drinks"
  ],
  "scenarioRole": "국물",
  "intro": "교대역과 서초역 사이 법원로 지하에 있는 한우 갈비·전골 전문점으로, 우거지전골과 솥밥을 곁들인 세트 구성이 특징입니다. 룸이 많고 콜키지가 무료라 회식·접대 자리로 찾습니다.",
  "address": {
   "road": "서울 서초구 법원로1길 1 B1층",
   "jibun": "서울 서초구 서초동 1717-4"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "10번 출구",
   "meters": 294,
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:30",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:30",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:30",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드(2026-10 저장본) 기준. 점심 라스트오더 14:00, 저녁 20:30(월~수 표기). 2025-11 지역내일 기사는 월~토 11:30-22:00, 라스트오더 21:00으로 달라 더 새로운 다이닝코드 값을 씀.",
   "known": true
  },
  "phone": "0507-1411-4465",
  "naverPlaceId": "2035863348",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2035863348",
  "menu": [
   {
    "name": "전골 세트(디너 3~4인)",
    "price": 165000,
    "priceText": "165,000원",
    "description": "한우 우거지전골에 가리비무침·수육·새우전이 함께 나오는 세트",
    "isSignature": true
   },
   {
    "name": "한우 우거지전골",
    "price": 45000,
    "priceText": "45,000원",
    "description": "한우와 우거지를 끓인 전골",
    "isSignature": true
   },
   {
    "name": "희열한상(평일 디너·주말, 3인 이상)",
    "price": 69000,
    "priceText": "69,000원",
    "description": "1인 가격",
    "isSignature": false
   },
   {
    "name": "구이 세트(디너 2인)",
    "price": 99000,
    "priceText": "99,000원",
    "isSignature": false
   },
   {
    "name": "찜 세트(디너 3~4인)",
    "price": 167000,
    "priceText": "167,000원",
    "isSignature": false
   },
   {
    "name": "한우 꽃갈비살 100g",
    "price": 39000,
    "priceText": "39,000원",
    "isSignature": false
   },
   {
    "name": "한우 갈비살 100g",
    "price": 29000,
    "priceText": "29,000원",
    "isSignature": false
   },
   {
    "name": "소갈비찜",
    "price": 83000,
    "priceText": "83,000원",
    "isSignature": false
   },
   {
    "name": "한우 육회",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "우거지 갈비탕(점심 한정)",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   },
   {
    "name": "한우갈비 솥밥",
    "price": 29000,
    "priceText": "29,000원",
    "description": "대표 솥밥",
    "isSignature": true,
    "photo": "17/photos/16.webp"
   },
   {
    "name": "금태 솥밥",
    "price": 23000,
    "priceText": "23,000원",
    "isSignature": false,
    "photo": "17/photos/16.webp"
   }
  ],
  "budget": {
   "min": 50000,
   "max": 70000,
   "label": "1인 5~7만원"
  },
  "rating": 4.9,
  "ratingSource": "diningcode(3명 평가 평균, 점수 67점)",
  "visitorReviewCount": 3,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "전골 국물이 깊어요"
   },
   {
    "label": "룸이 많아요"
   },
   {
    "label": "콜키지 무료예요"
   },
   {
    "label": "주차 편해요"
   },
   {
    "label": "조용하고 깔끔해요"
   }
  ],
  "reviews": [
   {
    "text": "조용하고 깔끔해 접대나 가족 모임에 어울린다는 평입니다.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/03.webp"
   },
   {
    "text": "맛·가격·응대 모두 만족했다는 후기가 이어집니다.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/09.webp"
   },
   {
    "text": "개별룸과 무료 콜키지를 장점으로 꼽는 경우가 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/13.webp"
   },
   {
    "text": "음식 양이 넉넉하다는 반응이 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "매장 앞 무료 주차, 만차 시 인근 공영주차장(유료) 이용 안내(다이닝코드 후기)",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸(4~24인, 지역내일)",
    "단체룸",
    "무료주차",
    "예약 가능",
    "콜키지 프리(2병)",
    "아기 의자"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "17/photos/38.webp",
    "kind": "food",
    "dish": "한우 갈비 돌판구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/02.webp",
    "kind": "food",
    "dish": "한우 갈비 돌판구이",
    "width": 538,
    "height": 540,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/03.webp",
    "kind": "food",
    "dish": "한우 구이와 양념갈비",
    "width": 429,
    "height": 541,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/04.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 600,
    "height": 800,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/07.webp",
    "kind": "food",
    "dish": "한우 모둠",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/09.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 591,
    "height": 592,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/11.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 896,
    "height": 1134,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/12.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 867,
    "height": 570,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/13.webp",
    "kind": "food",
    "dish": "한우 갈비찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/14.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/15.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/16.webp",
    "kind": "food",
    "dish": "솥밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/17.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/18.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 923,
    "height": 600,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/20.webp",
    "kind": "food",
    "dish": "된장찌개와 생선구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/21.webp",
    "kind": "food",
    "dish": "한우 양념갈비",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/22.webp",
    "kind": "food",
    "dish": "솥밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/23.webp",
    "kind": "food",
    "dish": "우렁 솥밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/24.webp",
    "kind": "food",
    "dish": "한우 양념갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/25.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/26.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/27.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/28.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/29.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/30.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/31.webp",
    "kind": "food",
    "dish": "한우 한상",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/32.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/33.webp",
    "kind": "food",
    "dish": "한우 갈비찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/34.webp",
    "kind": "food",
    "dish": "한우 갈비찜",
    "width": 539,
    "height": 536,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/35.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1441,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/36.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/37.webp",
    "kind": "food",
    "dish": "한우 양념갈비",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/39.webp",
    "kind": "food",
    "dish": "생선 솥밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/40.webp",
    "kind": "food",
    "dish": "한우 수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/41.webp",
    "kind": "food",
    "dish": "한우 갈비찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/42.webp",
    "kind": "food",
    "dish": "전복 무침",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/43.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/44.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/45.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/46.webp",
    "kind": "food",
    "dish": "한우 불고기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/47.webp",
    "kind": "food",
    "dish": "우렁 솥밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/48.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/49.webp",
    "kind": "food",
    "dish": "한우 돌판구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/50.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2035863348",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드·지역내일 주소(법원로1길 1 B1, 서초동 1717-4)가 교대역 10번 출구~서초역 8번 출구 사이로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=v141fWl54NG1",
    "https://www.localnaeil.com/News/View/653639/10"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 출처 충돌: 전화(기사 02-2135-4453 vs 다이닝코드 0507-1411-4465), 전골세트(기사 148,000 vs 다이닝코드 165,000), 희열한상(75,000 vs 69,000). 더 새로운 다이닝코드 값을 씀. 다이닝코드 리뷰는 3건뿐이라 대표성 낮음. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-18",
  "slug": "18",
  "hub": "gyodae",
  "name": "미슌 교대본점",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "spicy",
   "noodle",
   "meat",
   "seafood"
  ],
  "scenarioRole": null,
  "intro": "교대역 4번 출구 근처의 모던한 중식당으로, 얼얼한 곱창국수가 대표 메뉴입니다. 항정살 볶음·꽈리고추 탕수육 같은 요리와 1인 코스도 냅니다.",
  "address": {
   "road": "서울 서초구 서초대로53길 19 상인빌딩 1층",
   "jibun": "서울 서초구 서초동 1698-11"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "4번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": "21:00",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:00",
     "breakTime": "15:00-17:00",
     "closed": false
    }
   ],
   "note": "penhoo 중식 순위 글 기준(점심 라스트오더 14:00). 다른 블로그 목록은 11:00-21:30, 브레이크 14:30-17:00, 일요일 휴무로 적어 서로 다름. 작성 시점이 둘 다 불분명해 확인 필요.",
   "known": true
  },
  "phone": "02-596-0110",
  "naverPlaceId": "1807980245",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1807980245",
  "menu": [
   {
    "name": "곱창국수",
    "price": 14000,
    "priceText": "14,000원",
    "description": "맵고 얼얼한 국물의 대표 면",
    "isSignature": true
   },
   {
    "name": "호부추 항정살 볶음",
    "price": 29000,
    "priceText": "29,000원",
    "description": "뽈레에 27,000/29,000원 두 가지로 표기",
    "isSignature": true
   },
   {
    "name": "꽈리고추 탕수육",
    "price": 25000,
    "priceText": "25,000원",
    "description": "소 23,000원",
    "isSignature": true
   },
   {
    "name": "청풍명월 코스",
    "price": 32000,
    "priceText": "32,000원",
    "description": "1인 코스, 점심 한정 30,000원",
    "isSignature": false
   },
   {
    "name": "사면춘풍 코스",
    "price": 70000,
    "priceText": "70,000원",
    "isSignature": false
   },
   {
    "name": "탄탄면",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": false,
    "photo": "18/photos/16.webp"
   },
   {
    "name": "짜장면",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false,
    "photo": "18/photos/21.webp"
   },
   {
    "name": "짬뽕",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": false,
    "photo": "18/photos/05.webp"
   },
   {
    "name": "사천 마파두부",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "18/photos/11.webp"
   },
   {
    "name": "칠리새우",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "동파육",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "마라 게살 볶음밥",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false,
    "photo": "18/photos/38.webp"
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 3.6,
  "ratingSource": "polle",
  "visitorReviewCount": 6,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "곱창국수가 대표"
   },
   {
    "label": "맵고 얼얼해요"
   },
   {
    "label": "탕수육이 독특해요"
   },
   {
    "label": "점심엔 붐벼요"
   },
   {
    "label": "깔끔한 분위기"
   }
  ],
  "reviews": [
   {
    "text": "곱창국수가 맵고 진해서 이 집을 대표하는 메뉴로 꼽힙니다.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/04.webp"
   },
   {
    "text": "항정살 볶음과 꽈리고추 탕수육도 칭찬이 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/09.webp"
   },
   {
    "text": "중식치고 가격이 높다는 의견과 동네 기준으로 괜찮다는 의견이 갈립니다.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/12.webp"
   },
   {
    "text": "매장이 깔끔하지만 테이블 간격이 좁고 점심에 붐빈다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/16.webp"
   },
   {
    "text": "짜장면 같은 기본 메뉴는 무난한 수준이라는 평입니다.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/19.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레 '주차 가능' 표시, 요금·방식 정보 없음",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차 가능",
    "유아의자",
    "포장",
    "배달",
    "예약 가능"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "18/photos/13.webp",
    "kind": "food",
    "dish": "중식 한상",
    "width": 1080,
    "height": 660,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/03.webp",
    "kind": "food",
    "dish": "중식 볶음",
    "width": 1080,
    "height": 660,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/04.webp",
    "kind": "food",
    "dish": "해물 볶음",
    "width": 1080,
    "height": 624,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/05.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 571,
    "height": 288,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/08.webp",
    "kind": "food",
    "dish": "소고기 볶음",
    "width": 1080,
    "height": 634,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/09.webp",
    "kind": "food",
    "dish": "토마토 계란 볶음",
    "width": 1080,
    "height": 633,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/10.webp",
    "kind": "food",
    "dish": "해물 누룽지탕",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/11.webp",
    "kind": "food",
    "dish": "마파두부",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/12.webp",
    "kind": "food",
    "dish": "중식 요리 모둠",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/14.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/15.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/16.webp",
    "kind": "food",
    "dish": "탄탄면",
    "width": 1080,
    "height": 630,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/17.webp",
    "kind": "food",
    "dish": "깐풍기",
    "width": 1080,
    "height": 622,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/18.webp",
    "kind": "food",
    "dish": "물만두",
    "width": 1080,
    "height": 616,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/19.webp",
    "kind": "food",
    "dish": "해물 볶음",
    "width": 1080,
    "height": 620,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/20.webp",
    "kind": "food",
    "dish": "깐쇼새우",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/21.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/22.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/23.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/24.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/25.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/26.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/27.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/28.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/29.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/30.webp",
    "kind": "food",
    "dish": "꽃빵",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/31.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/32.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/33.webp",
    "kind": "food",
    "dish": "탄탄면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/34.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/35.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/36.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/37.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/38.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/39.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/40.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/41.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/42.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/43.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/44.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/45.webp",
    "kind": "food",
    "dish": "탄탄면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/46.webp",
    "kind": "food",
    "dish": "탕면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/47.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/48.webp",
    "kind": "food",
    "dish": "찹쌀 탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/49.webp",
    "kind": "food",
    "dish": "군만두",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1807980245",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "뽈레·블로그 목록 주소(서초대로53길 19, 서초동 1698-11)가 교대역 4번 출구 근처로 허브와 일치. 출처에는 '교대본점' 표기 없이 '미슌'으로 나옴.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/294aln/%EB%AF%B8%EC%8A%8C",
    "https://penhoo.com/post/bae1c1ba/531",
    "https://forourtour.com/%EA%B5%90%EB%8C%80%EC%97%AD-%EB%A7%9B%EC%A7%91/"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 메뉴 가격은 뽈레(2026-10 저장본)가 블로그 목록보다 새롭고 높아 뽈레 값을 씀. 다이닝코드 페이지는 이번에 비어 열리지 않음. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-19",
  "slug": "19",
  "hub": "gyodae",
  "name": "하이치마라탕 교대직영점",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "soup",
   "spicy",
   "meat",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "교대역 근처 2층의 셀프 마라탕집으로, 재료를 직접 골라 무게로 계산하고 새벽까지 엽니다. 마라샹궈와 꿔바로우, 볶음밥 세트도 있습니다.",
  "address": {
   "road": "서울 서초구 서초대로53길 26 2층 201호",
   "jibun": "서울 서초구 서초동 1697-7"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "09:00",
     "close": "02:00",
     "lastOrder": "01:55",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "다이닝코드(2026-09 저장본) 기준. 블로그마다 11:00-24:00, 09:00-22:00 등 다르게 적혀 있어 확인 필요.",
   "known": true
  },
  "phone": "070-8848-1080",
  "naverPlaceId": "1009629095",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1009629095",
  "menu": [
   {
    "name": "하이 마라탕(1인분, 소고기 포함)",
    "price": 13900,
    "priceText": "13,900원",
    "description": "고기 1+1 표기",
    "isSignature": true,
    "photo": "19/photos/04.webp"
   },
   {
    "name": "하이 마라탕(2인분)",
    "price": 23900,
    "priceText": "23,900원",
    "isSignature": false,
    "photo": "19/photos/04.webp"
   },
   {
    "name": "프리미엄 셀프마라탕(기본 숙주)",
    "price": 1500,
    "priceText": "1,500원",
    "description": "재료를 골라 무게로 계산, 표시가는 기본값",
    "isSignature": false,
    "photo": "19/photos/04.webp"
   },
   {
    "name": "고기 마라샹궈(1인분)",
    "price": 16900,
    "priceText": "16,900원",
    "isSignature": true,
    "photo": "19/photos/03.webp"
   },
   {
    "name": "로제 마라샹궈(1인분)",
    "price": 20900,
    "priceText": "20,900원",
    "isSignature": false,
    "photo": "19/photos/03.webp"
   },
   {
    "name": "국내산등심 꿔바로우(중)",
    "price": 14900,
    "priceText": "14,900원",
    "description": "소 7,900 / 대 22,900원",
    "isSignature": true,
    "photo": "19/photos/08.webp"
   },
   {
    "name": "크림새우(6p)",
    "price": 8900,
    "priceText": "8,900원",
    "isSignature": false,
    "photo": "19/photos/10.webp"
   },
   {
    "name": "꽃빵 튀김(4p)",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   },
   {
    "name": "계란볶음밥(1인분)",
    "price": 7900,
    "priceText": "7,900원",
    "isSignature": false,
    "photo": "19/photos/09.webp"
   },
   {
    "name": "마라탕+튀김+계란볶음밥 세트",
    "price": 29900,
    "priceText": "29,900원",
    "isSignature": false,
    "photo": "19/photos/04.webp"
   },
   {
    "name": "마라샹궈+꿔바로우 세트",
    "price": 26900,
    "priceText": "26,900원",
    "isSignature": false,
    "photo": "19/photos/03.webp"
   }
  ],
  "budget": {
   "min": 15000,
   "max": 20000,
   "label": "1인 1.5~2만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "재료를 직접 골라요"
   },
   {
    "label": "새벽까지 열어요"
   },
   {
    "label": "혼밥하기 좋아요"
   },
   {
    "label": "소스바가 무료예요"
   },
   {
    "label": "꿔바로우 같이 먹어요"
   }
  ],
  "reviews": [
   {
    "text": "저울과 연동된 키오스크로 셀프 계산하는 방식이 편하다는 평입니다.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/02.webp"
   },
   {
    "text": "소스바와 공기밥을 따로 돈 내지 않고 쓸 수 있다는 점을 좋게 봅니다.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/08.webp"
   },
   {
    "text": "매장이 넓고 깔끔해 혼자 먹기 편하다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/11.webp"
   },
   {
    "text": "재료 종류가 많고 관리가 깨끗하다는 이야기가 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/14.webp"
   },
   {
    "text": "포장 용기가 튼튼하고 가격 대비 만족스럽다는 의견입니다.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/17.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "후기마다 주차 가능 여부가 다름",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "셀프바",
    "소스바",
    "혼밥",
    "테이크아웃",
    "배달",
    "연중무휴"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "19/photos/03.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 864,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/01.webp",
    "kind": "food",
    "dish": "새우볶음밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/02.webp",
    "kind": "food",
    "dish": "멘보샤",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/04.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/07.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/08.webp",
    "kind": "food",
    "dish": "꿔바로우",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/09.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/10.webp",
    "kind": "food",
    "dish": "크림새우",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/11.webp",
    "kind": "food",
    "dish": "춘권",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/12.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/13.webp",
    "kind": "food",
    "dish": "마라 소스",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/14.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/15.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/16.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/17.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/18.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/19.webp",
    "kind": "food",
    "dish": "크림새우",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/21.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/22.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/23.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/24.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/25.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/26.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/27.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/28.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/29.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/30.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/32.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/35.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/36.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/37.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/38.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/39.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/40.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/41.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/42.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/43.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1009629095",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 '하이치마라탕 교대점' 주소(서초대로53길 26, 서초동 1697-7)가 교대역 인근으로 허브와 일치. 출처 지점명은 '교대점'.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=eEblQwq17Dtb"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 평가 영역이 비어 평점·리뷰 수 없음. reviewSummaries는 다이닝코드에 실린 블로그 후기 요약 기준. 셀프 마라탕은 무게제라 1인 예산은 마라탕+꿔바로우 나눠 먹는 3인 기준 추정."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-20",
  "slug": "20",
  "hub": "gyodae",
  "name": "나나마구로",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "raw",
   "seafood",
   "soup"
  ],
  "scenarioRole": "날것",
  "intro": "교대역 근처의 참치회 전문점으로, 저녁에는 등급별 참치 코스를, 점심에는 회덮밥·초밥·알밥 같은 식사를 냅니다.",
  "address": {
   "road": "서울 서초구 반포대로28길 65-4 1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간 출처 없음(뽈레에 없음, 다이닝코드·식신·테이블링은 열리지 않음). 저녁에는 식사 메뉴를 안 한다는 후기가 있음.",
   "known": false
  },
  "phone": "02-582-5674",
  "naverPlaceId": "18364999",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/18364999",
  "menu": [
   {
    "name": "나나기본",
    "price": 45000,
    "priceText": "45,000원",
    "description": "참치회 기본 코스(1인)",
    "isSignature": true
   },
   {
    "name": "나나특선",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": true
   },
   {
    "name": "주방장특선",
    "price": 80000,
    "priceText": "80,000원",
    "isSignature": false
   },
   {
    "name": "오도로 특선",
    "price": 100000,
    "priceText": "100,000원",
    "isSignature": false
   },
   {
    "name": "가마도로 특선",
    "price": 120000,
    "priceText": "120,000원",
    "isSignature": false
   },
   {
    "name": "혼마구로정식",
    "price": 58000,
    "priceText": "58,000원",
    "isSignature": false
   },
   {
    "name": "특정식",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "정식",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false
   },
   {
    "name": "초밥",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false,
    "photo": "20/photos/10.webp"
   },
   {
    "name": "특초밥",
    "price": 27000,
    "priceText": "27,000원",
    "isSignature": false
   },
   {
    "name": "회덮밥",
    "price": 12000,
    "priceText": "12,000원",
    "description": "점심에 많이 찾는 덮밥",
    "isSignature": true,
    "photo": "20/photos/09.webp"
   },
   {
    "name": "생대구탕",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 45000,
   "max": 60000,
   "label": "1인 4.5~6만원"
  },
  "rating": 4.1,
  "ratingSource": "polle",
  "visitorReviewCount": 13,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "참치가 두툼해요"
   },
   {
    "label": "점심 덮밥이 푸짐해요"
   },
   {
    "label": "밑반찬이 맛있어요"
   },
   {
    "label": "점심엔 예약 추천"
   },
   {
    "label": "코스 단계가 다양해요"
   }
  ],
  "reviews": [
   {
    "text": "점심 덮밥 양이 넉넉해 가격 대비 만족스럽다는 평이 많습니다.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/03.webp"
   },
   {
    "text": "참치와 회가 두껍게 나오고 품질도 괜찮다는 의견입니다.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/11.webp"
   },
   {
    "text": "곁들여 나오는 밑반찬이 맛있다는 이야기가 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/14.webp"
   },
   {
    "text": "점심에는 예약 없이 가면 자리를 잡기 어렵다고 합니다.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/17.webp"
   },
   {
    "text": "저녁엔 단체 손님이 많아 혼자 가기엔 부담스럽다는 반응도 있습니다.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/22.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레 발렛파킹 태그, 요금 정보 없음",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "발렛파킹",
    "예약 가능",
    "포장",
    "배달"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "20/photos/20.webp",
    "kind": "food",
    "dish": "참치 모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/01.webp",
    "kind": "food",
    "dish": "참치 모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/03.webp",
    "kind": "food",
    "dish": "참치 모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/04.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 710,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/05.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/07.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/09.webp",
    "kind": "food",
    "dish": "참치회덮밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/10.webp",
    "kind": "food",
    "dish": "참치 초밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/11.webp",
    "kind": "food",
    "dish": "알밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/12.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/13.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/14.webp",
    "kind": "food",
    "dish": "참치 모둠회",
    "width": 720,
    "height": 1272,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/15.webp",
    "kind": "food",
    "dish": "참치 붉은살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/16.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/17.webp",
    "kind": "food",
    "dish": "참치회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/18.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/19.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/21.webp",
    "kind": "food",
    "dish": "참치 대뱃살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/22.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/23.webp",
    "kind": "food",
    "dish": "참치 가마살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/24.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/25.webp",
    "kind": "food",
    "dish": "참치 뱃살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/26.webp",
    "kind": "food",
    "dish": "기본 반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/27.webp",
    "kind": "food",
    "dish": "참치 붉은살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/18364999",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "뽈레 주소(반포대로28길 65-4)가 교대역 인근 서초동으로 허브와 일치.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/4z2WA6/%EB%82%98%EB%82%98%20%EB%A7%88%EA%B5%AC%EB%A1%9C"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 영업시간·휴무·지번 주소 미확인. 뽈레 후기 한 건에 코스 음식 뒤 식중독을 겪었다는 주장이 있으나 한 건뿐이라 요약에 넣지 않음. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-21",
  "slug": "21",
  "hub": "gyodae",
  "name": "가츠오 교대본점",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "intro": "교대역 근처에서 제주 흑돼지로 돈카츠를 튀겨 내는 본점이에요. 검은깨 튀김옷을 입힌 안심 흑카츠가 대표 메뉴예요.",
  "address": {
   "road": "서울특별시 서초구 서초중앙로20길 21 1층",
   "jibun": "서울특별시 서초구 서초동 1658-17"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "13번 출구",
   "meters": 132,
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "20:00",
     "breakTime": "14:30-17:00",
     "closed": false
    }
   ],
   "note": "다이닝코드에 목~화(10/1~10/6 주간) 매일 11:30~20:30, 브레이크 14:30~17:00, 라스트오더 20:00으로 표시. 수요일은 표에 없어 null. 한 블로그는 주말 브레이크를 15:00~17:00로 적었으나 미확인.",
   "known": true
  },
  "phone": "0507-1312-5154",
  "naverPlaceId": "1652220988",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1652220988",
  "menu": [
   {
    "name": "쿠로고마 안심흑가츠",
    "price": 17000,
    "priceText": "17,000원",
    "description": "검은깨 튀김옷을 입힌 흑돼지 안심",
    "isSignature": true
   },
   {
    "name": "제주흑돼지 안심가츠",
    "price": 16000,
    "priceText": "16,000원",
    "description": "제주 흑돼지 안심 돈카츠",
    "isSignature": true
   },
   {
    "name": "제주흑돼지 등심가츠",
    "price": 15000,
    "priceText": "15,000원",
    "description": "제주 흑돼지 등심 돈카츠",
    "isSignature": false
   },
   {
    "name": "제주흑돼지 안심가츠카레",
    "price": 18000,
    "priceText": "18,000원",
    "description": "안심카츠를 올린 카레",
    "isSignature": false
   },
   {
    "name": "제주흑돼지 등심가츠카레",
    "price": 17000,
    "priceText": "17,000원",
    "description": "등심카츠를 올린 카레",
    "isSignature": false
   },
   {
    "name": "제주흑돼지안심가츠/새우가츠 세트",
    "price": 18000,
    "priceText": "18,000원",
    "description": "안심카츠와 새우튀김 세트",
    "isSignature": false
   },
   {
    "name": "(1인세트) 우동+쿠로고마안심흑카츠",
    "price": 19000,
    "priceText": "19,000원",
    "description": "우동과 흑카츠 1인 세트",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   },
   {
    "name": "니꾸고보텐우동",
    "price": 13000,
    "priceText": "13,000원",
    "description": "고기와 우엉튀김을 올린 따뜻한 우동",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   },
   {
    "name": "고보텐냉우동",
    "price": 13000,
    "priceText": "13,000원",
    "description": "우엉튀김 냉우동",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   },
   {
    "name": "얼큰가츠나베우동(겨울한정)",
    "price": 17000,
    "priceText": "17,000원",
    "description": "겨울 한정 얼큰한 카츠나베 우동",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   }
  ],
  "budget": {
   "min": 15000,
   "max": 20000,
   "label": "1인 1.5~2만원"
  },
  "rating": 4.3,
  "ratingSource": "diningcode (25 reviews); polle 3.8 (42 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "흑돼지 안심이 부드러워요"
   },
   {
    "label": "튀김옷이 바삭해요"
   },
   {
    "label": "점심엔 웨이팅 있어요"
   },
   {
    "label": "우동 세트 있어요"
   },
   {
    "label": "교대역 가까워요"
   }
  ],
  "reviews": [
   {
    "text": "고기가 촉촉하고 부드럽다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/02.webp"
   },
   {
    "text": "검은깨 안심 흑카츠를 가장 많이 추천해요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/05.webp"
   },
   {
    "text": "점심시간엔 줄을 서야 해서 이른 저녁 방문을 권하는 리뷰가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/08.webp"
   },
   {
    "text": "가격은 보통 수준이라는 의견이 많고, 특별함은 덜하다는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/11.webp"
   },
   {
    "text": "튀김옷이 두껍거나 밑면이 눅눅했다는 아쉬운 후기도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/15.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레·다이닝코드 모두 주차 가능 표시, 한 블로그는 매장 옆 약 3대라고 함. 유무료는 미확인.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차 가능(약 3대, 블로그)",
    "예약 가능(뽈레 표시)",
    "포장·배달 가능(뽈레)",
    "태블릿/키오스크 주문(블로그)",
    "1인1메뉴 시 밥·반찬 리필(블로그)",
    "4인석 위주라는 리뷰 있음"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "21/photos/20.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 766,
    "height": 785,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/01.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 597,
    "height": 616,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/02.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 579,
    "height": 607,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/03.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 740,
    "height": 780,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/04.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/05.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 749,
    "height": 783,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/06.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 627,
    "height": 750,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/07.webp",
    "kind": "food",
    "dish": "돈카츠·새우튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/08.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/09.webp",
    "kind": "food",
    "dish": "우동",
    "width": 650,
    "height": 487,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/10.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 899,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/11.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 950,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/12.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/13.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 666,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/15.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 669,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/16.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 990,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/17.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 899,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/18.webp",
    "kind": "food",
    "dish": "우동",
    "width": 1080,
    "height": 1107,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/19.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 695,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/21.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/22.webp",
    "kind": "food",
    "dish": "돈카츠·새우튀김",
    "width": 949,
    "height": 632,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/23.webp",
    "kind": "food",
    "dish": "돈카츠·새우튀김",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/24.webp",
    "kind": "food",
    "dish": "우동",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/25.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/26.webp",
    "kind": "food",
    "dish": "우동",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/27.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/28.webp",
    "kind": "food",
    "dish": "우동",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/29.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/30.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/31.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/32.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/33.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/34.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/35.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/36.webp",
    "kind": "food",
    "dish": "냉우동",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/37.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/38.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/39.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/40.webp",
    "kind": "food",
    "dish": "김치나베우동",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/41.webp",
    "kind": "food",
    "dish": "김치나베우동",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/42.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/43.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/45.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/46.webp",
    "kind": "food",
    "dish": "김치나베우동",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/47.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/48.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/50.webp",
    "kind": "food",
    "dish": "돈카츠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1652220988",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초중앙로20길 21, 교대역 13번 출구 인근 — 교대 허브 맞음(본점).",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=OzMd6G7nk3O2",
    "https://polle.com/place/5D5kyp/%EA%B0%80%EC%B8%A0%EC%98%A4"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 스냅샷 2026-09-30, 뽈레 2026-10-31 기준. 두 곳 메뉴·가격 동일. 수요일 영업시간 미표시."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-22",
  "slug": "22",
  "hub": "gyodae",
  "name": "미테이블 교대직영점",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "meat",
   "noodle"
  ],
  "scenarioRole": null,
  "intro": "교대역과 서초역 사이 2층에 있는 캐주얼 양식당으로, 파스타와 스테이크 세트를 주로 내요. 식전 스프와 빵을 무료로 줘요.",
  "address": {
   "road": "서울특별시 서초구 반포대로30길 44-5 파크뷰빌딩 2층",
   "jibun": "서울특별시 서초구 서초동 1555-14"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선",
   "exit": "9번 출구",
   "meters": 310,
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": "20:50",
     "breakTime": "14:50-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": "20:50",
     "breakTime": "14:50-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": "20:50",
     "breakTime": "14:50-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": "20:50",
     "breakTime": "14:50-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "21:30",
     "lastOrder": "20:50",
     "breakTime": "14:50-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "19:50",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "20:30",
     "lastOrder": "19:50",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준(2026-10 스냅샷). 주말 브레이크타임은 표시 없음. 정기휴무 명시 없음, 달력에 10/15·10/16이 휴무로 찍혀 있어 임시휴무 가능성 있음. 역 거리·도보 시간은 블로그 후기 기준.",
   "known": true
  },
  "phone": "0507-1351-4112",
  "naverPlaceId": "1977127648",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1977127648",
  "menu": [
   {
    "name": "2인 바베큐립 세트",
    "price": 59600,
    "priceText": "59,600원",
    "description": "바베큐 폭립, 킹쉬림프 알리오올리오, 핫윙 4조각, 에이드 2잔 구성",
    "isSignature": true
   },
   {
    "name": "2인 스테이크 세트",
    "price": 69600,
    "priceText": "69,600원",
    "description": "꽃등심 스테이크, 킹쉬림프 알리오올리오, 감자튀김, 에이드 2잔 구성",
    "isSignature": true,
    "photo": "22/photos/01.webp"
   },
   {
    "name": "청양킹쉬림프크림파스타",
    "price": 18900,
    "priceText": "18,900원",
    "description": "청양고추로 매콤함을 더한 새우 크림 파스타(블로그 가격)",
    "isSignature": true,
    "photo": "22/photos/22.webp"
   },
   {
    "name": "스테이크 로제 리조또",
    "price": 19900,
    "priceText": "19,900원",
    "description": "스테이크를 올린 로제 리조또(블로그 가격)",
    "isSignature": false,
    "photo": "22/photos/01.webp"
   },
   {
    "name": "쉬림프 해장빼쉐",
    "price": 17900,
    "priceText": "17,900원",
    "description": "새우를 넣은 얼큰한 토마토 해산물 파스타(블로그 가격)",
    "isSignature": false
   },
   {
    "name": "랍스타·킹프라운 & 부채살 스테이크",
    "price": 57900,
    "priceText": "57,900원",
    "description": "랍스터·새우와 부채살 스테이크 플래터(블로그 가격)",
    "isSignature": false,
    "photo": "22/photos/01.webp"
   },
   {
    "name": "핫윙 4조각",
    "price": 4500,
    "priceText": "4,500원",
    "description": "사이드 치킨윙(블로그 가격)",
    "isSignature": false
   },
   {
    "name": "스프&빵",
    "price": 0,
    "priceText": "0원",
    "description": "방문 고객에게 무료 제공",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4.3,
  "ratingSource": "diningcode (16 reviews)",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "스프와 빵이 무료예요"
   },
   {
    "label": "데이트하기 좋아요"
   },
   {
    "label": "단체석 있어요"
   },
   {
    "label": "무료 주차돼요"
   },
   {
    "label": "스테이크 세트 있어요"
   }
  ],
  "reviews": [
   {
    "text": "파스타 맛과 스테이크 육즙이 좋다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/02.webp"
   },
   {
    "text": "데이트나 기념일, 소모임 장소로 추천하는 리뷰가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/05.webp"
   },
   {
    "text": "분위기가 조용하고 깔끔하다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/10.webp"
   },
   {
    "text": "직원 응대가 친절하다는 평이 자주 보여요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/13.webp"
   },
   {
    "text": "가성비가 좋다는 의견과 조금 비싸다는 의견이 갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/17.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "다이닝코드 '무료주차' 태그. 블로그: 건물 옆 주차, 만차 시 인근 공영주차장 1시간 지원.",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "무료주차",
    "예약가능",
    "QR(캐치테이블) 주문",
    "4인석 11개·2인석 4개, 파티션 공간(블로그)",
    "콜키지 유료(블로그)",
    "포장·배달 가능(블로그)",
    "비건 메뉴(블로그)",
    "남녀 분리 화장실(블로그)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "22/photos/14.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/38.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/01.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/02.webp",
    "kind": "food",
    "dish": "랍스터 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/03.webp",
    "kind": "food",
    "dish": "폭립",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/04.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/05.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/06.webp",
    "kind": "food",
    "dish": "랍스터 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/08.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/10.webp",
    "kind": "food",
    "dish": "랍스터 파스타",
    "width": 1080,
    "height": 1512,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/11.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/12.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/13.webp",
    "kind": "food",
    "dish": "랍스터 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/15.webp",
    "kind": "food",
    "dish": "랍스터 파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/16.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/17.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/18.webp",
    "kind": "food",
    "dish": "랍스터 스테이크",
    "width": 1047,
    "height": 1047,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/19.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/21.webp",
    "kind": "food",
    "dish": "랍스터",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/22.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/23.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/24.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/25.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/26.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/27.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/28.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/29.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/30.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/31.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/32.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 614,
    "height": 333,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/33.webp",
    "kind": "food",
    "dish": "바게트",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/34.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/35.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/36.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/37.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/39.webp",
    "kind": "food",
    "dish": "바게트",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/40.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/41.webp",
    "kind": "food",
    "dish": "피클·수프",
    "width": 1080,
    "height": 732,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/43.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/44.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/45.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/46.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/47.webp",
    "kind": "food",
    "dish": "감자튀김",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/49.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/50.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1977127648",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "반포대로30길 44-5(서초동), 교대역·서초역 사이 — 교대 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=zt5cETy9tgw2"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 개별 단품 가격은 다이닝코드에 인용된 블로그 후기(연도 불명) 기준이라 최신이 아닐 수 있음. 식신·테이블링 페이지는 열리지 않음. 결제수단 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-23",
  "slug": "23",
  "hub": "gyodae",
  "name": "라포레 트라토리아",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "seafood",
   "noodle",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "아크로비스타 상가 안에 자리한 이탈리안 트라토리아로, 해산물 파스타와 한우 스테이크를 내요. 콜키지프리로 와인을 가져가기 좋아요.",
  "address": {
   "road": "서울특별시 서초구 서초중앙로 188 아크로비스타 아케이드 A동 로비층 111호"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "공개된 영업시간 정보를 찾지 못함. 2026-09 채용공고에 직원 근무시간 10:00~21:00, 휴게 15:00~17:00으로 나오지만 매장 영업시간이 아니어서 쓰지 않음.",
   "known": false
  },
  "phone": "02-591-0999",
  "naverPlaceId": "20625488",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/20625488",
  "menu": [
   {
    "name": "광어 파스타",
    "price": 35000,
    "priceText": "35,000원",
    "description": "광어살을 풀어 면과 함께 먹는 파스타",
    "isSignature": true,
    "photo": "23/photos/15.webp"
   },
   {
    "name": "뻬쉐",
    "price": 32000,
    "priceText": "32,000원",
    "description": "해산물을 듬뿍 넣은 토마토 파스타",
    "isSignature": true
   },
   {
    "name": "부라따 카프레제",
    "price": 28000,
    "priceText": "28,000원",
    "description": "부라타 치즈와 토마토 샐러드",
    "isSignature": false
   },
   {
    "name": "까르보나라",
    "price": 27000,
    "priceText": "27,000원",
    "isSignature": false
   },
   {
    "name": "링귀니 봉골레",
    "price": 27000,
    "priceText": "27,000원",
    "description": "조개를 넣은 오일 파스타",
    "isSignature": false
   },
   {
    "name": "오징어 먹물 파스타",
    "price": 33000,
    "priceText": "33,000원",
    "isSignature": false,
    "photo": "23/photos/15.webp"
   },
   {
    "name": "전복 리조또",
    "price": 33000,
    "priceText": "33,000원",
    "isSignature": false
   },
   {
    "name": "마르게리따 피자",
    "price": 26000,
    "priceText": "26,000원",
    "isSignature": false,
    "photo": "23/photos/35.webp"
   },
   {
    "name": "고르곤졸라 피자",
    "price": 26000,
    "priceText": "26,000원",
    "isSignature": false,
    "photo": "23/photos/35.webp"
   },
   {
    "name": "한우 채끝 등심 스테이크",
    "price": 72000,
    "priceText": "72,000원",
    "isSignature": false,
    "photo": "23/photos/31.webp"
   },
   {
    "name": "한우 안심 스테이크",
    "price": 89000,
    "priceText": "89,000원",
    "isSignature": false,
    "photo": "23/photos/31.webp"
   },
   {
    "name": "티라미수",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 35000,
   "max": 50000,
   "label": "1인 3.5~5만원"
  },
  "rating": 3.7,
  "ratingSource": "polle",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "광어 파스타가 유명해요"
   },
   {
    "label": "콜키지프리예요"
   },
   {
    "label": "모임하기 좋아요"
   },
   {
    "label": "조명이 분위기 있어요"
   },
   {
    "label": "입구 찾기 어려워요"
   }
  ],
  "reviews": [
   {
    "text": "광어 파스타가 촉촉하고 부드러워 가장 많이 추천돼요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/15.webp"
   },
   {
    "text": "파스타는 대체로 호평이지만 피자는 아쉽다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/19.webp"
   },
   {
    "text": "서비스와 식기, 조명이 좋다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/31.webp"
   },
   {
    "text": "가격이 높다는 평과 값어치를 한다는 평이 엇갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/36.webp"
   },
   {
    "text": "건물 안쪽에 있어 처음엔 찾기 어렵다는 리뷰가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/41.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레에 '주차가능' 표시, 유무료는 미확인.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차가능",
    "예약가능(캐치테이블 등)",
    "포장",
    "유아의자",
    "콜키지프리"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "23/photos/24.webp",
    "kind": "food",
    "dish": "프로슈토 피자",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/28.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1050,
    "height": 1400,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 960,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/08.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/09.webp",
    "kind": "interior",
    "dish": null,
    "width": 1050,
    "height": 1400,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1024,
    "height": 1536,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/14.webp",
    "kind": "food",
    "dish": "홍차",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/15.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 956,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/16.webp",
    "kind": "food",
    "dish": "채소 타르타르",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/18.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/19.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/21.webp",
    "kind": "food",
    "dish": "먹물 리조또·해산물 파스타",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/22.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/23.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/25.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/26.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/27.webp",
    "kind": "food",
    "dish": "채소 타르타르",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/29.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/30.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/31.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/34.webp",
    "kind": "food",
    "dish": "새우 샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/35.webp",
    "kind": "food",
    "dish": "피자",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/36.webp",
    "kind": "food",
    "dish": "해산물 파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/37.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/39.webp",
    "kind": "food",
    "dish": "피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/40.webp",
    "kind": "food",
    "dish": "피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/41.webp",
    "kind": "food",
    "dish": "파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/42.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/43.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20625488",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초중앙로 188 아크로비스타 상가 — 교대·서초 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/2vT1WM/%EB%9D%BC%ED%8F%AC%EB%A0%88%20%ED%8A%B8%EB%9D%BC%ED%86%A0%EB%A6%AC%EC%95%84",
    "https://www.jobkorea.co.kr/Recruit/GI_Read/50023077"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 리뷰 4건뿐이라 평점·리뷰 요약의 근거가 얇음. 캐치테이블 페이지는 열리지 않음. 영업시간·역 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-24",
  "slug": "24",
  "hub": "gyodae",
  "name": "진밀옥 교대직영점",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "soup",
   "noodle",
   "meat"
  ],
  "scenarioRole": "국물",
  "intro": "사골을 가마솥에 우려낸 칼국수와 보쌈을 함께 파는 진밀옥의 교대 직영점이에요. 저녁엔 보쌈·낙지 세트로 나눠 먹기 좋아요.",
  "address": {},
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "교대직영점 영업시간 출처 없음. 참고로 본점은 평일 10:50~22:00, 주말 10:30~21:00(다이닝코드 2025-10 주간).",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "37128226",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/37128226",
  "menu": [
   {
    "name": "한우사골칼국수",
    "price": 11000,
    "priceText": "11,000원",
    "description": "가마솥에 우린 사골 국물 칼국수(본점 가격)",
    "isSignature": true,
    "photo": "24/photos/44.webp"
   },
   {
    "name": "얼큰사골칼국수",
    "price": 12000,
    "priceText": "12,000원",
    "description": "사골 국물에 칼칼함을 더한 칼국수(본점 가격)",
    "isSignature": false,
    "photo": "24/photos/44.webp"
   },
   {
    "name": "한우육개장칼국수",
    "price": 12000,
    "priceText": "12,000원",
    "description": "육개장 국물에 말아낸 칼국수(본점 가격)",
    "isSignature": true,
    "photo": "24/photos/24.webp"
   },
   {
    "name": "부석태콩국수(여름한정)",
    "price": 12000,
    "priceText": "12,000원",
    "description": "직접 간 콩물 콩국수, 여름 한정(본점 가격)",
    "isSignature": false,
    "photo": "24/photos/11.webp"
   },
   {
    "name": "보쌈(中)",
    "price": 35000,
    "priceText": "35,000원",
    "description": "본점 가격",
    "isSignature": false
   },
   {
    "name": "낙지보쌈(中)",
    "price": 45000,
    "priceText": "45,000원",
    "description": "본점 가격",
    "isSignature": false
   },
   {
    "name": "생합탕",
    "price": 15000,
    "priceText": "15,000원",
    "description": "조개탕(본점 가격)",
    "isSignature": false
   },
   {
    "name": "해물부추전",
    "price": 15000,
    "priceText": "15,000원",
    "description": "본점 가격",
    "isSignature": false
   },
   {
    "name": "만두",
    "price": 6000,
    "priceText": "6,000원",
    "description": "본점 가격",
    "isSignature": false,
    "photo": "24/photos/21.webp"
   },
   {
    "name": "밀세트",
    "price": 70000,
    "priceText": "70,000원",
    "description": "2~3인용 보쌈·낙지볶음·생합탕 세트(본점 가격)",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "사골 국물이 진해요"
   },
   {
    "label": "육개장칼국수 있어요"
   },
   {
    "label": "보쌈 세트 있어요"
   },
   {
    "label": "면 양을 고를 수 있어요"
   },
   {
    "label": "여름엔 콩국수예요"
   }
  ],
  "reviews": [
   {
    "text": "(본점 기준) 사골칼국수와 육개장칼국수 국물이 깊다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/05.webp"
   },
   {
    "text": "(본점 기준) 여름 콩국수가 진하고 고소하다는 칭찬이 자주 보여요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/08.webp"
   },
   {
    "text": "(본점 기준) 밥과 김치도 맛있다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/11.webp"
   },
   {
    "text": "(본점 기준) 낙지 요리는 평범했다는 엇갈린 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "24/photos/44.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/03.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/05.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/06.webp",
    "kind": "food",
    "dish": "문어볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/07.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/08.webp",
    "kind": "food",
    "dish": "수육·문어숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/09.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/10.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/11.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/12.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/13.webp",
    "kind": "food",
    "dish": "수육·문어숙회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/14.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/15.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/16.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/17.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/18.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/19.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/20.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/21.webp",
    "kind": "food",
    "dish": "칼국수·수육·만두",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/22.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/23.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/24.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/25.webp",
    "kind": "food",
    "dish": "겉절이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/26.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/27.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/28.webp",
    "kind": "food",
    "dish": "콩국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/31.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/32.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1351,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/33.webp",
    "kind": "food",
    "dish": "낙지볶음",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/34.webp",
    "kind": "food",
    "dish": "칼국수·수육 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/35.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/36.webp",
    "kind": "food",
    "dish": "얼큰칼국수",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/37.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/38.webp",
    "kind": "food",
    "dish": "낙지볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/39.webp",
    "kind": "food",
    "dish": "낙지볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/40.webp",
    "kind": "food",
    "dish": "얼큰칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/42.webp",
    "kind": "food",
    "dish": "얼큰칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/43.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/45.webp",
    "kind": "food",
    "dish": "사골칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/46.webp",
    "kind": "food",
    "dish": "얼큰칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/47.webp",
    "kind": "food",
    "dish": "얼큰칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37128226",
    "noFaceChecked": true
   }
  ],
  "sameBranch": false,
  "branchNote": "교대직영점 자체의 주소·전화·영업시간을 공개 출처에서 찾지 못함. 아래 메뉴·리뷰는 진밀옥 본점(강남구 삼성동 테헤란로81길 16) 다이닝코드 정보이며 교대점과 다를 수 있음.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=Xm3j9WKZnMLL"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 교대직영점 페이지를 다이닝코드·뽈레·식신·테이블링에서 찾지 못함(식신·테이블링은 열리지 않음). 메뉴·가격·리뷰는 모두 본점 데이터를 참고로 넣음. budget은 본점 가격 기준 3인 저녁(칼국수+보쌈 세트) 추정. 교대점 확인 필요. [2차 조사 2026-12-15] 교대직영점 페이지는 이번에도 찾지 못함(테이블링 robots 차단). 루리웹 2024-12 글의 삼성역 매장 가격(육개장칼국수 11,000원·사골칼국수 10,000원)은 다이닝코드 본점 가격보다 오래돼 기존 값을 유지."
  }
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-25",
  "slug": "25",
  "hub": "gyodae",
  "name": "능라도 서초",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "noodle",
   "soup",
   "meat"
  ],
  "scenarioRole": null,
  "intro": "판교에 본점을 둔 평양냉면집 능라도의 서초 매장이에요. 냉면 말고도 만두, 녹두지짐이, 어복쟁반 같은 이북식 요리를 내요.",
  "address": {
   "road": "서울특별시 서초구 서초대로 269 부림빌딩 지하1층"
  },
  "coord": null,
  "station": {
   "name": "교대역",
   "line": "2·3호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "열 수 있는 공개 출처에 영업시간이 없음(뽈레에 미표기, 식신 페이지는 열리지 않음).",
   "known": false
  },
  "phone": "02-593-3989",
  "naverPlaceId": "1971830277",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1971830277",
  "menu": [
   {
    "name": "평양냉면",
    "price": 17000,
    "priceText": "17,000원",
    "description": "슴슴한 고기 육수의 물냉면",
    "isSignature": true,
    "photo": "25/photos/02.webp"
   },
   {
    "name": "수제만두",
    "price": 17000,
    "priceText": "17,000원",
    "description": "직접 빚은 만두",
    "isSignature": true,
    "photo": "25/photos/22.webp"
   },
   {
    "name": "녹두지짐이",
    "price": 22000,
    "priceText": "22,000원",
    "description": "녹두를 갈아 부친 전",
    "isSignature": true
   },
   {
    "name": "비빔면",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "평양온면",
    "price": 17000,
    "priceText": "17,000원",
    "description": "따뜻한 육수에 만 메밀면",
    "isSignature": false
   },
   {
    "name": "평양온반",
    "price": 16000,
    "priceText": "16,000원",
    "description": "닭고기 육수에 만 밥",
    "isSignature": false
   },
   {
    "name": "만둣국",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "궁중갈비탕",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false,
    "photo": "25/photos/27.webp"
   },
   {
    "name": "한우수육",
    "price": 55000,
    "priceText": "55,000원",
    "isSignature": false
   },
   {
    "name": "어복쟁반(중)",
    "price": 90000,
    "priceText": "90,000원",
    "description": "놋쟁반에 끓여 먹는 수육 전골",
    "isSignature": false,
    "photo": "25/photos/40.webp"
   },
   {
    "name": "한우불고기",
    "price": 38000,
    "priceText": "38,000원",
    "isSignature": false,
    "photo": "25/photos/09.webp"
   },
   {
    "name": "한우육회비빔밥",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 45000,
   "label": "1인 3~4.5만원"
  },
  "rating": 3.6,
  "ratingSource": "polle",
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "평양냉면 육수가 슴슴해요"
   },
   {
    "label": "수제만두가 쫄깃해요"
   },
   {
    "label": "녹두전이 촉촉해요"
   },
   {
    "label": "매장이 넓고 깔끔해요"
   },
   {
    "label": "발렛파킹 돼요"
   }
  ],
  "reviews": [
   {
    "text": "냉면 육수가 무겁지 않고 감칠맛이 있다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/03.webp"
   },
   {
    "text": "만두와 녹두지짐이를 같이 시키라는 추천이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/06.webp"
   },
   {
    "text": "매장이 넓고 깨끗하다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/22.webp"
   },
   {
    "text": "냉면 양이 적고 한 끼로는 비싸다는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "25/photos/29.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레에 발렛파킹 표시, 요금 미확인.",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "발렛파킹",
    "예약가능",
    "포장",
    "유아의자"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "25/photos/40.webp",
    "kind": "food",
    "dish": "어복쟁반",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/37.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1358,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/02.webp",
    "kind": "food",
    "dish": "평양냉면·불고기 상차림",
    "width": 1080,
    "height": 675,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/03.webp",
    "kind": "food",
    "dish": "어복쟁반",
    "width": 1080,
    "height": 865,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/04.webp",
    "kind": "food",
    "dish": "한우 생고기",
    "width": 1080,
    "height": 1188,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/05.webp",
    "kind": "food",
    "dish": "한우 생고기",
    "width": 841,
    "height": 638,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/06.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 1073,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/08.webp",
    "kind": "food",
    "dish": "한우 생고기",
    "width": 931,
    "height": 1073,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/09.webp",
    "kind": "food",
    "dish": "불고기",
    "width": 1080,
    "height": 1020,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/15.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 653,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1917,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 661,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1917,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/21.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/22.webp",
    "kind": "food",
    "dish": "만두",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/23.webp",
    "kind": "food",
    "dish": "어복쟁반",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/24.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/26.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/27.webp",
    "kind": "food",
    "dish": "갈비탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/28.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/29.webp",
    "kind": "food",
    "dish": "한우 구이 세트",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/31.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/32.webp",
    "kind": "food",
    "dish": "평양냉면",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/33.webp",
    "kind": "food",
    "dish": "갈비찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/34.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/35.webp",
    "kind": "food",
    "dish": "김치",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/36.webp",
    "kind": "food",
    "dish": "어복쟁반",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/38.webp",
    "kind": "food",
    "dish": "내장탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1971830277",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "서초대로 269 부림빌딩 지하1층 — 교대·서초동 허브 맞음.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/3FnIiM/%EB%8A%A5%EB%9D%BC%EB%8F%84"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 리뷰 3건뿐. 뽈레 설명란엔 만두 반접시 9,000원·녹두지짐이 11,000원으로, 메뉴표(17,000/22,000)와 달라 메뉴표 기준으로 씀. 영업시간·역 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-01",
  "slug": "01",
  "hub": "sadang",
  "name": "해물한소반 사당직영점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "soup",
   "seafood",
   "spicy",
   "noodle"
  ],
  "scenarioRole": "★ 둘 다 맞음: 익힌 해산물 + 국물 (민지 국물, 서연 해산물)",
  "intro": "사당역 먹자골목에 있는 해물탕·해물찜 전문점으로, 큰 냄비 요리부터 동태탕·칼국수 같은 한 그릇 식사까지 갖췄어요.",
  "address": {
   "road": "서울 동작구 동작대로1길 18 천보빌딩 1층"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "9번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "10:00",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "작성일이 표시되지 않은 블로그 글의 '매일 10:00~23:00' 기준. 브레이크타임·라스트오더 정보 없음. 재확인 필요",
   "known": true
  },
  "phone": "02-597-0717",
  "naverPlaceId": "32839660",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/32839660",
  "menu": [
   {
    "name": "왕해물탕",
    "price": 56000,
    "priceText": "56,000원",
    "description": "여러 해산물을 넣고 끓인 큰 해물탕",
    "isSignature": true,
    "photo": "01/photos/03.webp"
   },
   {
    "name": "왕해물찜",
    "price": 66000,
    "priceText": "66,000원",
    "description": "매콤한 양념의 해물찜",
    "isSignature": true,
    "photo": "01/photos/18.webp"
   },
   {
    "name": "갑오징어낙지찜",
    "price": 49000,
    "priceText": "49,000원",
    "isSignature": false
   },
   {
    "name": "낙지지리탕",
    "price": 16000,
    "priceText": "16,000원",
    "description": "맑은 국물의 낙지탕",
    "isSignature": false
   },
   {
    "name": "수제비동태탕",
    "price": 9000,
    "priceText": "9,000원",
    "description": "수제비를 넣은 동태탕",
    "isSignature": false
   },
   {
    "name": "대구머리해장국",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "감자옹심이메밀칼국수",
    "price": 12000,
    "priceText": "12,000원",
    "description": "감자옹심이가 들어간 메밀 칼국수",
    "isSignature": true
   },
   {
    "name": "감자전",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": false
   },
   {
    "name": "갑오징어낙지찜 돼지전지살 추가",
    "price": 10000,
    "priceText": "10,000원",
    "description": "찜에 돼지고기 추가",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 3.8,
  "ratingSource": "polle",
  "visitorReviewCount": 4,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "해물탕이 푸짐해요"
   },
   {
    "label": "가격이 착해요"
   },
   {
    "label": "곤이 많은 동태탕"
   },
   {
    "label": "옹심이 칼국수 인기"
   },
   {
    "label": "좌식이라 신발 벗어요"
   }
  ],
  "reviews": [
   {
    "text": "해물찜과 해물탕의 양이 넉넉하고 값이 저렴하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/02.webp"
   },
   {
    "text": "동태탕에 곤이와 알이 많이 들어 있지만 국물이 다소 짜다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/05.webp"
   },
   {
    "text": "감자전은 겉이 바삭하고 속이 쫀득하다는 평이에요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/08.webp"
   },
   {
    "text": "옹심이 식감과 간은 좋지만 면은 평범했다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/11.webp"
   },
   {
    "text": "붐비는 시간에는 20분가량 기다렸다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "01/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "polle에 '주차가능'으로만 표시, 무료/유료 불명",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차가능",
    "예약가능",
    "포장"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "01/photos/18.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/01.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/02.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/03.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/04.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1620,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/05.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/06.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/07.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/08.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/09.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/10.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/11.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/12.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/13.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/14.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/15.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/16.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/17.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/19.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1620,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/20.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/21.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/22.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/24.webp",
    "kind": "food",
    "dish": "콩나물국",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/25.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/26.webp",
    "kind": "food",
    "dish": "해물탕",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/27.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/28.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/30.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/31.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/32.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/33.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/34.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/35.webp",
    "kind": "food",
    "dish": "미역국",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/36.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/37.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/38.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/39.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/40.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   },
   {
    "file": "01/photos/41.webp",
    "kind": "food",
    "dish": "해물찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/32839660",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "polle 기준 동작대로1길 18(사당역 먹자골목) — 사당역 생활권",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/59m5wa/%ED%95%B4%EB%AC%BC%ED%95%9C%EC%86%8C%EB%B0%98",
    "https://k-info.lovingpine.com/entry/Potato-Ongshimi-Buckwheat-Noodles%ED%95%B4%EB%AC%BC-%ED%95%9C%EC%86%8C%EB%B0%98HaeMul-HanSoBan"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 메뉴 가격은 polle 기준(블로그의 이전 가격보다 높아 더 최신으로 판단). 블로그에는 아구찜·해물파전·뽈데기지리탕도 있으나 polle 목록에 없어 제외. 한 리뷰는 동태탕수제비 6,000원을 언급해 가격 차이 있음. 지번주소·결제수단 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-02",
  "slug": "02",
  "hub": "sadang",
  "name": "사당광안리 사당본점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "raw",
   "seafood",
   "meat",
   "drinks"
  ],
  "scenarioRole": "★ 서연만 맞음: 회 위주 (민지 날것 X)",
  "intro": "연어회와 육사시미를 반반으로 즐기는 사당역 근처 횟집 겸 술집이에요. 막회와 생새우회, 멸치찌개 같은 안주도 있어요.",
  "address": {
   "road": "서울 동작구 동작대로7길 5"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": "010-7588-4824",
  "naverPlaceId": "38337348",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/38337348",
  "menu": [
   {
    "name": "육반연반(중)",
    "price": 50000,
    "priceText": "50,000원",
    "description": "육사시미와 연어회 반반",
    "isSignature": true
   },
   {
    "name": "육반연반(대)",
    "price": 58000,
    "priceText": "58,000원",
    "description": "육사시미와 연어회 반반 큰 사이즈",
    "isSignature": false
   },
   {
    "name": "광안리 산더미 막회",
    "price": 27000,
    "priceText": "27,000원",
    "description": "채소와 함께 수북이 담은 막회",
    "isSignature": true,
    "photo": "02/photos/32.webp"
   },
   {
    "name": "광안리 한치 회",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "생새우 회",
    "price": 39000,
    "priceText": "39,000원",
    "isSignature": false
   },
   {
    "name": "연반 생새",
    "price": 60000,
    "priceText": "60,000원",
    "description": "연어회와 생새우 반반",
    "isSignature": false
   },
   {
    "name": "광안리 생새우 무침",
    "price": 36000,
    "priceText": "36,000원",
    "isSignature": false
   },
   {
    "name": "초코 오징어 통찜",
    "price": 35000,
    "priceText": "35,000원",
    "isSignature": false
   },
   {
    "name": "광안리 소라 초 무침",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   },
   {
    "name": "멸치찌개",
    "price": 11000,
    "priceText": "11,000원",
    "description": "멸치로 끓인 찌개",
    "isSignature": true
   },
   {
    "name": "산더미 홍합탕",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false
   },
   {
    "name": "해장 바지락 라면",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 3.5,
  "ratingSource": "polle",
  "visitorReviewCount": 24,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "연어가 두툼해요"
   },
   {
    "label": "육사시미 인기"
   },
   {
    "label": "멸치찌개가 별미"
   },
   {
    "label": "북적이는 분위기"
   },
   {
    "label": "노키즈존"
   }
  ],
  "reviews": [
   {
    "text": "연어회가 두툼하고 육사시미가 맛있다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/07.webp"
   },
   {
    "text": "멸치찌개를 특히 맛있게 먹었다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/11.webp"
   },
   {
    "text": "시끌벅적해서 술자리로는 좋지만 옆 테이블 대화가 잘 들린다는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/15.webp"
   },
   {
    "text": "붐비는 시간엔 대기가 길고 좌석이 불편하다는 후기도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/18.webp"
   },
   {
    "text": "가격 대비 양과 질이 괜찮다는 평이 많지만 양이 적다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "02/photos/21.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "polle에 주차불가로 표시",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차불가",
    "예약가능",
    "포장",
    "노키즈존"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "02/photos/01.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/02.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/07.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/09.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/10.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 722,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/11.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 949,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/12.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/13.webp",
    "kind": "food",
    "dish": "가리비",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/14.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 665,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/15.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/16.webp",
    "kind": "food",
    "dish": "새우회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/17.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1305,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/18.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1197,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/19.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/20.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1017,
    "height": 858,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/21.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/22.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/24.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/25.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/26.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/27.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/28.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/29.webp",
    "kind": "food",
    "dish": "바지락칼국수",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/30.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/31.webp",
    "kind": "food",
    "dish": "오징어통찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/32.webp",
    "kind": "food",
    "dish": "막회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/33.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/34.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/35.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/36.webp",
    "kind": "food",
    "dish": "오징어통찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/37.webp",
    "kind": "food",
    "dish": "막회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/38.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/39.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/40.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/41.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/42.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/43.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/44.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/45.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/46.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/47.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/48.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/49.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   },
   {
    "file": "02/photos/50.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/38337348",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "polle 표기명은 '사당 광안리'(지점명 없음), 주소 동작대로7길 5로 사당역 생활권",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/4paiFp/%EC%82%AC%EB%8B%B9%20%EA%B4%91%EC%95%88%EB%A6%AC"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드·식신·망고플레이트 페이지는 내용이 비었거나 열리지 않아 polle 한 곳만 사용. 지번주소·영업시간·결제수단 미확인. 휴대전화 번호가 대표번호로 표시됨."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-03",
  "slug": "03",
  "hub": "sadang",
  "name": "야주포차 사당본점",
  "category": "seafood",
  "categoryLabel": "해산물·회",
  "foodTags": [
   "seafood",
   "rawOptional",
   "soup",
   "drinks"
  ],
  "scenarioRole": "★ 해산물인데 날것 없이도 먹을 수 있는 곳",
  "intro": "조개구이와 석화찜을 중심으로 전골·구이 같은 익힌 해산물 안주가 많은 사당역 포차예요. 전통주 종류도 다양하게 갖췄어요.",
  "address": {
   "road": "서울특별시 동작구 동작대로7길 7 1층",
   "jibun": "서울특별시 동작구 사당동 1031-35"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "10번 출구",
   "meters": 239,
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "16:00",
     "close": "00:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "16:00",
     "close": "00:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "16:00",
     "close": "00:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "16:00",
     "close": "01:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "16:00",
     "close": "01:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드 주간표 기준(화요일은 표에 없어 비움). 00:00·01:00 마감은 다음날 새벽. 브레이크타임·라스트오더 정보 없음",
   "known": true
  },
  "phone": "0507-1317-0867",
  "naverPlaceId": "36166193",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/36166193",
  "menu": [
   {
    "name": "야주 조개구이",
    "price": 54000,
    "priceText": "54,000원",
    "description": "여러 조개를 직접 구워 먹는 메뉴",
    "isSignature": true,
    "photo": "03/photos/01.webp"
   },
   {
    "name": "석화찜",
    "price": 50000,
    "priceText": "50,000원",
    "description": "굴을 껍데기째 쪄낸 메뉴",
    "isSignature": true
   },
   {
    "name": "석화 모듬찜",
    "price": 80000,
    "priceText": "80,000원",
    "isSignature": false
   },
   {
    "name": "대왕조개전골",
    "price": 40000,
    "priceText": "40,000원",
    "isSignature": false
   },
   {
    "name": "조개전골 해물전골",
    "price": 38000,
    "priceText": "38,000원",
    "isSignature": false
   },
   {
    "name": "특선 조개탕",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false,
    "photo": "03/photos/29.webp"
   },
   {
    "name": "가리비치즈구이",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false,
    "photo": "03/photos/37.webp"
   },
   {
    "name": "전복버터구이",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "대하구이",
    "price": 23000,
    "priceText": "23,000원",
    "isSignature": false
   },
   {
    "name": "삼색 깻잎막회",
    "price": 39000,
    "priceText": "39,000원",
    "isSignature": false
   },
   {
    "name": "산낙지 낙지탕탕이",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "조개칼국수",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false,
    "photo": "03/photos/34.webp"
   },
   {
    "name": "대왕계란찜",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 4.8,
  "ratingSource": "diningcode",
  "visitorReviewCount": 4,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "조개가 신선해요"
   },
   {
    "label": "양이 넉넉해요"
   },
   {
    "label": "전통주가 다양해요"
   },
   {
    "label": "주말엔 웨이팅"
   },
   {
    "label": "익힌 해산물 많아요"
   }
  ],
  "reviews": [
   {
    "text": "조개와 해산물이 싱싱하다는 평이 많고 조개구이와 석화찜이 특히 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/03.webp"
   },
   {
    "text": "양이 많아 서너 명이 나눠 먹기 좋다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/06.webp"
   },
   {
    "text": "전통주 선택지가 많아 1차·2차로 모두 괜찮다는 평이에요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/09.webp"
   },
   {
    "text": "주말 저녁이나 퇴근 시간에는 오래 기다릴 수 있다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/12.webp"
   },
   {
    "text": "화장실이 가게 밖에 있고 매장이 좁다는 아쉬움도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "03/photos/15.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약가능",
    "화장실 외부"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "03/photos/01.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/02.webp",
    "kind": "food",
    "dish": "굴구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/03.webp",
    "kind": "food",
    "dish": "새우구이",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/04.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/05.webp",
    "kind": "food",
    "dish": "새우소금구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/06.webp",
    "kind": "food",
    "dish": "오징어",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/07.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/08.webp",
    "kind": "food",
    "dish": "주꾸미구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/09.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/10.webp",
    "kind": "food",
    "dish": "오징어구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/11.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/12.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/13.webp",
    "kind": "food",
    "dish": "해산물모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/14.webp",
    "kind": "food",
    "dish": "새우회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/15.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/16.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/17.webp",
    "kind": "food",
    "dish": "굴구이",
    "width": 480,
    "height": 640,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/19.webp",
    "kind": "food",
    "dish": "오징어",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/20.webp",
    "kind": "food",
    "dish": "주꾸미구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/21.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/22.webp",
    "kind": "food",
    "dish": "주꾸미구이",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/23.webp",
    "kind": "food",
    "dish": "주꾸미구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/24.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/25.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/26.webp",
    "kind": "food",
    "dish": "해물샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/28.webp",
    "kind": "food",
    "dish": "굴구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/29.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/30.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/31.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/32.webp",
    "kind": "food",
    "dish": "조개구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/33.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/34.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/35.webp",
    "kind": "food",
    "dish": "오징어무침",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/36.webp",
    "kind": "food",
    "dish": "굴구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/37.webp",
    "kind": "food",
    "dish": "가리비치즈구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   },
   {
    "file": "03/photos/39.webp",
    "kind": "food",
    "dish": "굴구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36166193",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 표기명은 '야주포차'(지점명 없음), 사당역 10번 출구 인근으로 사당 생활권",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=4nQ0pTy6pDZG"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 역에서 239m는 다이닝코드 표기, 다이닝코드에 실린 블로그 후기는 10번 출구에서 약 8분이라 적어 도보 시간은 비움. 일요일 휴무는 주간표와 후기 모두 일치. 산오징어회·산오징어통찜은 가격 미표시로 제외. 단체석은 명시 없고 후기에 테이블 배치가 유연하다는 언급만 있음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-04",
  "slug": "04",
  "hub": "sadang",
  "name": "사당24시감자탕",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup"
  ],
  "scenarioRole": "★ 민지만 맞음: 국물",
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "118157557",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/118157557",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "04/photos/16.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/02.webp",
    "kind": "food",
    "dish": "뼈찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/04.webp",
    "kind": "food",
    "dish": "뼈찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/05.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/07.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/08.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/09.webp",
    "kind": "food",
    "dish": "냉모밀",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/10.webp",
    "kind": "food",
    "dish": "등갈비찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/11.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/12.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/13.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/14.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/15.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/17.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/18.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/19.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/20.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/21.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/22.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/23.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/24.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 499,
    "height": 624,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/27.webp",
    "kind": "food",
    "dish": "공기밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/30.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/32.webp",
    "kind": "food",
    "dish": "감자탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/33.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   },
   {
    "file": "04/photos/34.webp",
    "kind": "food",
    "dish": "뼈해장국",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/118157557",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 검색 결과에 이름이 같은 페이지(당근 동네가게, 맛집 사이트 1곳)는 있었으나 모두 열리지 않음(접근 거부/오류). 다이닝코드·polle 등에서 같은 이름의 가게를 찾지 못함. 김채원24시감자탕 등 이름이 비슷한 다른 가게는 별개로 보여 사용하지 않음. / 2차 조사(검색 한도 소진 전까지): 동명 페이지(당근·xn--2s2b33eb3kgvpta.com 가게 페이지·triple)는 모두 접근 거부/robots 차단. 114.co.kr에서는 '김채원24시감자탕'(동작구 동작대로3길 14, 사당동 1032-31, 02-585-1332)만 확인 — 같은 가게인지 증거가 없어 쓰지 않음. 카카오맵 장소 페이지는 robots 차단."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-05",
  "slug": "05",
  "hub": "sadang",
  "name": "제주임당 사당직영점",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "soup"
  ],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2090872547",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2090872547",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "05/photos/06.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/02.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1188,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/03.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1049,
    "height": 1500,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/04.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/07.webp",
    "kind": "food",
    "dish": "몸국",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/08.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/11.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/13.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/14.webp",
    "kind": "food",
    "dish": "돈가스",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/15.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/16.webp",
    "kind": "food",
    "dish": "막걸리",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/17.webp",
    "kind": "food",
    "dish": "몸국",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/19.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/20.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/21.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/23.webp",
    "kind": "food",
    "dish": "얼큰국밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/24.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/25.webp",
    "kind": "food",
    "dish": "얼큰국밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/26.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/27.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/28.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/29.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/31.webp",
    "kind": "food",
    "dish": "얼큰국밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/32.webp",
    "kind": "food",
    "dish": "고사리육개장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/34.webp",
    "kind": "food",
    "dish": "돼지국밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/35.webp",
    "kind": "food",
    "dish": "돈가스",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/37.webp",
    "kind": "food",
    "dish": "돈가스",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   },
   {
    "file": "05/photos/38.webp",
    "kind": "food",
    "dish": "수육",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/2090872547",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. '제주임당' 이름으로 검색해도 polle·다이닝코드·식신 등에서 해당 가게를 찾지 못함. 서울대입구의 '제주국수임당' 등 이름이 비슷한 가게만 나와 사용하지 않음. 네이버 블로그를 옮겨 싣는 사이트는 규칙상 열지 않음. / 2차 조사: '제주임당' 이름+사당/국밥/고기국수로 다시 검색했으나 해당 가게를 언급한 공개 페이지가 나오지 않음(제주 지역 다른 국밥집만 나옴). 브랜드 공식 사이트도 찾지 못함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-06",
  "slug": "06",
  "hub": "sadang",
  "name": "영일만",
  "category": "soup",
  "categoryLabel": "국물·탕·찌개",
  "foodTags": [
   "rawOptional",
   "seafood",
   "soup",
   "spicy",
   "drinks"
  ],
  "scenarioRole": "★ 둘 다 맞음 후보: 생선 매운탕",
  "intro": "포항식 막회와 물회가 대표인 사당역 근처 횟집이에요. 가자미·조기 매운탕과 오징어볶음처럼 익힌 메뉴도 있어요.",
  "address": {
   "road": "서울 동작구 남부순환로271길 27 1층"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": "02-522-4080",
  "naverPlaceId": "20601342",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/20601342",
  "menu": [
   {
    "name": "막회(중, 2~3인)",
    "price": 39000,
    "priceText": "39,000원",
    "description": "여러 생선을 썰어 채소와 내는 막회",
    "isSignature": true
   },
   {
    "name": "막회(대, 3~4인)",
    "price": 47000,
    "priceText": "47,000원",
    "isSignature": false
   },
   {
    "name": "막회(소, 2인)",
    "price": 29000,
    "priceText": "29,000원",
    "isSignature": false
   },
   {
    "name": "가자미매운탕(중)",
    "price": 26000,
    "priceText": "26,000원",
    "description": "가자미로 끓인 얼큰한 매운탕",
    "isSignature": true,
    "photo": "06/photos/24.webp"
   },
   {
    "name": "가자미매운탕(대)",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false,
    "photo": "06/photos/24.webp"
   },
   {
    "name": "조기매운탕(중)",
    "price": 24000,
    "priceText": "24,000원",
    "isSignature": false,
    "photo": "06/photos/24.webp"
   },
   {
    "name": "참돔 물회",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": false,
    "photo": "06/photos/03.webp"
   },
   {
    "name": "가자미 물회",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false,
    "photo": "06/photos/03.webp"
   },
   {
    "name": "과메기",
    "price": 27000,
    "priceText": "27,000원",
    "isSignature": false,
    "photo": "06/photos/19.webp"
   },
   {
    "name": "오징어볶음",
    "price": 24000,
    "priceText": "24,000원",
    "description": "면사리가 함께 나오는 볶음",
    "isSignature": true
   },
   {
    "name": "(순살)청양가자미",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "오징어숙회",
    "price": 21000,
    "priceText": "21,000원",
    "isSignature": false
   },
   {
    "name": "회국수",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4,
  "ratingSource": "polle",
  "visitorReviewCount": 31,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "막회가 대표"
   },
   {
    "label": "물회가 시원해요"
   },
   {
    "label": "가자미 매운탕"
   },
   {
    "label": "양이 푸짐해요"
   },
   {
    "label": "평일 저녁 붐벼요"
   }
  ],
  "reviews": [
   {
    "text": "막회가 가장 칭찬을 많이 받고 물회와 오징어볶음도 맛있다는 평이에요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/11.webp"
   },
   {
    "text": "가격에 비해 양이 넉넉하다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/15.webp"
   },
   {
    "text": "평일 저녁에도 자리가 금방 차서 늦으면 앉기 어렵다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/18.webp"
   },
   {
    "text": "1인당 소주 주문 수량에 제한이 있다는 언급이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/21.webp"
   },
   {
    "text": "큰 막회나 회덮밥의 회 양이 생각보다 적었다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "06/photos/24.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "polle에 주차불가로 표시",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차불가",
    "예약가능",
    "포장",
    "배달"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "06/photos/03.webp",
    "kind": "food",
    "dish": "물회",
    "width": 1080,
    "height": 828,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/08.webp",
    "kind": "exterior",
    "dish": null,
    "width": 750,
    "height": 563,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/09.webp",
    "kind": "food",
    "dish": "오징어회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/11.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/12.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/13.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 900,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/15.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/16.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/17.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/18.webp",
    "kind": "food",
    "dish": "물회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/19.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/20.webp",
    "kind": "food",
    "dish": "회덮밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/21.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/22.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/23.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/24.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/25.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/26.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/27.webp",
    "kind": "food",
    "dish": "매운탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/28.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   },
   {
    "file": "06/photos/30.webp",
    "kind": "food",
    "dish": "과메기",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/20601342",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "polle에 사당동 횟집으로 분류, 후기에 사당역 근처로 언급",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/3gJpNf/%EC%98%81%EC%9D%BC%EB%A7%8C"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 회(막회·물회)가 중심이지만 매운탕·조림·볶음 같은 익힌 메뉴가 있어 rawOptional로 분류. 다이닝코드 페이지는 내용이 비어 사용 못 함. 지번주소·영업시간·결제수단 미확인. 한 리뷰의 회덮밥 10,000원은 메뉴판 회밥 11,000원과 차이."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-07",
  "slug": "07",
  "hub": "sadang",
  "name": "정담은",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "meat",
   "seafood"
  ],
  "scenarioRole": null,
  "intro": "코다리구이와 가마솥밥 한상으로 알려진 사당역 한정식집이에요. 룸과 큰 방이 있어 가족 모임이나 회식 자리로 많이 찾아요.",
  "address": {
   "road": "서울특별시 서초구 방배천로2길 15",
   "jibun": "서울특별시 서초구 방배동 450-27"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "13번 출구",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 기준 매일 11:00~22:00(블로그 후기는 11:20 시작으로 적음). 브레이크타임·라스트오더·휴무일 정보 없음",
   "known": true
  },
  "phone": "0507-1348-4000",
  "naverPlaceId": "20054517",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/20054517",
  "menu": [
   {
    "name": "코다리구이 한상(+가마솥밥)",
    "price": 25000,
    "priceText": "25,000원",
    "description": "코다리구이와 가마솥밥이 나오는 상차림, 2인 이상",
    "isSignature": true
   },
   {
    "name": "기본 한상(+가마솥밥)",
    "price": 22000,
    "priceText": "22,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "불고기 한상(+가마솥밥)",
    "price": 30000,
    "priceText": "30,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "보리굴비 한상(+가마솥밥)",
    "price": 35000,
    "priceText": "35,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "전복갈비찜 한상(+가마솥밥)",
    "price": 40000,
    "priceText": "40,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "코다리조림정식+시래기(+가마솥밥)",
    "price": 20000,
    "priceText": "20,000원",
    "description": "2인 이상",
    "isSignature": false,
    "photo": "07/photos/10.webp"
   },
   {
    "name": "보쌈정식(+가마솥밥)",
    "price": 18000,
    "priceText": "18,000원",
    "description": "2인 이상",
    "isSignature": false
   },
   {
    "name": "고등어구이 정식(+가마솥밥)",
    "price": 19000,
    "priceText": "19,000원",
    "description": "2인 이상",
    "isSignature": false,
    "photo": "07/photos/11.webp"
   },
   {
    "name": "코다리구이",
    "price": 32000,
    "priceText": "32,000원",
    "description": "단품",
    "isSignature": true
   },
   {
    "name": "매콤갈낙전골",
    "price": 60000,
    "priceText": "60,000원",
    "description": "갈비와 낙지를 넣은 매콤한 전골",
    "isSignature": false
   },
   {
    "name": "보쌈(중)",
    "price": 50000,
    "priceText": "50,000원",
    "isSignature": false
   },
   {
    "name": "콤비세트1(보쌈 중)",
    "price": 120000,
    "priceText": "120,000원",
    "description": "갈낙전골·코다리구이 포함 세트",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "1인 2~3만원"
  },
  "rating": 4.2,
  "ratingSource": "diningcode",
  "visitorReviewCount": 4,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "가마솥밥이 맛있어요"
   },
   {
    "label": "룸 있어요"
   },
   {
    "label": "단체석 있어요"
   },
   {
    "label": "코다리구이 대표"
   },
   {
    "label": "반찬이 깔끔해요"
   }
  ],
  "reviews": [
   {
    "text": "매장이 넓고 편해서 가족 식사나 모임에 잘 맞는다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/04.webp"
   },
   {
    "text": "한상 차림이 푸짐하고 가마솥밥 누룽지가 특히 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/09.webp"
   },
   {
    "text": "반찬이 자극적이지 않고 깔끔하다는 의견이에요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/13.webp"
   },
   {
    "text": "직원 응대가 퉁명스러웠다는 후기와 주차가 어렵다는 지적도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/17.webp"
   },
   {
    "text": "저녁 가격이 음식에 비해 비싸게 느껴진다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "07/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "다이닝코드에 무료주차 표시가 있으나 후기에선 자리 찾기 어렵다거나 주차불가라는 말도 있어 엇갈림",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "단체모임전문",
    "룸",
    "대형룸",
    "무료주차(표시)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "07/photos/10.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/03.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/04.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/05.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/06.webp",
    "kind": "food",
    "dish": "해물갈비찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/07.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/08.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/09.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/11.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/12.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/13.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/15.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/16.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/17.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/18.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/19.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/20.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/23.webp",
    "kind": "food",
    "dish": "돌솥밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/24.webp",
    "kind": "food",
    "dish": "돌솥밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/25.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/26.webp",
    "kind": "exterior",
    "dish": null,
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/27.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/29.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/30.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/31.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/33.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/34.webp",
    "kind": "food",
    "dish": "해물갈비찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/35.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/36.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/37.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/38.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1049,
    "height": 1312,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/39.webp",
    "kind": "food",
    "dish": "해물갈비찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   },
   {
    "file": "07/photos/40.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/20054517",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "사당역 13번 출구 인근 서초구 방배동(사당역 먹자골목)",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=Ge5F6urP4ilC"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 내용은 2026-10-24 저장본. 도보 2분·02-877-4000 번호는 다이닝코드에 실린 블로그 후기의 정보. 예약은 페이지 표시가 아니라 후기(룸 예약) 근거. 메뉴 구성이 9번 '정담이 깃든 사랑채'와 거의 같아 같은 계열로 보임. 결제수단 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-08",
  "slug": "08",
  "hub": "sadang",
  "name": "먹쇠돌쇠",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "1722131761",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1722131761",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "08/photos/26.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/08.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/10.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/11.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/12.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/13.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/14.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/15.webp",
    "kind": "food",
    "dish": "호박죽",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/16.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/17.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/18.webp",
    "kind": "food",
    "dish": "뚝배기불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/19.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/20.webp",
    "kind": "food",
    "dish": "계란말이",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/21.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/22.webp",
    "kind": "food",
    "dish": "흑돼지구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/23.webp",
    "kind": "food",
    "dish": "순두부찌개",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/24.webp",
    "kind": "food",
    "dish": "두루치기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/25.webp",
    "kind": "food",
    "dish": "미나리두루치기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/27.webp",
    "kind": "food",
    "dish": "제육볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/28.webp",
    "kind": "food",
    "dish": "삼치구이",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/29.webp",
    "kind": "food",
    "dish": "미나리두루치기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/30.webp",
    "kind": "food",
    "dish": "미나리두루치기",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/31.webp",
    "kind": "food",
    "dish": "두루치기",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/32.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1920,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/33.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/34.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   },
   {
    "file": "08/photos/36.webp",
    "kind": "food",
    "dish": "계란말이",
    "width": 1080,
    "height": 1351,
    "sourceUrl": "https://map.naver.com/p/entry/place/1722131761",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "포스퀘어 검색 제목상 남현동 소재로 보이나 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 검색 결과 제목에 포스퀘어 '먹쇠돌쇠 - 남현동'이 있었으나 페이지 접근이 막혀 내용 확인 불가(남현동이면 사당역 남쪽 관악구 쪽). polle·다이닝코드에서는 같은 가게를 찾지 못함. / 2차 조사: 검색 한도가 소진되어 추가 검색 못 함. 1차 결과(포스퀘어 '남현동' 제목) 외 새 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-09",
  "slug": "09",
  "hub": "sadang",
  "name": "정담이 깃든 사랑채",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "meat",
   "seafood",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "보쌈과 코다리구이가 대표인 사당역 한정식집으로, 개별 룸과 대형 룸을 갖춰 모임 자리로 쓰기 좋아요.",
  "address": {
   "road": "서울특별시 서초구 방배천로2길 7 2층",
   "jibun": "서울특별시 서초구 방배동 450-17"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "14번 출구",
   "meters": 135,
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:20",
     "close": "22:00",
     "lastOrder": "20:00",
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 주간표 기준 매일 11:20~22:00, 라스트오더 20:00. 브레이크타임·정기휴무 정보 없음",
   "known": true
  },
  "phone": "0507-1386-5800",
  "naverPlaceId": "92093012",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/92093012",
  "menu": [
   {
    "name": "보쌈(중)",
    "price": 50000,
    "priceText": "50,000원",
    "isSignature": true
   },
   {
    "name": "보쌈(대)",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": false
   },
   {
    "name": "코다리구이",
    "price": 32000,
    "priceText": "32,000원",
    "description": "꾸덕하게 구운 코다리",
    "isSignature": true
   },
   {
    "name": "전복갈비찜",
    "price": 90000,
    "priceText": "90,000원",
    "isSignature": false
   },
   {
    "name": "갈비낙지전골",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": false
   },
   {
    "name": "문어보쌈",
    "price": 72000,
    "priceText": "72,000원",
    "isSignature": false,
    "photo": "09/photos/10.webp"
   },
   {
    "name": "해물파전",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": false
   },
   {
    "name": "한우육회",
    "price": 42000,
    "priceText": "42,000원",
    "isSignature": false
   },
   {
    "name": "낙지볶음",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "콤비 set1(4인)",
    "price": 120000,
    "priceText": "120,000원",
    "description": "4인 세트",
    "isSignature": false
   },
   {
    "name": "보쌈정식",
    "price": 16000,
    "priceText": "16,000원",
    "description": "평일 15시까지",
    "isSignature": false
   },
   {
    "name": "코다리구이정식",
    "price": 16000,
    "priceText": "16,000원",
    "description": "평일 15시까지",
    "isSignature": false
   },
   {
    "name": "후식냉면",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "1인 2.5~3.5만원"
  },
  "rating": 4,
  "ratingSource": "diningcode",
  "visitorReviewCount": 6,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "룸 있어요"
   },
   {
    "label": "보쌈이 대표"
   },
   {
    "label": "반찬이 푸짐해요"
   },
   {
    "label": "직원이 친절해요"
   },
   {
    "label": "모임하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "맛에 대한 평가는 대체로 좋다는 의견이에요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/04.webp"
   },
   {
    "text": "밑반찬이 넉넉하게 나온다는 후기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/08.webp"
   },
   {
    "text": "룸이 있어 회식이나 가족 모임에 알맞다는 평이에요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/12.webp"
   },
   {
    "text": "직원이 친절하다는 의견이 많지만 비싼 메뉴를 권하는 느낌이었다는 후기도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/15.webp"
   },
   {
    "text": "가격은 보통이라는 의견이 많고 다소 비싸다는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "09/photos/20.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "후기 엇갈림: 근처 병원 주차장을 유료로 썼다는 글과 소규모 주차가 가능했다는 글",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸 2",
    "대형룸 1"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "09/photos/10.webp",
    "kind": "food",
    "dish": "문어보쌈",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/03.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/04.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/05.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/06.webp",
    "kind": "food",
    "dish": "버섯불고기",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/07.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/08.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/09.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/11.webp",
    "kind": "food",
    "dish": "해물갈비전골",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/12.webp",
    "kind": "food",
    "dish": "훈제오리",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/13.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/14.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/15.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/16.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/17.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/18.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/20.webp",
    "kind": "food",
    "dish": "생선찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/21.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/22.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/24.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/25.webp",
    "kind": "food",
    "dish": "돌솥밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/26.webp",
    "kind": "food",
    "dish": "오징어볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/27.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/28.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/29.webp",
    "kind": "food",
    "dish": "돌솥밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/30.webp",
    "kind": "food",
    "dish": "나물무침",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/31.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/32.webp",
    "kind": "food",
    "dish": "불고기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/33.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/34.webp",
    "kind": "food",
    "dish": "생선찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/35.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/36.webp",
    "kind": "food",
    "dish": "해물갈비찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/37.webp",
    "kind": "food",
    "dish": "생선찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/38.webp",
    "kind": "food",
    "dish": "한정식",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/41.webp",
    "kind": "food",
    "dish": "나물",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/42.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/43.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/44.webp",
    "kind": "food",
    "dish": "코다리조림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/45.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   },
   {
    "file": "09/photos/46.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/92093012",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "사당역 13·14번 출구 인근 서초구 방배동",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=ezslIuV34UGJ"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 내용은 2026-10-24 저장본. 14번 출구 135m는 다이닝코드에 실린 블로그 후기 기준. 예약은 후기(2~3일 전 예약) 근거. 라스트오더 20:00은 마감 22:00에 비해 이른 편이라 재확인 권장. 7번 '정담은'과 메뉴가 거의 같음. 결제수단 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-10",
  "slug": "10",
  "hub": "sadang",
  "name": "화씨이육공 사당점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "1080492815",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1080492815",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "10/photos/02.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/19.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/01.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/03.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1024,
    "height": 1024,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/15.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/17.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/20.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/21.webp",
    "kind": "food",
    "dish": "된장찌개",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/22.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/23.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/24.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/25.webp",
    "kind": "food",
    "dish": "구운치즈",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/26.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/27.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/28.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/29.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/30.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/31.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/32.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/33.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/34.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/35.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/36.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/37.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/38.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/39.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/40.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/41.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/42.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/43.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/44.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/45.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/46.webp",
    "kind": "food",
    "dish": "구운치즈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/47.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/49.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   },
   {
    "file": "10/photos/50.webp",
    "kind": "food",
    "dish": "숙성삼겹살",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1080492815",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 프로필(사당역 삼겹살·청국장)은 검색되나 페이지 내용이 비어서 읽지 못함. 식신·당근·블로그 사본 페이지도 열리지 않음. / 2차 조사: 다이닝코드 프로필(rid=zm0lKv5Igtxf)·'사당역 청국장' 목록·콜키지 순위 페이지 모두 본문이 비어 옴. 식신(P/1354765)·당근 페이지 오류, 카카오맵 robots 차단. jp.blog-korea.com 글은 네이버 블로그 사본으로 보여 열지 않음. 브랜드 공식 사이트·가맹 메뉴 정보도 찾지 못함. 다이닝코드 제목상 '사당역 삼겹살, 청국장' 가게로만 확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-11",
  "slug": "11",
  "hub": "sadang",
  "name": "우대옥 사당본점",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "intro": "직원이 고기를 구워 주는 소갈비 전문점으로, 꽃갈비가 대표예요. 카페처럼 깔끔한 실내라 데이트나 모임 자리로도 찾아요.",
  "address": {
   "road": "서울특별시 서초구 방배천로4길 15-17 1층",
   "jibun": "서울특별시 서초구 방배동 451-4"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "11번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "16:00",
     "close": "23:30",
     "lastOrder": "22:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    }
   ],
   "holiday": "매주 일요일",
   "note": "다이닝코드 기준 16:00~23:30, 일요일 휴무. 라스트오더 22:30은 블로그 후기 기준. 브레이크타임 없음으로 보임(명시 없음)",
   "known": true
  },
  "phone": "0507-1339-6749",
  "naverPlaceId": "1114403653",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1114403653",
  "menu": [
   {
    "name": "우대옥꽃갈비(300g)",
    "price": 37000,
    "priceText": "37,000원",
    "description": "직원이 구워 주는 대표 소갈비",
    "isSignature": true
   },
   {
    "name": "본 포갈비(180g)",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": true
   },
   {
    "name": "낙엽살(180g)",
    "price": 22000,
    "priceText": "22,000원",
    "isSignature": false
   },
   {
    "name": "깻잎육회(180g)",
    "price": 23000,
    "priceText": "23,000원",
    "isSignature": false,
    "photo": "11/photos/12.webp"
   },
   {
    "name": "표고된장술밥",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "가격 미확인",
    "isSignature": false
   },
   {
    "name": "냉밀면/비빔밀면",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "가격 미확인",
    "isSignature": false
   },
   {
    "name": "치즈계란찜",
    "price": null,
    "priceText": "가격 정보 없음",
    "description": "가격 미확인",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 4.7,
  "ratingSource": "diningcode",
  "visitorReviewCount": 5,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "고기를 구워줘요"
   },
   {
    "label": "꽃갈비가 대표"
   },
   {
    "label": "실내가 깔끔해요"
   },
   {
    "label": "미역국 서비스"
   },
   {
    "label": "일요일 휴무"
   }
  ],
  "reviews": [
   {
    "text": "직원이 구워 주는 고기가 부드럽고 육즙이 많다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/02.webp"
   },
   {
    "text": "함께 나오는 타다끼와 소고기 미역국, 후식까지 만족스럽다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/08.webp"
   },
   {
    "text": "카페 같은 깔끔한 분위기라 회식·가족 모임·데이트에 두루 추천된다는 의견이에요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/12.webp"
   },
   {
    "text": "품질에 비해 가격이 적당하다는 평과 조금 비싸다는 평이 함께 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/18.webp"
   },
   {
    "text": "불판 연기가 손님 쪽으로 온다는 지적이 있었어요.",
    "summary": true,
    "keywords": [],
    "photo": "11/photos/21.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "페이지에 없음. 블로그는 근처 사당역 공영주차장 이용을 안내",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약",
    "단체 예약 시 좌석 세팅(후기)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "11/photos/06.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/01.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/02.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/03.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/07.webp",
    "kind": "food",
    "dish": "육회비빔밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/08.webp",
    "kind": "food",
    "dish": "국수",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/09.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/11.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 719,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/12.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/14.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 718,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/16.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/17.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/18.webp",
    "kind": "food",
    "dish": "국수",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/19.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/20.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 718,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/21.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/22.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/23.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/24.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/25.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/26.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/28.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/30.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/31.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/32.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/33.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/34.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/35.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/36.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/37.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/38.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/39.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/40.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/42.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/43.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1353,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/44.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/45.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/46.webp",
    "kind": "food",
    "dish": "디저트",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/47.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/49.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   },
   {
    "file": "11/photos/50.webp",
    "kind": "food",
    "dish": "우대갈비",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1114403653",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드 표기명은 '우대옥', 블로그에서 사당본점으로 부름. 사당역 11번 출구 쪽 서초구 방배동",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=7uIfz9utwGGp"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 꽃갈비 가격은 다이닝코드 37,000원, 한 블로그는 35,000원(다이닝코드를 최신으로 봄). 깻잎육회 가격은 블로그 기준. 11번 출구·도보 4~10분은 블로그마다 달라 도보 시간은 비움. 메뉴가 적어 가격 확인된 항목은 4개. 결제수단 미확인."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-12",
  "slug": "12",
  "hub": "sadang",
  "name": "우담정",
  "category": "bbq",
  "categoryLabel": "고기구이",
  "foodTags": [
   "meat"
  ],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "12784071",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/12784071",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "12/photos/15.webp",
    "kind": "food",
    "dish": "한우안심",
    "width": 1080,
    "height": 899,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/02.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/01.webp",
    "kind": "food",
    "dish": "한우안심",
    "width": 1080,
    "height": 800,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/03.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/04.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 713,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/08.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/09.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 804,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/11.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/14.webp",
    "kind": "food",
    "dish": "한우채끝",
    "width": 1080,
    "height": 935,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/16.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/17.webp",
    "kind": "food",
    "dish": "한우꽃등심",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/18.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/19.webp",
    "kind": "food",
    "dish": "한우안심",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/21.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/22.webp",
    "kind": "food",
    "dish": "양념갈비",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/23.webp",
    "kind": "food",
    "dish": "갈비탕",
    "width": 1080,
    "height": 612,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/24.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/25.webp",
    "kind": "food",
    "dish": "한우구이",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/26.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/29.webp",
    "kind": "food",
    "dish": "한우채끝",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/30.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/31.webp",
    "kind": "food",
    "dish": "육회비빔밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/32.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/33.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/34.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/35.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/36.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/37.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1351,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/38.webp",
    "kind": "food",
    "dish": "한우채끝",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/40.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/41.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/42.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/43.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/44.webp",
    "kind": "food",
    "dish": "반찬",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/45.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/46.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/47.webp",
    "kind": "food",
    "dish": "한우모둠",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/48.webp",
    "kind": "food",
    "dish": "양념갈비",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   },
   {
    "file": "12/photos/49.webp",
    "kind": "food",
    "dish": "한우구이",
    "width": 1080,
    "height": 1351,
    "sourceUrl": "https://map.naver.com/p/entry/place/12784071",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 식신 페이지(고기/구이류)는 검색되나 열리지 않았고, 당근 동네가게 페이지도 열리지 않음. 다이닝코드의 '우담정'은 광주 서구 가게라 다른 곳. 네이버 블로그 사본 사이트는 규칙상 열지 않음. / 2차 조사: 식신(P/394319)·당근 페이지 모두 오류. 다이닝코드 '우담정'은 광주 서구·부산 구서동 등 다른 지역 가게뿐. 114.co.kr에서도 사당 쪽 우담정을 찾지 못함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-13",
  "slug": "13",
  "hub": "sadang",
  "name": "사당룸 이자카야 시오리",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": "회가 섞인 이자카야면 더 좋음",
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "1505732937",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1505732937",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "13/photos/13.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/01.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/02.webp",
    "kind": "food",
    "dish": "모츠나베",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/03.webp",
    "kind": "food",
    "dish": "해물크림파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/06.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/07.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/08.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/09.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/10.webp",
    "kind": "food",
    "dish": "연어사시미",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/11.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/12.webp",
    "kind": "food",
    "dish": "참치사시미",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/14.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/15.webp",
    "kind": "food",
    "dish": "해물크림파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/17.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/18.webp",
    "kind": "food",
    "dish": "방어사시미",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/19.webp",
    "kind": "food",
    "dish": "연어사시미",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/20.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/21.webp",
    "kind": "food",
    "dish": "연어샐러드",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/22.webp",
    "kind": "food",
    "dish": "연어샐러드",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/23.webp",
    "kind": "food",
    "dish": "모찌리도후",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/24.webp",
    "kind": "food",
    "dish": "새우튀김",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/25.webp",
    "kind": "food",
    "dish": "해물나베",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   },
   {
    "file": "13/photos/26.webp",
    "kind": "food",
    "dish": "모둠사시미",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1505732937",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 체험단 모집 사이트(디너의여왕)에 '[서울 서초] 사당룸 이자카야 시오리' 페이지가 검색되나 열리지 않음(서초구 쪽 사당역 인근으로 추정되나 미확인). polle·다이닝코드에서는 찾지 못함. / 2차 조사: 디너의여왕 체험단 페이지(taste/1031272) 다시 시도했으나 오류. 다이닝코드 '사당역 개별룸'·'룸술집' 목록은 본문이 비어 옴. 다이닝코드 '이자카야 룸 - 사당역 이자카야'라는 다른 프로필도 검색되나 같은 가게인지 불명이고 본문도 비어 있어 쓰지 않음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-14",
  "slug": "14",
  "hub": "sadang",
  "name": "할맥레드 사당역점",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": null,
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "2083045923",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2083045923",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "14/photos/19.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/03.webp",
    "kind": "food",
    "dish": "칵테일",
    "width": 1080,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/04.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/10.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/11.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/16.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/17.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/18.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/20.webp",
    "kind": "food",
    "dish": "감자전",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/21.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/22.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/23.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/24.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/25.webp",
    "kind": "food",
    "dish": "디저트",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/26.webp",
    "kind": "food",
    "dish": "갈릭치킨",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/27.webp",
    "kind": "food",
    "dish": "감자전",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/33.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/34.webp",
    "kind": "food",
    "dish": "생맥주",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/35.webp",
    "kind": "food",
    "dish": "라면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   },
   {
    "file": "14/photos/37.webp",
    "kind": "food",
    "dish": "보쌈",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2083045923",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "알바몬 채용공고 제목에 '[직영점] 할맥레드 서울사당역점'이 있어 사당역 직영점이 있는 것으로 보이나 주소 미확인",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 네이버 지도·블로그 정보를 옮겨 싣는 외부 지도 사이트에 페이지가 있었으나, 규칙(네이버 콘텐츠 우회 금지)에 따라 그 내용은 쓰지 않음. polle·다이닝코드·테이블링에서는 사당역점을 찾지 못함(여의도점만 있음). / 2차 조사: 알바몬 채용공고 제목에 '[직영점] 할맥레드 서울사당역점'이 있어 사당역 직영점이 실재하는 것으로 보이나 공고 본문(주소 등)은 불러오지 못함. 테이블링 여의도점은 robots 차단. 참고로 Threads 검색 요약에 할맥레드 여의도점(2024) 기준 할맥 300ml 3,300원·500ml 4,500원, 우삼겹라볶이 15,000원, 30cm치즈롱돈까스 13,000원이 있었으나 다른 지점·과거 가격이라 메뉴에는 넣지 않음. mapz.dododo.co.kr는 네이버 정보 재게시로 보여 열지 않음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-15",
  "slug": "15",
  "hub": "sadang",
  "name": "피쉬회포차 사당점",
  "category": "pub",
  "categoryLabel": "술집·이자카야",
  "foodTags": [
   "drinks"
  ],
  "scenarioRole": "해물 포차면 더 좋음",
  "address": {},
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "304489414",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/304489414",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "15/photos/37.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/01.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/02.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/03.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/04.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/05.webp",
    "kind": "food",
    "dish": "연어회",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/06.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/07.webp",
    "kind": "food",
    "dish": "가리비라면",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/08.webp",
    "kind": "food",
    "dish": "단새우",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/09.webp",
    "kind": "food",
    "dish": "산낙지",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/10.webp",
    "kind": "food",
    "dish": "육회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/11.webp",
    "kind": "food",
    "dish": "성게알",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/12.webp",
    "kind": "food",
    "dish": "육회물회",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/15.webp",
    "kind": "food",
    "dish": "물회",
    "width": 1080,
    "height": 812,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/16.webp",
    "kind": "food",
    "dish": "백합회",
    "width": 1080,
    "height": 1246,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/17.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 896,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/18.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/21.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/22.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/23.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/27.webp",
    "kind": "food",
    "dish": "곱창",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/28.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/29.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/30.webp",
    "kind": "food",
    "dish": "새우회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/31.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/32.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/33.webp",
    "kind": "food",
    "dish": "새우회",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/34.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/35.webp",
    "kind": "food",
    "dish": "홍합탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/36.webp",
    "kind": "food",
    "dish": "생선구이",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/38.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/39.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/40.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/41.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/42.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/43.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/44.webp",
    "kind": "food",
    "dish": "홍합탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/45.webp",
    "kind": "food",
    "dish": "고등어구이",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/46.webp",
    "kind": "food",
    "dish": "방어회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   },
   {
    "file": "15/photos/47.webp",
    "kind": "food",
    "dish": "홍합탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/304489414",
    "noFaceChecked": true
   }
  ],
  "sameBranch": null,
  "branchNote": "확인 가능한 공개 출처를 찾지 못해 지점 확인 불가",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. polle·다이닝코드·테이블링에서 같은 이름의 가게를 찾지 못함. 사당의 '우리회포차' 등 다른 회포차만 검색됨. 관련해 보이는 블로그·안내 페이지는 열리지 않음. / 2차 조사: 검색 한도 소진으로 추가 검색 못 함. 새 정보 없음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-16",
  "slug": "16",
  "hub": "sadang",
  "name": "샤브리샤브샤브",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "soup",
   "meat"
  ],
  "scenarioRole": "국물",
  "intro": "사당역 근처 건물 3층에 있는 샤브샤브집으로, 꽃등심 샤브가 대표로 알려져 있어요. 신선한 채소를 강조하는 곳이라 회식 자리로도 소개돼요.",
  "address": {
   "road": "서울 서초구 방배천로2길 21 3층"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 접근 가능한 출처를 찾지 못함(다이닝코드 페이지 본문이 비어 있었고 식신·테이블링·당근은 접근 차단).",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "36046241",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/36046241",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "샤브샤브 전문"
   },
   {
    "label": "꽃등심 샤브"
   },
   {
    "label": "채소가 신선해요"
   },
   {
    "label": "회식 장소로 소개돼요"
   },
   {
    "label": "사당역 근처 3층"
   }
  ],
  "reviews": [
   {
    "text": "매장이 깔끔하고 샤브샤브 맛이 좋다는 소개가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/03.webp"
   },
   {
    "text": "사당역 근처 회식 장소로 추천하는 글이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/10.webp"
   },
   {
    "text": "주인이 신선한 채소를 샤브샤브의 핵심으로 꼽는다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "16/photos/13.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "회식 장소로 소개됨(여행 블로그)"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "16/photos/01.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 605,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/06.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1060,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/02.webp",
    "kind": "food",
    "dish": "샤브샤브 모둠",
    "width": 960,
    "height": 537,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/03.webp",
    "kind": "food",
    "dish": "해물 모둠",
    "width": 500,
    "height": 280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/04.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 500,
    "height": 280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 741,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/09.webp",
    "kind": "food",
    "dish": "해물 모둠",
    "width": 1080,
    "height": 863,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/10.webp",
    "kind": "food",
    "dish": "낙지볶음",
    "width": 1080,
    "height": 806,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/11.webp",
    "kind": "food",
    "dish": "골뱅이소면",
    "width": 981,
    "height": 918,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/12.webp",
    "kind": "food",
    "dish": "불고기전골",
    "width": 1080,
    "height": 933,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/13.webp",
    "kind": "food",
    "dish": "두부김치",
    "width": 1080,
    "height": 1121,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/14.webp",
    "kind": "food",
    "dish": "해물파전",
    "width": 1080,
    "height": 941,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/15.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1104,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/16.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 811,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/17.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/18.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/19.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 949,
    "height": 632,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/20.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/21.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/22.webp",
    "kind": "food",
    "dish": "샤브샤브 상차림",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/23.webp",
    "kind": "food",
    "dish": "해물 샤브샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/24.webp",
    "kind": "food",
    "dish": "해물 샤브샤브",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/25.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/26.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/27.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/28.webp",
    "kind": "food",
    "dish": "아이스크림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/29.webp",
    "kind": "food",
    "dish": "아이스크림",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/30.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/32.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/33.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/34.webp",
    "kind": "food",
    "dish": "소고기 샤브샤브",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/35.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/36.webp",
    "kind": "food",
    "dish": "아이스크림",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/37.webp",
    "kind": "food",
    "dish": "샤브샤브 상차림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/38.webp",
    "kind": "food",
    "dish": "음료",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/39.webp",
    "kind": "food",
    "dish": "죽",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/40.webp",
    "kind": "food",
    "dish": "샤브샤브 상차림",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/41.webp",
    "kind": "food",
    "dish": "샤브샤브 상차림",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/42.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   },
   {
    "file": "16/photos/44.webp",
    "kind": "food",
    "dish": "샤브샤브",
    "width": 600,
    "height": 600,
    "sourceUrl": "https://map.naver.com/p/entry/place/36046241",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "주소가 방배천로2길 21(사당역 인근)로 사당 허브 범위 안. 다이닝코드 제목에 '사당역 샤브샤브, 꽃등심'으로 표기.",
  "dataQuality": "partial",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://suggestravel.com/%EC%82%AC%EB%8B%B9%EC%97%AD-%EB%A7%9B%EC%A7%91/",
    "https://www.diningcode.com/profile.php?rid=47cwcNgx9IBT"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 자료가 매우 적음. 다이닝코드 프로필은 본문이 비어 와서 검색결과 제목('꽃등심 맛집')만 사용. 식신·테이블링·당근 페이지는 차단/오류. 전화·영업시간·메뉴·가격·평점 모두 미확보. 블로그가 소개한 홈페이지 주소는 네이버 계열(modoo)이라 열지 않음. 리뷰 요약은 블로그 한 곳 기반이라 대표성이 낮음. / 2차 조사: 다이닝코드 페이지는 여전히 본문이 비어 있고 식신·테이블링·카카오맵은 차단. 검색 한도 소진으로 추가 경로 확보 못 함."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-17",
  "slug": "17",
  "hub": "sadang",
  "name": "조개밭",
  "category": "shabu",
  "categoryLabel": "샤브·전골",
  "foodTags": [
   "soup",
   "seafood",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "사당역 가까운 2층의 조개 전골·칼국수 집이에요. 큰 냄비에 조개를 듬뿍 끓여 먹고 칼국수로 마무리하는 구성이 중심이에요.",
  "address": {
   "road": "서울 서초구 방배천로 8 2층"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 출처를 찾지 못함.",
   "known": false
  },
  "phone": "02-588-5988",
  "naverPlaceId": "1757739591",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1757739591",
  "menu": [
   {
    "name": "황제스페셜",
    "price": 119000,
    "priceText": "119,000원",
    "description": "조개·해산물을 크게 모은 대형 전골 구성",
    "isSignature": true
   },
   {
    "name": "조개전골",
    "price": 49000,
    "priceText": "49,000원",
    "description": "여러 조개를 넣고 끓이는 전골",
    "isSignature": true,
    "photo": "17/photos/10.webp"
   },
   {
    "name": "조개칼국수",
    "price": 11000,
    "priceText": "11,000원",
    "description": "맑은 조개 국물 칼국수(얼큰하게 선택 가능)",
    "isSignature": false,
    "photo": "17/photos/28.webp"
   },
   {
    "name": "얼큰모듬칼국수",
    "price": 14000,
    "priceText": "14,000원",
    "description": "매콤한 국물에 해물을 더한 칼국수",
    "isSignature": false,
    "photo": "17/photos/28.webp"
   },
   {
    "name": "전복모듬칼국수",
    "price": 17000,
    "priceText": "17,000원",
    "description": "전복이 들어간 모듬 칼국수",
    "isSignature": false,
    "photo": "17/photos/28.webp"
   },
   {
    "name": "점심 칼국수 곱빼기",
    "price": 11000,
    "priceText": "11,000원",
    "description": "점심에는 곱빼기 추가금 없음",
    "isSignature": false,
    "photo": "17/photos/28.webp"
   },
   {
    "name": "콩국수",
    "price": 11000,
    "priceText": "11,000원",
    "description": "국산 콩을 직접 갈아 만든 계절 메뉴",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 45000,
   "label": "1인 3~4만원"
  },
  "rating": 3.6,
  "ratingSource": "polle",
  "visitorReviewCount": 2,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "조개전골이 푸짐해요"
   },
   {
    "label": "국물이 시원해요"
   },
   {
    "label": "칼국수로 마무리"
   },
   {
    "label": "반찬이 알차요"
   },
   {
    "label": "저녁엔 대기 있어요"
   }
  ],
  "reviews": [
   {
    "text": "조개전골과 칼국수 세트를 함께 먹는 사람이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/02.webp"
   },
   {
    "text": "해산물이 신선하다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/06.webp"
   },
   {
    "text": "곁들여 나오는 만두·보리밥 같은 반찬이 좋다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/09.webp"
   },
   {
    "text": "평일 저녁에도 잠깐 기다려야 했다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "17/photos/12.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레에 '주차가능' 표시, 무료 여부는 미확인",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "주차가능(뽈레 태그)",
    "리뷰 1건: 예약을 받지 않는 것 같다고 언급",
    "평일 저녁 10~15분 대기 사례"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "17/photos/03.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/01.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/02.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/04.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/05.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/06.webp",
    "kind": "food",
    "dish": "문어",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/07.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/08.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/09.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1619,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/10.webp",
    "kind": "food",
    "dish": "조개전골",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/11.webp",
    "kind": "food",
    "dish": "조개전골",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/12.webp",
    "kind": "food",
    "dish": "오징어튀김",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/13.webp",
    "kind": "food",
    "dish": "조개전골",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/14.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/16.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 851,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/17.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 851,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/18.webp",
    "kind": "food",
    "dish": "석화",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/20.webp",
    "kind": "food",
    "dish": "조개전골",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/24.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/25.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/26.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/27.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/28.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/29.webp",
    "kind": "food",
    "dish": "오징어튀김",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/31.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/32.webp",
    "kind": "food",
    "dish": "석화",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/33.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/34.webp",
    "kind": "food",
    "dish": "조개전골",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/35.webp",
    "kind": "food",
    "dish": "조개탕",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/36.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/37.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/38.webp",
    "kind": "food",
    "dish": "오징어튀김",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/39.webp",
    "kind": "food",
    "dish": "오징어튀김",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/40.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/41.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/42.webp",
    "kind": "food",
    "dish": "비빔밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/43.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/44.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/45.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/46.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/47.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/48.webp",
    "kind": "menuBoard",
    "dish": null,
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/49.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   },
   {
    "file": "17/photos/50.webp",
    "kind": "food",
    "dish": "조개찜",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1757739591",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "뽈레에 '조개밭 사당본점', 주소 방배천로 8 2층(사당역 인근).",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://polle.com/place/3DbW78/%EC%A1%B0%EA%B0%9C%EB%B0%AD"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 다이닝코드 프로필은 본문이 비어 와 사용 못 함. 영업시간·역 출구 정보 없음. 예산은 전골 49,000원 + 칼국수/사이드 기준 3인 추정."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-18",
  "slug": "18",
  "hub": "sadang",
  "name": "바오로차이나 사당점",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "meat",
   "seafood",
   "noodle",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "사당역 12번 출구 쪽 2층에 있는 코스 중심의 중식당이에요. 개별룸과 대형룸이 있어 가족 모임이나 회식에 많이 찾아요.",
  "address": {
   "road": "서울 서초구 방배천로 12-9 성도빌딩 2층",
   "jibun": "서울 서초구 방배동 450-10"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "12번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "21:30",
     "lastOrder": "20:20",
     "breakTime": "15:20-17:00",
     "closed": false
    }
   ],
   "note": "다이닝코드 표기(요일별 동일). 정기휴무는 출처에 없음. 도보 시간은 블로그마다 3~5분으로 달라 비움.",
   "known": true
  },
  "phone": "0507-1377-7423",
  "naverPlaceId": "1106010383",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1106010383",
  "menu": [
   {
    "name": "생 등심 꼬치 탕수육",
    "price": 32000,
    "priceText": "32,000원",
    "description": "생등심을 꼬치처럼 튀긴 탕수육",
    "isSignature": true
   },
   {
    "name": "호두크림새우",
    "price": 38000,
    "priceText": "38,000원",
    "description": "호두를 곁들인 크림새우",
    "isSignature": true,
    "photo": "18/photos/10.webp"
   },
   {
    "name": "감태전복 해물누룽지탕",
    "price": 58000,
    "priceText": "58,000원",
    "description": "전복과 해물이 든 누룽지탕",
    "isSignature": false,
    "photo": "18/photos/06.webp"
   },
   {
    "name": "홍콩식 XO팔보채",
    "price": 48000,
    "priceText": "48,000원",
    "isSignature": false,
    "photo": "18/photos/15.webp"
   },
   {
    "name": "바게트 멘보샤",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false,
    "photo": "18/photos/11.webp"
   },
   {
    "name": "고추 유린기",
    "price": 36000,
    "priceText": "36,000원",
    "isSignature": false,
    "photo": "18/photos/13.webp"
   },
   {
    "name": "오향장육",
    "price": 52000,
    "priceText": "52,000원",
    "isSignature": false,
    "photo": "18/photos/12.webp"
   },
   {
    "name": "진짜 차돌 짬뽕",
    "price": 17000,
    "priceText": "17,000원",
    "description": "차돌박이를 올린 짬뽕",
    "isSignature": false,
    "photo": "18/photos/07.webp"
   },
   {
    "name": "라드유짜장면+계란후라이",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false,
    "photo": "18/photos/01.webp"
   },
   {
    "name": "소안심 우육탕면",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   },
   {
    "name": "디너코스 A (3인 이상)",
    "price": 55000,
    "priceText": "55,000원",
    "description": "1인 가격, 점심에도 가능",
    "isSignature": false
   },
   {
    "name": "디너코스 B (3인 이상)",
    "price": 75000,
    "priceText": "75,000원",
    "description": "1인 가격",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 40000,
   "max": 55000,
   "label": "1인 4~5만원"
  },
  "rating": 4.8,
  "ratingSource": "diningcode",
  "visitorReviewCount": 16,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "룸이 있어요"
   },
   {
    "label": "코스 요리 가성비"
   },
   {
    "label": "탕수육이 인기"
   },
   {
    "label": "가족 모임에 좋아요"
   },
   {
    "label": "응대가 친절해요"
   }
  ],
  "reviews": [
   {
    "text": "코스 구성이 가격에 비해 알차다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/02.webp"
   },
   {
    "text": "생등심 탕수육과 호두크림새우를 자주 추천해요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/07.webp"
   },
   {
    "text": "직원 응대가 친절하다는 이야기가 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/11.webp"
   },
   {
    "text": "분위기가 깔끔하고 고급스러워 가족 외식에 좋다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/14.webp"
   },
   {
    "text": "간이 순하고 약간 기름지다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "18/photos/17.webp"
   }
  ],
  "amenities": {
   "parking": "free",
   "parkingNote": "다이닝코드 리뷰 태그에 무료주차·발렛주차. 무료 시간은 블로그 정보라 확인 필요",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸",
    "대형룸",
    "발렛파킹",
    "유아의자",
    "포장",
    "배달",
    "3인 이상 코스"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "18/photos/08.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/01.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 964,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/02.webp",
    "kind": "food",
    "dish": "중식 모둠",
    "width": 1080,
    "height": 731,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/05.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/06.webp",
    "kind": "food",
    "dish": "누룽지탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/07.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/09.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/10.webp",
    "kind": "food",
    "dish": "호두크림새우",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/11.webp",
    "kind": "food",
    "dish": "멘보샤",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/12.webp",
    "kind": "food",
    "dish": "오향장육",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/13.webp",
    "kind": "food",
    "dish": "유린기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/14.webp",
    "kind": "food",
    "dish": "난자완스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/15.webp",
    "kind": "food",
    "dish": "팔보채",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/16.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/17.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 648,
    "height": 644,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/18.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/19.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/21.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/22.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/23.webp",
    "kind": "food",
    "dish": "팔보채",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/24.webp",
    "kind": "food",
    "dish": "탕수육 소스",
    "width": 995,
    "height": 663,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/25.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/26.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/27.webp",
    "kind": "food",
    "dish": "누룽지탕",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/28.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/31.webp",
    "kind": "food",
    "dish": "유린기",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/32.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/33.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/34.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/35.webp",
    "kind": "food",
    "dish": "호두크림새우",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/36.webp",
    "kind": "food",
    "dish": "유린기",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/37.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/38.webp",
    "kind": "food",
    "dish": "호두크림새우",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/39.webp",
    "kind": "food",
    "dish": "간짜장",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/40.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/42.webp",
    "kind": "food",
    "dish": "짜장면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/43.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/44.webp",
    "kind": "food",
    "dish": "가지덮밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/45.webp",
    "kind": "food",
    "dish": "류산슬",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/46.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/47.webp",
    "kind": "food",
    "dish": "찹쌀탕수육",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   },
   {
    "file": "18/photos/48.webp",
    "kind": "food",
    "dish": "짬뽕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1106010383",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "방배천로 12-9 2층(방배동 450-10), 사당역 12번 출구 쪽.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=oPac3mua5Ddw",
    "https://polle.com/place/4gdE94/%EB%B0%94%EC%98%A4%EB%A1%9C%20%EC%B0%A8%EC%9D%B4%EB%82%98"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 평점은 3.5(리뷰 2~3개). 뽈레 전화는 050 안심번호 형태로 다르게 표기. 평일 점심특가(2인 이상, 14시까지) 1인 15,000/18,000원 있음. 예산은 디너코스 A 1인 55,000원 또는 단품 2~3개+식사 기준."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-19",
  "slug": "19",
  "hub": "sadang",
  "name": "표표마라탕 사당점",
  "category": "chinese",
  "categoryLabel": "중식",
  "foodTags": [
   "soup",
   "spicy",
   "meat",
   "noodle"
  ],
  "scenarioRole": "국물",
  "intro": "사당역 뒤 골목에 있는 마라탕·마라샹궈 집이에요. 볶음 요리와 꼬치까지 갖춰 혼밥부터 여럿이 나눠 먹기까지 두루 찾는 곳이에요.",
  "address": {
   "road": "서울 관악구 남현2길 8",
   "jibun": "서울 관악구 남현동 1057-18"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": "15:00-16:30",
     "closed": false
    }
   ],
   "holiday": "매주 화요일",
   "note": "다이닝코드 표기. 라스트오더 미표기. 한 블로그는 마감 22:30으로 적어 차이가 있음.",
   "known": true
  },
  "phone": "0507-1361-5188",
  "naverPlaceId": "1482543689",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1482543689",
  "menu": [
   {
    "name": "마라탕",
    "price": 9000,
    "priceText": "9,000원",
    "description": "재료를 골라 담는 국물 마라탕",
    "isSignature": true,
    "photo": "19/photos/08.webp"
   },
   {
    "name": "마라샹궈",
    "price": 10000,
    "priceText": "10,000원",
    "description": "재료를 골라 볶는 마라샹궈",
    "isSignature": true,
    "photo": "19/photos/02.webp"
   },
   {
    "name": "홍수육",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   },
   {
    "name": "어향육슬",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "향라닭날개",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "막창볶음",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "두부튀김",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "짜장면",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "꽃빵",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   },
   {
    "name": "물만두",
    "price": 6000,
    "priceText": "6,000원",
    "isSignature": false
   },
   {
    "name": "꼬치류",
    "price": 1000,
    "priceText": "개당 1,000원",
    "description": "1개 가격",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 15000,
   "max": 20000,
   "label": "1인 1.5~2만원"
  },
  "rating": 4.5,
  "ratingSource": "diningcode",
  "visitorReviewCount": 13,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "국물이 얼얼해요"
   },
   {
    "label": "마라샹궈 인기"
   },
   {
    "label": "가성비 좋아요"
   },
   {
    "label": "꼬치가 맛있어요"
   },
   {
    "label": "식사 시간엔 대기"
   }
  ],
  "reviews": [
   {
    "text": "마라탕과 마라샹궈 가격 차이가 크지 않아 부담 없다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/05.webp"
   },
   {
    "text": "마라샹궈 소스가 재료에 잘 배어 있다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/09.webp"
   },
   {
    "text": "꼬치와 마파두부 같은 곁들임도 맛있다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/12.webp"
   },
   {
    "text": "점심·저녁 피크에는 줄을 서야 한다는 말이 자주 나와요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/15.webp"
   },
   {
    "text": "동네 사람들이 자주 찾는 숨은 맛집이라는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "19/photos/18.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "블로그마다 주차 가능/불가로 엇갈림",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": false,
   "raw": [
    "셀프바",
    "배달",
    "혼밥 태그",
    "다찌석 언급"
   ]
  },
  "payments": [
   "서울페이(블로그 언급)"
  ],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "19/photos/08.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 720,
    "height": 960,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 771,
    "height": 480,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/02.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/05.webp",
    "kind": "food",
    "dish": "볶음밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/06.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/07.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/09.webp",
    "kind": "food",
    "dish": "꿔바로우",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/10.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/11.webp",
    "kind": "food",
    "dish": "크림새우",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/12.webp",
    "kind": "food",
    "dish": "지삼선",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/13.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/14.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/15.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/16.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/17.webp",
    "kind": "food",
    "dish": "마파두부밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/18.webp",
    "kind": "food",
    "dish": "마라탕",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   },
   {
    "file": "19/photos/19.webp",
    "kind": "food",
    "dish": "마라샹궈",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1482543689",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "관악구 남현2길 8(남현동 1057-18), 사당역 5·6번 출구 쪽 골목. 같은 이름의 봉천동 본점과는 다른 매장.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=uaufgxc3wz7V",
    "https://mapz.dododo.co.kr/view.php?id=10218"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 역 출구는 블로그마다 5번/6번, 도보 3~7분으로 달라 비움. 마감 시간은 다이닝코드 22:00과 블로그 22:30이 엇갈려 다이닝코드(더 최근 저장본) 기준. 훠궈 무한리필은 더 이상 안 한다는 후기 있음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-20",
  "slug": "20",
  "hub": "sadang",
  "name": "김재운 초밥사랑 이수점",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "raw",
   "seafood"
  ],
  "scenarioRole": "날것",
  "intro": "이수역과 사당역 사이 대로변 1층에 있는 초밥·회 전문점이에요. 초밥 세트부터 사시미, 덮밥, 우동·돈까스까지 고를 수 있어요.",
  "address": {
   "road": "서울 동작구 동작대로 69 1층",
   "jibun": "서울 동작구 사당동 1008-16"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:20",
     "close": "21:55",
     "lastOrder": "21:30",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "연중무휴",
   "note": "다이닝코드 표기(매일 동일). 브레이크타임 표기 없음. 연중무휴는 뽈레 태그와 블로그 기준.",
   "known": true
  },
  "phone": "0507-1479-8898",
  "naverPlaceId": "1696439981",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1696439981",
  "menu": [
   {
    "name": "사랑초밥(10p)",
    "price": 14000,
    "priceText": "14,000원",
    "description": "기본 모둠 초밥",
    "isSignature": true,
    "photo": "20/photos/23.webp"
   },
   {
    "name": "스페셜초밥(10p)",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false,
    "photo": "20/photos/23.webp"
   },
   {
    "name": "VIP초밥(14p)",
    "price": 29000,
    "priceText": "29,000원",
    "isSignature": false,
    "photo": "20/photos/23.webp"
   },
   {
    "name": "활광어 사시미(2~3인)",
    "price": 55000,
    "priceText": "55,000원",
    "description": "광어회",
    "isSignature": true
   },
   {
    "name": "모둠사시미",
    "price": 52000,
    "priceText": "52,000원",
    "isSignature": false
   },
   {
    "name": "3인 가족세트",
    "price": 90000,
    "priceText": "90,000원",
    "description": "초밥·회 등을 묶은 3인 세트",
    "isSignature": true
   },
   {
    "name": "짝꿍세트(2인)",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "생연어회덮밥",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false,
    "photo": "20/photos/06.webp"
   },
   {
    "name": "싱싱회덮밥",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false,
    "photo": "20/photos/06.webp"
   },
   {
    "name": "히레카츠(수제안심돈까스)",
    "price": 13000,
    "priceText": "13,000원",
    "description": "익힌 메뉴",
    "isSignature": false
   },
   {
    "name": "우동",
    "price": 10000,
    "priceText": "10,000원",
    "description": "익힌 메뉴",
    "isSignature": false,
    "photo": "20/photos/15.webp"
   },
   {
    "name": "캘리포니아롤",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 40000,
   "label": "1인 3~4만원"
  },
  "rating": 3.3,
  "ratingSource": "diningcode",
  "visitorReviewCount": 12,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "초밥 세트가 다양해요"
   },
   {
    "label": "점심특선 가성비"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "가족 외식에 무난"
   },
   {
    "label": "연중무휴"
   }
  ],
  "reviews": [
   {
    "text": "점심 특선은 가격 대비 괜찮다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/03.webp"
   },
   {
    "text": "맛은 무난하고 평범하다는 의견이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/06.webp"
   },
   {
    "text": "단품보다 세트로 여러 가지를 맛보기 좋다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/10.webp"
   },
   {
    "text": "양은 넉넉한 편이라는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "20/photos/13.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "뽈레는 주차 가능, 다이닝코드 태그는 주차불가, 블로그는 유료주차장 이용으로 엇갈림",
   "groupSeating": true,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "개별룸",
    "대형룸",
    "칸막이",
    "전화예약(뽈레)",
    "포장",
    "배달"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "20/photos/19.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/30.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/01.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/02.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/03.webp",
    "kind": "food",
    "dish": "참치초밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/04.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 960,
    "height": 721,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/05.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/06.webp",
    "kind": "food",
    "dish": "회덮밥",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/08.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/09.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/10.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/11.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 720,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/12.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/13.webp",
    "kind": "food",
    "dish": "규동",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/14.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/15.webp",
    "kind": "food",
    "dish": "우동",
    "width": 960,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/16.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/17.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/18.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/20.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/21.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/22.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/23.webp",
    "kind": "food",
    "dish": "초밥",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/24.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/25.webp",
    "kind": "food",
    "dish": "모둠회",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/26.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/27.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/28.webp",
    "kind": "food",
    "dish": "광어초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/29.webp",
    "kind": "food",
    "dish": "해물짬뽕우동",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/31.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/33.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   },
   {
    "file": "20/photos/35.webp",
    "kind": "food",
    "dish": "모둠초밥",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1696439981",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "동작구 동작대로 69 1층(사당동 1008-16), 이수역과 사당역 사이. 공덕·영등포 등 다른 지점과 구분됨.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=q1crDml0tuNN",
    "https://polle.com/place/38bu3f/%EA%B9%80%EC%9E%AC%EC%9A%B4%20%EC%B4%88%EB%B0%A5%EC%82%AC%EB%9E%91"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 전화 02-598-8887, 다이닝코드 0507-1479-8898(더 최근 저장본) 사용. 뽈레 평점도 3.3(리뷰 3). 가격은 뽈레(구버전)와 다이닝코드가 일부 달라 다이닝코드 기준. 회·초밥 위주라 raw로 표시(돈까스·우동 등 익힌 메뉴도 일부 있음). 가장 가까운 역은 출처에 명시가 없어 비움."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-21",
  "slug": "21",
  "hub": "sadang",
  "name": "훈스돈까스 방배직영점",
  "category": "japanese",
  "categoryLabel": "일식",
  "foodTags": [
   "meat",
   "noodle"
  ],
  "scenarioRole": null,
  "intro": "사당역 11번 출구 근처 1층의 돈까스 정식집이에요. 등심·안심 돈까스에 간장 닭안심을 곁들인 정식과 냉모밀이 주메뉴예요.",
  "address": {
   "road": "서울 서초구 방배천로 42 1층",
   "jibun": "서울 서초구 방배동 453-29"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "11번 출구",
   "meters": 277,
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": true
    },
    {
     "day": "수",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:00",
     "close": "20:30",
     "lastOrder": "19:30",
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": "매주 화요일",
   "note": "다이닝코드 표기. 라스트오더 19:30은 일부 요일에만 표기돼 있었음. 브레이크타임 표기 없음.",
   "known": true
  },
  "phone": "0507-1322-8885",
  "naverPlaceId": "1881941743",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1881941743",
  "menu": [
   {
    "name": "등심+간장 구름닭안심",
    "price": 15000,
    "priceText": "15,000원",
    "description": "시그니처 구성",
    "isSignature": true
   },
   {
    "name": "치즈+간장 구름닭안심",
    "price": 16000,
    "priceText": "16,000원",
    "description": "시그니처 구성",
    "isSignature": true
   },
   {
    "name": "등심 안심 정식",
    "price": 14000,
    "priceText": "14,000원",
    "isSignature": false
   },
   {
    "name": "치즈 안심 정식",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "치즈 새우 정식",
    "price": 15900,
    "priceText": "15,900원",
    "isSignature": false
   },
   {
    "name": "가락우동 정식",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   },
   {
    "name": "냉모밀 정식",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "땡초냉우동",
    "price": 9500,
    "priceText": "9,500원",
    "description": "매콤한 냉우동",
    "isSignature": false,
    "photo": "21/photos/09.webp"
   }
  ],
  "budget": {
   "min": 15000,
   "max": 20000,
   "label": "1인 1.5~2만원"
  },
  "rating": 4.5,
  "ratingSource": "diningcode",
  "visitorReviewCount": 5,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "돈까스 정식"
   },
   {
    "label": "간장 닭안심이 별미"
   },
   {
    "label": "혼밥하기 좋아요"
   },
   {
    "label": "응대가 친절해요"
   },
   {
    "label": "화요일 휴무"
   }
  ],
  "reviews": [
   {
    "text": "캐주얼하게 한 끼 먹기 좋은 돈까스집이라는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/03.webp"
   },
   {
    "text": "맛 평가는 좋은 편이고 응대가 친절하다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/06.webp"
   },
   {
    "text": "가격은 보통이라는 의견이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/10.webp"
   },
   {
    "text": "혼밥이나 가벼운 식사 모임으로 찾는다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "21/photos/14.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "블로그마다 주차불가/공영주차장 이용으로 엇갈림",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "셀프바",
    "배달",
    "혼밥 태그"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "21/photos/01.webp",
    "kind": "food",
    "dish": "돈까스정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/07.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/02.webp",
    "kind": "food",
    "dish": "냉소바",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/03.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/04.webp",
    "kind": "food",
    "dish": "치즈돈까스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/05.webp",
    "kind": "food",
    "dish": "붓카케우동",
    "width": 1080,
    "height": 994,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/06.webp",
    "kind": "food",
    "dish": "붓카케우동",
    "width": 1080,
    "height": 1048,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/08.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/09.webp",
    "kind": "food",
    "dish": "우동",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/10.webp",
    "kind": "food",
    "dish": "카레돈까스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/11.webp",
    "kind": "food",
    "dish": "냉우동",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/12.webp",
    "kind": "food",
    "dish": "붓카케우동",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/14.webp",
    "kind": "food",
    "dish": "우동",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/15.webp",
    "kind": "food",
    "dish": "감자튀김",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/16.webp",
    "kind": "food",
    "dish": "소바",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/17.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/18.webp",
    "kind": "exterior",
    "dish": null,
    "width": 988,
    "height": 658,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/19.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/20.webp",
    "kind": "food",
    "dish": "냉우동",
    "width": 720,
    "height": 1552,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/21.webp",
    "kind": "food",
    "dish": "냉우동",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/22.webp",
    "kind": "food",
    "dish": "치즈돈까스",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/23.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/24.webp",
    "kind": "food",
    "dish": "카레",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/25.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/26.webp",
    "kind": "food",
    "dish": "치즈돈까스",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/27.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/28.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/29.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/30.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/31.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/32.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/33.webp",
    "kind": "food",
    "dish": "돈까스",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/34.webp",
    "kind": "food",
    "dish": "오로시소바",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/35.webp",
    "kind": "food",
    "dish": "돈까스정식",
    "width": 1080,
    "height": 1919,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/36.webp",
    "kind": "food",
    "dish": "냉소바",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/37.webp",
    "kind": "food",
    "dish": "돈까스정식",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/39.webp",
    "kind": "food",
    "dish": "돈까스정식",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/41.webp",
    "kind": "food",
    "dish": "돈까스정식",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/42.webp",
    "kind": "food",
    "dish": "냉우동",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   },
   {
    "file": "21/photos/43.webp",
    "kind": "food",
    "dish": "맥주",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1881941743",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "방배천로 42 1층(방배동 453-29), 사당역 11번 출구 쪽.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=xVkSVEP96yUT"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 전화는 블로그에 070-4090-8883으로도 적혀 있음. 역 거리·도보 시간(277m, 5분)은 다이닝코드에 실린 블로그 후기 기준. 평가 건수가 5건으로 적음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-22",
  "slug": "22",
  "hub": "sadang",
  "name": "리에또",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "noodle",
   "meat",
   "seafood",
   "vegetarianOk",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "사당역 11번 출구 근처 2층의 캐주얼한 파스타·피자집이에요. 점심 단품이 1만원 안팎이라 가성비로 많이 찾고, 콜키지가 무료예요.",
  "address": {
   "road": "서울 서초구 방배천로4안길 20 2층",
   "jibun": "서울 서초구 방배동 451-36"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "11번 출구",
   "meters": 227,
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "21:00",
     "lastOrder": "20:10",
     "breakTime": "15:00-17:00",
     "closed": false
    }
   ],
   "holiday": "연중무휴(키워드 기준)",
   "note": "다이닝코드에 일~금 동일하게 표기, 토요일은 보이지 않아 비움. 연중무휴는 리뷰 키워드라 확인 필요.",
   "known": true
  },
  "phone": "0507-1400-5291",
  "naverPlaceId": "37221619",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/37221619",
  "menu": [
   {
    "name": "우보파스타(토마토)",
    "price": 14900,
    "priceText": "14,900원",
    "isSignature": true
   },
   {
    "name": "치즈냄비파스타(토마토)",
    "price": 10900,
    "priceText": "10,900원",
    "description": "냄비째 나오는 치즈 토마토 파스타",
    "isSignature": true
   },
   {
    "name": "바질마레 파스타",
    "price": 12500,
    "priceText": "12,500원",
    "isSignature": false
   },
   {
    "name": "만조 리조또",
    "price": 14900,
    "priceText": "14,900원",
    "isSignature": false
   },
   {
    "name": "만조 스테이크",
    "price": 19900,
    "priceText": "19,900원",
    "isSignature": true,
    "photo": "22/photos/09.webp"
   },
   {
    "name": "마르게리따 피자",
    "price": 14900,
    "priceText": "14,900원",
    "isSignature": false,
    "photo": "22/photos/04.webp"
   },
   {
    "name": "리코타피자",
    "price": 15500,
    "priceText": "15,500원",
    "isSignature": false,
    "photo": "22/photos/04.webp"
   },
   {
    "name": "갈릭피자",
    "price": 14900,
    "priceText": "14,900원",
    "isSignature": false,
    "photo": "22/photos/04.webp"
   },
   {
    "name": "카프레제 샐러드",
    "price": 12900,
    "priceText": "12,900원",
    "isSignature": false,
    "photo": "22/photos/14.webp"
   },
   {
    "name": "까르보나라 파스타(Lunch)",
    "price": 9900,
    "priceText": "9,900원",
    "description": "점심 가격",
    "isSignature": false
   },
   {
    "name": "하우스 와인(Red) 1병",
    "price": 32000,
    "priceText": "32,000원",
    "isSignature": false
   },
   {
    "name": "하우스 와인(Red) 1잔",
    "price": 5900,
    "priceText": "5,900원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 25000,
   "label": "1인 2~2.5만원"
  },
  "rating": 4.4,
  "ratingSource": "diningcode",
  "visitorReviewCount": 34,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "가성비 좋아요"
   },
   {
    "label": "파스타 종류가 많아요"
   },
   {
    "label": "콜키지 무료"
   },
   {
    "label": "룸이 있어요"
   },
   {
    "label": "데이트하기 좋아요"
   }
  ],
  "reviews": [
   {
    "text": "가격에 비해 구성이 알차다는 평이 가장 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/02.webp"
   },
   {
    "text": "식전빵과 샐러드, 디저트까지 챙겨줘 만족스럽다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/05.webp"
   },
   {
    "text": "사장님과 직원이 친절하다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/08.webp"
   },
   {
    "text": "인테리어가 오래되고 캐주얼해 분위기는 아쉽다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/11.webp"
   },
   {
    "text": "메뉴에 따라 소스가 묽거나 메인이 아쉬웠다는 평도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "22/photos/16.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "주차 불가, 주변 공영주차장 이용(리뷰)",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": true,
   "raw": [
    "콜키지 무료",
    "개별룸",
    "칸막이",
    "유아의자",
    "포장",
    "배달",
    "식전빵 무료"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "22/photos/15.webp",
    "kind": "food",
    "dish": "봉골레 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/01.webp",
    "kind": "food",
    "dish": "에그토마토파스타",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/02.webp",
    "kind": "food",
    "dish": "로제파스타",
    "width": 960,
    "height": 640,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/03.webp",
    "kind": "food",
    "dish": "토마토리조또",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/04.webp",
    "kind": "food",
    "dish": "피자",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/05.webp",
    "kind": "food",
    "dish": "마늘빵",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/06.webp",
    "kind": "food",
    "dish": "마르게리타 피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/07.webp",
    "kind": "food",
    "dish": "스테이크 리조또",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/08.webp",
    "kind": "food",
    "dish": "고르곤졸라 피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/09.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/10.webp",
    "kind": "food",
    "dish": "바질페스토 파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/11.webp",
    "kind": "food",
    "dish": "마늘빵",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/12.webp",
    "kind": "food",
    "dish": "토마토리조또",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/14.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/16.webp",
    "kind": "food",
    "dish": "고르곤졸라 피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/17.webp",
    "kind": "food",
    "dish": "마르게리타 피자",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/18.webp",
    "kind": "food",
    "dish": "에그토마토파스타",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/19.webp",
    "kind": "food",
    "dish": "카프레제 샐러드",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/20.webp",
    "kind": "food",
    "dish": "로제파스타",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/21.webp",
    "kind": "food",
    "dish": "버섯피자",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/22.webp",
    "kind": "food",
    "dish": "크림파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/23.webp",
    "kind": "food",
    "dish": "봉골레 파스타",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/24.webp",
    "kind": "food",
    "dish": "토마토파스타",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/25.webp",
    "kind": "food",
    "dish": "피자",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/26.webp",
    "kind": "food",
    "dish": "마르게리타 피자",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/27.webp",
    "kind": "food",
    "dish": "스테이크 토마토파스타",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/28.webp",
    "kind": "food",
    "dish": "피자·파스타",
    "width": 1080,
    "height": 608,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/29.webp",
    "kind": "food",
    "dish": "페퍼로니 피자",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/30.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/31.webp",
    "kind": "food",
    "dish": "콘피자",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/32.webp",
    "kind": "food",
    "dish": "마늘빵",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/33.webp",
    "kind": "food",
    "dish": "토마토피자",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/34.webp",
    "kind": "food",
    "dish": "콘피자",
    "width": 1080,
    "height": 720,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/35.webp",
    "kind": "food",
    "dish": "토마토파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/36.webp",
    "kind": "food",
    "dish": "오일파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/37.webp",
    "kind": "food",
    "dish": "콘피자",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/38.webp",
    "kind": "food",
    "dish": "마늘빵",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/39.webp",
    "kind": "food",
    "dish": "마늘빵",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/40.webp",
    "kind": "food",
    "dish": "페퍼로니 피자",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/41.webp",
    "kind": "food",
    "dish": "크림리조또",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/43.webp",
    "kind": "food",
    "dish": "토마토리조또",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/44.webp",
    "kind": "food",
    "dish": "크림파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/45.webp",
    "kind": "food",
    "dish": "로제파스타",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/46.webp",
    "kind": "food",
    "dish": "샐러드",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/47.webp",
    "kind": "food",
    "dish": "그라탕",
    "width": 1050,
    "height": 1400,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/48.webp",
    "kind": "food",
    "dish": "오일파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/49.webp",
    "kind": "food",
    "dish": "크림파스타",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   },
   {
    "file": "22/photos/50.webp",
    "kind": "food",
    "dish": "크림파스타",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/37221619",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "방배천로4안길 20 2층(방배동 451-36), 사당역 11번 출구 쪽. 석촌·부산의 같은 이름 가게와는 다른 곳.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=SavB4wCqbvv4",
    "https://polle.com/place/2v7ba1/%EB%A6%AC%EC%97%90%EB%98%90"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 전화 02-581-5291, 평점 3.4(리뷰 14). 다이닝코드 전화(0507) 사용. 디너 단품 11,000~14,000원대. vegetarianOk는 마르게리따·리코타 피자, 샐러드 등 고기 없는 메뉴가 있어서 표시. 역 거리 227m는 블로그 기준."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-23",
  "slug": "23",
  "hub": "sadang",
  "name": "까르니브라질그릴 사당점",
  "category": "western",
  "categoryLabel": "양식·파스타",
  "foodTags": [
   "meat",
   "drinks"
  ],
  "scenarioRole": null,
  "intro": "사당역 12번 출구 쪽 건물 3층의 브라질식 숯불 꼬치구이(슈하스코) 무한리필 집이에요. 직원이 테이블을 돌며 고기를 잘라주는 방식이라 모임 분위기를 내기 좋아요.",
  "address": {
   "road": "서울 서초구 방배천로2안길 17 동광빌딩 3층",
   "jibun": "서울 서초구 방배동 450-8"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "12번 출구",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "17:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "17:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "17:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "17:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "17:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "12:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "12:00",
     "close": "22:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "다이닝코드 표기: 평일 17:00~22:00, 주말 12:00~22:00. 브레이크·라스트오더·정기휴무 표기 없음.",
   "known": true
  },
  "phone": "0507-1384-3505",
  "naverPlaceId": "1503747251",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1503747251",
  "menu": [
   {
    "name": "스페셜 무한리필(슈하스코+스테이크)",
    "price": 52900,
    "priceText": "52,900원",
    "description": "꼬치구이와 스테이크를 계속 가져다주는 구성",
    "isSignature": true,
    "photo": "23/photos/16.webp"
   },
   {
    "name": "슈하스코 무한리필",
    "price": 48900,
    "priceText": "48,900원",
    "description": "브라질식 꼬치 숯불구이 무한리필",
    "isSignature": true,
    "photo": "23/photos/02.webp"
   },
   {
    "name": "쇠고기만 무한리필",
    "price": 69900,
    "priceText": "69,900원",
    "description": "소고기 부위만 무한 제공",
    "isSignature": false
   },
   {
    "name": "슈하스코 단품",
    "price": 41900,
    "priceText": "41,900원",
    "isSignature": false,
    "photo": "23/photos/02.webp"
   },
   {
    "name": "스테이크 단품",
    "price": 44900,
    "priceText": "44,900원",
    "isSignature": false,
    "photo": "23/photos/16.webp"
   }
  ],
  "budget": {
   "min": 50000,
   "max": 60000,
   "label": "1인 5~6만원"
  },
  "rating": 3.7,
  "ratingSource": "polle",
  "visitorReviewCount": 7,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "고기 무한리필"
   },
   {
    "label": "슈하스코가 이색적"
   },
   {
    "label": "직원이 친절해요"
   },
   {
    "label": "기념일·데이트 추천"
   },
   {
    "label": "예약하고 가요"
   }
  ],
  "reviews": [
   {
    "text": "고기가 부드럽고 맛있다는 평이 많지만 질겼다는 의견도 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/03.webp"
   },
   {
    "text": "굽기나 사이드 리필 요청에 빠르게 응대해준다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/06.webp"
   },
   {
    "text": "양이 많아 금방 배부르고 느끼해질 수 있다는 후기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/15.webp"
   },
   {
    "text": "가격이 부담된다는 의견과 요즘 물가에 괜찮다는 의견이 갈려요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/25.webp"
   },
   {
    "text": "매장이 깔끔해 데이트나 기념일에 어울린다는 평이 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "23/photos/29.webp"
   }
  ],
  "amenities": {
   "parking": "none",
   "parkingNote": "뽈레 '주차 불가'. 블로그는 1~2대 가능, 공영주차장 권장",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "예약 가능(캐치테이블 등)",
    "유아의자",
    "와인·소주 판매"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "23/photos/16.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/10.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/02.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 1080,
    "height": 771,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/03.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 798,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/04.webp",
    "kind": "food",
    "dish": "피카냐",
    "width": 802,
    "height": 802,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/05.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/06.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/08.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/12.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/13.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/14.webp",
    "kind": "food",
    "dish": "피카냐",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/15.webp",
    "kind": "food",
    "dish": "피카냐",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/17.webp",
    "kind": "food",
    "dish": "피카냐",
    "width": 500,
    "height": 500,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/18.webp",
    "kind": "food",
    "dish": "피카냐",
    "width": 602,
    "height": 603,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/19.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/20.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/25.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/26.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/28.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/29.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/30.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/31.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 1080,
    "height": 1072,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/33.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/34.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/35.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 804,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/36.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 804,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/37.webp",
    "kind": "food",
    "dish": "스테이크",
    "width": 1080,
    "height": 804,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/38.webp",
    "kind": "food",
    "dish": "구운 파인애플",
    "width": 1080,
    "height": 796,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/39.webp",
    "kind": "food",
    "dish": "구운 파인애플",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/41.webp",
    "kind": "food",
    "dish": "구운 파인애플",
    "width": 1080,
    "height": 609,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/43.webp",
    "kind": "food",
    "dish": "샐러드바",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/44.webp",
    "kind": "exterior",
    "dish": null,
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/46.webp",
    "kind": "food",
    "dish": "구운 파인애플",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   },
   {
    "file": "23/photos/48.webp",
    "kind": "food",
    "dish": "슈하스코",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1503747251",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "다이닝코드·뽈레 모두 '사당역점', 방배천로2안길 17 3층(방배동 450-8). 방배역 쪽 다른 매장과 구분.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://www.diningcode.com/profile.php?rid=HsZ9BUE6J4TO",
    "https://polle.com/place/2IEyA8/%EA%B9%8C%EB%A5%B4%EB%8B%88%20%EB%B8%8C%EB%9D%BC%EC%A7%88%20%EA%B7%B8%EB%A6%B4"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 뽈레 전화 02-584-3503. 다이닝코드 평점 4.6(5건)도 있음; 리뷰 수가 더 많은 뽈레 값 사용. 역 출구·도보 5분은 블로그 기준. 예산은 스페셜 무한리필 + 음료 기준."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-24",
  "slug": "24",
  "hub": "sadang",
  "name": "유복칼국수 사당점",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "soup",
   "seafood",
   "noodle",
   "spicy",
   "drinks"
  ],
  "scenarioRole": "국물",
  "intro": "사당역 7번 출구 쪽 먹자골목 입구 1층에 자리한 복해물칼국수 집이에요. 칼국수에 직화 쭈꾸미볶음과 보리밥을 곁들인 1인 정식이 대표 메뉴예요.",
  "address": {
   "road": "서울특별시 동작구 동작대로7길 98, 1층"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선",
   "exit": "7번 출구"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "화",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "수",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "목",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "금",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "토",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    },
    {
     "day": "일",
     "open": "10:30",
     "close": "22:00",
     "lastOrder": "21:30",
     "breakTime": "15:30-17:00",
     "closed": false
    }
   ],
   "holiday": "정기휴무 없음(방문 후기 2건 기준)",
   "note": "gilpost가 방문 후기를 모아 정리한 값(최신 다수 기준 매일 10:30~22:00, 브레이크 15:30~17:00, 라스트오더 21:30). 초기 후기 일부는 10:00~22:00·브레이크 없음이라 함 — 최신 값을 택함. 가게 공식 확인 아님.",
   "known": true
  },
  "phone": "0507-1366-0015",
  "naverPlaceId": "2016503966",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/2016503966",
  "menu": [
   {
    "name": "칼국수쭈꾸미정식",
    "price": 15000,
    "priceText": "15,000원",
    "description": "복해물칼국수에 직화 쭈꾸미볶음과 보리밥이 함께 나오는 1인 정식",
    "isSignature": true,
    "photo": "24/photos/08.webp"
   },
   {
    "name": "칼국수만두세트",
    "price": 15000,
    "priceText": "15,000원",
    "description": "칼국수에 큼직한 고기만두를 곁들인 세트",
    "isSignature": true,
    "photo": "24/photos/08.webp"
   },
   {
    "name": "복해물칼국수",
    "price": 11000,
    "priceText": "11,000원",
    "description": "복어와 해물로 국물을 낸 칼국수 단품",
    "isSignature": true,
    "photo": "24/photos/08.webp"
   },
   {
    "name": "직화쭈꾸미볶음",
    "price": 28000,
    "priceText": "28,000원",
    "description": "불맛을 입힌 매콤한 쭈꾸미볶음, 나눠 먹는 양",
    "isSignature": false,
    "photo": "24/photos/25.webp"
   },
   {
    "name": "빙수냉면",
    "price": 12000,
    "priceText": "12,000원",
    "description": "살얼음 육수 또는 비빔으로 고르는 냉면",
    "isSignature": false
   },
   {
    "name": "냉면만두세트",
    "price": 16000,
    "priceText": "16,000원",
    "description": "냉면과 고기만두 세트",
    "isSignature": false,
    "photo": "24/photos/32.webp"
   },
   {
    "name": "쭈꾸미해물부추전",
    "price": 15000,
    "priceText": "15,000원",
    "description": "쭈꾸미와 해물을 넣은 부추전",
    "isSignature": false
   },
   {
    "name": "매콤 바삭 깻잎전",
    "price": 12000,
    "priceText": "12,000원",
    "description": "매콤하게 부친 깻잎전",
    "isSignature": false
   },
   {
    "name": "왕고기만두",
    "price": 9000,
    "priceText": "9,000원",
    "description": "고기만두 4개",
    "isSignature": false,
    "photo": "24/photos/32.webp"
   },
   {
    "name": "해물/굴/바지락 추가",
    "price": 7000,
    "priceText": "7,000원",
    "description": "칼국수에 넣는 추가 재료",
    "isSignature": false
   },
   {
    "name": "면사리 추가",
    "price": 4000,
    "priceText": "4,000원",
    "isSignature": false
   },
   {
    "name": "소주·맥주·막걸리",
    "price": 5000,
    "priceText": "5,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 15000,
   "max": 25000,
   "label": "1인 1.5~2.5만원"
  },
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "복해물칼국수"
   },
   {
    "label": "쭈꾸미 정식이 대표"
   },
   {
    "label": "양이 넉넉해요"
   },
   {
    "label": "매장이 넓고 깔끔해요"
   },
   {
    "label": "반찬 셀프 리필"
   }
  ],
  "reviews": [
   {
    "text": "거의 모든 방문자가 칼국수와 쭈꾸미볶음이 함께 나오는 정식을 시켜요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/02.webp"
   },
   {
    "text": "칼국수 냄비가 크고 양이 넉넉하다는 평이 많아요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/08.webp"
   },
   {
    "text": "매장이 넓고 깨끗해서 가족 단위로 오기 좋다는 이야기가 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/11.webp"
   },
   {
    "text": "국물이 깔끔하고 깊어서 매콤한 쭈꾸미와 잘 어울린다고들 해요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/14.webp"
   },
   {
    "text": "김치와 무생채를 셀프바에서 마음껏 더 가져다 먹을 수 있어요.",
    "summary": true,
    "keywords": [],
    "photo": "24/photos/17.webp"
   }
  ],
  "amenities": {
   "parking": "unknown",
   "parkingNote": "주차 관련 언급을 찾지 못함",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": [
    "매장이 넓다는 후기 다수(gilpost 집계 19/28)",
    "깨끗하다는 후기 다수(19/28)",
    "반찬 셀프바 무한 리필",
    "테이블 태블릿 주문",
    "예약 가능 언급 2건",
    "남녀 분리 화장실(실내) 언급",
    "매장 면적 약 98㎡, 1층"
   ]
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ],
   "naverBooking": true
  },
  "news": [],
  "photos": [
   {
    "file": "24/photos/25.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/05.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1511,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/01.webp",
    "kind": "food",
    "dish": "바지락칼국수",
    "width": 1080,
    "height": 1786,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/02.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음 세트",
    "width": 1080,
    "height": 1260,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/04.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1808,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/06.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/07.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/08.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/09.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/10.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/11.webp",
    "kind": "food",
    "dish": "바지락칼국수",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/12.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/13.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/14.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/15.webp",
    "kind": "food",
    "dish": "보리밥",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/16.webp",
    "kind": "food",
    "dish": "바지락칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/17.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/18.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/19.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/20.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1440,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/21.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/22.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/23.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/24.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/26.webp",
    "kind": "food",
    "dish": "쭈꾸미비빔밥",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/28.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/29.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/30.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/31.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/32.webp",
    "kind": "food",
    "dish": "만두",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/34.webp",
    "kind": "food",
    "dish": "쭈꾸미볶음",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   },
   {
    "file": "24/photos/35.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/2016503966",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "gilpost 개별 페이지에 '유복칼국수 사당점' 주소가 동작대로7길 98 1층(사당동), 사당역 7번 출구 도보 5~6분으로 나와 사당 허브 범위 안. 2026년 여름 개점.",
  "dataQuality": "good",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://gilpost.com/en/seoul/sadang-dong/places/yubok-kalguksu-sadang/",
    "https://gilpost.com/en/seoul/sadang-dong/"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 2차 조사: gilpost 개별 가게 페이지에서 주소·전화·영업시간·메뉴 가격 확보. gilpost는 2026-08-31~09-27 사이 블로그 후기 30건을 집계한 값이라 장기 기록은 없고, 가격·시간은 가게 공식 확인이 아님. 후기 30건 중 2건은 협찬 표시. 맵기 평은 갈림(맵다 2, 안 맵다 3). 바지락 추가는 리뷰 이벤트 참여 시 무료라는 언급 있음. 도보 '5~6분' 범위 표현이라 walkMinutes는 비움. 평점·리뷰 수는 공개 출처에서 못 찾음."
  }
 },
 {
  "schemaVersion": 1,
  "id": "sadang-25",
  "slug": "25",
  "hub": "sadang",
  "name": "진미냉면&장칼국수",
  "category": "snack",
  "categoryLabel": "분식·면",
  "foodTags": [
   "noodle"
  ],
  "scenarioRole": null,
  "intro": "사당역 남현동 골목에 있는 냉면집으로, 상호대로 냉면과 장칼국수를 함께 내는 곳이에요.",
  "address": {
   "road": "서울 관악구 남부순환로272길 12",
   "jibun": "서울 관악구 남현동 1058-21"
  },
  "coord": null,
  "station": {
   "name": "사당역",
   "line": "2·4호선"
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": null,
     "close": null,
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "note": "영업시간을 밝힌 접근 가능한 출처를 찾지 못함.",
   "known": false
  },
  "phone": null,
  "naverPlaceId": "1393827105",
  "naverPlaceUrl": "https://map.naver.com/p/entry/place/1393827105",
  "menu": [],
  "rating": null,
  "ratingSource": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [
   {
    "label": "냉면집"
   },
   {
    "label": "장칼국수도 있어요"
   },
   {
    "label": "사당역 남현동 골목"
   }
  ],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": null,
   "reservation": true,
   "privateRoom": null,
   "raw": []
  },
  "payments": [],
  "booking": {
   "confirmType": "approval",
   "products": [
    {
     "id": "visit",
     "title": "방문예약",
     "capacity": "2~6명",
     "minPeople": 2,
     "maxPeople": 6
    }
   ],
   "timeSlots": [
    "17:00",
    "18:00",
    "19:00",
    "20:00",
    "21:00"
   ]
  },
  "news": [],
  "photos": [
   {
    "file": "25/photos/04.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/32.webp",
    "kind": "interior",
    "dish": null,
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/01.webp",
    "kind": "food",
    "dish": "냉면",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/02.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/03.webp",
    "kind": "food",
    "dish": "냉면 세트",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/05.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 810,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/06.webp",
    "kind": "exterior",
    "dish": null,
    "width": 907,
    "height": 1613,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/07.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/08.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 720,
    "height": 1280,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/09.webp",
    "kind": "food",
    "dish": "회냉면",
    "width": 720,
    "height": 901,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/10.webp",
    "kind": "food",
    "dish": "회냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/11.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/12.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/13.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/14.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/15.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/16.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/18.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/19.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/20.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/21.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/22.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/23.webp",
    "kind": "food",
    "dish": "회비빔냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/24.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/25.webp",
    "kind": "food",
    "dish": "장칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/26.webp",
    "kind": "food",
    "dish": "떡국",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/27.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/29.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/30.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/31.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/33.webp",
    "kind": "food",
    "dish": "칼국수",
    "width": 1080,
    "height": 1080,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/35.webp",
    "kind": "food",
    "dish": "비빔냉면",
    "width": 1080,
    "height": 1352,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   },
   {
    "file": "25/photos/36.webp",
    "kind": "food",
    "dish": "물냉면",
    "width": 1080,
    "height": 1350,
    "sourceUrl": "https://map.naver.com/p/entry/place/1393827105",
    "noFaceChecked": true
   }
  ],
  "sameBranch": true,
  "branchNote": "상가 정보 사이트에 '진미냉면'이 관악구 남부순환로272길 12(남현동 1058-21)로 등록. 사당역 남현동 쪽이라 허브 범위 안. 상호의 '&장칼국수' 부분은 출처에 없어 같은 가게로 추정.",
  "dataQuality": "thin",
  "source": {
   "fetchedAt": "2026-12-15",
   "pages": [
    "https://jidoro.com/store/860272"
   ],
   "note": "가게 이름·네이버 주소는 견님 입력표, 사진은 견님이 모은 사진을 사람 얼굴·광고 빼고 고름. 나머지는 네이버 외 공개 맛집 사이트를 보고 우리 말로 정리. 리뷰는 요약이며 원문이 아님. 자료가 거의 없음. 주소·업종(냉면/밀면)만 확인. 식신 페이지는 접근 실패, 다이닝코드·뽈레에서 이 가게를 찾지 못함. 전화·영업시간·메뉴·가격·평점·리뷰 모두 미확보라 keywords 3개, reviewSummaries 비움. 장칼국수가 주력이면 soup 태그 추가 검토. [2차 조사 2026-12-15] 식신 상세 재시도 실패, 다이닝코드 사당역 국수 목록은 자바스크립트 필요로 확인 불가. 추가 정보 없음."
  }
 }
];
