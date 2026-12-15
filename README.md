# AI 플레이스 에이전트 UT 프로토타입

여러 사람이 각자 조건을 내면 에이전트가 만남 지역과 음식점 후보를 제안하고, 투표로 최종 장소를 정하는 서비스의 사용성 테스트(UT)용 프로토타입입니다.
국민대 테크노디자인전문대학원 '제품서비스시스템디자인스튜디오2' 팀 프로젝트입니다.

- 휴대폰 화면만 만듭니다. 피그마 기준 크기는 402×874입니다.
- 플로우 A는 한 명이 참여합니다. 민지와 서연의 답변, 네이버 기록과 출발 알림은 시연용입니다.
- 예약은 화면만 보여 주고, 실제 예약과 결제는 하지 않습니다.

## 실행하는 방법

처음 한 번은 패키지를 설치합니다.

```bash
npm install
```

개발 서버를 켭니다. 브라우저에서 http://localhost:5173 을 엽니다.

```bash
npm run dev
```

데스크톱 브라우저에서는 가운데에 틀로 보입니다. 틀은 브라우저 높이를 채우고, 너비는 창에 따라 최대 600px까지 늘어납니다. 휴대폰에서는 화면을 꽉 채웁니다.

## 플로우 A 진행과 설문

참여자에게는 파라미터가 없는 기본 주소를 전달합니다. 처음 열면 응답자별 세션이 만들어집니다. 같은 브라우저나 같은 `?s=` 주소에서는 이전에 진행하던 지점부터 이어집니다. 개인별 주소를 다른 참여자와 공유하지 마세요. 개발 서버를 재시작하면 메모리에 있던 세션이 사라집니다.

1. 조사에 동의하고 사용할 네이버 서비스를 선택합니다. 연결을 건너뛰어도 채팅에서 직접 조건을 입력할 수 있습니다.
2. 시나리오를 읽고 채팅에서 제안 문장이나 직접 입력한 글로 시작합니다. 출발지, 교통수단, 예산을 확인하고 원하는 메뉴와 제외 조건의 공개 범위를 조정합니다.
3. 지역 제안, 세 사람의 조건 취합, 식당 추천과 투표, 예약 확정과 출발 알림을 체험합니다.
4. 온보딩을 포함해 다섯 단계에서 세 문항씩 답하고, 사후 설문 다섯 문항을 제출합니다. 설문을 접으면 직전 화면을 확인할 수 있습니다. 다시 펼칠 때까지 배경 조작은 잠깁니다.

`?survey=off`는 설문을 생략하는 시연용입니다. 별도 브라우저 프로필에서 사용하세요. `?user=admin`에서 진행자 비밀번호로 응답과 코드북을 내려받을 수 있습니다. 응답 파일의 `V3_` 열은 이번 문항입니다. 자유 응답은 `V3_POST_1`이며 나머지는 1~7점입니다. 긍정과 부정 문항 모두 각 상황에 대한 선호도를 그대로 저장합니다.

```bash
npm run check:study
python3 -m pip install -r survey/requirements.txt
python3 survey/analysis.py --data place-agent-responses.csv --codebook CODEBOOK-V2.csv --out out
```

`study-scores.csv`에는 문항별 원점수 분포, 평균과 중앙값이, `study-open.csv`에는 자유 응답이 저장됩니다. 동의하고 20문항을 모두 제출한 응답자별 첫 완료 건을 쓰며 진행자가 실험 조건을 지정한 세션은 제외합니다. 이전 설문 자료는 기존 분석 절차를 따릅니다.

피그마 화면 위쪽의 시계와 배터리 줄(9:41)은 그리지 않습니다. 휴대폰에는 진짜 상태 줄이 있고, 데스크톱에서는 틀이 브라우저에 꽉 차서 휴대폰 모양이 아니기 때문입니다. 그래서 대화가 피그마보다 52px 위에서 시작합니다.

## GPT 답

참가자가 입력창에 직접 쓴 글 중 정해진 흐름과 상관없는 글에 GPT가 답합니다. 카드와 버튼, 후보와 순위는 GPT가 바꾸지 않습니다.

