# CLAUDE.md

이 프로젝트에서 일하는 에이전트를 위한 안내입니다.

## 먼저 읽을 것

- `docs/handoff-2026-12-05.md`: 프로젝트 배경, 피그마 노드 번호, 디자인 수치, 화면 흐름 계획, 예시 데이터
- `README.md`: 실행 방법, 2026-12-05에 팀이 정한 라이브러리, 폴더 구조
- Astryx 사용 규칙은 아래 AGENTS.md를 따릅니다.

@AGENTS.md

## 팀이 정한 것 (2026-12-05)

인수인계 문서의 8번(화면 흐름, "구현 전")과 11번(아직 하지 않은 것)은 그 뒤에 진행한 내용이 반영되지 않았습니다. 11번의 1~9단계는 2026-12-05에 모두 마쳤습니다. 아래 내용은 이미 팀이 정했으므로 다시 묻지 않습니다. 바꾸고 싶다는 요청이 있을 때만 바꿉니다.

**화면 흐름**
- 인수인계 문서 8번의 흐름(A 온보딩 → B 만남과 초대 → C 조건 → D 취합과 추천 → E 거절과 다시 찾기 → F 투표, 확정, 예약)을 팀이 확인했습니다.
- 진행자 화면(`?user=admin`)이 있습니다. 세 사람의 진행 상황을 보고, '처음으로 되돌리기'로 방을 처음 상태로 돌립니다. 이 화면만 비밀번호(`ADMIN_PASSWORD`)를 묻고, 참가자 화면은 비밀번호 없이 링크로 엽니다.
- 세 사람이 '먼저 추천받기'를 누르기 전에 모두 조건을 냈다면, 임시 추천과 늦은 응답 알림을 건너뛰고 최종 순위를 바로 보여 줍니다.
- 카드와 버튼은 정해진 흐름을 따르고, 후보와 순위도 고정입니다. GPT는 참가자가 입력창에 직접 쓴 글에만 답합니다.
- 시계와 배터리 줄(9:41) 그림은 데스크톱 틀에서만 보이고, 휴대폰에서는 숨깁니다.

**기술**
- 라이브러리는 README의 '쓰는 라이브러리' 표대로 정했습니다.
- 공유 상태는 Vercel 마켓플레이스의 Upstash Redis에 방 하나를 JSON으로 두고, 화면이 1초마다 불러옵니다(Supabase는 쓰지 않습니다).
- GPT 모델은 `gpt-6-luna`입니다. 답은 글자가 차례로 나타나게 보여 줍니다. GPT는 참가자가 이미 본 후보에 대해서만 답 아래에 후보 카드를 붙입니다.
- 배포는 Vercel 무료(Hobby) 요금제이고, 주소는 https://place-agent.vercel.app 입니다. 코드는 비공개 GitHub 저장소 `hyouka0508/place-agent`에 두고, `main`에 올리면 자동으로 배포됩니다. 팀원은 GitHub 협업자로 함께 고칩니다. Vercel 대시보드는 저장소 주인만 봅니다.

**아직 팀에게 물어볼 것**
- 순위, 추천 이유, 이동 시간, 조건 충족 개수는 시안을 채우려고 넣은 예시 값입니다(인수인계 문서 9번).
- `docs/writing-principles.md`에 남은 것: "투표 중"과 "투표중" 중 어느 쪽으로 쓸지, 피그마 문구의 높임말을 어떻게 맞출지.
- 2026-12-05 세 창 확인에서 나온 것:
  - 주최자가 지역을 고르는 동안 동행자 화면에는 아무것도 나오지 않습니다.
  - 투표가 시작되어도 다른 사람에게 알리지 않습니다.
  - 지원은 이전 순위를 본 적이 없는데 '순위 올라감/내려감' 칩을 봅니다.
  - 카드는 새 상태로 바뀌지만, 예전 안내 말은 그대로 남습니다.
  - 피그마 문구에 "취합"이라는 어려운 말이 있습니다.

## 일하는 방식

- 결과가 달라지는 선택은 먼저 사용자에게 묻습니다. 브리프에 "정하기보다는 팀에게 물어보면서 작업한다"고 되어 있습니다.
- 사용자에게 보이는 글은 한국어로 씁니다. 쉬운 일상어를 쓰고, 은유와 의인화를 쓰지 않고, 명사를 3개 이상 이어 붙이지 않고, 연결어를 생략하지 않습니다. 문체는 ~습니다 체입니다.
- 비밀 키는 브라우저 코드와 GitHub에 넣지 않습니다. `VITE_`로 시작하는 변수는 브라우저에 노출되므로 비밀 키에는 붙이지 않습니다.
- 계정 만들기, 로그인, 키 입력, 결제는 사용자가 직접 합니다.
- 실제 인물 사진을 새로 가져오지 않습니다. 화면에 쓰는 이미지는 팀 피그마 파일에 있는 것만 씁니다. 예외는 2026-12-05에 팀이 준 캐릭터 반복 영상 9개이며, 사용자가 쓰기로 정했습니다.

