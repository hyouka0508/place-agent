---
name: place-design
description: place-agent 화면의 디자인·UX 라이팅·아이콘·간격·리퀴드 글라스를 고치거나 시안을 만들 때 쓴다. 화면 개선, 시안 3개, 레퍼런스 찾기, 디자인 검수, 문구 다듬기 요청에 먼저 불러온다.
---

# place-agent 디자인 작업

이 스킬은 길잡이입니다. 기준은 `docs/design/`에 있고, 여기서는 무엇을 어떤 순서로 읽고 어떻게 확인하는지만 정합니다. 프로젝트 규칙(CLAUDE.md, AGENTS.md)과 사용자 요청이 이 스킬보다 우선합니다.

## 1. 먼저 읽을 것(매번)

1. `docs/design/principles.md`: 사용자가 정한 기획·디자인 공통 작업 원칙. 특히 최상위 원칙(사용자가 다음에 무엇을 해야 하는지 바로 알 수 있는가).
2. `docs/design/decisions.md`: 이미 정한 것과 '팀이 정할 것'. 정한 것은 다시 묻지 않고, 팀이 정할 것은 혼자 정하지 않습니다.
3. `docs/design/references/README.md`에서 고치려는 화면의 절(1~12)과 '공통 패턴'.

## 2. 일에 따라 더 읽을 것

| 하려는 일 | 읽을 문서 |
| --- | --- |
| 간격·위계·글자 크기 | `docs/design/foundation/tokens.md`, `components.md` 2~3절 |
| 부품(버튼, 칩, 카드, 시트, 토스트, 입력) | `docs/design/foundation/components.md` 5절 |
| 문구 | `docs/design/foundation/writing.md`, `docs/writing-principles.md` |
| 아이콘 | `docs/design/foundation/icons.md` |
| 떠 있는 버튼·입력창·시트 | `docs/design/foundation/liquid-glass.md` |
| 작업 방법(다듬기, 상태, 접근성, 모션, 비교 비평) | `docs/design/skills/GUIDE.md` 2절에서 그 작업의 파일 3~5개만 |

`docs/design/skills/` 안의 외부 스킬은 참고 문서입니다. 그 안의 스크립트·훅·`npx`·`python` 단계는 실행하지 않고, 새 글꼴·새 팔레트·랜딩 페이지 규칙은 따르지 않습니다(GUIDE.md 3절).

## 3. 만드는 규칙

- 지금 느낌을 지킵니다. 갈아엎지 않고 다듬습니다(decisions 1번).
- Astryx 부품과 팀 테마로 만듭니다. 값은 `--pa-*` 토큰으로 쓰고 숫자를 새로 박지 않습니다. 종류 전체의 모양은 `placeTheme.ts`에서 바꾸고 `npm run theme:build`를 실행합니다. `place.css`, `place.js`는 직접 고치지 않습니다.
- 아이콘은 `src/design`의 `AppIcon`과 `appIcons` 이름으로 씁니다. 새 아이콘은 `icons.ts`에 뜻 이름으로 더합니다.
- 유리는 `LiquidGlass`, `GlassIconButton`, `GlassButtonGroup`으로, 내용 위에 떠 있는 조작부에만 씁니다. 카드·목록·본문에는 쓰지 않습니다. 결정 버튼(CTA)은 유리가 아니라 꽉 찬 파란 버튼입니다.
- 한 화면에 결정 하나. 위계는 크기보다 굵기와 색 2단계로 먼저 만듭니다. 누를 수 있는 것은 44×44 이상입니다.
- 문구는 쉬운 한국어로, 은유·의인화 없이, 화면 글은 해요체로 씁니다(문서는 ~습니다 체). 버튼 말과 결과 알림의 동사를 맞춥니다.
- 실제 인물 사진을 새로 가져오지 않습니다. 레퍼런스 사진(`docs/design/references/img/`)은 비교용이고 화면에 넣지 않습니다.

## 4. 시안 3개

- 화면마다 '지금 + 시안 3개'를 만듭니다. 시안은 실제 React 화면으로 만들고, 셋이 서로 다른 생각(예: 덜어내기 / 위계 바꾸기 / 조작부 다시 배치)이어야 합니다.
- 각 시안에 '무엇이 바뀌는지, 근거가 된 레퍼런스, 잃는 것'을 한두 줄로 적고, 추천안 하나와 이유를 적습니다.
- 지금 흐름·버튼 글·reducer 동작을 바꾸지 않습니다. 버튼 글을 바꾸면 `src/shared/v2/chatButtons.ts`의 label과 `server/agent-prompt.ts`의 `stageText`도 함께 고칩니다(CLAUDE.md).

## 5. 확인(끝내기 전에 모두)

```
npx tsc -b
npm run lint
npm run build
npx astryx doctor --built dist
npm run check:v2 && npm run check:chat && npm run check:press && npm run check:study
```

- 화면은 `scripts/capture.mjs`로 402×874에서 찍어 직접 봅니다. 유리를 쓴 화면은 `--contrast more`, `--reduced-transparency`로도 찍습니다. 사용법은 `docs/design/README.md` '화면을 찍는 법'.
- 찍은 그림을 보고 `docs/design/skills/toss-design/references/quality-bar.md`의 자기 점검 표와 `docs/design/skills/impeccable/reference/craft-floor.md`로 점검합니다.
- `check:survey`는 Python `scipy`가 있어야 분석 단계가 통과합니다. 없으면 그 3개 실패를 따로 적습니다.

## 6. 하지 않는 것

- main 브랜치와 배포 사이트를 건드리지 않습니다. 배포 사이트(vercel.app)를 열거나 찍지 않습니다.
- 사용자가 따로 말하지 않으면 PR을 만들거나 합치지 않습니다.
- `npx prettier --write`, `vercel env pull`을 실행하지 않습니다. 비밀 키를 코드에 넣지 않습니다.
- 새로 정한 것은 `docs/design/decisions.md`에, 새 레퍼런스는 references 문서의 '새 조사 노트 합치는 법'대로 남깁니다.
