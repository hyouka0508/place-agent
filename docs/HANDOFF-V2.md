# 플레이스 에이전트 2판 인계 문서

작성 2026-12-15. 2판 작업(계획 2판의 R·D·C·V·Q 묶음)을 합쳐 main에 올리면서 쓴 문서다. 다음에 이 저장소를 여는 사람(사람이든 Claude든)은 이 문서와 `CLAUDE.md`를 먼저 읽는다.

## 1. 2판에서 바뀐 것

1판은 참가자 3명이 각자 링크로 들어오는 공유 방이었다. 2판은 **응답자 한 명이 주최자로 혼자 시연**하고, 친구 민지·서연과 두 사람의 에이전트는 정해 둔 대본대로 움직인다. 공개 링크 하나로 몇 명이든 따로 들어올 수 있다.

| 영역 | 내용 | 주로 바뀐 곳 |
|---|---|---|
| 세션 | 응답자마다 방이 따로 있다. 주소의 `?s=세션`으로 이어 간다. 저장 키는 모두 `pa:v2:`로 시작하고, 1판 공유 방 키(`place-agent:room`)는 읽지도 쓰지도 않는다. | `server/room-service.ts`, `src/state/room.tsx` |
| 시작·연결 | 서비스 이름 플레이스 에이전트, 캐릭터 그린이. 네이버 계정 연결 카드(6개 서비스 기본 켜짐, 이점 예시와 출처 칩), 조건은 출발지·이동 수단·예산·먹고 싶은 것·빼고 싶은 것 순서 | `src/pages/StartPage.tsx`, `src/pages/Onboarding.tsx` |
| 대화 | 모인 조건 → 지역 추천(사람별 이동 시간 펼치기) → 후보 기본 3곳과 "추가 후보 받기" → 서연 요청 → 투표 → 최종 → 예약 신청. 자연어로 친구에게 바로 전하기 | `src/cards/*`, `src/shared/reducer.ts` |
| 투표 대본 | 동점 없음. 엇갈림(split)은 주최자 1순위 2표 대 1표, 몰림(herd)은 다른 곳 2표. 응답자마다 번갈아 배정 | `src/shared/v2/script.ts` |
| 예약 | 실제 예약·결제 없음. 확인 → 날짜·시간·인원 고르기 → 동의 → 확정 대기 → 3초 뒤 확정 → 예약 내역. 문구는 R3 명세 | `src/cards/BookingCards.tsx`, `src/pages/ReservedScreen.tsx` |
| 기록 | 햄버거 메뉴의 대화 기록(그린이, 민지, 서연, 에이전트끼리 나눈 대화) | `src/components/history/` |
| 장소 화면 | 상세, 추천 근거 시트, 예약 정보 시트 | `src/pages/PlaceDetailScreen.tsx`, `src/pages/placeDetail/`, `src/cards/RecommendCards.tsx` |
| 설문·기록 | 앱 안 설문(짧은 판 21문항, 비교 이미지 6장), 화면·행동 기록, 단계 시간 T1~T6, 진행자 CSV 내려받기 | `src/survey/*`, `api/log.ts`, `server/log-service.ts` |
| 디자인 토큰 | 네이버 주 파랑에 맞춘 테마, 근거 칩 토큰(`source`, `sourceOff`) | `src/themes/place/placeTheme.ts` |
| 이동 시간 | R2가 정한 가상 이동 시간 84칸(허브 교대·사당·강남) | `src/shared/v2/data/travel-measured.ts` |
| 장소 자료 | R1 가게 75곳(사당·교대·강남 25곳씩)과 사진 2,753장. 빈 값은 화면에서 그 칸을 숨긴다. 사진이 없는 후보는 사진 칸을 그리지 않는다(회색 칸 없음). | `data/places/`, `src/shared/v2/data/places.ts`, `src/pages/placeDetail/generic/` |
| 사진 내보내기 | 사진 주소는 `/places/<지역>/<NN>/photos/<NN>.webp`. 개발 서버는 `data/places`에서 바로 주고, 빌드 때 `photos/*.webp`만 `dist/places/`로 복사한다(`public/`에는 두지 않는다. 입력표·JSON은 내보내지 않는다). | `vite.config.ts`의 `placePhotos` |
| 순위 뒤로 빼기 | 정보가 거의 없는 15곳(`dataQuality: 'thin'`)과 다른 지점 정보뿐인 곳(`sameBranch: false`: 샤브보트R, 진밀옥, 할머니의 부뚜막)은 순위 맨 뒤로 보내 기본 후보 3곳에 나오지 않는다. '추가 후보 받기'로는 나올 수 있다. 입력표로 정보를 채워 `dataQuality`가 올라가면 다시 앞으로 온다. | `src/shared/places.ts`의 `isDemoted`, `rankAll` |

설계 근거와 결정은 팀 공유 폴더의 계획 2판(`DECISIONS-V2.md`, `BOOKING-SPEC.md`, `SURVEY-V2.md`, `LOG-SPEC.md`)에 있다.

## 2. 실행과 검사