## 이 프로젝트에서 알게 된 것

- 팀 테마 원본은 `src/themes/place/placeTheme.ts`입니다. 고친 뒤에는 `npm run theme:build`를 실행합니다. `place.css`, `place.js` 등은 빌드 결과이므로 직접 고치지 않습니다.
- Astryx 테마 빌드 도구는 JSX를 읽지 못합니다. 테마가 불러오는 파일(`icons.ts`)은 JSX 대신 `createElement`로 씁니다.
- neutral 테마는 휴대폰(터치 화면, 너비 1024 미만)에서 글자를 키우는 규칙을 갖고 있습니다. 팀 테마의 `adaptations`에서 피그마 크기로 되돌렸습니다. 이 규칙을 지우면 휴대폰에서 본문이 16px로 커집니다.
- npm 11이 설치 후 스크립트를 막습니다. `@astryxdesign/core`의 스크립트는 `astryx init` 안내 문구만 출력하므로 허용하지 않아도 됩니다.
- `npm run dev`는 `api/` 서버 함수를 실행하지 않습니다. 대화와 공유 상태까지 확인하려면 `vercel dev`를 씁니다.
- 그림과 영상은 `src/assets/`에 있고, 코드에서는 `src/assets/index.ts`에서 불러 씁니다. 출처(피그마 노드 번호)와 줄인 방법은 `src/assets/README.md`에 있습니다.
- 이 Mac에서는 피그마 MCP `download_assets`가 준 주소를 curl로 내려받을 수 있습니다. 원본 그림(rawImages)이 1x 내보내기보다 선명하므로 원본을 받아서 줄입니다.
- 피그마 MCP로 아이콘을 SVG로 내보내면 아이콘 뒤의 배경 사각형까지 함께 나옵니다. 아이콘 그룹 안의 도형만 남겨서 씁니다.
- 음식점 상세 화면은 네이버 플레이스 캡처 조각을 이어 붙인 그림입니다. 순서와 크기는 `src/assets/places/details.ts`에 있습니다.
- 테마에서 두 조건이 겹치는 규칙은 `'size:sm+variant:outline'`처럼 이어 쓴 키로 정합니다. 빌드가 겹치는 규칙을 경고하면 이 방법으로 고칩니다.
- 테마는 TextInput에 새 크기를 더하지 못합니다. 대화 입력창(`ChatInput`)은 `controlStyle`에서 `--text-body-size`를 바꿔 글자를 16px로 맞췄습니다(iPhone이 16px보다 작은 입력칸을 확대합니다).
- Button의 `icon` 자리는 16px로 고정됩니다. 더 큰 그림은 버튼 children으로 넣습니다.
- Card는 default가 아닌 종류(variant)에서 선을 그리지 않습니다. 새 종류에 선이 필요하면 `borderWidth`와 `borderStyle`도 테마에 적습니다. 안쪽 여백은 테마보다 `padding` 속성이 이깁니다.
- ToggleButton은 묶음 안에서 `grouped` 상태로 모서리와 글자 크기가 바뀝니다. 팀 칩 모양은 테마의 `grouped`에서 되돌렸습니다.
- 바텀 시트 손잡이(`bottom-sheet-handle`)는 시트 너비 전체를 덮는 끌기 영역이고, 보이는 막대는 `::before`입니다. 손잡이에 너비를 주면 막대가 사라집니다.
- 휴대폰인지 판단할 때는 `src/components/useIsPhoneScreen.ts`를 씁니다. 테마 adaptation과 같은 조건이고, 첫 화면에서 깜빡이지 않습니다.
- 피그마 MCP의 export 그림은 휴대폰 틀(높이 874) 밖을 잘라서 그립니다. 틀 아래에 있는 노드는 1×1 빈 그림으로 나옵니다. 그림을 어떻게 잘랐는지 알아야 하면 `use_figma`로 이미지 채우기 설정(`scaleMode`, `imageTransform`)을 읽습니다.
- 테마의 상태 키는 부품이 내보내는 속성 값과 같아야 합니다. SelectableCard는 `data-selected="true"`를 내보내므로 `'selected:true'`, ToggleButton은 `data-is-pressed="true"`이므로 `'isPressed:true'`로 씁니다. `selected`처럼 값 없이 쓰면 `[data-selected="selected"]`가 만들어져 맞지 않습니다.
- Text `type="supporting"`은 기본 색이 회색(secondary)입니다. 검은 글자가 필요하면 `color="primary"`를 적습니다.
- ChatLayout은 영어 'New messages' 버튼을 띄웁니다. 대화 화면은 직접 맨 아래로 내리므로 `scrollButton={null}`로 껐습니다. Link `isExternalLink`도 영어 안내가 붙으므로 `newTabLabel`을 적습니다.
- 공유 상태의 모양과 바뀌는 규칙은 `src/shared/`에 있습니다. 화면은 행동(action)만 보내고, 서버가 `reducer.ts`로 적용합니다. 카드와 버튼의 흐름을 바꿀 때는 reducer를 고칩니다.
- 진행자 화면(`?user=admin`)의 '처음으로 되돌리기'로 방을 처음 상태로 돌립니다. 화면을 거치지 않고 흐름을 시험하려면 `/api/room`에 `{"user":"ara","action":{...}}` 형식으로 POST합니다.
- 브라우저 화면 너비를 768 미만으로 바꾸면 터치 휴대폰으로 인식되어 상태 표시줄이 사라지고 시트가 화면 너비를 채웁니다. 데스크톱 틀과 비교하려면 너비를 768 이상으로 둡니다.
- GPT 답은 두 번에 나눠 처리합니다. `say` 행동이 대화에 '답을 기다리는 말'(`gpt.state: 'waiting'`)을 넣고, 화면이 `/api/chat`을 불러 글자를 받습니다. 서버(`server/chat-service.ts`)가 답이 끝나면 방에 저장합니다. 화면에서 GPT 답을 직접 방에 쓰는 행동은 일부러 만들지 않았습니다.
- GPT 답 흐름은 키 없이 `npm run check:chat`으로 시험합니다. AI SDK의 시험용 모델(`MockLanguageModelV4`)을 `testModel`로 넣습니다.
- 대화 화면을 맨 아래로 내릴 때 `scrollIntoView`를 쓰지 않습니다. 브라우저 창이 휴대폰 틀보다 낮으면 바깥 창이 함께 움직여서 끝까지 내려가지 않습니다. 가장 가까운 넘기는 영역의 `scrollTo`를 씁니다.
- AI SDK 7의 OpenAI 모델 이름 목록은 `node_modules/@ai-sdk/openai/dist/index.d.ts`에 있고, 사용법 문서는 `node_modules/ai/docs`와 `node_modules/@ai-sdk/openai/docs`에 있습니다.
- GPT는 지시문(`server/agent-prompt.ts`의 `stageText`)에 적힌 버튼 이름으로 다음 할 일을 안내합니다. 카드의 버튼 글을 바꾸면 `stageText`도 함께 고칩니다. 다른 사람의 공개한 조건은 `conditionRows`로 넣으므로, 추천 근거 시트에 나오는 것까지만 GPT가 압니다.
- 브라우저 창 하나에서 탭 3개로 세 참가자를 시험하면, 뒤에 있는 탭은 브라우저가 새로 불러오기를 늦춰서 몇 초 늦게 바뀝니다. 앱 문제가 아니므로 몇 초 기다린 뒤 확인합니다. 실제 UT에서는 각자 자기 휴대폰을 쓰므로 생기지 않습니다.
- 방에는 만든 시각(`createdAt`)이 있습니다. 진행자가 되돌리면 대화 번호가 1부터 다시 시작하므로, 화면에서 대화 번호를 기억할 때는 `createdAt`과 함께 기억합니다.
- 코드는 비공개 GitHub 저장소 `hyouka0508/place-agent`(main)에 있습니다. `vercel deploy`로 직접 올릴 때 빼는 파일(특히 `.env*`)은 `.vercelignore`에도 적어 둡니다.
- `vercel link`는 `.env.local`에 `VERCEL_OIDC_TOKEN` 줄을 더합니다. `vercel env pull`은 `.env.local`을 새로 쓰므로, 비밀 키가 사라질 수 있어 쓰지 않습니다.
- Vercel 프로젝트는 `hyouka0508/place-agent`이고, 빌드 명령은 `npm run build`입니다. `vercel build`로 내 컴퓨터에서 먼저 빌드해 볼 수 있습니다. 첫 실행이 'Request failed'로 끝나면 한 번 더 실행합니다.
- 공유 상태 모양이나 Context를 고치면 열려 있는 화면이 HMR 중에 하얗게 비거나 'useChat은 ChatProvider 안에서만' 오류가 날 수 있습니다. 새로 불러오면 사라집니다.
