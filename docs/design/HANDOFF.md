# place-agent 디자인 작업 넘겨받기

place-agent(친구 셋이 만날 지역·식당을 그린이와 정하고 예약까지 하는 연구용 앱) 화면 디자인 작업의 시작점입니다. 사람이든 다른 AI든 이 문서 하나로 지금까지 무엇을 왜 했는지, 어디서 이어 가면 되는지 알 수 있게 정리했습니다(2026-12-16 기준).

## 1. 지금 상태 한눈에

- **고른 안:** 재원 님이 화면 묶음마다 안을 골랐습니다(아래 6장 표). 각 묶음 파일 `src/design/mockups/groups/gN.tsx`의 `chosen`·`chosenNote`에도 적혀 있습니다.
- **볼 파일 두 개:**
  - `mockups-chosen.html`: 고른 안만 앱 흐름 순서로 이은 한 장(먼저 볼 것)
  - `mockups-compare.html`: 묶음마다 지금 화면 + A·B·C 세 안 + 세부 변경 + 남은 문제
  - 둘 다 서버 없이 열리는 한 파일이고, 사진이 안에 들어 있습니다.
- **코드:** GitHub `hyouka0508/place-agent`의 `design/mockups` 가지. main과 배포 사이트에는 아무것도 넣지 않았습니다.
- **다음 할 일:** 고른 안을 실제 앱 화면(`src/cards`, `src/pages`)에 옮기기. 옮기기 전에 9장의 확인할 점(법무·운영)을 먼저 봅니다.

## 2. 이어 하는 법

1. 저장소를 받아 `design/mockups` 가지로 갑니다.
2. 읽는 순서: 이 문서 → [principles.md](principles.md) → [decisions.md](decisions.md)(특히 10~13) → [README.md](README.md)의 기준 문서 표 → 작업할 화면의 [screen-specs.md](screen-specs.md) 절과 [references/README.md](references/README.md) 절.
3. `npm install` → `npm run dev` → `http://localhost:5173/mockups.html`에서 묶음을 엽니다. 한 장 주소는 `#/g5/C`, 상태는 `#/g5/C/2`입니다.
4. 시안을 고치면 묶음 파일 하나(`groups/gN.tsx`)만 고칩니다. 공통 모양은 `groups/_polish.tsx`(대화 틀·헤더), `_shared/parts.tsx`(정보 줄·칩·버튼·시트), 고정 값은 `_fixtures/data.ts`에 있습니다.
5. 점검하고 다시 만듭니다([mockups.md](mockups.md) '찍는 법').
   - `npx tsc -p tsconfig.app.json --noEmit`
   - `node scripts/audit-mockups.mjs --all --width 320`(375·402·430도)
   - `node scripts/build-mockups-html.mjs`(비교)
   - `node scripts/build-mockups-html.mjs --mode chosen --out docs/design/mockups-chosen.html`(고른 안)
6. 크롬은 `npx @puppeteer/browsers install chrome-headless-shell@143.0.7499.4`로 받고 `CHROME_PATH`에 경로를 넣습니다.

## 3. 요청과 원칙

재원 님이 한 말(원문 그대로, 시간 순):
- "잘 모아서 많이 봤다 수준이 아니라 너가 잘 정리해서 디자인 관련이랑 문서, 레퍼런스들까지도 깃허브에 잘 넣어줘. 다른 컴퓨터나 에이전트가 작업하더라도 너정도 퀄리티 나오게 해줘."
- "최대한 레퍼런스나 글 위주면 잘 분석하고 많은 작업 해도 되니까 잘 분석해서 기반 닦아줘. … 너무 우리 서비스 해치지 않는 수준에서. 지금 느낌 잘 살려줘. 지금 보면 간격이나 위계 뭐 아이콘 등 아쉬워. … 리퀴드 글라스도 잘 써줘 … 애플 느낌나게 … 실제 앱 수준으로 완벽하게 구현한다. … 추천안도 줘. 한국이 토스 관련해서 디자인 보는 눈이 많이 높아 잘 고려해."
- "시안 만들어줘", "나눠서 같이 해", "한 html로 전부 다 넣어서 비교하기 쉽게 넣어줘"
- "컴포넌트 외에도 아주 사소한 부분도 내가 보라고 하지 않았었나?", "햄버거부터 설문 그리고 시작 등등 사후설문까지도"
- "한 6개 작업 병렬로 잘 돌려서 마무리해줘 퀄리티 좋아야해 그리고 시안들도 비슷하지 않고 달라야 해. 아주 사소한 부분도 다 다뤄야해."
- 네이버 에이전트 버드 사진과 함께: "너무 비슷하게 하라는건 아니고 참고하라고", "지금 틀에 안 갇혀도 되니까 좋은 안 내줘"
- 금액 표기·친구에게 알려 줄 조건 처음 값: "추천대로"
- 묶음별 최종 선택(6장)과 함께: "지금 시안이 끝이라고 생각하지말고 집착해서 디자인 더 좋게 만들어도 좋아. 이후 내 드라이브에 업로드해줘 … 다른 AI가 언제든 작업할 수 있게 너 여태 과정 다 넣어놔. … 글도 기존 한국어 글들 보고 최대한 마무리해줘. 글 수정할 때 헷갈리는게 있으면 나한테 물어보고 나한테 선택받아."
- "서브에이전트가 아니라 작업"(병렬은 작업 단위로), "전체 일관성 있게 마무리해"
- "네이버 연결 상단도 폭 좁게 하지말고 기존 다른 화면과 일관성있게 해줘. 너무 같지는 않아도 돼. 그리고 우리 스페이싱, 해상도 각 옆 마진, 간격, 위계, 미학적 조형 등 잘 마무리해줘"

