# 장소 데이터 스키마 (R1, schemaVersion 1, 문서 v1.1 2026-12-15)

플레이스 에이전트가 실제 가게를 제안하고, 가게 상세 화면(홈·소식·메뉴·예약·리뷰·사진·주변·정보 탭)을 채우는 데이터 모양이다.
C1(순위·로더)과 C5(공통 상세 화면)가 이 모양을 기준으로 만든다. 바꿀 일이 생기면 R1이 이 문서와 검사 스크립트를 함께 고친다.

## 파일 위치

```
place-agent/data/places/
  SCHEMA.md                 이 문서
  INDEX.md                  허브×분야 표, 사진 수, 정보 상태
  PHOTOS-POLICY.md          사진 사용·삭제 원칙
  input/장소-입력표.xlsx      견님이 채운 가게 이름·네이버 주소
  tools/check.py            검사 (python3 -I tools/check.py data/places --strict)
  tools/build.py            입력표+조사+사진 검토 → JSON 만들기 (R1 작업용)
  <hub>/<slug>.json         가게 한 곳
  <hub>/<slug>/photos/NN.webp 사진 (가로 최대 1080px, 번호는 견님이 올린 원래 번호)
```

- `hub`: `sadang`(사당), `gyodae`(교대), `gangnam`(강남). R2가 다른 허브를 고르면 `isu`(이수·총신대입구), `seoul-station`(서울역), `jongno3ga`(종로3가)를 쓴다.
- `slug`: 영문 소문자·숫자·하이픈. 허브 안에서 겹치지 않는다. 입력표 줄 번호를 그대로 쓴다. 예: `sadang/01.json`, 사진은 `sadang/01/photos/`.
- `id`는 `<hub>-<slug>`이다. 앱 전체에서 겹치지 않는다.

## v1.1에서 실제 데이터와 달라진 점 (2026-12-15) — C1·C5 필독

네이버 플레이스를 열 수 없어서, 가게 이름·네이버 주소·사진은 견님이 모았고 나머지는 네이버가 아닌 공개 맛집 사이트(뽈레, 다이닝코드 등)에서 모아 우리 말로 정리했다. 그래서 아래 예시보다 빈 값이 많다. **앱은 아래 필드가 비어 있어도 깨지지 않아야 한다.**

- `photos[].file`은 **허브 폴더 기준** 경로다: `"01/photos/07.webp"` → 실제 파일 `data/places/sadang/01/photos/07.webp`. `photos[0]`은 대표 음식 사진, 매장 사진이 있으면 `photos[1]`이 대표 매장 사진. `dish`(사진 속 음식 이름, 추정)가 붙는다.
- 매장(interior/exterior) 사진은 2장 미만인 가게가 있다(얼굴 나온 사진을 뺐기 때문). 음식 사진은 모든 가게 8장 이상.
- `dataQuality`: `good`(주소·전화·영업시간·가격 있는 메뉴 5개·리뷰 요약 3개 중 4개 이상) | `partial`(2~3개) | `thin`(0~1개). C1은 `thin`을 시연 기본 후보 3곳에 넣지 않기를 권한다.
- `sameBranch`: `true` 이 지점 정보 확인 | `false` 다른 지점·지역 정보(메뉴 등은 브랜드 공통) | `null` 확인 못 함. `branchNote`에 이유.
- `scenarioRole`: 입력표의 시나리오 역할 글(★ 표시). 없으면 null.
- `reviews[]`는 **원문이 아니라 요약**이다: `{text, summary:true, date:null, visitCount:null, keywords:[], photo}`. 화면에는 "방문자 리뷰 요약"처럼 요약임을 보이게 한다.
- `keywords[].count`는 null(숫자 출처 없음).
- `rating`은 대부분 null이고, 값이 있으면 네이버가 아닌 사이트 값이다(`ratingSource`). `visitorReviewCount`·`blogReviewCount`도 대부분 null.
- `budget`은 가격 정보가 없으면 null. `menu[].price`는 null일 수 있다(`priceText`는 항상 있음).
- `hours.known`: 영업시간을 한 요일이라도 알면 true. 모르면 7줄 모두 `open/close` null.
- `address.road`, `phone`, `station.exit`, `station.walkMinutes`는 null일 수 있다. `station.name/line`은 허브 역으로 항상 채움.
- `foodTags`는 빈 배열일 수 있다(한식 중 정보 없는 곳).
- `source.pages`는 조사한 비네이버 페이지, `photos[].sourceUrl`은 그 가게의 네이버 주소(사진은 견님이 모음).
- 검사: `check.py`는 앱이 깨지거나 규칙(얼굴·작성자·크기)을 어기면 오류(✗, 종료 1), 정보가 비면 주의(△)로 표시한다.

