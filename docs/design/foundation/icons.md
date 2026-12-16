# 아이콘

작성일 2026-12-16. 조사 원문은 공유 폴더 `design-research/foundation/icons.md`에 있습니다(11개 아이콘 세트 비교).

## 결정

| 자리 | 쓰는 것 | 이유 |
|---|---|---|
| UI 아이콘 전부 | **SEED 아이콘** `@karrotmarket/react-monochrome-icon` | 365개 모두 선(Line)·채움(Fill) 짝이 있어 선택 상태를 모양으로 보여 줄 수 있습니다. 원화, 지하철, 투표 도장처럼 한국 서비스에 맞는 아이콘이 있습니다. 굵고 둥근 선이 Pretendard와 지금 화면 느낌에 맞습니다. |
| 링크, 외부 링크 2개 | Lucide(`strokeWidth={2}`) | SEED에 없습니다. 굵기 2로 SEED 선과 맞췄습니다. |
| 감정·완료·빈 화면 그림 | 토스페이스(이미 `src/components/Tossface.tsx`) | 한 화면에 하나까지. 문장 안에는 넣지 않습니다. 색을 바꾸거나 SVG로 바꾸면 안 됩니다(라이선스). |
| 쓰지 않음 | 토스 TDS·앱인토스 아이콘, SEED 컬러 아이콘, 당근 브랜드 아이콘(`IconCarrot`, `IconDaangn*`) | 앱인토스 밖에서 쓸 수 없거나, 남의 브랜드로 보입니다. |

지금 화면은 Lucide를 쓰고 있습니다(`src/themes/place/icons.ts`). **이 단계에서는 바꾸지 않았고**, 화면 개선 작업에서 화면마다 `AppIcon`으로 옮깁니다.

## 쓰는 법

```tsx
import {AppIcon, GlassIconButton} from '../design';

<AppIcon name="pin" size="md" tone="secondary" />          // 20 선, 보조 회색
<AppIcon name="subway" size="sm" />                        // 16은 자동으로 채움
<AppIcon name="heart" size="lg" tone="accent" isFilled />   // 켜진 상태
<GlassIconButton icon="close" label="닫기" />               // 지도·사진 위 버튼
```

- 이름은 SEED 이름이 아니라 **하는 일 이름**(`appIcons` 등록부, `src/design/icons.ts`)입니다. 새 아이콘이 필요하면 등록부에 더하고, 미리보기 페이지(`/foundation.html`)에서 모양을 확인합니다.
- 글 없이 아이콘만 있는 버튼은 `label`을 꼭 적습니다. 글 옆에 있는 아이콘은 `label` 없이 둡니다(화면 읽기에서 숨김).
- 색은 `tone`으로만 바꿉니다: `inherit`(글 색 따라감), `primary`, `secondary`, `accent`, `critical`, `positive`, `caution`(미리 알아둘 점), `onAccent`.

## 크기와 모양

| 크기 | 토큰 | 쓰는 곳 | 모양 | 글과의 간격 |
|---|---|---|---|---|
| 24 | `lg` | 머리 버튼, 지도 버튼, 보내기 | 선. 켜지면 채움 | 8 |
| 20 | `md` | 목록 줄 앞, 입력창 안, 시트 안 버튼 | 선 | 6 |
| 16 | `sm` | 칩·버튼 안, 메타 줄(시간·인원·거리) | 채움(작으면 선이 가늘어 보임) | 4 |
| 12 | `xs` | 아주 작은 표시 | 채움 | 4 |

- SEED 규칙: 15px 이하는 채움, 최소 12px. 아이콘만 있는 버튼은 누르는 곳 44px(`--pa-touch-target`).
- 켜고 끄는 버튼은 꺼짐=선, 켜짐=채움+파랑입니다(저장, 좋아요, 내 투표).
- 줄 끝 화살표는 `chevronRightSmall`을 보조 색으로 둡니다. 글보다 약하게 보여야 합니다.

## 색

- 기본은 글과 같은 색(`inherit`)이나 보조 회색(`secondary`)입니다.
- 파랑(`accent`)은 **선택됨, 진행 중, 주요 행동 한 곳**에만 씁니다. 한 화면에 파란 아이콘이 3개를 넘으면 위계가 무너집니다.
- 아이콘은 비텍스트라 대비 3:1이면 됩니다. #006CFF는 흰 바탕 약 4.5:1입니다. 작은 파란 글은 #0060E6(`--color-text-accent`)을 씁니다.

## 우리 화면의 아이콘 짝

| 뜻 | 이름 | SEED (Line/Fill 앞부분) |
|---|---|---|
| 장소, 지도, 내 위치 | pin, map, myLocation | IconLocationpin, IconMap, IconCrosshair |
| 음식점, 카페 | restaurant, cafe | IconForkSpoon, IconCupHeatwave |
| 지하철, 버스, 걷기, 차 | subway, bus, walk, car | IconMetroFrontside, IconBusFrontside, IconFigureWalk, IconCar |
| 투표, 투표 마침 | vote, voted | IconCheckmarkBallotbox, IconVotingstamp(한국 기표 도장 모양) |
| 날짜 정해짐, 시간, 금액 | calendarDone, clock, won | IconCheckmarkCalendar, IconClock, IconWon |
| 친구, 초대, 주최자 | people, invite, host | IconPeople3, IconPersonPlus, IconCrown |
| 공유 | share | IconArrowUpBracketDown(iOS 공유 모양) |
| 나만 보기(다른 사람에게 안 보임) | lock | IconLock |

정확한 SEED 이름은 `src/design/icons.ts`에 있습니다.

## 라이선스와 표기

- **SEED 아이콘**: Apache License 2.0, Copyright 2025 주식회사 당근마켓. 패키지 안의 `LICENSE`, `NOTICE`가 함께 배포됩니다. NOTICE는 당근 브랜드 리소스를 쓰거나 당근과 관계가 있는 것처럼 보이게 하는 것을 금지합니다. 배포할 때 오픈소스 고지 화면이나 문서에 "Seed Icon — Copyright 2025 주식회사 당근마켓. Apache License 2.0"을 적습니다. 저장소의 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)에 적어 두었습니다.
- **Lucide**: ISC.
- **토스페이스**: 토스 자체 라이선스. 화면 어딘가(예: 정보 화면)에 "이 페이지에는 토스팀에서 제공한 토스페이스가 적용되어 있습니다."를 적습니다. 바꿔 그리기 금지.

## 출처

- SEED 아이콘 가이드: https://seed-design.io/llms/foundations/iconography.txt , https://seed-design.io/llms/foundations/iconography/usage.txt , https://seed-design.io/llms/foundations/iconography/library.txt
- 토스페이스: https://toss.im/tossface , https://toss.im/tossface/copyright , https://github.com/toss/tossface
- 앱인토스 UI Kit 라이선스(밖에서 사용 금지): https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license
