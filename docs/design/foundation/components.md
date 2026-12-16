# 부품 사용 규칙

우리 화면(대화, 카드, 시트, 온보딩, 설문, 음식점 상세, 진행자 화면)에서 부품을 언제, 어떤 크기로 쓰는지 정한 규칙입니다. 화면 시안을 만들거나 고치는 에이전트가 이 문서를 보고 부품을 고릅니다.

작성일 2026-12-16(design/foundation). 이 문서는 ~습니다 체로 씁니다.

- 수치는 SEED와 토스(TDS) 조사 기록, 또는 지금 코드(`src/themes/place/placeTheme.ts`, `src/components/`)에서 가져왔습니다. 짐작한 것은 (추정)이라고 적었습니다.
- 토큰 값과 근거는 같은 폴더의 `tokens.md`, 유리 모양은 `liquid-glass.md`, 글은 `writing.md`에 있습니다.
- 출처 표시 `[s-...]`는 SEED, `[t-...]`는 토스 문서입니다. 전체 목록은 7절에 있습니다.
- CLAUDE.md의 "팀이 정한 것"에 적힌 값(버튼, 여백, 시트 등)은 이 문서보다 우선합니다. 이 문서는 그 값을 다시 적고, 근거와 쓰는 때를 더한 것입니다.

## 1. 한 화면 한 가지 일

- 한 화면은 핵심 메시지 하나, 해야 할 일 하나만 갖습니다 [t-pp] [t-signup].
- 한 화면에 주 버튼(파란 채움 버튼)은 하나입니다 [s-button].
- 대화 화면에서는 카드 하나가 결정 하나를 맡습니다. 카드 안에 투표, 비교, 상세, 빼기가 모두 있으면 지금 할 일 하나만 주 버튼으로 두고 나머지는 보조 버튼이나 시트로 보냅니다(추정, 원칙은 [t-motivation]).
- 대화에는 여러 카드가 쌓이지만 지금 누를 주 버튼은 가장 아래(최근) 카드의 하나입니다(추정). 지난 카드의 버튼은 결과로 바뀝니다. 예: 투표를 마치면 같은 카드에 진행 상황 띠와 "투표 바꾸기"가 나옵니다(CLAUDE.md).
- 대화 화면에는 최종 결정만 남깁니다. 친구와 주고받은 말은 대화 기록 서랍에 둡니다(2026-12-15 사용자 요청, `src/components/history/`).
- 기능을 더하기 전에 지금 있는 부품과 흐름으로 풀 수 있는지 먼저 봅니다 [t-pp].

## 2. 위계 정하는 법

위계는 글자 역할(크기와 행간) → 굵기 → 색 순서로 나눕니다(추정). 한 덩어리 안에서 크기와 굵기와 색을 한꺼번에 바꾸지 않습니다.

### 2.1 글자 역할 토큰

| 역할 | 토큰 | 크기/행간 | 굵기 | 쓰는 곳 | 출처 |
|---|---|---|---|---|---|
| display | `--pa-text-display-*` | 26/35 | 700 | 화면 제목, 첫 화면 인사 | SEED screenTitle t10 [s-typo] [s-typo-json] |
| title | `--pa-text-title-*` | 20/27 | 700 | 시트 제목, 결과 화면 제목, 다이얼로그 제목 | SEED t7 [s-typo] [s-alert] |
| subtitle | `--pa-text-subtitle-*` | 18/24 | 700 | 카드 제목, 큰 버튼 글자 | SEED t6 [s-typo] [s-button] |
| article | `--pa-text-article-*` | 16/24 | 400 | 대화(에이전트 말, 내 말풍선), 긴 본문 | SEED articleBody, `--pa-chat-text-*`와 같은 값 |
| label | `--pa-text-label-*` | 16/22 | 500 또는 700 | 목록 줄 제목, 입력칸 이름(700) | SEED t5, Field Label [s-list] |
| body | `--pa-text-body-*` | 14/19 | 400 | 카드 안 글, 버튼 글자, 칩 | SEED t4 [s-typo] |
| note | `--pa-text-body-size` + `--pa-text-note-leading` | 14/22 | 400 | 카드 아래 회색 글 | SEED articleNote [s-typo] |
| caption | `--pa-text-caption-*` | 13/18 | 400 | 목록 줄 설명, 메타 정보 | SEED t3, List detail [s-list] |
| micro | `--pa-text-micro-*` | 12/16 | 500 또는 700 | 이름표, 순위 | SEED t2 [s-typo] |

- 굵기는 400, 500, 700만 씁니다. 600은 700으로 보입니다(CLAUDE.md, `--font-weight-semibold`) [s-typo].
- 한 화면에 큰 제목(display 또는 title)은 하나입니다(추정).
- 카드 안의 글자는 14 그대로이고, 대화 글자만 16입니다(CLAUDE.md, 2026-12-05·07 팀 요청).

### 2.2 색 2단계

