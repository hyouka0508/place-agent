/**
 * 장소 데이터입니다. R1 데이터가 오기 전까지 C1이 만든 예시 가게를 넣어 둡니다(sample: true).
 * R1이 place-agent/data/places에 가게 JSON을 채우면 `node scripts/import-data.mjs <place-agent/data 폴더>`로 이 파일을 다시 만듭니다.
 */
import type {PlaceRecord} from '../placeSchema.js';

export const PLACES_SOURCE = 'sample: C1 예시 데이터 (2026-12-15)';

export const PLACE_RECORDS: PlaceRecord[] = [
 {
  "schemaVersion": 1,
  "id": "sadang-haemul-tang",
  "slug": "haemul-tang",
  "hub": "sadang",
  "name": "사당 해물탕(예시)",
  "category": "seafood",
  "categoryLabel": "해물탕",
  "foodTags": [
   "seafood",
   "soup"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4772,
   "lng": 126.9808
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "해물탕 중",
    "price": 58000,
    "priceText": "58,000원",
    "isSignature": true
   },
   {
    "name": "해물파전",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": false
   },
   {
    "name": "해물칼국수",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.4,
  "visitorReviewCount": 820,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "sadang-hoet-jip",
  "slug": "hoet-jip",
  "hub": "sadang",
  "name": "사당 횟집(예시)",
  "category": "seafood",
  "categoryLabel": "횟집",
  "foodTags": [
   "raw",
   "seafood",
   "drinks"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.476,
   "lng": 126.9822
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "모둠회 중",
    "price": 69000,
    "priceText": "69,000원",
    "isSignature": true
   },
   {
    "name": "광어회",
    "price": 45000,
    "priceText": "45,000원",
    "isSignature": false
   },
   {
    "name": "매운탕",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "물회",
    "price": 18000,
    "priceText": "18,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 30000,
   "max": 45000,
   "label": "3~4만원대"
  },
  "rating": 4.5,
  "visitorReviewCount": 1210,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "none",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "sadang-gamjatang",
  "slug": "gamjatang",
  "hub": "sadang",
  "name": "사당 감자탕(예시)",
  "category": "soup",
  "categoryLabel": "감자탕",
  "foodTags": [
   "soup",
   "meat",
   "spicy"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4779,
   "lng": 126.9821
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "감자탕 중",
    "price": 38000,
    "priceText": "38,000원",
    "isSignature": true
   },
   {
    "name": "뼈해장국",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "볶음밥",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 10000,
   "max": 20000,
   "label": "1~2만원대"
  },
  "rating": 4.3,
  "visitorReviewCount": 1560,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "free",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "sadang-jogae-gui",
  "slug": "jogae-gui",
  "hub": "sadang",
  "name": "사당 조개구이(예시)",
  "category": "seafood",
  "categoryLabel": "조개구이",
  "foodTags": [
   "seafood",
   "rawOptional",
   "drinks"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4755,
   "lng": 126.98
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 6
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "조개구이 모둠",
    "price": 55000,
    "priceText": "55,000원",
    "isSignature": true
   },
   {
    "name": "가리비구이",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false
   },
   {
    "name": "해물라면",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "굴회",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.2,
  "visitorReviewCount": 640,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "sadang-galbi",
  "slug": "galbi",
  "hub": "sadang",
  "name": "사당 갈비(예시)",
  "category": "bbq",
  "categoryLabel": "돼지갈비",
  "foodTags": [
   "meat"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4783,
   "lng": 126.9798
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "돼지갈비",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": true
   },
   {
    "name": "생갈비",
    "price": 22000,
    "priceText": "22,000원",
    "isSignature": false
   },
   {
    "name": "된장찌개",
    "price": 5000,
    "priceText": "5,000원",
    "isSignature": false
   },
   {
    "name": "냉면",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 40000,
   "label": "2~4만원대"
  },
  "rating": 4.6,
  "visitorReviewCount": 2100,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "free",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "sadang-kalguksu",
  "slug": "kalguksu",
  "hub": "sadang",
  "name": "사당 바지락칼국수(예시)",
  "category": "snack",
  "categoryLabel": "칼국수",
  "foodTags": [
   "soup",
   "noodle",
   "seafood"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4769,
   "lng": 126.983
  },
  "station": {
   "name": "사당역",
   "line": "2·4",
   "walkMinutes": 7
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "바지락칼국수",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": true
   },
   {
    "name": "해물파전",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "보리밥",
    "price": 4000,
    "priceText": "4,000원",
    "isSignature": false
   },
   {
    "name": "만두",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 9000,
   "max": 15000,
   "label": "1만원대"
  },
  "rating": 4.1,
  "visitorReviewCount": 930,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "none",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-maeuntang",
  "slug": "maeuntang",
  "hub": "gyodae",
  "name": "교대 매운탕(예시)",
  "category": "seafood",
  "categoryLabel": "매운탕",
  "foodTags": [
   "seafood",
   "soup",
   "spicy"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.493,
   "lng": 127.015
  },
  "station": {
   "name": "교대역",
   "line": "2·3",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "우럭매운탕",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": true
   },
   {
    "name": "대구탕",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "알탕",
    "price": 13000,
    "priceText": "13,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.3,
  "visitorReviewCount": 710,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-sushi",
  "slug": "sushi",
  "hub": "gyodae",
  "name": "교대 초밥(예시)",
  "category": "japanese",
  "categoryLabel": "초밥",
  "foodTags": [
   "raw",
   "seafood"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.494,
   "lng": 127.0132
  },
  "station": {
   "name": "교대역",
   "line": "2·3",
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "특초밥",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": true
   },
   {
    "name": "모둠초밥",
    "price": 20000,
    "priceText": "20,000원",
    "isSignature": false
   },
   {
    "name": "우동",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "미니 사시미",
    "price": 25000,
    "priceText": "25,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 40000,
   "label": "2~4만원대"
  },
  "rating": 4.6,
  "visitorReviewCount": 1840,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "none",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-seolleongtang",
  "slug": "seolleongtang",
  "hub": "gyodae",
  "name": "교대 설렁탕(예시)",
  "category": "soup",
  "categoryLabel": "설렁탕",
  "foodTags": [
   "soup",
   "meat"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4925,
   "lng": 127.0136
  },
  "station": {
   "name": "교대역",
   "line": "2·3",
   "walkMinutes": 2
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "설렁탕",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": true
   },
   {
    "name": "수육",
    "price": 30000,
    "priceText": "30,000원",
    "isSignature": false
   },
   {
    "name": "도가니탕",
    "price": 17000,
    "priceText": "17,000원",
    "isSignature": false
   },
   {
    "name": "만두",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 10000,
   "max": 18000,
   "label": "1만원대"
  },
  "rating": 4.4,
  "visitorReviewCount": 2380,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "free",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-jjim",
  "slug": "jjim",
  "hub": "gyodae",
  "name": "교대 해물찜(예시)",
  "category": "seafood",
  "categoryLabel": "해물찜",
  "foodTags": [
   "seafood",
   "rawOptional",
   "spicy"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4946,
   "lng": 127.0155
  },
  "station": {
   "name": "교대역",
   "line": "2·3",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "해물찜 중",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": true
   },
   {
    "name": "아귀찜 중",
    "price": 55000,
    "priceText": "55,000원",
    "isSignature": false
   },
   {
    "name": "해물볶음밥",
    "price": 4000,
    "priceText": "4,000원",
    "isSignature": false
   },
   {
    "name": "콩나물국",
    "price": 0,
    "priceText": "0원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.2,
  "visitorReviewCount": 560,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gyodae-samgyeopsal",
  "slug": "samgyeopsal",
  "hub": "gyodae",
  "name": "교대 삼겹살(예시)",
  "category": "bbq",
  "categoryLabel": "삼겹살",
  "foodTags": [
   "meat",
   "drinks"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4921,
   "lng": 127.0128
  },
  "station": {
   "name": "교대역",
   "line": "2·3",
   "walkMinutes": 6
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "삼겹살",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": true
   },
   {
    "name": "목살",
    "price": 16000,
    "priceText": "16,000원",
    "isSignature": false
   },
   {
    "name": "김치찌개",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "냉면",
    "price": 7000,
    "priceText": "7,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.5,
  "visitorReviewCount": 1320,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "free",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-jamaesusan",
  "slug": "jamaesusan",
  "hub": "gangnam",
  "name": "자매수산",
  "category": "seafood",
  "categoryLabel": "수산물",
  "foodTags": [
   "raw",
   "seafood",
   "drinks"
  ],
  "address": {
   "road": "서울 강남구 봉은사로18길 90"
  },
  "coord": {
   "lat": 37.5008535,
   "lng": 127.0277005
  },
  "station": {
   "name": "강남역",
   "line": "2·신분당",
   "walkMinutes": 8
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "모둠회",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": true
   },
   {
    "name": "매운탕",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "해물라면",
    "price": 8000,
    "priceText": "8,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "2~3만원대"
  },
  "rating": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터(이름·주소는 1판 캡처 기준, 그 밖의 값은 예시). R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-gugudang",
  "slug": "gugudang",
  "hub": "gangnam",
  "name": "구구당 강남본점",
  "category": "korean",
  "categoryLabel": "퓨전음식",
  "foodTags": [
   "soup",
   "meat"
  ],
  "address": {
   "road": "서울 강남구 강남대로102길 35"
  },
  "coord": {
   "lat": 37.5032822,
   "lng": 127.027881
  },
  "station": {
   "name": "강남역",
   "line": "2·신분당",
   "walkMinutes": 9
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "국밥",
    "price": 11000,
    "priceText": "11,000원",
    "isSignature": true
   },
   {
    "name": "수육",
    "price": 28000,
    "priceText": "28,000원",
    "isSignature": false
   },
   {
    "name": "전",
    "price": 15000,
    "priceText": "15,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 15000,
   "max": 25000,
   "label": "1~2만원대"
  },
  "rating": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터(이름·주소는 1판 캡처 기준, 그 밖의 값은 예시). R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-halmeoni",
  "slug": "halmeoni",
  "hub": "gangnam",
  "name": "할머니의 부뚜막 강남역점",
  "category": "korean",
  "categoryLabel": "한식",
  "foodTags": [
   "soup"
  ],
  "address": {
   "road": "서울 서초구 강남대로 359"
  },
  "coord": {
   "lat": 37.4947815,
   "lng": 127.0285871
  },
  "station": {
   "name": "강남역",
   "line": "2·신분당",
   "walkMinutes": 4
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "된장찌개",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": true
   },
   {
    "name": "김치찌개",
    "price": 9000,
    "priceText": "9,000원",
    "isSignature": false
   },
   {
    "name": "제육볶음",
    "price": 12000,
    "priceText": "12,000원",
    "isSignature": false
   },
   {
    "name": "계란말이",
    "price": 10000,
    "priceText": "10,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 12000,
   "max": 22000,
   "label": "1~2만원대"
  },
  "rating": null,
  "visitorReviewCount": null,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "unknown",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터(이름·주소는 1판 캡처 기준, 그 밖의 값은 예시). R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-haemul-jjim",
  "slug": "haemul-jjim",
  "hub": "gangnam",
  "name": "강남 해물찜(예시)",
  "category": "seafood",
  "categoryLabel": "해물찜",
  "foodTags": [
   "seafood",
   "soup",
   "spicy"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.4985,
   "lng": 127.0262
  },
  "station": {
   "name": "강남역",
   "line": "2·신분당",
   "walkMinutes": 5
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "해물찜 중",
    "price": 62000,
    "priceText": "62,000원",
    "isSignature": true
   },
   {
    "name": "해물탕 중",
    "price": 60000,
    "priceText": "60,000원",
    "isSignature": false
   },
   {
    "name": "볶음밥",
    "price": 4000,
    "priceText": "4,000원",
    "isSignature": false
   },
   {
    "name": "공깃밥",
    "price": 1000,
    "priceText": "1,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 25000,
   "max": 35000,
   "label": "2~3만원대"
  },
  "rating": 4.3,
  "visitorReviewCount": 890,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 },
 {
  "schemaVersion": 1,
  "id": "gangnam-shabu",
  "slug": "shabu",
  "hub": "gangnam",
  "name": "강남 샤브샤브(예시)",
  "category": "shabu",
  "categoryLabel": "샤브샤브",
  "foodTags": [
   "soup",
   "meat",
   "seafood",
   "vegetarianOk"
  ],
  "address": {
   "road": "(예시 주소)"
  },
  "coord": {
   "lat": 37.497,
   "lng": 127.029
  },
  "station": {
   "name": "강남역",
   "line": "2·신분당",
   "walkMinutes": 3
  },
  "hours": {
   "weekly": [
    {
     "day": "월",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "화",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "수",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "목",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "금",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "토",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    },
    {
     "day": "일",
     "open": "11:30",
     "close": "23:00",
     "lastOrder": null,
     "breakTime": null,
     "closed": false
    }
   ],
   "holiday": ""
  },
  "phone": null,
  "naverPlaceId": null,
  "naverPlaceUrl": null,
  "menu": [
   {
    "name": "소고기 샤브",
    "price": 22000,
    "priceText": "22,000원",
    "isSignature": true
   },
   {
    "name": "해물 샤브",
    "price": 24000,
    "priceText": "24,000원",
    "isSignature": false
   },
   {
    "name": "칼국수 사리",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   },
   {
    "name": "죽",
    "price": 3000,
    "priceText": "3,000원",
    "isSignature": false
   },
   {
    "name": "음료",
    "price": 2000,
    "priceText": "2,000원",
    "isSignature": false
   }
  ],
  "budget": {
   "min": 20000,
   "max": 30000,
   "label": "2~3만원대"
  },
  "rating": 4.4,
  "visitorReviewCount": 1650,
  "blogReviewCount": null,
  "keywords": [],
  "reviews": [],
  "amenities": {
   "parking": "paid",
   "groupSeating": true,
   "reservation": true
  },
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
  "photos": [],
  "source": {
   "fetchedAt": "2026-12-15T15:00:00+09:00",
   "pages": [],
   "note": "C1 예시 데이터. R1 데이터가 오면 바뀜"
  },
  "sample": true
 }
];