1. 글을 보내면 대화에 '답을 쓰고 있어요'가 나오고, 캐릭터가 생각 중(Thinking)으로 바뀝니다.
2. 화면이 `/api/chat`에 답을 요청하고, 오는 글자를 차례로 보여 줍니다.
3. 답이 끝나면 서버가 글, 캐릭터 상태, 후보 카드를 공유 상태에 저장합니다.

- 모델은 `gpt-6.2-sol`입니다(2026-12-05에 팀이 정함). 이 모델은 생각하는 단계를 끌 수 없어서 가장 낮은 단계(low)로 부릅니다. `.env.local`의 `OPENAI_MODEL`로 바꿀 수 있습니다.
- GPT는 참가자가 이미 본 후보 중 한 곳에 대해 이야기할 때만 답 아래에 그 후보 카드를 붙입니다.
- GPT가 답하는 동안에는 입력창을 막습니다.
- 지시문은 `server/agent-prompt.ts`에 있고, 말투는 `docs/writing-principles.md`를 따릅니다. 다른 사람이 공개하지 않은 조건은 지시문에 넣지 않습니다.
- OpenAI 키가 없으면 GPT를 부르지 않고 "지금은 GPT가 연결되지 않아서 답할 수 없어요"라고 답합니다.

내 컴퓨터에서 GPT를 쓰려면 프로젝트 폴더에 `.env.local` 파일을 만들고 아래 두 줄을 넣은 뒤 개발 서버를 다시 켭니다. 이 파일은 `.gitignore`에 들어 있어서 GitHub에 올라가지 않습니다.

```
OPENAI_API_KEY=여기에 키
OPENAI_MODEL=gpt-6.2-sol
```

키 없이 GPT 답 흐름(글자가 차례로 오는지, 답과 후보 카드가 저장되는지)을 시험하려면 아래 명령을 실행합니다. 실제 GPT 대신 시험용 모델을 씁니다.

```bash
npm run check:chat
```

## 배포 (Vercel)

배포 주소는 https://place-agent.vercel.app 입니다. 참가자 링크는 위 표처럼 주소 끝에 `?user=`를 붙입니다(예: https://place-agent.vercel.app/?user=p1). 예전 링크(`?user=ara`, `?user=jaeyeon`, `?user=jiwon`)도 같은 사람의 화면을 엽니다.

Vercel 프로젝트는 `hyouka0508/place-agent`입니다. 이 폴더는 이미 연결되어 있고(`.vercel/`), Vercel이 `npm run build`로 화면을 만들고 `api/` 폴더를 서버 함수로 올립니다.

Vercel에 들어 있는 환경 변수는 아래와 같습니다. Production과 Preview에 모두 들어 있습니다.

