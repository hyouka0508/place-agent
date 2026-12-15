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
npm run check:survey   # 가짜 응답자 3명 → CSV → analysis.py (112개)
npm run build          # tsc -b + vite build
npm run lint           # oxlint
npx tsc -p tsconfig.server.json --noEmit
```

- `check:survey`는 파이썬 `pandas numpy scipy statsmodels matplotlib`이 있어야 한다(`python3 -m pip install ...`). `SURVEY_ANALYSIS`로 analysis.py 위치를 바꿀 수 있다.
- 장소·이동 시간 자료를 바꿨으면 `node scripts/import-data.mjs <자료 폴더>`로 앱 표(`src/shared/v2/data/`)를 다시 만든다.

배포는 Vercel이고 main에 푸시하면 자동으로 올라간다. 필요한 환경 변수: `OPENAI_API_KEY`, `OPENAI_MODEL`(선택), `ADMIN_PASSWORD`, Upstash Redis 연결 값. 값은 Vercel에만 두고 코드·문서에 적지 않는다.

## 3. 설문 링크 쓰는 법

1. 응답자에게 `https://place-agent.vercel.app/` 하나만 보낸다. 사람마다 세션이 따로 생기고, 새로고침해도 이어진다.
2. 응답자는 시나리오 한 화면 → 사전 문항 → 비교 화면 → 시연 → 사후 문항 순서로 간다. 시연이 끝나면(예약 신청 2.5초 뒤) "설문 이어 가기" 시트가 뜬다.
3. 진행자는 `/?user=admin`에서 비밀번호를 넣고 '앱 안 설문 결과' 카드의 버튼으로 `responses`, `events`, `stages`, `codebook`, `key`를 내려받는다.
4. 분석: `python3 analysis.py --data place-agent-responses.csv --events place-agent-events.csv --key key.json --codebook CODEBOOK-V2.csv --out out`
5. 시험해 본 응답은 진행자 화면에서 지운 뒤 실제 응답을 받는다.

## 4. 장소 사진 정책

- 가게 사진은 네이버 지도에서 웹 클리핑한 것으로, 스튜디오 수업 설문(사용성 시연) 용도로만 쓴다.
- 사람 얼굴, 리뷰 작성자 이름·프로필, 광고 배너는 쓰지 않는다. 발견하면 바로 지운다.
- 웹용 webp만 커밋한다(긴 변 1080px 이하, EXIF 제거). 원본과 리뷰 파일은 커밋하지 않는다.
- **프로젝트가 끝나면 저장소에서 지운다.** 지울 곳: `public/places/`, `data/places/`, 이 문서의 사진 목록. 커밋 기록에는 남으므로 필요하면 저장소를 비공개로 바꾸거나 기록을 정리한다.
- 같은 원칙이 이 문서와 작업 중 올린 인계 문서·캡처에도 적용된다: 작업이 끝나면 지운다.

## 5. 남은 일

(합치기 마지막에 채운다.)
