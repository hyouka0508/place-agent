# 여기서 시작하세요

place-agent 저장소를 처음 여는 사람과 AI가 먼저 읽는 안내입니다. 이 폴더(또는 인계 zip)에서 새 세션을 열어도 지금까지와 같은 품질로 이어 갈 수 있도록, 무엇이 어디 있고 어떤 순서로 보며 어떻게 일하는지 한 장에 모았습니다(2026-12-16 기준).

## 1. 이 프로젝트

- **무엇:** 친구 셋이 만날 지역과 식당을 에이전트 '그린이'와 함께 정하고 예약까지 하는 연구용 웹 앱입니다. 네이버 플레이스 에이전트를 가정해 만들었고, 실제 참여자 설문 연구에 쓰입니다.
- **누가:** 주인은 재원 님입니다. 기획·디자인 판단과 배포는 재원 님이 합니다.
- **그린이:** 12-16 오후에 흰 원·흰 배경을 지워 그린이만 떠 있게 바꿨습니다(`src/components/Mascot.tsx`, 만든 법은 `src/assets/README.md`). 아직 `design/mockups-start` 가지에만 있습니다.
- **기술:** Vite + React + TypeScript, Vercel 서버 함수(`api/`, `server/`), 설문(`survey/`).
- **지금 하는 일:** 화면 디자인 다듬기. 화면 묶음마다 '지금 + 세 안'을 실제 React 시안으로 만들어 재원 님이 골랐고, 고른 안을 다듬는 중입니다. 시안 코드는 `design/mockups` 가지(`6aad5ca`)에 있고, 12-16 오후에 main(`35cac60`)에 합쳐 배포했습니다. 배포된 것은 디자인 기반·시안 갤러리·문서와 설문 끝 문구뿐이고, 고른 안을 실제 앱 화면에 옮기는 일은 남아 있습니다.

## 2. 읽는 순서

1. **이 문서**
2. [docs/design/user-voice.md](docs/design/user-voice.md): 재원 님이 한 말 전체(원문, 날짜)와 거기서 뽑은 취향 규칙 26개. 판단이 애매할 때 가장 먼저 다시 봅니다.
3. [docs/design/HANDOFF.md](docs/design/HANDOFF.md): 지금 상태, 이어 하는 법, 진행 과정, 묶음별 최종 선택, 남은 문제
4. [docs/design/principles.md](docs/design/principles.md): 재원 님이 준 「기획·디자인 공통 작업 원칙」 전문
5. [docs/design/decisions.md](docs/design/decisions.md): 정한 것 1~16과 이유(10~16이 최근 기준)
6. [docs/design/README.md](docs/design/README.md): 기준 문서 표(토큰·부품·문구·아이콘·유리)와 레퍼런스 입구
7. 작업할 화면의 [screen-specs.md](docs/design/screen-specs.md) 절, [references/README.md](docs/design/references/README.md) 절
8. 앱 전체 규칙: [CLAUDE.md](CLAUDE.md)와 [AGENTS.md](AGENTS.md)(팀이 정한 흐름, 하지 않을 것, 검사)

## 3. 폴더 지도

| 어디 | 무엇 |
| --- | --- |
| `src/` | 실제 앱. 카드는 `src/cards`, 화면은 `src/pages`, 공통 상태는 `src/shared` |
| `src/design/` | 디자인 기반 부품: `AppIcon`(SEED 아이콘), `LiquidGlass` 등, 테마 토큰 `placeTheme.ts` |
| `src/design/mockups/` | 시안 갤러리. 묶음별 `groups/gN.tsx`, 공통 모양 `groups/_polish.tsx`·`_shared/parts.tsx`, 움직임 `_shared/motion.tsx`, 고정 값 `_fixtures/data.ts` |
| `mockups.html` | 시안 갤러리 입구(`npm run dev` 뒤 `/mockups.html`) |
| `docs/design/` | 디자인 문서 전부. 위 읽는 순서 참고 |
| `docs/design/mockups-chosen.html` | 고른 안만 앱 흐름 순서로 이은 한 장(서버 없이 열림) |
| `docs/design/mockups-compare.html` | 묶음마다 지금 + A·B·C + 세부 변경 + 남은 문제 |
| `docs/design/skills/` | 외부 디자인 스킬 원문과 [GUIDE.md](docs/design/skills/GUIDE.md) |
| `scripts/audit-mockups.mjs`, `scripts/build-mockups-html.mjs` | 시안 자동 점검, 비교 HTML 만들기 |
| `research/` (zip 안에만) | 조사 노트·사이트별 그림·버드 사진·시안 그림 전체. [research/README.md](research/README.md) |

