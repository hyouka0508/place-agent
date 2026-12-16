# 토큰

화면을 만들 때 쓰는 간격, 글자, 아이콘, 그림자, 움직임, 유리 값입니다. 모두 팀 테마 `src/themes/place/placeTheme.ts`의 `localTokens`에 있고, CSS 변수(`var(--pa-…)`)로 씁니다.

작성일 2026-12-16. 값은 SEED 디자인 시스템과 토스 TDS를 기준으로 정했고, 지금 화면의 값(2026-12-05·12-07 팀 결정)과 어긋나지 않게 맞췄습니다. 이 단계에서는 **토큰을 더하기만 했고 기존 토큰과 화면은 바꾸지 않았습니다.** 화면 개선 작업에서 이 토큰으로 하나씩 옮깁니다.

## 바꾸는 방법

1. `src/themes/place/placeTheme.ts`의 `localTokens`를 고칩니다.
2. `npm run theme:build`를 돌립니다. `place.css`, `place.js`는 이 명령이 만드는 결과물이라 직접 고치지 않습니다.
3. `npm run dev` 후 `/foundation.html`에서 값을 확인하고, `node scripts/capture.mjs`로 찍어 비교합니다.

한 화면에서만 값을 바꾸고 싶어질 때는 먼저 같은 종류의 다른 화면도 같이 바뀌어야 하는지 봅니다. 같은 종류라면 테마를 고칩니다(AGENTS.md 규칙).

## 간격 `--pa-space-*`

Astryx `--spacing-*`(4px 단위)를 이름으로 감싼 것입니다. 숫자 대신 **역할 이름**을 써서, 나중에 값을 바꿔도 화면 코드는 그대로 둡니다.

| 토큰 | 값 | 쓰는 곳 | 출처 |
|---|---|---|---|
| `--pa-space-tight` | 2px | 제목과 바로 붙는 보조 줄(가게 이름 아래 메타) | SEED x0_5 |
| `--pa-space-between-text` | 6px | 글 줄 사이, 제목과 설명 사이 | SEED between-text |
| `--pa-space-between-chips` | 8px | 칩 사이, 작은 버튼 사이 | SEED between-chips |
| `--pa-space-component` | 12px | 부품 안 기본 여백, 아이콘과 글 묶음 사이 | SEED component-default |
| `--pa-space-gutter` | 16px | 화면 좌우 여백, 목록 줄 좌우 | SEED/TDS gutter |
| `--pa-space-block` | 20px | 내용 덩어리 사이, 머리 아래 제목까지 | SEED nav-to-title |
| `--pa-space-section` | 32px | 구역 사이 | SEED x8 |
| `--pa-space-screen-bottom` | 56px | 스크롤 화면 맨 아래 남는 자리 | SEED screen-bottom |

규칙

- 4의 배수를 씁니다. 2와 6은 글 사이에서만 씁니다.
- 같은 위계의 덩어리 사이는 같은 간격입니다. 가까운 것끼리 묶이게 안쪽 간격을 바깥 간격보다 작게 둡니다(안 12 → 밖 20 → 구역 32).
- 카드나 선으로 나누기 전에 간격으로 나눌 수 있는지 먼저 봅니다.

## 글자 역할 `--pa-text-<역할>-size / -leading`

글꼴은 Pretendard(팀 테마)입니다. 크기와 줄 높이를 한 쌍으로 씁니다. 굵기는 역할마다 정해 둔 것을 씁니다.

| 역할 | 크기/줄 높이 | 굵기 | 쓰는 곳 | SEED |
|---|---|---|---|---|
| display | 26/35 | Bold | 결과·확정 화면의 큰 제목("사당에서 만나요") | t10 screenTitle |
| title | 20/27 | Bold | 화면 제목, 질문형 제목 | t8 |
| subtitle | 18/24 | Bold | 시트·카드 제목, 가게 이름 | t7 |
| article | 16/24 | Regular | 채팅 말풍선, 본문 | articleBody |
| label | 16/22 | SemiBold | 버튼, 목록 줄 제목 | t6 |
| body | 14/19 | Regular | 보조 설명 한 줄. 여러 줄이면 줄 높이 `--pa-text-note-leading`(22) | t4 / articleNote |
| caption | 13/18 | Medium | 메타 정보(거리, 시간, 인원) | t3 |
| micro | 12/16 | Bold | 칩, 순위 표시 | t2 |

규칙