여기서 나온 원칙(자세히는 [principles.md](principles.md)):
- 지금 앱의 느낌(SEED에 가까운 정돈, 강조색 `#006CFF`, Pretendard)을 지키며 다듬습니다. 새 브랜드를 만들지 않습니다.
- 세 안은 정말 달라야 합니다. A는 다듬기, B는 구조 재편, C는 대담한 상호작용 변경입니다.
- 사소한 것(간격 px, 아이콘 크기, 문구 한 글자, 실패·빈·로딩 상태, 200% 글자)까지 다룹니다.
- 레퍼런스는 판단 근거로만 씁니다. 다른 서비스의 캐릭터·그라데이션·로고·고유 문구는 쓰지 않습니다.
- 문구는 앱의 기존 한국어 글이 기준입니다. 헷갈리면 재원 님에게 후보를 보여 고르게 합니다.
- 연구가 진행 중이므로 배포 사이트·설문 문항·척도는 건드리지 않습니다.

## 4. 진행 과정

| 단계 | 한 일 | 남은 것 |
| --- | --- | --- |
| 1. 기반(12-15~16 새벽, `design/foundation`) | 한국 앱·블로그·Apple HIG 조사, 화면별 레퍼런스 57장, 토큰(간격·글자 8역할·그림자·유리), SEED 아이콘 체계, 리퀴드 글라스 부품, UX 라이팅 기준, 외부 스킬 문서 | [README.md](README.md), `foundation/`, `references/` |
| 2. 명세 | 화면 13묶음마다 A·B·C와 추천안을 글로 명세 | [screen-specs.md](screen-specs.md) |
| 3. 1차 시안(12-16 04시) | 명세를 실제 React로 그린 비교 페이지(`/mockups.html`), 지금 앱 사진, 실제 흐름 고정 값 | `src/design/mockups/` |
| 4. 여섯 작업 병렬(05시) | 시작·조건·장소·결정·설문·통합(채팅 틀)으로 나눠 19묶음 243장. 설문·햄버거·시작·사후 설문까지 넓힘. 버드를 참고해 채팅 틀 상태 말하기 추가 | 정한 것 10·11 |
| 5. 통합 | 다섯 가지 합치기, 대화 헤더 통일, 금액 "2만~3만 원", 친구에게 알려 줄 조건 처음 꺼짐, 비교 HTML 한 장 | 정한 것 12 |
| 6. 2차(고른 안) | 재원 님 선택 반영, 화면 폭·옆 마진·간격·글자·모양 표, 다섯 작업이 고른 안을 다시 다듬고 통합이 한 흐름으로 맞춤 | 정한 것 13, [round2-brief.md](round2-brief.md) |

## 5. 결정 기록

모든 결정과 이유는 [decisions.md](decisions.md)에 있습니다. 요점은 다음과 같습니다.
- **1~9:** 지금 느낌을 지킨다, 토큰은 더하기만, 글자는 역할 이름, 아이콘은 SEED, 유리는 떠 있는 조작부만, 시안은 같은 Theme 아래 실제 React로, 한 페이지에 지금·A·B·C.
- **10:** 시트 불투명, 누르는 영역 44, 시간 표기, 입력창 값, 실패 안내 순서.
- **11:** 채팅 틀이 그린이 상태(생각 중·오래 걸림·확인 필요)를 헤더 한 줄로 말하고, 멈추기·이어서 하기·대화 속 입력·여기까지 읽었어요를 둡니다.
- **12:** 금액 "2만~3만 원"(설문 글은 그대로), 친구에게 알려 줄 조건은 처음 꺼짐.
- **13:** 화면 폭·옆 마진·세로 간격·글자 위계·모서리·그림자·선·사진·아이콘 표.