## 4. 디자인 원칙 요약

- **지금 느낌을 지키며 다듬습니다.** 네이버 서비스처럼 정돈된 느낌(SEED에 가까운 질서), 강조색 `#006CFF`, Pretendard. 새 브랜드를 만들지 않습니다.
- **눈높이는 토스·당근 수준입니다.** 간격 px, 아이콘 크기, 문구 한 글자, 빈·실패·로딩 상태, 200% 글자, 햄버거부터 사후 설문 끝까지 빠지는 화면 없이 봅니다.
- **한 화면에 결정 하나, 위계는 굵기와 색 2단계, 누를 수 있는 것은 44×44 이상, 숫자 대신 토큰.**
- **색의 뜻:** 파랑은 선택·누를 수 있음, 초록은 충족·완료, 주황은 미리 알아둘 점. 상태는 색만이 아니라 숫자·아이콘으로 함께 보입니다(모두 충족이면 "조건 9/9" + 초록 체크, 일부면 "조건 7/9"만).
- **리퀴드 글라스는 내용 위에 떠 있는 조작부에만**(헤더 버튼, 입력창, 사진·지도 위 버튼, 토스트). 애플 느낌으로, 대비·투명도 줄이기 설정에서도 읽혀야 합니다.
- **움직임은 한 기준으로**(decisions 15): 원인에서 결과로, 등장은 천천히 멈추고 퇴장은 빨리, 손을 따라옴, 한 번에 하나만 눈에 띄게.
- **레퍼런스는 판단 근거로만.** 버드·토스 등의 캐릭터·로고·고유 문구·사진을 제품 화면에 넣지 않습니다.

## 5. 표준 값 (요약, 원본은 decisions 13·15와 foundation/tokens.md)

| 무엇 | 값 |
| --- | --- |
| 옆 마진 | 16(모든 참여자 화면, 폭이 늘어도 그대로). 600 이상은 앱 틀 600 가운데. 현황판 1280은 32 |
| 세로 간격 | 2·6·8·12·16·20·32 (`--pa-space-tight`·`between-text`·`between-chips`·`component`·`gutter`·`block`·`section`) |
| 글자 | display 26/35, title 20/27, subtitle 18/24, article 16/24, label 16/22, body 14/22, caption 13/18, micro 12/16 |
| 모서리 | 카드 16, 사진 12(썸네일 8), 안내 상자·입력칸·큰 버튼 12, 작은 버튼 8, 칩·입력창·아바타 원형, 시트 위 24 |
| 그림자 | 떠 있는 것만. 카드 속 면은 1px 선이나 회색 면 |
| 아이콘 | SEED 하나. 16(caption 옆)·20(본문·버튼)·24(헤더), 12는 작은 꺾쇠만 |
| 시간 | 100·150·200·250·300·400ms, 곡선 standard·enter·exit·enter-expressive |
| 점검 폭 | 320·375·402·430, PC(600 틀), 200% 글자 |

## 6. 일하는 방법