```bash
npm ci
npm run dev          # http://localhost:5173 , 개발 서버가 /api/* 를 메모리로 대신 처리
```

| 주소 | 화면 |
|---|---|
| `/` | 응답자 화면. 처음 들어오면 서버가 세션을 만들고 주소에 `?s=`를 붙인다. 앱 안 설문이 앞뒤를 감싼다. |
| `/?survey=off` | 설문 없이 앱만 |
| `/?user=admin` | 진행자 화면(비밀번호 `ADMIN_PASSWORD`). 응답자 목록, 한 명 기록 보기, CSV 내려받기 |

```bash
npm run check:v2       # 2판 흐름 전체 (180개)
npm run check:survey   # 가짜 응답자 3명 → CSV → survey/analysis.py (112개)
npm run build          # tsc -b + vite build
npm run lint           # oxlint
npx tsc -p tsconfig.server.json --noEmit
```

- `check:survey`는 저장소의 `survey/analysis.py`를 실행한다(공유 폴더의 분석 스크립트를 옮겨 둔 것). 먼저 `python3 -m pip install -r survey/requirements.txt`로 패키지를 설치한다. 공유 폴더의 다른 판을 시험할 때만 `SURVEY_ANALYSIS=<경로>`를 준다.
- `analysis.py`는 짧은 판에서 빠진 문항을 빈 열로 채우려고 옆 폴더의 `v2/items.json`(공유 폴더 `survey/v2/items.json`)을 찾는다. 저장소에는 이 파일이 없으므로, 대신 스크립트가 직접 쓰는 문항 목록(`FALLBACK_ITEM_COLS`)으로 채운다. 문항을 더하거나 이름을 바꾸면 이 목록도 함께 고친다.
- 가게 자료를 고친 뒤에는 `python3 -I data/places/tools/check.py data/places --quiet`로 검사한다(오류 0곳이어야 한다).
- `npm run doctor`(Astryx 점검)도 배포 전에 통과해야 한다.
- 장소·이동 시간 자료를 바꿨으면 `node scripts/import-data.mjs <자료 폴더>`로 앱 표(`src/shared/v2/data/`)를 다시 만든다.

배포는 Vercel이고 main에 푸시하면 자동으로 올라간다. 필요한 환경 변수: `OPENAI_API_KEY`, `OPENAI_MODEL`(선택), `ADMIN_PASSWORD`, Upstash Redis 연결 값. 값은 Vercel에만 두고 코드·문서에 적지 않는다.

## 3. 설문 링크 쓰는 법

1. 응답자에게 `https://place-agent.vercel.app/` 하나만 보낸다. 사람마다 세션이 따로 생기고, 새로고침해도 이어진다.
2. 응답자는 시나리오 한 화면 → 사전 문항 → 비교 화면 → 시연 → 사후 문항 순서로 간다. 시연이 끝나면(예약 신청 2.5초 뒤) "설문 이어 가기" 시트가 뜬다.
3. 진행자는 `/?user=admin`에서 비밀번호를 넣고 '앱 안 설문 결과' 카드의 버튼으로 `responses`, `events`, `stages`, `codebook`, `key`를 내려받는다.
4. 분석: `python3 survey/analysis.py --data place-agent-responses.csv --events place-agent-events.csv --key key.json --codebook CODEBOOK-V2.csv --out out`
5. 2026-12-16부터 진행자 화면의 '전체 초기화'는 모든 응답자의 설문 답, 화면 기록, 서버 기록을 영구히 지운다('전체 초기화'를 직접 입력해야 실행). 진행 중인 사람의 답도 지워지므로 링크를 보낸 뒤에는 쓰지 않고, 쓰기 전에 CSV를 내려받는다. 개별 초기화는 예전처럼 이전 시도를 남긴다. Vercel 미리보기 배포도 같은 Upstash 저장소를 쓰므로, 미리보기에서 시험한 응답도 진행자 CSV에 섞이고 전체 초기화로 함께 지워진다.
6. 설문 없이 앱만 보여 줄 때는 `https://place-agent.vercel.app/?survey=off`를 쓴다. 이때도 화면 기록은 남는다.

## 4. 장소 사진 정책과 삭제 원칙

자세한 원칙은 `data/places/PHOTOS-POLICY.md`에 있다. 요점은 아래와 같다.