## 분야 10개 (`category`)

| 키 | 이름 | 비고 |
|---|---|---|
| `korean` | 한식 | 백반·정식·한정식 |
| `soup` | 국물·탕·찌개 | 감자탕, 국밥, 해장국, 찌개 |
| `seafood` | 해산물·회 | 횟집, 조개구이, 해물탕 |
| `bbq` | 고기구이 | 삼겹살, 갈비, 소고기 |
| `shabu` | 샤브·전골 | 샤브샤브, 전골, 스키야키 |
| `chinese` | 중식 | |
| `japanese` | 일식 | 초밥(회 포함 시 `foodTags`에 `raw`), 돈카츠, 라멘 |
| `western` | 양식·파스타 | |
| `snack` | 분식·면 | 칼국수, 냉면, 국수, 분식 |
| `pub` | 술집·이자카야 | |

`categoryLabel`에는 네이버가 쓴 분류 글자를 그대로 둔다(예: `감자탕`, `요리주점`).

## 음식 표시 (`foodTags`) — 시나리오 조건 판정용

정해진 낱말만 쓴다. 순위 규칙(C1)이 조건 맞음을 이 값으로 판정한다.

| 값 | 뜻 | 시나리오 |
|---|---|---|
| `soup` | 따뜻한 국물 요리가 메뉴에 있음 | 민지 "국물" |
| `raw` | 회·생선회·육회 등 날것이 대표 메뉴 | 민지 "날것 X"(이게 있으면 민지 조건 어긋남) |
| `rawOptional` | 날것이 있지만 익힌 메뉴만으로도 식사 가능 | 민지 부분 충족 |
| `seafood` | 해산물 요리(익힌 것 포함) | 서연 "회·해산물" |
| `meat` | 고기 위주 | |
| `spicy` | 매운 대표 메뉴 | |
| `noodle` | 면 요리 | |
| `vegetarianOk` | 채식 메뉴 있음 | |
| `drinks` | 술자리 위주 | |

허브마다 꼭 섞어 둘 것: (1) `seafood`+`soup`, 날것 아님(해물탕·매운탕 — 두 사람 다 맞음), (2) `raw`만(서연만 맞음), (3) `soup`만(민지만 맞음), (4) `seafood`+`rawOptional`.

## 가게 JSON