| 이름 | 넣은 방법 |
|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` 등 5개 | Vercel 마켓플레이스의 Upstash for Redis(무료, iad1)를 연결해서 자동으로 들어왔습니다. |
| `OPENAI_API_KEY` | 팀원이 `vercel env add`로 직접 넣었습니다(비밀 값). |
| `OPENAI_MODEL` | `gpt-6.2-sol` |
| `ADMIN_PASSWORD` | 진행자 화면 비밀번호입니다. 팀원이 직접 넣었습니다(비밀 값). |
| `VITE_NAVER_MAP_KEY_ID` | 네이버 지도 Client ID입니다(네이버 클라우드 콘솔의 Application `navermap-placeagent`). 브라우저 주소에 실리는 값이라 비밀 값이 아닙니다. Client Secret은 쓰지 않습니다. |

코드는 비공개 GitHub 저장소 https://github.com/hyouka0508/place-agent 에 있습니다. Vercel 프로젝트가 이 저장소에 연결되어 있어서, `main` 브랜치에 올리면 Vercel이 자동으로 배포합니다. 급할 때는 이 폴더에서 아래 명령으로 직접 배포할 수도 있습니다.

```bash
vercel deploy --prod
```

### 팀원이 함께 고치는 방법

1. 저장소 주인에게 GitHub 협업자(Collaborator) 초대를 받고 수락합니다.
2. 저장소를 내려받고 패키지를 설치합니다.

   ```bash
   git clone https://github.com/hyouka0508/place-agent.git
   ```

   ```bash
   cd place-agent && npm install
   ```

3. `npm run dev`로 내 컴퓨터에서 확인합니다. GPT 답까지 보려면 `.env.example`을 복사해 `.env.local`을 만들고 자기 OpenAI 키를 넣습니다. 키가 없어도 화면과 흐름은 확인할 수 있습니다.
4. 고친 것을 커밋하고 `main`에 올리면 1~2분 뒤 배포 주소에 반영됩니다.

- `.env.local`은 GitHub에 올라가지 않습니다(`.gitignore`). 비밀 키를 코드나 커밋에 넣지 않습니다.
- Vercel 대시보드(배포 기록, 로그)는 무료 요금제라 저장소 주인만 볼 수 있습니다. 배포가 성공했는지는 GitHub 커밋 옆의 표시로 확인합니다.
- 여러 사람이 동시에 `main`을 고치면 충돌이 날 수 있습니다. 올리기 전에 `git pull`을 먼저 합니다.

- `vercel deploy`로 직접 올릴 때 빼는 파일은 `.vercelignore`에 적어 두었습니다. `.env.local`은 올라가지 않습니다.
- `vercel env pull`은 `.env.local`을 새로 써서 OpenAI 키가 지워질 수 있으므로 쓰지 않습니다.
- 배포에서는 `ADMIN_PASSWORD`가 없으면 진행자 화면이 열리지 않습니다. 비밀번호를 바꾸려면 `vercel env add ADMIN_PASSWORD --force`로 넣고 다시 배포합니다.
- Upstash 무료 요금제는 한 달에 명령 50만 번까지입니다. 화면 하나가 1초마다 방을 불러오므로, UT를 하지 않을 때는 배포 주소의 탭을 닫아 둡니다.

## 쓰는 라이브러리 (2026-12-05에 팀이 정함)

| 쓰는 곳 | 라이브러리 | 고른 이유 |
|---|---|---|
| 화면 부품 전체 | Astryx 0.7.19 (`@astryxdesign/core`) | 브리프대로 인터랙션과 컴포넌트를 Astryx에서 가져와 팀 디자인에 맞춥니다. |
| 대화 목록과 입력창 | Astryx Chat | 휴대폰 키보드가 올라올 때 입력창이 함께 올라가는 처리가 들어 있습니다. |
| GPT 답 글 표시 | Astryx Markdown | 글이 나눠 들어올 때 차례로 보여 주는 기능이 있고, 따로 설치할 것이 없습니다. |
| 음식점 사진 넘겨 보기 | Astryx Carousel | 휴대폰 기본 스크롤로 넘어가고, 라이브러리가 하나 줄어듭니다. |
| GPT 호출 | AI SDK 7 (`ai`, `@ai-sdk/openai`) | GPT가 정한 형식(답 글, 캐릭터 상태, 붙일 카드 이름)으로만 답하게 합니다. |
| 형식 정의 | Zod 4 | GPT 답과 공유 상태의 형식을 정하고 검사합니다. |
| 공유 상태 저장 | Upstash Redis (`@upstash/redis`) | Vercel 마켓플레이스에서 연결합니다. |
| 공유 상태 불러오기 | TanStack Query 5 | 각 화면이 1초마다 상태를 다시 불러옵니다. |
| 지도 | react-naver-maps 0.4 | 실제 네이버 지도를 D02 지역 카드, 추천 카드 위, 최종 확정 카드, 예약 확인 화면에 보여 줍니다. 지도 키가 없거나 인증에 실패하면 D02는 피그마 그림을 보여 주고, 나머지는 지도를 빼고 보여 줍니다. 지도를 띄울 주소는 네이버 클라우드 콘솔의 Web 서비스 URL에 등록해야 합니다. |
| 아이콘 | Lucide (`lucide-react`) | Astryx 부품 안의 기본 아이콘도 테마에서 Lucide로 바꿨습니다. |
| 움직임 | Motion (`motion`) | 메시지와 카드가 나타나는 움직임, 순위가 바뀔 때 카드가 자리를 옮기는 움직임에 씁니다. |
| 글꼴 | Pretendard (`pretendard`) | 팀 글꼴입니다. |

검토했지만 쓰지 않기로 한 것: assistant-ui(꾸며진 화면이 Tailwind 방식), json-render(아직 1.0 이전이고 이번 UT에는 기능이 남음), Streamdown(Tailwind 필요), Embla Carousel(Astryx Carousel로 대신함).

## 팀 테마

팀 피그마의 완성 화면에서 읽은 색, 모서리, 높이, 글꼴을 `src/themes/place/placeTheme.ts`에 넣었습니다.
값을 고친 다음에는 아래 명령으로 다시 빌드해야 화면에 반영됩니다.

```bash
npm run theme:build
```

- 화면 코드에서는 색이나 크기를 직접 적지 않고 토큰(`var(--color-accent)`, `var(--pa-color-bubble-me)` 등)을 씁니다.
- Astryx 토큰에 없는 팀 값은 `--pa-`로 시작하는 이름으로 테마에 넣었습니다.
- 휴대폰에서도 피그마와 같은 글자 크기(본문 14, 작은 글자 12, 카드 제목 20)가 나오도록 맞췄습니다.

## 폴더 구조

```
api/                 Vercel 서버 함수 (room.ts: 공유 상태 읽기와 바꾸기, chat.ts: GPT 답)
server/              서버 함수와 개발 서버가 함께 쓰는 코드 (공유 상태 규칙, GPT 지시문과 답 만들기, Redis 저장소)
docs/                인계 문서, 라이팅 원칙(writing-principles.md), 참고 자료
scripts/             그림을 다시 내보낼 때 쓰는 스크립트, GPT 답 흐름 시험(check-chat.mjs)
src/
  main.tsx           앱 시작 파일 (Astryx 스타일, 팀 테마, TanStack Query 연결)
  App.tsx            휴대폰 화면 틀과 ?user= 주소에 따른 화면 고르기
  assets/            그림과 영상 (출처와 줄인 방법은 assets/README.md)
  components/        여러 화면에서 함께 쓰는 부품 (헤더, 캐릭터, 입력창, 말풍선, 카드, 칩, 후보 카드, 바텀 시트)
  shared/            브라우저와 서버가 함께 쓰는 규칙 (사람, 음식점, 공유 상태 모양, 행동 목록, 행동을 적용하는 reducer)
  state/             공유 상태를 불러오고 행동을 보내는 코드 (TanStack Query)
  cards/             대화 안에 들어가는 카드 (초대, 조건, 추천, 투표, 예약)
  pages/             화면 (온보딩, 대화, 음식점 상세, 예약 완료, 진행자 화면, 첫 화면)
  themes/place/      팀 테마 (원본은 placeTheme.ts, 나머지는 빌드 결과)
  astryx-themes.ts   Astryx가 만든 테마 연결 파일 (직접 고치지 않습니다)