## 6. 묶음별 최종 선택

[round2-brief.md](round2-brief.md)의 '고른 안' 표가 원본입니다. 요약하면 다음과 같습니다.
- **소개:** B 구조에 기존 제목, 연구 문장을 제목 아래로, 토스페이스 문구는 뺍니다.
- **시작:** 지금 그대로 둡니다.
- **네이버 연결 A, 조건 카드 C, 채팅 틀 A, 햄버거 B, 모인 조건 B, 지역 카드 C, 후보 카드 B, 지도·핀 C, 투표 B, 예약 확인 B, 가게 상세 A, 중간 설문 A, 사후 설문 B, 설문 끝 B, 현황판 B.** 진행자 휴대폰은 따로 고르지 않아 B입니다.
- **최종 카드 B:** "맞아요·확인 필요·안 맞아요" 대신 "조건 9개 중 7개 충족 · 미리 알아둘 점 2개"로 씁니다.

## 7. 디자인 규칙 요약

- 값: [foundation/tokens.md](foundation/tokens.md), 정한 것 13 표
- 부품·위계: [foundation/components.md](foundation/components.md)
- 유리: [foundation/liquid-glass.md](foundation/liquid-glass.md) — 헤더 버튼, 입력창, 사진·지도 위 버튼, 토스트에만 씁니다.
- 아이콘: [foundation/icons.md](foundation/icons.md) — SEED 하나로 12·16·20·24, 선 모양 기본
- 문구: [foundation/writing.md](foundation/writing.md)와 `docs/writing-principles.md` — 해요체, 버튼은 동사로 끝, 말 속 "저녁 7시" / 값 "오후 7:00" / "12월 19일(토)" / "2만~3만 원"

## 8. 레퍼런스

- [references/README.md](references/README.md): 화면별 레퍼런스와 공통 패턴(사진 57장, `references/img/`)
- [references/sites.md](references/sites.md): 조사한 사이트별 요점
- [references/naver-bird.md](references/naver-bird.md): 네이버 에이전트 버드 노트(참고만, 사진은 재원 님이 공유한 것이라 저장소에 넣지 않음)
- [skills/GUIDE.md](skills/GUIDE.md): 작업할 때 읽을 외부 스킬 문서(토스 디자인·UX 라이팅 등) 안내

## 9. 브랜치·커밋·검사

- **가지:** `design/foundation`(기반) → `design/mockups`(시안, 통합). 작업별 가지는 `design/mockups-start`·`-conditions`·`-places`·`-decide`·`-survey`이고, 모두 `design/mockups`로 합쳤습니다.
- **커밋 규칙:** 메시지는 한국어로 쓰고 무엇을 왜 했는지 적습니다. PR과 main 병합은 하지 않았습니다.
- **검사:** `npm run build`, `npm run lint`(경고만), `npx astryx doctor`, `npm run check:v2`·`check:chat`·`check:press`·`check:study`. `check:survey`는 scipy가 필요해 이 환경에서 돌리지 못했습니다.
- **하지 않을 것:** main·배포 사이트(설문 진행 중)·설문 사이트 건드리기, PR, `npx prettier --write`, `vercel env pull`, 비밀값 넣기, 새 실사람 사진, 레퍼런스 사진을 제품 화면에 쓰기. `place.css`·`place.js`는 빌드 결과라 손으로 고치지 않습니다.

## 10. 남은 문제와 확인할 점

먼저 확인할 것(법무·운영):
1. **예약 동의:** 한 줄 체크 + 펼쳐 보기, 버튼 "동의하고 예약 신청하기"는 법무 확인이 필요합니다.
2. **확정 안내:** 지금 앱은 "사장님 승인 후 알려 드릴게요"라고 말한 뒤 바로 확정합니다(`src/shared/reducer.ts` agreeBooking). 설문이 끝난 뒤 말과 동작을 맞춥니다.
3. **설문 척도 세로 배치:** 응답 비교가 달라질 수 있어 설문 기간에는 바꾸지 않습니다.
4. **토스페이스 출처 표기:** 앱의 조건 안내(`src/cards/ConditionWarnings.tsx`)가 토스페이스 이모지를 씁니다. 소개에서 문구를 뺀 뒤 출처를 둘 다른 자리가 필요한지 라이선스를 확인합니다.

묶음별 남은 문제는 각 묶음 파일의 `remaining`과 비교 HTML의 '남은 문제' 칸에 있습니다.
