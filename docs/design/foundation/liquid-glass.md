# 리퀴드 글라스

작성일 2026-12-16. 조사 원문(애플 HIG, WWDC25, liquidglass.onemorethink.dev, WebKit 버그와 지원 현황)은 공유 폴더 `design-research/foundation/liquid-glass.md`에 있습니다.

## 한 줄 원칙

**유리는 내용 위에 떠 있는 조작에만 씁니다.** 카드, 목록, 말풍선, 본문은 유리로 만들지 않습니다. 애플 HIG 원문: "Don't use Liquid Glass in the content layer."

## 부품

`src/design/LiquidGlass.tsx`에 있습니다. 미리보기는 `npm run dev` 후 `/foundation.html`입니다.

```tsx
import {LiquidGlass, GlassIconButton, GlassButtonGroup} from '../design';

// 머리, 사진 위 버튼(44×44 원)
<GlassIconButton icon="back" label="뒤로 가기" />
<GlassIconButton icon="bookmark" label="저장하기" isPressed={saved} />

// 지도 조작: 버튼 여러 개를 유리 하나로 묶어 흐림 층을 하나로 줄임
<GlassButtonGroup label="지도 조작" items={[{icon: 'plus', label: '지도 확대'}, {icon: 'myLocation', label: '내 위치'}]} />

// 그 밖의 떠 있는 표면(입력창, 정보 알약, 지도 위 장소 요약)
<LiquidGlass tone="regular" isRow vAlign="center" paddingInline={4} height={48}>…</LiquidGlass>
```

| 속성 | 값 | 뜻 |
|---|---|---|
| `tone` | `regular`(기본, 흰 72%) | 대부분 |
| | `strong`(흰 86%) | 지도·밝은 사진처럼 바탕이 복잡할 때, 글이 많을 때 |
| | `clear`(검정 28%) | 어두운 사진 위 흰 아이콘. 흰 바탕에서는 회색 원으로 보이니 쓰지 않습니다 |
| | `accent`(파랑 92%) | 거의 쓰지 않습니다. 주요 버튼은 유리가 아니라 꽉 찬 파랑입니다 |
| `shape` | `pill` · `circle` · `card`(16) · `sheet`(32) | 모서리 |
| `elevation` | `none` · `resting` · `floating` | 그림자 세기. 지도 위는 `floating` |
| `hasRim` | 기본 `true` | 위쪽이 밝은 가장자리 빛. 2026-12-07 팀이 머리 버튼의 테두리 두께를 없앤 화면과 맞출 때는 `false` |

## 어떻게 만들었나

- `backdrop-filter: blur(20px) saturate(180%)`(작은 것은 12px/160%) + 흰 바탕 72% + 위가 밝은 1px 가장자리 + 0.5px 머리카락 선 + 옅은 그림자입니다.
- liquidglass.onemorethink.dev의 굴절(WebGL/SVG) 효과는 **쓰지 않았습니다**. SVG 굴절은 크롬에서만 보이고 아이폰 사파리에서는 안 보입니다(WebKit 버그 245510). 그 사이트에서는 바탕 비율과 흐림 값만 가져왔습니다(카드 85%/3px, 메뉴 60%/10px, 입력 74%/3.5px).
- 지금 앱의 유리 토큰(`--pa-glass-bg` 60%, `blur(3.5px)`)은 그대로 두었습니다. 새 토큰은 `--pa-lg-*`입니다([tokens.md](./tokens.md)). 화면을 옮길 때 새 값과 지금 값을 나란히 찍어 고릅니다.

## 접근성