- 한 화면에 쓰는 역할은 4개 안팎으로 둡니다. 위계는 크기보다 **굵기와 색 2단계(기본, 보조 #686D76)**로 먼저 만듭니다.
- 글 색은 `--color-text-primary`, `--color-text-secondary`, 강조 `--color-text-accent`(#0060E6) 세 가지입니다. 파랑 글은 한 화면에 한두 곳입니다.
- 숫자를 줄 맞춰 보여 줄 때는 `hasTabularNumbers`를 켭니다.

## 아이콘 `--pa-icon-*`

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--pa-icon-xs` | 12px | 아주 작은 메타(최소 크기) |
| `--pa-icon-sm` | 16px | 칩·버튼 안, 메타 줄. 채운 모양(Fill) |
| `--pa-icon-md` | 20px | 목록 줄 앞, 입력창 안 |
| `--pa-icon-lg` | 24px | 머리 버튼, 지도 버튼, 보내기 |
| `--pa-icon-gap-sm/md/lg` | 4/6/8px | 아이콘과 글 사이(16/20/24 아이콘에 각각) |
| `--pa-touch-target` | 44px | 누르는 곳의 최소 크기 |

자세한 규칙은 [icons.md](./icons.md)에 있습니다.

## 색 보조

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--pa-color-critical` | #D92D20 | 오류, 되돌릴 수 없는 일 |
| `--pa-color-positive` | #0B7A45 | 완료, 조건 충족(흰 바탕 5.4:1) |
| `--color-text-warning` | #FF6600 | 미리 알아둘 점(사용자 지정 색, 흰 바탕 2.9:1). 아이콘 없이 작은 글씨의 색으로만 나눕니다. 꼭 읽어야 하는 안내에는 쓰지 않습니다 |
| `--color-on-warning-muted` | #BF4A00 | 옅은 주황 바탕 위 글씨(진행자 화면 이름표, 알림 띠) |
| `--pa-color-check` | #00BC46 | 네이버 연결의 체크 표시. 글씨에는 쓰지 않습니다 |

주 색은 기존 테마 그대로입니다(강조 #006CFF, 강조 글 #0060E6).

## 그림자 `--pa-shadow-1..3`

SEED s1/s2/s3입니다. 1은 떠 있는 버튼, 2는 시트·팝오버, 3은 다이얼로그에만 씁니다. 목록 카드에는 그림자를 넣지 않습니다.

## 움직임 `--pa-duration-*`, `--pa-ease-*`

| 토큰 | 값 | 쓰는 곳 |
|---|---|---|
| `--pa-duration-1..6` | 50, 100, 150, 200, 250, 300ms | 누름(1–2), 색 바뀜(3), 칩·토글(4), 시트·카드 등장(5–6) |
| `--pa-ease-standard` | cubic-bezier(0.35, 0, 0.35, 1) | 자리 안에서 바뀔 때 |
| `--pa-ease-enter` | cubic-bezier(0, 0, 0.15, 1) | 나타날 때 |
| `--pa-ease-exit` | cubic-bezier(0.35, 0, 1, 1) | 사라질 때 |
| `--pa-ease-enter-expressive` | cubic-bezier(0.03, 0.4, 0.1, 1) | 결과·확정처럼 눈에 띄게 등장할 때 |

`prefers-reduced-motion: reduce`에서는 이동을 없애고 투명도만 바꿉니다.

## 유리 `--pa-lg-*`

[liquid-glass.md](./liquid-glass.md)에 쓰는 법이 있습니다. 직접 쓰지 말고 `LiquidGlass` 부품을 씁니다.

| 토큰 | 값 |
|---|---|
| `--pa-lg-tint` / `-tint-strong` | rgba(255,255,255,.72) / .86 |
| `--pa-lg-tint-clear` | rgba(0,0,0,.28) (사진 위 흰 아이콘용) |
| `--pa-lg-tint-accent` | rgba(0,108,255,.92) |
| `--pa-lg-blur` / `-blur-sm` | blur(20px) saturate(180%) / blur(12px) saturate(160%) |
| `--pa-lg-rim`, `-rim-clear`, `-highlight`, `-hairline` | 가장자리 빛과 0.5px 선 |
| `--pa-lg-shadow`, `-shadow-float` | 유리 그림자 |
| `--pa-lg-opaque` | #F7F8FA (투명도를 줄인 사용자용 불투명 바탕) |

`prefers-contrast: more`(iOS '대비 증가')에서는 테마가 바탕을 흰색으로 바꾸고 흐림을 끄고 테두리를 진하게 합니다.

## 출처

- SEED 토큰: https://seed-design.io/llms/foundations/spacing.txt , https://seed-design.io/llms/foundations/typography.txt , https://seed-design.io/llms/foundations/radius.txt , https://seed-design.io/llms/foundations/elevation.txt , https://seed-design.io/llms/foundations/motion.txt , https://seed-design.io/llms/foundations/layout.txt (조사 노트: 공유 폴더 `design-research/foundation/seed.md`)
- 토스 TDS: https://tossmini-docs.toss.im/tds-mobile/ (조사 노트: `design-research/foundation/tds.md`)
