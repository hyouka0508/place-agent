# 디자인 문서

place-agent 화면을 고치거나 새로 만들 때 읽는 문서입니다. 사람도 에이전트도 같은 순서로 읽으면 같은 기준으로 작업할 수 있도록 정리했습니다(2026-12-16, design/foundation 브랜치).

## 읽는 순서

0. 저장소 맨 위 [START-HERE.md](../../START-HERE.md): 폴더 지도, 원칙·표준 값 요약, 일하는 방법.
0. [user-voice.md](user-voice.md): 재원 님이 한 말 전체(원문, 날짜)와 취향 규칙. 판단이 애매할 때 먼저 봅니다.
0. [HANDOFF.md](HANDOFF.md): 넘겨받는 사람·AI의 시작점(요청, 과정, 고른 안, 남은 문제).
1. [principles.md](principles.md): 기획·디자인 공통 작업 원칙(사용자가 정한 것, 모든 작업에 적용).
2. [decisions.md](decisions.md): 지금까지 정한 것과 이유, 팀이 정할 것.
3. 하려는 일에 맞는 기준 문서(아래 표).
4. [references/README.md](references/README.md)에서 고치려는 화면의 절.
5. 작업 방법이 필요하면 [skills/GUIDE.md](skills/GUIDE.md)의 '작업별로 읽을 파일'.

에이전트(Claude Code)는 `.claude/skills/place-design/SKILL.md`가 이 순서를 알려 줍니다.

## 기준 문서

| 문서 | 무엇을 정하나 |
| --- | --- |
| [foundation/tokens.md](foundation/tokens.md) | 간격, 글자 역할, 아이콘 크기, 그림자, 움직임, 유리 토큰 값과 쓰는 곳 |
| [foundation/components.md](foundation/components.md) | 위계 정하는 법, 간격 규칙, 터치 영역, 부품별 규칙, 피할 것 |
| [foundation/writing.md](foundation/writing.md) | 한국어 UX 라이팅(SEED·TDS·토스 원칙과 우리 문서 `docs/writing-principles.md`를 합친 것) |
| [foundation/icons.md](foundation/icons.md) | 아이콘 체계(SEED 아이콘), 이름표, 크기·색, 라이선스 |
| [foundation/liquid-glass.md](foundation/liquid-glass.md) | 리퀴드 글라스를 쓰는 곳과 쓰지 않는 곳, 부품 사용법, 접근성, 성능 |
| [references/README.md](references/README.md) | 화면 12개별 레퍼런스(사진 57장)와 공통 패턴 |
| [references/sites.md](references/sites.md) | 조사한 사이트별 요점 |
| [screen-specs.md](screen-specs.md) | 화면 13묶음별 3안(A 다듬기·B 구조 재편·C 대담)과 추천안 명세 |
| [round2-brief.md](round2-brief.md) | 재원 님이 고른 안과 2차 다듬기 지시(작업별) |
| `mockups-chosen.html`, `mockups-compare.html` | 고른 안만 이은 한 장, 세 안 비교 한 장(서버 없이 열림) |
| [references/naver-bird.md](references/naver-bird.md) | 네이버 에이전트 버드 참고 노트(참고만) |
| [mockups.md](mockups.md) | 명세를 실제 React로 그린 시안 비교 페이지(`/mockups.html`) 보는 법·찍는 법·추천 |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | 아이콘, 스킬 문서, 레퍼런스 사진의 출처와 라이선스 |

기존 문서도 그대로 유효합니다: `docs/writing-principles.md`(문구 원칙), `docs/qa-spacing-2026-12-07.md`(간격 점검), `docs/handoff-2026-12-05.md`(피그마 수치).

## 코드에 있는 것

| 위치 | 내용 |
| --- | --- |
| `src/themes/place/placeTheme.ts` | 토큰 원본. 고친 뒤 `npm run theme:build` |
| `src/design/icons.ts`, `AppIcon.tsx` | 뜻 이름으로 부르는 아이콘(`<AppIcon name="pin" />`) |
| `src/design/LiquidGlass.tsx`, `glassStyle.ts`, `useReducedTransparency.ts` | 유리 표면, 유리 원형 버튼, 버튼 묶음 |
| `foundation.html`, `src/design/showcase/` | 위 부품을 실제 Theme 아래에 늘어놓은 개발용 화면(배포에 들어가지 않음) |
| `scripts/capture.mjs` | 로컬 개발 서버 화면을 휴대폰 크기로 찍는 스크립트 |

이 브랜치는 토큰과 부품을 더하기만 했고, 지금 화면의 모양과 동작은 바꾸지 않았습니다. 화면별 작업은 이 브랜치에서 새 브랜치를 만들어 옮깁니다.

## 화면을 찍는 법

```
npx @puppeteer/browsers install chrome-headless-shell@143.0.7499.4   # 한 번만
npm run dev                                                           # 다른 창에서
node scripts/capture.mjs --url http://localhost:5173/foundation.html --out shot.png --full
node scripts/capture.mjs --url "http://localhost:5173/?user=p1" --out p1.png
node scripts/capture.mjs --contrast more --out contrast.png          # 고대비
node scripts/capture.mjs --reduced-transparency --out rt.png         # 투명도 줄이기
```

- 대화와 공유 상태가 필요한 화면(`?user=p1` 등)은 `npm run dev`로는 `api/`가 돌지 않으므로 `vercel dev`로 띄운 주소를 찍습니다(루트 CLAUDE.md 참고).
- 크롬 실행 파일 경로를 `CHROME_PATH`에 넣거나 `--chrome <경로>`로 줍니다. 위 명령으로 받으면 `./chrome-headless-shell/` 아래에 생기고, Mac에서는 설치된 Chrome(`/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`)을 써도 됩니다.
- 기본 크기는 402×874, 2배입니다(피그마 휴대폰 틀과 같음).
- 배포 사이트(vercel.app)는 찍지 않습니다. 스크립트가 막습니다. 설문 기록이 남을 수 있기 때문입니다.
- 화면 하나의 시안은 '지금 + 시안 3개'를 같은 크기로 찍어 나란히 둡니다.

## 새 노트를 더하는 곳

- 새 레퍼런스나 사이트 조사: [references/README.md](references/README.md)의 '새 조사 노트 합치는 법'을 따릅니다. 아직 합치지 않은 조사도 그 문서 끝에 적어 둡니다.
- 새로 정한 것: [decisions.md](decisions.md)에 번호를 이어 붙입니다.
- 기준이 바뀌면 해당 foundation 문서를 고치고, 고친 날짜를 적습니다.
- 새 스킬 문서: `skills/<이름>/`에 원문, `LICENSE`, `SOURCE.md`를 함께 두고 [skills/GUIDE.md](skills/GUIDE.md)와 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)에 한 줄씩 더합니다.