1. **시안은 세 안 + 추천.** 화면이나 부품마다 A(다듬기)·B(구조 재편)·C(대담한 상호작용)를 실제 React로 만들고, 지금 화면과 나란히 놓습니다. 세 안은 정말 달라야 합니다. 추천안 하나에 이유를 붙입니다.
2. **재원 님이 고릅니다.** 재원 님은 "1-2 / 2-1", "모두 추천대로 하되 5-2로만"처럼 번호로 답합니다. 후보에 번호를 붙여 보기 쉽게 보여 줍니다.
3. **고른 안을 집착해서 다듬습니다.** 다른 화면과 같은 간격·위계·모양이 되도록 맞추고, 공유 부품(`_shared/parts.tsx`, `_shared/motion.tsx`)과 표준 값만 씁니다. 묶음 파일 안에 새 숫자를 만들지 않습니다.
4. **검수는 따로, 여러 폭에서.** `npx tsc -p tsconfig.app.json --noEmit`, `node scripts/audit-mockups.mjs --all --width 320`(375·402·430도), 그림을 직접 열어 봅니다. 못 본 것은 못 봤다고 적습니다.
5. **문구:** 제품 화면 글은 쉬운 해요체("모두 충족해요"처럼), 문서는 ~습니다 체. 기존 앱의 한국어 글이 기준이고, "맞아요·확인 필요·안 맞아요" 같은 AI 티 나는 꼬리표는 쓰지 않습니다. 헷갈리면 후보를 보여 재원 님이 고르게 합니다. 기준은 [foundation/writing.md](docs/design/foundation/writing.md).
6. **병렬은 '작업' 단위로.** 큰 일은 계획을 먼저 보이고, 화면 묶음별로 작업을 나눠 각 작업에 맡을 파일·기준·완료 조건을 빠짐없이 줍니다.
7. **진행을 글로 알립니다.** 반응 이모지만 남기지 않고, 끝난 것·하는 것·남은 것을 짧게 답합니다.
8. **결정은 기록합니다.** 새로 정한 것은 `decisions.md`, 재원 님의 새 말씀은 `user-voice.md`에 날짜와 원문으로 더합니다.

## 7. 하지 않을 것

- 재원 님 말 없이 main에 푸시하지 않습니다. `main` 푸시가 곧 Vercel 자동 배포이고, 설문이 진행 중입니다. 설문 사이트와 설문 문항·척도는 바꾸지 않습니다.
- 배포와 드라이브 업로드는 재원 님이 합니다. PR, `npx prettier --write`, `vercel env pull`은 하지 않습니다.
- 비밀값을 브라우저 코드나 GitHub에 넣지 않습니다(`VITE_` 변수는 비밀값용이 아닙니다). `.env` 파일은 zip에도 넣지 않습니다.
- 새 실사람 사진을 넣지 않고, 레퍼런스 사진을 제품 화면에 쓰지 않습니다. 시안에 재원 님 실명을 넣지 않습니다.
- 강제 푸시를 하지 않습니다. 가지를 합칠 때는 병합 커밋을 씁니다.
- 막힌 사이트는 우회하지 않습니다.

## 8. 남은 일

- 고른 안을 실제 앱 화면(`src/cards`, `src/pages`)에 옮기기. 옮기기 전에 HANDOFF 10장의 확인할 점(예약 동의 법무, 확정 안내 동작, 토스페이스 출처, 설문 끝 문구 원본 JSON)을 먼저 봅니다.
- 설문 원본 `survey/v2/items.json`(이 저장소 밖)의 끝 문구를 "참여해 주셔서 감사해요."로 맞춥니다.
- 이번 배포(`35cac60`)를 배포 주소에서 직접 한 번 확인합니다.
- 시작 화면 D안(decisions 16)을 실제 흐름(`#/flow`)에 이을지 재원 님과 정합니다.
- 묶음별 남은 문제는 각 `groups/gN.tsx`의 `remaining`과 비교 HTML의 '남은 문제' 칸에 있습니다.

## 9. 실행

```
npm install
npm run dev -- --port 5173
# http://localhost:5173/mockups.html        시안 갤러리 (#/g5/C, #/g5/C/2 처럼 묶음·안·상태)
# http://localhost:5173/mockups.html#/flow  고른 안을 이어 눌러 보기
# http://localhost:5173/mockups.html#/motion 움직임 견본
# http://localhost:5173/mockups.html#/g20/D 시작 화면 D안
```

캡처용 크롬은 `npx @puppeteer/browsers install chrome-headless-shell@143.0.7499.4`로 받고 경로를 `CHROME_PATH`에 넣습니다. 비교 HTML은 `node scripts/build-mockups-html.mjs`, 고른 안 한 장은 `node scripts/build-mockups-html.mjs --mode chosen --out docs/design/mockups-chosen.html`로 다시 만듭니다.