| 단계 | 토큰 | 쓰는 곳 |
|---|---|---|
| 1단계 기본 | `--color-text-primary` | 제목, 본문, 값 |
| 2단계 보조 | `--color-text-secondary` | 설명, 이름(InfoRow 왼쪽), 메타 정보, 카드 아래 글 |
| 안내 글 | `--pa-composer-placeholder` (#B0B3BA, SEED fg.placeholder) | 입력창 안내 글에만 |
| 강조 | `--color-text-accent` | 링크, 고른 칩 글자, 상태 칩 글자 |
| 상태 | `--pa-color-critical`, `--pa-color-positive` | 오류와 지우기, 완료와 조건 맞음 |

- 글자 색은 기본과 보조 두 단계로 위계를 나눕니다. SEED(neutral, muted, subtle)와 TDS(grey800, 700, 600)는 세 단계를 쓰지만, 우리는 보조 글자를 흰 바탕 4.5:1 이상으로 맞춘 한 단계만 둡니다(placeTheme.ts 2026-12-15 주석) [s-color] [t-color].
- 색만으로 뜻을 전하지 않습니다. 오류는 글로도 알립니다 [s-inclusive].
- 파란색(주 색)은 주 행동과 고른 상태에만 씁니다. 칩과 배지에 남발하지 않습니다 [s-button] [s-badge].

## 3. 간격 규칙

### 3.1 간격 토큰

| 토큰 | 값 | 쓰는 곳 | 출처 |
|---|---|---|---|
| `--pa-space-tight` | 2 | 목록 줄의 제목과 설명 사이 | SEED List [s-list], CLAUDE.md |
| `--pa-space-between-text` | 6 | 위아래로 놓은 글 사이(카드 제목과 설명, 온보딩 제목과 설명) | SEED between-text [s-spacing] |
| `--pa-space-between-chips` | 8 | 칩 사이, 나란한 버튼 사이, 시트 제목과 설명 사이, 이름표 줄과 제목 사이 | SEED between-chips [s-spacing] |
| `--pa-space-component` | 12 | 부품 안 덩어리 사이, 정보 줄 사이, 아래 버튼 띠 위 | SEED component-default [s-spacing] |
| `--pa-space-gutter` | 16 | 화면 좌우 여백, 카드 테두리에서 내용까지, 사진이 있는 카드의 덩어리 사이 | SEED global-gutter [s-spacing] |
| `--pa-space-block` | 20 | 정보 카드 안 큰 덩어리 사이, 헤더에서 제목까지 | SEED nav-to-title [s-spacing] |
| `--pa-space-section` | 32 | 화면 안 구역 사이 | SEED x8 [s-spacing] |
| `--pa-space-screen-bottom` | 56 | 넘기는 화면의 맨 아래 여백 | SEED screen-bottom [s-spacing] |

### 3.2 8 배수 기준과 예외

- 간격은 4px 단위(SEED x1 = 4)로 정하고, 큰 덩어리일수록 8의 배수(8, 16, 24, 32)를 먼저 씁니다 [s-spacing].
- 4의 배수가 아닌 값은 아래 경우에만 씁니다. 새로 만들지 않습니다.

| 예외 값 | 쓰는 곳 | 근거 |
|---|---|---|
| 2 | 목록 줄 제목과 설명 사이 | SEED List gap 2 [s-list] |
| 6 | 위아래 글 사이, 버튼 md 아이콘과 글자 사이 | SEED between-text, Action Button gap [s-spacing] [s-button] |
| 10 | 알림 띠 위아래, 상태 칩 좌우 | 지금 코드(`card variant` 알림 띠 10/14, `token` 좌우 10) |
| 14 | 버튼 sm 좌우, 알림 띠 좌우, 선택 칩 좌우 | SEED Action Button small [s-button] |
| 22 | 상태 칩, 순위 칩 높이 | CLAUDE.md 2026-12-07 간격 QA |
| 34 | 제안 칩 높이(`--pa-chip-height`) | 지금 코드(2026-12-16) |

- 선이 있는 카드는 선 두께(1.5)를 포함해 테두리에서 내용까지 16입니다(CLAUDE.md).

## 4. 터치 영역 44

- 누를 수 있는 것은 44×44 이상으로 만듭니다(`--pa-touch-target`). 최소는 24×24입니다. 누르는 영역은 보이는 모양보다 넓게 잡습니다 [s-inclusive].
- 아이콘만 있는 버튼은 최소 40이고, 24 아이콘에는 44를 권합니다 [s-icon].
- 아이콘만 있는 버튼에는 하는 일을 화면 읽기용 이름으로 붙입니다 [t-ib]. 이름에 부품 종류(탭, 체크박스)를 넣지 않습니다 [t-tab].

| 지금 부품 | 보이는 크기 | 확인 |
|---|---|---|
| 헤더 메뉴 버튼 | 48 | 44 이상 |
| 버튼 lg, md, sm | 52, 40, 36 | md와 sm은 44보다 작음. SEED와 같은 값이므로 그대로 둡니다(CLAUDE.md) |
| 선택 칩, 제안 칩 | 36, 34 | 최소 24 이상 |
| 보내기 버튼 | 32 | 입력창(48) 안. 누르는 영역을 44로 넓힐지 확인이 필요합니다(추정) |
| "다시 알리기" 칩 버튼 | 25 | 최소 24 이상. 옆에 다른 누를 것을 붙이지 않습니다(추정) |

## 5. 부품별 규칙

각 부품은 언제 쓰는지, 쓰지 않는지, 수치, 우리 코드에서 쓰는 부품, 출처 순서입니다.

### 5.1 버튼

- 언제: 누르면 무언가를 실행할 때 씁니다(정하기, 투표하기, 예약하기) [s-chip].
- 쓰지 않을 때: 값을 고를 때(칩을 씀), 대화를 이어 가는 제안(제안 칩을 씀), 글 안의 링크.
- 수치(SEED Action Button과 같음, CLAUDE.md 2026-12-07)

| 크기 | 높이 | 좌우 | 모서리 | 글자 | 아이콘 간격 | 쓰는 곳 |
|---|---|---|---|---|---|---|
| sm | 36 | 14 | 8 | 14 Bold | 4 | 후보 카드처럼 좁은 줄(상세보기, 추천 근거) |
| md | 40 | 16 | 8 | 14 Bold | 6 | 카드 안 결정(초대하기, 예약하기, 강남으로 정하기) |
| lg | 52 | 20 | 12 | 18 Bold | 8 | 시트와 화면 아래 고정 버튼(시작하기, 투표 완료하기) |

- 한 화면에 주 버튼(파란 채움)은 하나입니다. 보조는 회색 버튼이나 외곽선 버튼입니다 [s-button].
- 물러나는 버튼(닫기, 다시 고르기)과 주 버튼을 나란히 둘 때는 너비 3:7입니다 [s-button].
- 같은 무게의 두 선택(사당으로 정하기 / 강남으로 정하기)은 같은 너비로 나눕니다(`ButtonRow`, 추정).
- 나란히 놓는 버튼은 2개까지입니다. 3개 이상은 피하고, 4개 이상은 쓰지 않습니다 [s-button].
- 앞 아이콘과 뒤 아이콘을 함께 쓰지 않습니다 [s-button].
- 버튼 글이 좁은 화면(320)에서 한 줄에 다 들어가지 않으면 한 줄에 하나씩 놓습니다. 글을 말줄임으로 자르지 않습니다(`ButtonRow`, 2026-12-16 검수).
- 불러오는 중에는 너비를 그대로 두고 표시만 바꿉니다 [t-btn]. 누를 수 없는 버튼은 버튼 글로 이유를 알립니다(`writing.md` 2.3).
- 누르면 0.98로 작아집니다(Astryx 기본). 따로 정하지 않습니다(CLAUDE.md).
- 우리 부품: Astryx `Button`(size sm·md·lg), `CardButton`·`ActionChip`(`src/components/ActionChip.tsx`), `ButtonRow`·`BottomCTA`(`src/components/cards.tsx`). 테마 `--pa-button-*`.
- 출처: [s-button] [s-button-json] [t-btn]

### 5.2 아래 고정 CTA

- 언제: 온보딩, 설문, 예약처럼 화면 아래 버튼 하나로 다음 단계로 갈 때 씁니다. 많이 읽지 않아도 다음 행동이 보이게 합니다 [t-pp] [t-ctaf].
- 쓰지 않을 때: 대화 화면(입력창이 그 자리에 있음), 버튼이 꼭 필요하지 않은 읽기 화면.
- 수치

| 항목 | 우리 값 | SEED | TDS |
|---|---|---|---|
| 좌우 | 16 | 16(global-gutter) | 문서에 없음 |
| 위 | 12 | 12 | 문서에 없음 |
| 아래 | `--pa-cta-bottom` = max(16, 안전 영역) | 안전 영역 | max(안전 영역, 20) |
| 버튼 | lg 52, 너비 100% | brandSolid, 남은 너비 채움 | Single 또는 Double |
| 배경 | 흰 바탕(`--color-background-body`), 위 선은 선택 | layer-default | 그러데이션과 배경색 |

- 아래 여백의 실제 값: 홈 막대가 없는 휴대폰은 우리 16(TDS 20), 홈 막대가 있는 아이폰은 둘 다 34입니다(`cards.tsx` 주석) [s-safe] [t-cta1].
- 버튼 위 한 줄 안내는 `BottomCTA`의 `hint`로 씁니다 [t-cta1].
- 두 버튼이면 왼쪽은 회색(약한) 버튼, 오른쪽이 주 버튼이고 너비는 3:7입니다 [t-cta2] [s-button].
- 화면 틀의 마지막 줄로 두어 틀 바닥에 붙입니다. 창에 고정(fixed)하지 않습니다. iOS Safari에서 버튼이 떠 보이던 문제 때문입니다(CLAUDE.md, 2026-12-16).
- 우리 부품: `BottomCTA`(`src/components/cards.tsx`), 시트 안에서는 `PlaceSheet`의 `footer`.
- 출처: [s-layout] [s-safe-react] [t-ctaf] [t-cta1] [t-cta2]
- **팀이 정할 것**: 홈 막대가 없을 때의 아래 여백을 16(지금, SEED 쪽)으로 둘지 20(TDS)으로 바꿀지.

### 5.3 목록 줄(ListRow)

- 언제: 같은 모양의 항목이 여럿일 때(사람, 서비스, 메뉴, 설정). 카드보다 목록 줄을 먼저 씁니다(5.5 참고).
- 쓰지 않을 때: 항목 하나에 누를 것이 4개 이상일 때(나눠야 함), 체크·라디오·스위치 줄에 다른 버튼을 붙일 때 [s-list].
- 수치

| 항목 | SEED | TDS | 우리 |
|---|---|---|---|
| 좌우 | 16 | 20 / 24 | 16(화면 좌우 여백과 같게) |
| 위아래 | 12 | 8 / 12 / 16 / 24 | 12 (추정) |
| 제목 | 16/22 Regular | 문서에 없음 | `--pa-text-label-*` 16/22 |
| 설명 | 13/18, 제목과 2 | 1~3줄 | `--pa-text-caption-*` 13/18, 간격 2 |
| 앞 아이콘 | 22 Line + 오른쪽 12 | 에셋 아이콘 | `--pa-icon-md` 20 + 12 (추정) |
| 뒤 화살표 | 18 | grey400 | `--pa-icon-sm` 16 (추정) |

- 메타 정보(분류, 거리, 시간)는 설명 한 줄에 " · "로 이어 씁니다. 예: "한식 · 1.5km · 35분". 두 줄로 늘리지 않습니다(추정).
- 날짜, 금액, 상태 같은 값은 오른쪽에 정렬합니다 [t-lr]. 카드 안에서는 `InfoRow`(왼쪽 이름, 오른쪽 값)를 씁니다.
- 한 줄이면 세로 가운데 정렬, 두 줄 이상이면 위 정렬입니다 [s-list].
- 줄 전체를 누를 수 있게 하고(`Pressable isRow`), 줄 안의 사진은 `isStatic`으로 둡니다. 버튼 안에 버튼을 넣지 않습니다(CLAUDE.md).
- 구분선은 줄 사이에 안쪽으로 들여 긋고, 구역 사이는 굵은 띠로 나눕니다 [t-border]. 음식점 상세의 구역 띠는 8입니다(`--pa-place-gap-height`).
- 우리 부품: `Pressable`(`src/components/Pressable.tsx`), `PersonRow.tsx`, `InfoRow`(`cards.tsx`), Astryx `Divider`.
- 출처: [s-list] [s-list-json] [t-lr] [t-lrc] [t-border]

### 5.4 칩

- 언제: 정보를 보여 주거나 값을 고를 때 씁니다. 2개 이상을 묶어서 씁니다 [s-chip].
- 쓰지 않을 때: 실행하는 일(버튼을 씀). 상태 칩은 누를 수 없으므로 누를 것처럼 보이게 만들지 않습니다 [s-badge].
- 수치(`src/components/chips.tsx`, 팀 테마)

| 종류 | 우리 부품 | 높이 | 좌우 | 글자 | 모서리 | 고른 모양 |
|---|---|---|---|---|---|---|
| 상태 칩(완료, 대기, 조건 충족) | `StatusChip` → Astryx `Token` size md | 22 | 10 | 12 Bold | 999 | 해당 없음 |
| 순위 칩(1순위, 순위 올라감) | `StatusChip` size sm | 22 | 8 | 11 Bold | 999 | 1순위만 파란 바탕 |
| 선택 칩 | `ChoiceChips` → `ToggleButtonGroup` | 36 | 14 | 14 | 999 | 연한 파랑 바탕 + 파란 선 + 파란 글자 |
| 제안 칩 | `ActionChip` | 34 | 14 | 14 Medium, 1px 선 | 999 | 해당 없음(버튼) |
| 지도 위 이름표 | `StatusChip` map 종류 | 24 | 8 | 12 Bold | 999 | 해당 없음 |

- 칩 사이는 8, 넘치면 다음 줄로 넘깁니다(선택 칩) [s-chip]. 제안 칩은 한 줄로 두고 옆으로 넘깁니다(`SuggestionRow`).
- SEED 칩 크기는 32, 36, 40이고 글자는 14 Medium입니다. 선택 칩 36은 SEED medium과 같습니다 [s-chip].
- 여러 개를 고르는 칩은 고른 칩과 안 고른 칩의 차이가 선과 바탕 두 가지로 보이게 합니다 [s-chip].
- 상태 칩에 파란색을 남발하지 않습니다. 반복 목록과 분류에는 약한 색을 씁니다 [s-badge].
- 칩 안 아이콘은 16 Fill입니다 [s-chip] [s-icon].
- 출처: [s-chip] [s-chip-json] [s-badge]

### 5.5 카드

- 언제: 대화 안에서 결정 하나를 묶을 때(초대, 조건, 지역, 추천, 투표, 확정, 예약)만 씁니다.
- 쓰지 않을 때
  - 정보를 늘어놓기만 할 때. 목록 줄과 구분선, 또는 제목이 있는 구역으로 씁니다 [t-lr] [t-border].
  - 화면 전체를 카드로 쌓을 때. 온보딩, 설문, 음식점 상세는 카드 없이 구역으로 나눕니다(추정).
  - 카드 안에 또 카드를 넣을 때. 안쪽은 회색 정보 칸이나 알림 띠로 나눕니다(추정).
- 수치(팀 테마 `card`, CLAUDE.md 2026-12-07 간격 QA)

| 항목 | 값 |
|---|---|
| 모서리 | 16(`--radius-container`) |
| 선 | 1.5(`--border-width`), 후보 카드는 조금 진한 선(`--color-border-emphasized`) |
| 안쪽 여백 | 16(선 포함) |
| 덩어리 사이 | 정보 카드 20, 사진이 있는 카드(후보, 지역, 최종 확정) 16 |
| 정보 줄 사이 | 12 |
| 그림자 | 쓰지 않음. 선으로 나눕니다 |
| 투표한 카드 | 연한 파랑 바탕 + 파란 선 |

- 카드 제목과 설명은 `CardTitle`로 그립니다(제목 Bold, 설명 13 회색, 사이 6). 새 시안의 카드 제목은 `--pa-text-subtitle-*`(18/24)를 씁니다(placeTheme.ts 주석).
- 새로 온 카드는 먼저 같은 크기의 스켈레톤으로 보였다가 바뀝니다(5.11).
- 우리 부품: Astryx `Card`, `cards.tsx`(`CardTitle`, `InfoRow`, `ButtonRow`, `NoticeBand`, `StatusBand`), `CandidateCard.tsx`, `src/cards/*.tsx`.
- 출처: [s-elevation] [s-radius] [t-lr]

### 5.6 바텀 시트

- 언제: 지금 화면을 떠나지 않고 고르거나 확인할 때(초대, 빼는 이유, 예산 직접 정하기, 추천 근거, 예약 확인).
- 쓰지 않을 때: 내용이 화면 높이의 90%를 넘을 때(별도 화면으로), 선택지가 둘뿐인 양자택일(다이얼로그로), 결과만 알릴 때(토스트로) [s-sheet] [s-alert].
- 수치

| 항목 | 우리 값 | SEED |
|---|---|---|
| 위 모서리 | 24(`--radius-page`) | 24 |
| 최대 너비 | 화면 틀 너비, 최대 600(`--pa-sheet-max-width`). 휴대폰은 화면 너비 | 480 |
| 최대 높이 | (정하지 않음) | 화면의 90% |
| 머리 | 좌우 16, 위아래 16, 제목과 설명 사이 8 | 위 24, 아래 16, 사이 8 |
| 제목 | 20 Bold | 22/30 Bold |
| 설명 | 13 회색 | 16/22 muted |
| 본문, 아래 버튼 좌우 | 16 | 16 |
| 아래 버튼 영역 | 위 12, 아래 `--pa-cta-bottom` | 위 12, 아래 16 |
| 손잡이 | 40×4(Astryx 기본, #E5E7EB) | 스냅을 쓰면 필수 |
| 닫기 버튼 | 없음 | 위 24, 오른쪽 16, 누르는 영역 40×40 |

- 높이: 짧은 선택과 확인은 내용만큼(`height="hug"`), 길게 읽는 내용은 펼친 높이를 쓰고 화면의 90%를 넘으면 별도 화면으로 보냅니다 [s-sheet]. SEED의 스냅 높이는 90/50/10%이고, TDS는 위로 10px 끌면 전체 높이로 펼칩니다 [t-bs].
- 닫기: 아래로 끌기, 바깥 누르기, 휴대폰 뒤로 가기(`useBackClose`)로 닫습니다. 실수로 닫히면 안 되는 입력이 있으면 위 닫기 버튼을 두고 손잡이를 뺍니다 [s-sheet] [t-bs].
- 화면에 들어오자마자 시트를 띄우지 않습니다. 뒤로 가기를 막지 않습니다 [t-uxg].
- 움직임: 나타날 때 300ms(`--pa-duration-6`, `--pa-ease-enter-expressive`), 사라질 때 200ms(`--pa-duration-4`, `--pa-ease-exit`) [s-motion].
- 우리 부품: `PlaceSheet`(`src/components/PlaceSheet.tsx`, Astryx `BottomSheet`), `useBackClose.ts`.
- 출처: [s-sheet] [s-sheet-json] [t-bs] [t-uxg] [s-motion]
- **팀이 정할 것**: 데스크톱에서 시트 최대 너비를 화면 틀(600)로 둘지 SEED 480으로 줄일지. 시트 제목과 설명 크기를 SEED(22, 16)에 맞출지 지금 값(20, 13)으로 둘지.

### 5.7 다이얼로그

- 언제: 되돌릴 수 없는 일 바로 앞(초기화, 지우기), 또는 이유 설명이 필요한 실패를 알릴 때 씁니다 [s-alert] [t-err6].
- 쓰지 않을 때: 결과만 알릴 때(토스트), 선택지가 3개 이상일 때(시트) [s-alert] [s-snackbar].
- 수치(SEED Alert Dialog)

| 항목 | 값 |
|---|---|
| 최대 너비 | 272, 화면 좌우 여백 32 |
| 모서리 | 20 |
| 안쪽 여백 | 위·좌우 20, 버튼 줄 위 16, 아래 20 |
| 제목, 설명 | 20/27 Bold(`--pa-text-title-*`), 16/22 Regular, 사이 6 |
| 버튼 | 사이 8, 가로가 기본, 글이 길면 세로로 쌓음 |
| 그림자 | `--pa-shadow-3`(맨 위 층) |
| 움직임 | 나타날 때 200ms, 1.3배에서 1로. 사라질 때 100ms |

- 버튼은 2개까지(닫기 포함)이고, 왼쪽은 "닫기", 오른쪽은 하는 일입니다(`writing.md` 2.4) [s-alert] [t-uxg].
- 바깥을 눌러도 닫히지 않으므로 닫는 버튼이 꼭 있어야 합니다 [s-alert].
- 지우기·초기화는 오른쪽 버튼만 경고 색입니다 [s-alert].
- 우리 부품: Astryx `Dialog`(지금은 진행자 화면 `src/pages/AdminPage.tsx`, 안쪽 여백 20). 최대 너비 272는 아직 넣지 않았습니다.
- 출처: [s-alert] [s-alert-json] [t-dlg] [t-confirm]

### 5.8 스낵바와 토스트

- 언제: 한 일의 결과를 잠깐 알릴 때, 다른 사람의 소식을 잠깐 알릴 때 씁니다.
- 쓰지 않을 때: 결정이 필요할 때(다이얼로그, 시트), 계속 보여야 할 때(알림 띠), 설명이 길 때(다이얼로그) [s-snackbar] [t-err6].
- 수치

| 항목 | SEED | TDS | 지금 코드(`FriendReplyToast`) |
|---|---|---|---|
| 최소 높이 | 44 | 문서에 없음 | 위아래 12 + 내용 |
| 최대 너비 | 464 | 문서에 없음 | 화면 좌우 16 안 |
| 모서리 | 8 | 문서에 없음 | 12(`--pa-radius-notice`) |
| 안쪽 여백 | 10 | 문서에 없음 | 좌우 16, 위아래 12 |
| 글자 | 14/19 Regular | 문서에 없음 | 14 |
| 보이는 시간 | 4초, 누르는 동안 멈춤 | 3초, 버튼이 있으면 5초 | 4초 |
| 자리 | 아래 가운데, 가장자리 8 | 위 또는 아래(기본 아래) | 입력창 위 8 |

- 한 번에 하나만 보여 줍니다. 버튼은 하나, 1~2단어입니다 [s-snackbar].
- 화면 읽기 프로그램에 알리도록 `role="status"`, `aria-live="polite"`를 붙입니다 [t-toast].
- 어두운 바탕 위 버튼 글자는 강조 색으로 씁니다 [s-snackbar].
- 우리 부품: `src/components/history/FriendReplyToast.tsx`(Astryx에는 쓰는 토스트 부품이 없습니다).
- 출처: [s-snackbar] [s-snackbar-json] [t-toast] [t-usetoast]

### 5.9 탭

- 언제: 같은 대상의 다른 내용으로 옮겨 갈 때(음식점 상세의 홈, 메뉴, 리뷰) [s-tabs].
- 쓰지 않을 때: 같은 화면 안에서 보기만 바꿀 때(정렬, 방문자/블로그 리뷰 전환). 이때는 세그먼트나 칩 탭을 씁니다 [s-segmented].
- 수치

| 항목 | SEED Line 탭 | 음식점 상세(지금 코드) |
|---|---|---|
| 높이 | medium 44(16 Bold) / small 40(14 Bold) | 네이버 캡처에 맞춤 |
| 글자 | 고르지 않음 subtle → 고름 neutral | 13(`--pa-font-size-place-tab`), #707070 → #000000 |
| 좌우 | 10 | 15(탭 사이 30) |
| 밑줄 | 2px, 200ms | 미끄러지는 밑줄(Web Animations) |
| 아래 선 | 1px | `--pa-color-place-tab-divider` |

- 5개까지는 너비를 나눠 채우고, 6개 이상이거나 글이 길면 글 길이대로 두고 옆으로 넘깁니다 [s-tabs]. TDS는 4개를 넘으면 옆으로 넘기기를 권합니다 [t-tab].
- 음식점 상세의 탭은 네이버 플레이스 화면을 옮긴 것이라 SEED 값과 다릅니다. 새 탭은 SEED 값을 씁니다(추정).
- 탭 줄은 화면을 넘겨도 맨 위에 붙어 있습니다(CLAUDE.md).
- 세그먼트는 2~4개, 화면에 하나입니다 [s-segmented].
- 새 소식 점은 여러 탭에 함께 붙이지 않습니다 [s-tabs].
- 우리 부품: Astryx `TabList`(테마 `tab-list`, `tab`, `tab-indicator`), `src/pages/PlaceDetailScreen.tsx`.
- 출처: [s-tabs] [s-tab-json] [s-segmented] [t-tab] [t-seg]

### 5.10 입력창

- 언제: 짧은 글을 직접 받을 때(예약 요청 사항, 진행자 비밀번호, 설문 자유 응답).
- 쓰지 않을 때: 고를 수 있는 값(칩이나 목록으로 받음). 정해진 값이 있으면 먼저 채워 둡니다 [t-pp].
- 수치

| 항목 | 입력칸(테마 `text-input`) | 대화 입력창(`ChatInput`) |
|---|---|---|
| 높이 | 52(`--pa-field-height`) | 48(알약) |
| 모서리 | 12(`--pa-radius-field`) | 999 |
| 좌우 | 16 | 8, 글자 칸 좌우 8 |
| 글자 | 16/22 Regular | 16 |
| 바탕 | 선 없는 회색 칸 | 유리(흰색 74%, 흐림), 선 없음 |
| 이름 | 칸 위 16/22 Bold | 없음 |

- 글자는 16 이상입니다. 16보다 작으면 iPhone이 입력칸을 누를 때 화면을 확대합니다(CLAUDE.md).
- SEED Text Input large(52, 12, 16, 16)와 같은 값입니다 [s-input].
- 오류는 칸 아래 줄에 글로 알립니다. SEED는 선을 2px 경고 색으로 바꾸지만 우리 칸은 선이 없으므로 글과 색으로 알립니다(추정) [s-input] [s-field].
- 검사는 보낼 때 합니다. 필수 칸, 글자 수처럼 간단한 것만 쓰는 중에 알립니다 [s-input].
- 여러 줄 입력(TextArea)은 내용에 따라 늘어나고 최소 3줄입니다 [s-input] [t-ta].
- 숫자만 받으면 숫자 키보드를 엽니다 [t-signup].
- 우리 부품: Astryx `TextInput`, `TextArea`, `ChatInput.tsx`.
- 출처: [s-input] [s-input-json] [s-field] [t-tf] [t-ta]

### 5.11 스켈레톤과 로딩

- 기준(SEED 로딩 패턴)

| 걸리는 시간 | 보여 줄 것 |
|---|---|
| 1초 미만 | 아무것도 보여 주지 않음 |
| 1~10초, 반복되는 내용이나 카드 | 스켈레톤 |
| 1~4초, 특정 행동(저장, 보내기) | 진행 원(Spinner) 또는 버튼 안 표시 |
| 5초 이상 | 기다리는 안내 글을 더함 |
| 10초 이상 실패 | 실패 안내 + 다시 하기 |

- 스켈레톤과 진행 원을 함께 쓰지 않습니다 [s-skeleton].
- 스켈레톤 모서리: 글 8, 카드·사진 16, 아바타 원 [s-skeleton].
- 스켈레톤은 실제 내용과 같은 크기로 그려서 바뀔 때 아래가 움직이지 않게 합니다(CLAUDE.md `CardReveal`).
- 팀이 정한 예외: 새로 온 카드는 글이 다 써질 때까지(최소 0.7초) 스켈레톤으로 보입니다. 기다림이 아니라 나타나는 순서를 보여 주는 움직임입니다(CLAUDE.md, `useReveal.ts`의 `cardRevealMs`).
- GPT 답은 '답을 쓰고 있어요'를 보여 주고, 정해진 말 앞에는 점 세 개를 보여 주지 않습니다(2026-12-16, decisions 18).
- '동작 줄이기'가 켜져 있으면 모두 바로 보여 줍니다 [s-inclusive].
- 우리 부품: Astryx `Skeleton`, `Spinner`, `src/components/chatMotion.tsx`(`CardReveal`, `CardSkeleton`).
- 출처: [s-loading] [s-skeleton] [s-progress] [t-skel]

### 5.12 빈 화면

- 언제: 보여 줄 내용이 아직 없을 때(받은 조건이 없음, 후보가 없음, 대화 기록이 없음).
- 구성: 제목(무엇이 없는지) + 설명 한 줄(무엇을 하면 되는지) + 바로 할 수 있는 버튼 하나 [s-result] [t-result].
- 일반 안내에 3D 그림과 이모지를 쓰지 않습니다 [s-result].
- 짧은 글 두세 줄이므로 가운데 정렬을 써도 됩니다(추정). 긴 글은 왼쪽 정렬입니다(6절).
- 실패로 비었으면 다시 하기 버튼을 둡니다 [s-result] [t-result].
- 입력창만 비워 두지 말고 물어볼 수 있는 것을 보여 줍니다 [t-aichat].
- 우리 부품: 전용 부품은 없습니다. `VStack` + `Text` + `Button`으로 만듭니다(추정).
- 출처: [s-result] [t-result] [t-aichat]

### 5.13 알림 띠와 진행 상황 띠

- 언제: 카드나 화면 안에서 계속 보여야 하는 짧은 안내(조건이 바뀜, 3명 중 2명이 조건을 보냄) [s-callout].
- 쓰지 않을 때: 잠깐 알리면 되는 결과(토스트), 결정이 필요한 일(다이얼로그).
- 수치: 알림 띠 모서리 12, 안쪽 위아래 10·좌우 14(`NoticeBand`). 진행 상황 띠 모서리 14, 안쪽 12/14(`StatusBand`). 글자 제목 14 Bold, 설명 14 Regular(CLAUDE.md). SEED Callout은 안쪽 14, 모서리 10, 아이콘 16입니다 [s-callout].
- 경고와 오류 띠는 닫을 수 없게 둡니다 [s-callout].
- 우리 부품: `NoticeBand`, `StatusBand`(`cards.tsx`), Astryx `Banner`(진행자 화면).
- 출처: [s-callout]

### 5.14 지도 위 조작

- 언제: 지도나 사진 위에 떠 있는 버튼(닫기, 내 위치, 펼치기)에만 유리를 씁니다.
- 쓰지 않을 때: 카드, 목록 줄, 말풍선, 본문 칸, 토스트, 화면 배경에는 유리를 쓰지 않습니다(`liquid-glass.md`).
- 수치와 규칙
  - 지도 위에서는 더 하얀 유리(`--pa-lg-tint-strong`, 흰색 86%)와 지도용 그림자(`--pa-lg-shadow-float`)를 씁니다.
  - 유리 안에 유리를 넣지 않습니다. 한 화면에 유리는 3~4개까지입니다(`src/design/LiquidGlass.tsx`).
  - 색이 있는 유리(`--pa-lg-tint-accent`)는 화면의 주 행동 하나에만 씁니다.
  - 지도 위 버튼은 누르는 영역 44 이상, 아이콘 24입니다(`--pa-touch-target`, `--pa-icon-lg`).
  - 대화 안 지도는 끌거나 확대할 수 없습니다. 대화를 넘길 때 방해되지 않도록 팀이 정했습니다(CLAUDE.md).
  - 지도 위 이름표는 높이 24, 글자 12입니다(CLAUDE.md).
- 우리 부품: `LiquidGlass`, `GlassIconButton`, `GlassButtonGroup`(`src/design/`), `NaverMapView.tsx`.
- 출처: `docs/design/foundation/liquid-glass.md`, [s-elevation]

### 5.15 사진

- 언제: 장소를 고르는 데 도움이 될 때(후보 카드, 확정 카드, 음식점 상세).
- 쓰지 않을 때: 사진이 없는 후보에 회색 '사진' 칸을 넣지 않습니다. 사진 칸을 빼고 글만 보여 줍니다(2026-12-15 품질 기준, `CandidateCard.tsx`).
- 수치

| 자리 | 크기 | 모서리 |
|---|---|---|
| 후보 카드 | 120×120(좁으면 카드 너비의 32%까지) | 12(`--pa-radius-photo`) |
| 작은 후보 카드 | 72 | 12 |
| 최종 확정 카드 | 88 정사각, 한 줄로 넘김(Carousel) | 12 (추정) |
| 음식점 상세 | 캡처에 맞춤 | 8(`--pa-place-radius`) |

- 사진은 비율을 지키고 잘라 채웁니다(`object-fit: cover`).
- 사진을 누르면 크게 보고 옆으로 넘깁니다(`PhotoViewer`, Astryx `Lightbox`).
- 팀 피그마에 있는 사진과 팀이 준 사진만 씁니다. 사람 얼굴 사진, 리뷰 작성자 사진은 쓰지 않습니다(CLAUDE.md).
- 뜻이 있는 사진에는 대체 글을 쓰고, 꾸밈 사진은 화면 읽기에서 숨깁니다 [s-inclusive].
- 우리 부품: `CandidateCard.tsx`, `src/pages/placeDetail/parts.tsx`의 `PlacePhoto`, `placeDetail/PhotoViewer.tsx`, Astryx `Carousel`.
- 출처: [s-inclusive] [s-skeleton]

## 6. 피할 것 (AI가 만든 티가 나는 디자인)

| 피할 것 | 까닭 | 대신 |
|---|---|---|
| 모든 내용을 카드로 감싸기, 카드 안에 카드 | 위계가 사라지고 모든 것이 같은 무게로 보입니다 | 목록 줄, 구분선, 제목 있는 구역(5.3, 5.5) |
| 큰 모서리를 여기저기 쓰기 | 모서리가 역할을 알려 주지 못합니다 | 버튼 8·12, 입력 12, 카드 16, 시트 24, 칩 999만 씁니다 [s-radius] |
| 버튼, 카드, 글자에 그러데이션 | 꾸밈이 내용을 가립니다 | 단색. 첫 화면(A01) 아래 그러데이션과 헤더 흐림 층은 팀이 정한 예외입니다(CLAUDE.md) |
| 그림자를 모든 카드에 | 그림자는 주목할 소수 요소에만 씁니다 [s-elevation] | 대화 카드는 선, 떠 있는 것만 `--pa-shadow-2`, 시트·다이얼로그는 `--pa-shadow-3` |
| "AI 추천", "NEW", "BEST" 같은 배지 늘어놓기 | 배지는 누를 수 없고 상태를 빨리 알리는 용도입니다 [s-badge] [t-badge] | 꼭 필요한 상태 칩 하나 |
| 꾸밈용 유리 | 유리는 떠 있는 조작 요소에만 씁니다 | `liquid-glass.md`의 쓰는 곳만 |
| 문장 안 이모지, 아이콘 두 개 이상 나란히 | 읽기를 끊고 뜻이 겹칩니다 [t-uxg] | 아이콘 하나. 토스페이스는 '미리 알아둘 점' 아이콘 자리에만(`writing-principles.md`) |
| 긴 글 가운데 정렬 | 줄 시작이 흔들려 읽기 어렵습니다(추정) | 왼쪽 정렬. 가운데 정렬은 두세 줄 이하의 결과·빈 화면에만 |
| 주 버튼 둘 이상 | 무엇을 먼저 할지 알 수 없습니다 [s-button] | 주 버튼 하나 + 회색 보조 버튼 |
| 버튼 3개 이상 나란히 | [s-button] | 2개까지. 더 많으면 시트로 |
| 3D 그림, 큰 일러스트로 빈 화면 채우기 | 일반 메시지에 3D 에셋을 쓰지 않습니다 [s-result] | 제목, 설명, 버튼 |
| 같은 말 되풀이(말풍선 = 카드 제목) | 화면 사이의 군더더기입니다 [t-8p] | `writing.md` 1절 6번 |
| 회색 '사진' 자리 칸 | 정보가 없는데 자리만 차지합니다(2026-12-15 품질 기준) | 사진 칸을 뺌 |
| 굵기 600, 크기 단계 밖의 글자 | 위계가 흐려집니다 | 2.1절의 글자 역할과 400·500·700 |
| 휴대폰 상태 표시줄(9:41, 배터리) 그림 | 실제 휴대폰에는 상태 표시줄이 있습니다(CLAUDE.md) | 그리지 않음 |
| 화면에 들어오자마자 시트나 팝업 | 거절할 수 없는 흐름이 됩니다 [t-uxg] | 사용자가 누른 뒤에 엽니다 |

## 7. 팀이 정할 것

1. 아래 고정 CTA의 아래 여백: 홈 막대가 없을 때 16(지금)과 20(TDS) 중 하나.
2. 바텀 시트 최대 너비: 화면 틀 600(지금)과 SEED 480 중 하나.
3. 바텀 시트 제목과 설명 크기: 20·13(지금)과 SEED 22·16 중 하나.
4. 토스트 모서리와 여백: 12·16/12(지금)와 SEED 8·10 중 하나.
5. 다이얼로그 최대 너비 272를 진행자 화면 다이얼로그에 넣을지.
6. 보내기 버튼(32)의 누르는 영역을 44로 넓힐지.

## 8. 출처

조사 기록: `/mnt/project-files/design-research/foundation/seed.md`, `tds.md`, `liquid-glass.md`, `/mnt/project-files/design-research/toss-tech/raw/g1-writing.md`. 링크는 조사 기록에 적힌 주소만 옮겼습니다. SEED의 `/rootage/components/*.json`은 같은 부품의 수치 원본입니다.

표시 이름은 `s-` 뒤가 SEED 문서 이름, `t-` 뒤가 토스 문서 이름입니다. `-json`이 붙은 것은 SEED 수치 원본(rootage)입니다.

[s-spacing]: https://seed-design.io/llms/foundations/spacing.txt
[s-typo]: https://seed-design.io/llms/foundations/typography.txt
[s-typo-json]: https://seed-design.io/rootage/components/typography.json
[s-color]: https://seed-design.io/llms/foundations/color/color-role.txt
[s-elevation]: https://seed-design.io/llms/foundations/elevation.txt
[s-radius]: https://seed-design.io/llms/foundations/radius.txt
[s-motion]: https://seed-design.io/llms/foundations/motion.txt
[s-layout]: https://seed-design.io/llms/foundations/layout.txt
[s-safe]: https://seed-design.io/llms/patterns/safe-area.txt
[s-safe-react]: https://seed-design.io/llms/react/components/concepts/safe-area.txt
[s-inclusive]: https://seed-design.io/llms/foundations/inclusive-design.txt
[s-icon]: https://seed-design.io/llms/foundations/iconography/usage.txt
[s-button]: https://seed-design.io/llms/components/action-button.txt
[s-button-json]: https://seed-design.io/rootage/components/action-button.json
[s-alert]: https://seed-design.io/llms/components/alert-dialog.txt
[s-alert-json]: https://seed-design.io/rootage/components/alert-dialog.json
[s-sheet]: https://seed-design.io/llms/components/bottom-sheet.txt
[s-sheet-json]: https://seed-design.io/rootage/components/bottom-sheet.json
[s-snackbar]: https://seed-design.io/llms/components/snackbar.txt
[s-snackbar-json]: https://seed-design.io/rootage/components/snackbar.json
[s-list]: https://seed-design.io/llms/components/list.txt
[s-list-json]: https://seed-design.io/rootage/components/list-item.json
[s-chip]: https://seed-design.io/llms/components/chip.txt
[s-chip-json]: https://seed-design.io/rootage/components/chip.json
[s-badge]: https://seed-design.io/llms/components/badge.txt
[s-tabs]: https://seed-design.io/llms/components/tabs.txt
[s-tab-json]: https://seed-design.io/rootage/components/tab.json
[s-segmented]: https://seed-design.io/llms/components/segmented-control.txt
[s-input]: https://seed-design.io/llms/components/text-input.txt
[s-input-json]: https://seed-design.io/rootage/components/text-input.json
[s-field]: https://seed-design.io/llms/components/field.txt
[s-callout]: https://seed-design.io/llms/components/callout.txt
[s-loading]: https://seed-design.io/llms/patterns/loading.txt
[s-skeleton]: https://seed-design.io/llms/components/skeleton.txt
[s-progress]: https://seed-design.io/llms/components/progress-circle.txt
[s-result]: https://seed-design.io/llms/components/result-section.txt
[t-pp]: https://toss.im/tossfeed/article/tossproductprinciples
[t-signup]: https://toss.tech/article/toss-signup-process
[t-motivation]: https://toss.tech/article/design-motivation
[t-uxg]: https://developers-apps-in-toss.toss.im/design/consumer-ux-guide.md
[t-8p]: https://toss.tech/article/8-writing-principles-of-toss
[t-err6]: https://toss.tech/article/how-to-write-error-message
[t-aichat]: https://toss.tech/article/AI_chatbot
[t-color]: https://tossmini-docs.toss.im/tds-mobile/foundation/colors/
[t-btn]: https://tossmini-docs.toss.im/tds-mobile/components/button/
[t-ib]: https://tossmini-docs.toss.im/tds-mobile/components/icon-button/
[t-ctaf]: https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/check-first/
[t-cta1]: https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/Single/
[t-cta2]: https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/Double/
[t-lr]: https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-overview/
[t-lrc]: https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-components/
[t-border]: https://tossmini-docs.toss.im/tds-mobile/components/border/
[t-bs]: https://tossmini-docs.toss.im/tds-mobile/components/bottom-sheet/
[t-dlg]: https://tossmini-docs.toss.im/tds-mobile/components/Dialog/dialog/
[t-confirm]: https://tossmini-docs.toss.im/tds-mobile/components/Dialog/confirm-dialog/
[t-toast]: https://tossmini-docs.toss.im/tds-mobile/components/toast/
[t-usetoast]: https://tossmini-docs.toss.im/tds-mobile/hooks/OverlayExtension/use-toast/
[t-tab]: https://tossmini-docs.toss.im/tds-mobile/components/tab/
[t-seg]: https://tossmini-docs.toss.im/tds-mobile/components/segmented-control/
[t-tf]: https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-field/
[t-ta]: https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-area/
[t-skel]: https://tossmini-docs.toss.im/tds-mobile/components/skeleton/
[t-result]: https://tossmini-docs.toss.im/tds-mobile/components/result/
[t-badge]: https://tossmini-docs.toss.im/tds-mobile/components/badge/