```jsonc
{
  "schemaVersion": 1,
  "id": "sadang-example",              // 필수
  "slug": "example",                   // 필수
  "hub": "sadang",                     // 필수
  "name": "가게 이름 사당점",            // 필수, 네이버 표기 그대로
  "category": "soup",                  // 필수, 위 10개 키
  "categoryLabel": "감자탕",            // 필수
  "foodTags": ["soup", "meat", "spicy"], // 필수, 1개 이상
  "intro": "가게 소개글 (정보 탭 첫 칸, 있으면)",

  "address": { "road": "서울 동작구 ...", "jibun": "사당동 ..." }, // road 필수
  "coord": { "lat": 37.4765, "lng": 126.9816 },                   // 필수 필드, 값은 모르면 null (2026-12-15: 좌표를 얻을 길이 아직 없음, C1은 null이면 역 좌표를 씀)
  "station": { "name": "사당역", "line": "2", "exit": "10번 출구", "meters": 120, "walkMinutes": 2 }, // name, line, walkMinutes 필수

  "hours": {                           // 필수
    "weekly": [                        // 7줄, 월~일
      { "day": "월", "open": "11:00", "close": "22:00", "lastOrder": "21:20", "breakTime": "15:00-17:00", "closed": false }
    ],
    "holiday": "명절 당일 휴무",          // 정기 휴무 글, 없으면 ""
    "note": "토요일 18시 이후 웨이팅 있음" // 선택
  },
  "phone": "02-000-0000",             // 필수, 가게 공개 번호. 없으면 null
  "naverPlaceId": "1234567890",        // 필수
  "naverPlaceUrl": "https://m.place.naver.com/restaurant/1234567890/home", // 필수

  "menu": [                            // 필수, 5개 이상
    { "name": "뼈해장국", "price": 10000, "priceText": "10,000원", "description": "", "isSignature": true, "photo": "photos/menu-01.webp" }
  ],
  "menuUpdatedAt": "26.11.19",         // 선택
  "budget": { "min": 10000, "max": 30000, "label": "1~2만원대" }, // 필수, 1인 기준(원)

  "rating": 4.52,                      // 필수, 네이버 별점. 표시 안 하면 null
  "visitorReviewCount": 1949,          // 필수
  "blogReviewCount": 312,              // 필수
  "keywords": [                        // 필수, 상위 5개
    { "label": "음식이 맛있어요", "count": 812 }
  ],
  "reviews": [                         // 필수, 3~5개, 작성자 이름·프로필 없이
    { "text": "본문 그대로", "date": "11.30.월", "visitCount": 1, "keywords": ["음식이 맛있어요"], "photo": "photos/food-02.webp" }
  ],

  "amenities": {                       // 필수
    "parking": "free",                 // free | paid | none | unknown
    "parkingNote": "건물 지하 1시간 무료",
    "groupSeating": true,              // true | false | null(모름)
    "reservation": true,               // 네이버 예약 가능 여부. true | false | null
    "privateRoom": null,
    "raw": ["단체 이용 가능", "무선 인터넷", "포장"] // 네이버 편의시설 글 그대로
  },
  "payments": ["제로페이", "간편결제"],  // 선택
  "booking": {                         // 선택, reservation=true일 때
    "products": [ { "title": "방문예약", "capacity": "2~8명", "description": "..." } ]
  },
  "news": [                            // 선택, 0~2개
    { "title": "오늘의 반찬", "body": "본문 일부", "date": "2026.12.01.", "photo": "photos/news-01.webp" }
  ],
  "busyHours": { "day": "토요일", "time": "오후 7시", "average": "2만원대" }, // 선택(홈 탭 통계)

  "photos": [                          // 필수, food 6장 이상 + interior 2장 이상 + menuBoard 0~2장
    {
      "file": "photos/food-01.webp",   // <hub>/<slug>/ 폴더 기준 상대 경로
      "kind": "food",                  // food | interior | exterior | menuBoard | news
      "width": 1080, "height": 810,
      "sourceUrl": "https://m.place.naver.com/restaurant/.../photo",  // 원본 페이지 주소
      "noFaceChecked": true            // 사람이 직접 훑어봐 얼굴·작성자 프로필·광고 없음 확인
    }
  ],

  "source": {                          // 필수
    "fetchedAt": "2026-12-15T15:00:00+09:00",
    "pages": ["https://m.place.naver.com/restaurant/.../home"],
    "note": "설문 용도 웹 클리핑"
  }
}
```

## 입력 경로 (2026-12-15)

네이버 플레이스가 에이전트 브라우저와 크롬 확장 모두에서 막혀, 사용자가 `input/장소-입력표.xlsx`를 직접 채우고 사진을 폴더(`<hub>-<번호>`)로 보낸다. R1이 이를 이 스키마로 옮기고 검사한다.

## 규칙

- 값은 출처에 적힌 그대로(소개·키워드·리뷰 요약은 우리 말로 새로 씀). 잘린 글은 잘린 그대로 두고 지어내지 않는다. 모르는 값은 `null`(필수 필드라도 `null` 허용: `phone`, `rating`, `amenities.*`).
- 리뷰·소식에서 작성자 이름, 닉네임, 프로필 사진은 저장하지 않는다.
- 사진: 사람 얼굴, 리뷰 작성자 프로필, 광고 배너 금지. webp, 가로 1080px 이하.
- 가격은 숫자(원)와 화면용 글(`priceText`)을 함께. "시가"는 `price: null`.
- 영업시간 시각은 24시간 `HH:MM`. 자정 넘김은 `"close": "26:00"`처럼 24를 더한다.

## 앱에서 쓰는 곳

| 화면 | 필드 |
|---|---|
| 후보 카드(EV A) | name, categoryLabel, rating, visitorReviewCount, photos[food][0..2], station.walkMinutes, budget.label |
| 순위 규칙(C1) | coord, hub, foodTags, budget, rating, visitorReviewCount, hours(토 19시 영업 여부) |
| 홈 탭 | name, categoryLabel, rating, visitorReviewCount, hours, address, station, phone, amenities.raw, menu[isSignature], busyHours, photos |
| 소식 탭 | news |
| 메뉴 탭 | menu, menuUpdatedAt, photos[menuBoard] |
| 예약 탭 | amenities.reservation, booking |
| 리뷰 탭 | keywords, reviews |
| 사진 탭 | photos 전체 |
| 주변 탭 | 같은 허브의 다른 가게(coord 거리 순) |
| 정보 탭 | intro, amenities, payments, address |