| 설정 | 처리 |
|---|---|
| iOS '대비 증가'(`prefers-contrast: more`) | 테마 적응 규칙이 바탕을 흰색, 흐림 없음, 진한 테두리로 바꿉니다. 사파리도 지원합니다. |
| '투명도 줄이기'(`prefers-reduced-transparency`) | `useReducedTransparency()`가 감지해 불투명 바탕(#F7F8FA)으로 바꾸고 가장자리 빛을 뺍니다. **크롬/엣지 119 이상만 지원**하고 사파리는 감지하지 못하므로, 기본 상태에서도 글이 읽혀야 합니다. |
| `backdrop-filter`가 없는 브라우저 | `supportsBackdrop`이 거짓이면 불투명 바탕을 씁니다. |
| 글 대비 | 가장 나쁜 바탕(밝고 복잡한 사진)에서 글 4.5:1, 아이콘 3:1을 넘는지 찍어서 봅니다. 모자라면 `strong`. |

`node scripts/capture.mjs --contrast more`, `--reduced-transparency`로 두 경우를 찍을 수 있습니다.

## 자리별 쓰는 법

| 자리 | 쓰는 법 |
|---|---|
| 머리(AppHeader) | 머리 막대 바탕은 없애고 위쪽 흰 흐림 그러데이션만 둡니다. 버튼만 유리 원(44). 공유+더보기처럼 붙은 버튼은 `GlassButtonGroup isRow`. |
| 채팅 입력 | 입력창 하나만 유리 알약(높이 44–48, 글 16px로 iOS 확대 방지). 보내기 버튼은 꽉 찬 파랑, 비었을 때 회색. 유리 위에 유리를 올리지 않습니다. 목록 아래 여백 = 입력 막대 높이 + 12. |
| 아래 고정 CTA | 막대 전체를 유리로 만들지 않습니다. 흰 바탕 그러데이션 위에 꽉 찬 파랑 버튼. 지도·사진 위에서만 `strong` 유리 안에 버튼을 넣습니다(바깥 여백 8~12). |
| 지도 위 버튼 | `GlassButtonGroup`(tone strong, floating). 내 위치 추적 중이면 `isPressed`. |
| 지도 위 장소 요약 | `LiquidGlass tone="strong" shape="card" elevation="floating"`. 안의 버튼은 꽉 찬 파랑. |
| 바텀 시트 | 반쯤 열렸을 때 표면만 `strong` 유리, 모서리 32, 좌우·아래 8 띄우기. 다 펼치면 불투명 흰색, 모서리 24로 돌아갑니다. 시트 안 목록은 유리 금지. |
| 사진 위 닫기 | 밝은 사진은 `regular`, 어두운 사진은 `clear`(흰 아이콘). |
| 토스트 | 유리 대신 불투명 진한 바탕이 더 잘 읽힙니다. |

## 쓰지 않는 곳

- 카드, 목록 줄, 말풍선, 장소 정보, 투표 항목, 설문 문항 등 **내용 전부**.
- 화면 전체 바탕, 스크롤 영역, 모달 뒤 어두운 막(단색 rgba).
- 이미 유리인 것 안의 버튼과 칩(유리 위 유리). 대신 `rgba(0,0,0,.05)` 채움.
- 장식용 흐린 덩어리, 네온 테두리, 무지개 굴절. 'AI가 만든 유리 디자인'처럼 보입니다.
- 여러 버튼을 파란 유리로 칠하기. 색은 주요 행동 한 곳의 **꽉 찬 바탕**에만.

## 성능(아이폰 사파리)

- 동시에 보이는 유리는 **3~4개 이하**입니다. 겹치면 비용이 곱해집니다.
- 면적은 버튼·막대 크기로. 스크롤 영역 전체나 목록 줄에 걸지 않습니다.
- 큰 `filter: blur()` 장식은 iOS에서 그리기 지연이 반복 보고되었습니다(WebKit 228312). 쓰지 않습니다.
- 바뀌는 바탕(스크롤, 지도 끌기) 위 유리는 매 프레임 다시 계산합니다. 실기기에서 스크롤과 지도 끌기를 해 보고 끊기면 `blur-sm`으로 낮춥니다.

## 확인 순서

1. 흰 바탕, 회색 #F2F4F6, 지도, 밝은 사진 네 바탕에서 찍습니다(미리보기 페이지에 있습니다).
2. 가장 나쁜 바탕에서 글과 아이콘 대비를 봅니다.
3. `scripts/capture.mjs`의 `--contrast more`, `--reduced-transparency`로 찍습니다. 지금 브랜치에서 찍은 결과는 [showcase.webp](showcase.webp)(전체)와 [showcase-modes.webp](showcase-modes.webp)(고대비, 투명도 줄이기)입니다.
4. 아이폰 사파리 실기기에서 스크롤과 지도 끌기를 해 봅니다.

## 출처

- 애플: HIG Materials https://developer.apple.com/design/human-interface-guidelines/materials · HIG Color https://developer.apple.com/design/human-interface-guidelines/color · Adopting Liquid Glass https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass · WWDC25 219 https://developer.apple.com/videos/play/wwdc2025/219/
- https://liquidglass.onemorethink.dev (홈, /docs/card, /docs/layout) · https://github.com/bilalgursen/liquid-glass
- WebKit 버그: https://bugs.webkit.org/show_bug.cgi?id=245510 · https://bugs.webkit.org/show_bug.cgi?id=228312
- 지원 현황: https://caniuse.com/css-backdrop-filter · https://web-platform-dx.github.io/web-features-explorer/features/prefers-reduced-transparency · https://web-platform-dx.github.io/web-features-explorer/features/prefers-contrast
- 성능: https://web.dev/articles/backdrop-filter