- 가게 사진은 각 가게의 공개 네이버 플레이스에서 모았고, 저작권은 가게와 촬영자에게 있다. 스튜디오 수업 과제의 시연과 설문에만 쓴다.
- 사람 얼굴(일부만 보여도), 사람이 크게 나온 사진, 리뷰 작성자 이름·프로필, 광고·이벤트 배너, 글씨를 덧씌운 사진, 영수증, 읽히는 번호판, 다른 가게로 보이는 사진은 쓰지 않는다. 3,200장 중 447장을 이 기준으로 뺐다. 새로 발견하면 바로 지운다.
- 저장소에는 웹용 webp(가로 1080px 이하, EXIF 없음)만 둔다. 원본 jpg·png와 zip은 커밋하지 않는다.
- **과제가 끝나면(최종 발표와 설문 분석이 끝난 뒤) 지운다.** 지울 곳은 `data/places/`(사진, 입력표), 관련 브랜치(`v2/r1-data` 등), 그리고 이 문서와 작업 중에 만든 인계 문서·캡처다. 가게나 촬영자가 요청하면 그때 바로 지운다.
- 이 저장소는 공개 상태다. 커밋 기록에는 지운 사진도 남으므로, 지울 때 저장소 주인이 저장소를 비공개로 돌리거나 저장소를 지우는 것까지 함께 한다.
- 뺀 447장이 들어 있던 첫 사진 커밋(`c01d006`)은 2026-12-15에 `v2/r1-data` 브랜치 기록에서 뺐다(강제 푸시, 지금 브랜치는 `2612fc9`). 다만 GitHub에서 커밋 번호로는 한동안 열릴 수 있다. 완전히 지우려면 저장소 주인이 GitHub 지원팀에 요청하거나 저장소를 비공개로 돌린다.

## 5. 확인한 것과 남은 일

### 2026-12-16 설문 전 수정(브랜치 survey-prep-1216)
- Safari 하단 버튼 뜸(바깥 틀 fixed, `--pa-cta-bottom`), 응답자 틀 안 스크롤바 숨김, 카드 안 버튼/카드 밖 칩 정리, 투표 중 상세보기 뒤 스크롤 튐, 대화 기록이 이야기보다 먼저 보이던 것, 마지막 화면 CTA를 '사후 설문 참여하기' 하나로.
- 중간 설문 글자·칸 한 단계 키움, 사후 설문 2쪽(1번 / 2~5번)과 가로 넘김·세로 넘김 충돌 해결, 진행자 화면 '제출 완료'(Upstash hgetall 배열 읽기) 수정. 완료 판정은 완료 요청이 남기는 `_completed_at` 하나만 본다(2쪽에서 '이전'을 누르면 20문항이 중간 저장되므로 문항 수로 판정하면 안 된다).
- 네이버 연동 화면을 피그마 907:336 아코디언으로, '미리 알아둘 점'에 토스페이스.
- 에이전트: Vertex AI `gemini-4-neon` medium 기본, OpenAI로 되돌리기 가능, 지시문 강화(`docs/agent-prompt-notes.md`).

### 2026-12-15 main 병합 전에 확인한 것
- 검사: `npx tsc -b`, 서버 tsc, `npm run lint`, `npm run check:v2`(180개), `check.py`(75곳, 오류 0), `npm run build`, `npm run doctor` 통과. `npm run check:survey`(112개) 통과.
- 로컬 실행(402px, 360px): 시작 전 설문 → 첫 화면 → 네이버 연동 → 조건 입력 → 지역 → 후보 3곳과 추가 후보 → 서연 요청 → 투표(2:1, 동점 없음) → 최종 확정 → 상세 8개 탭 → 예약 → 예약 내역 → 사후 설문(21문항) → 진행자 CSV. '(예시)', 회색 사진 칸, 'undefined', '모의 결제', '실험용 예약이에요', '시연용 화면이에요', '나 님'은 나오지 않았고 가로로 넘치는 요소도 없었다.
- 이때 고친 것: 예산이 '1인 1인 2~3만원'으로 나오던 것(`budgetLabel`), '교대이에요' → '교대예요', 설문 비교 그림 ev-a·ev-b의 '사당 해물탕(예시)'를 '해물한소반 사당직영점'으로.
- Vercel 미리보기 배포(사진 포함 약 415MB) 성공.

### 남은 일
1. 실제 응답을 분석할 때 공유 폴더의 `survey/v2/items.json`을 `survey/v2/`에 두면 전체 판 문항 목록을 그대로 쓴다(없어도 짧은 판 분석은 된다). 분석 결과 폴더는 응답이 들어 있으므로 커밋하지 않는다(`survey/out*/`는 `.gitignore`에 있다).
2. R1 자료에 좌표가 비어 있어 가게 지도 핀이 나오지 않는다(지도 칸은 숨겨진다). 좌표를 채우면 `node scripts/import-data.mjs`로 다시 만든다.
3. 시나리오용(★) 가게 중 사당24시감자탕(sadang-04)과 우아한감 강남점(gangnam-04)은 정보가 거의 없어 순위 뒤로 빠진다. '민지만 맞음: 국물' 장면이 필요하면 입력표로 두 곳의 정보를 채운다.
4. 정보가 거의 없는 15곳: 사당 04·05·08·10·12·13·14·15·25, 교대 13·14·16, 강남 04·13·21(`data/places/INDEX.md`). 입력표로 채우면 기본 후보에 다시 나올 수 있다.
5. `CLAUDE.md`와 `README.md`에는 '비공개 저장소'라고 적혀 있지만 지금 저장소는 공개 상태다. 저장소 주인이 공개 여부를 정하고 문서를 맞춘다.
6. 빌드의 `index` 자바스크립트가 약 2.5MB(gzip 약 690KB)라 Vite가 크기 경고를 낸다. 느리면 화면별로 나눠 불러온다.