```

화면에 쓰는 그림은 팀 피그마 파일에서 내보낸 것만 씁니다. 캐릭터는 팀이 준 반복 영상을 쓰고, 영상을 불러오기 전과 휴대폰의 '동작 줄이기'가 켜져 있을 때는 피그마의 정지 그림을 보여 줍니다.

## 비밀 키 규칙

- OpenAI 키 같은 비밀 키는 브라우저 코드와 GitHub에 넣지 않습니다.
- `VITE_`로 시작하는 환경 변수는 브라우저에 노출되므로 비밀 키에는 붙이지 않습니다.
- 필요한 환경 변수는 `.env.example`에 적어 두었습니다. 실제 값은 `.env.local`에 넣고, 이 파일은 GitHub에 올리지 않습니다.

## 점검 명령

```bash
npm run build
```

```bash
npm run doctor
```

`npm run doctor`는 빌드 결과에 Astryx 스타일이 들어 있는지 점검합니다. 소스까지 점검하려면 `npx astryx doctor --built .`를 실행합니다.
소스 점검에서는 인라인 스타일이 경고로 나옵니다. 화면 틀, 헤더 위치, 사진 모서리처럼 Astryx 속성이나 테마로 정할 수 없는 곳에만 썼고, 파일마다 이유를 적어 두었습니다.
