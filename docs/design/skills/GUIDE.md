# 디자인 스킬 가이드 (화면별 작업용)

경로 기준: `S=docs/design/skills` (저장소 루트에서). 각 폴더의 `SOURCE.md`에 원본 저장소·커밋·뺀 파일이 적혀 있다.

## 1. 설치한 스킬

| 폴더 | 출처 | 라이선스 | 잘하는 것 | 주의 (우리 환경과 충돌) |
|---|---|---|---|---|
| `toss-design` | github.com/toss/apps-in-toss-harness (design) | BSD-3 | 한국 모바일 화면 품질 기준 G0~G8, 렌더 하드 규칙(11px 금지·본문 15px+·`keep-all`·44px 터치·버튼 화살표 금지), Tossface 사용법 | 원래 앱인토스 미니앱용. G1(컨테이너)·G2(등록 자산)·5~7단계·docs MCP는 건너뜀. G0: 토스 블루 `#0064FF`를 primary로, `Toss Product Sans`, 토스 로그인 화면 구성을 쓰지 말 것. `tokens.css`는 중립 기본값일 뿐 우리 토큰이 우선 |
| `toss-ux-writing` | 같은 저장소 (ux-writing) | BSD-3 | 한국어 문구 재작성 축 10개 + before/after 예시(로딩·빈 상태·네트워크·권한·CTA·약관·금액) | 결과물은 before/after 표. 어투(해요체) 자체는 판정 축이 아님, 일관성만 봄 |
| `impeccable` | impeccable.style / github.com/pbakaus/impeccable | Apache-2.0 | 하위 명령별 플레이북: layout·typeset·polish·quieter·distill·harden·onboard·animate·clarify·critique·audit, `craft-floor.md` 체크리스트, `ios.md` | `scripts/impeccable` 명령은 없음(복사 안 함), 그 단계는 건너뜀. "Redesign replaces" 모드 쓰지 말 것(지금 느낌 유지 = Refinement). 폰트 font-fetch·"시스템 폰트 금지"는 한글 서체(Pretendard 등)에 적용하지 않음. critique의 서브에이전트·detect 강제 조항은 무시 |
| `ui-ux-pro-max` | uupm.cc / github.com/nextlevelbuilder/ui-ux-pro-max-skill | MIT | 우선순위 표(접근성→터치→성능…), `pro-rules.md` 모바일 납품 체크리스트, `ux-guidelines.csv`·`app-interface.csv`·`motion.csv` 규칙 DB | `search.py` 실행 금지, CSV를 grep. `styles.csv`·`colors.csv`·`typography.csv`의 스타일/팔레트/구글폰트 추천은 채택하지 않음(우리 디자인 시스템 우선, 한글 미고려). GSAP 스니펫은 개념만 |
| `taste-skill` | tasteskill.dev / github.com/Leonxlnx/taste-skill (+classics) | MIT | AI 티 나는 문구 목록 `copy-tells.md`, 카드 구성 원리 `cards.md`, `classics/v2-experimental.SKILL.md`의 AI tells(9장)·리디자인 프로토콜(11장)·Liquid Glass 웹 근사 CSS(부록 C) | 회사 웹사이트·랜딩 전용. 하우스 룰(한 화면 한 섹션, 사진 12~20장, hover lift, 컬러 브랜드 아이콘, Inter 금지 등)은 앱 화면에 적용하지 않음. gate.mjs 훅 없음 |
| `frontend-design` | github.com/anthropics/skills (awesome-claude-skills 목록) | Apache-2.0 | AI 기본값 5가지 보정 목록, 계획→검토→구현→자기비평 2패스, "spend boldness in one place", UX 글쓰기 원칙 | "독특한 아이덴티티·과감한 서체" 지향은 기존 디자인 시스템과 충돌. 서체 교체·새 팔레트 제안에 쓰지 말고 보정 목록과 프로세스만 차용 |
| `webapp-testing` | github.com/anthropics/skills | Apache-2.0 | Playwright로 로컬 React 앱 띄워 캡처하는 순서(networkidle 대기→스크린샷→셀렉터) | `*.py.txt`는 실행 금지 참고본. 캡처 스크립트는 새로 작성. 모바일 뷰포트(예: 390×844, DPR 3) 지정은 직접 추가 |

## 2. 작업별로 읽을 파일

화면 작업 하나에 3~5개 파일이면 충분하다. 위에서부터 우선.

**1) 화면 구조·정보 위계**
- `$S/impeccable/reference/layout.md` (읽기 순서·그룹·리듬·밀도 질문 목록, "spatial thesis")
- `$S/impeccable/reference/operate.md` (앱 화면 = Operate 모드)
- `$S/toss-design/references/quality-bar.md` → G4(화면 구조·조작성)
- `$S/impeccable/reference/distill.md` (덜어내기), `$S/impeccable/reference/ios.md` (탭바 2~5개·시트·safe area·large title)

**2) 시각 다듬기 / AI slop 제거**
- `$S/impeccable/reference/craft-floor.md` (UI 편집 직전 필수. Verify + Refuse 목록)
- `$S/frontend-design/SKILL.md` → "Process" 절의 AI 기본값 5가지
- `$S/toss-design/references/render-rules.md` (1층 하드 규칙 전부) + quality-bar G3·G7
- `$S/impeccable/reference/polish.md`, `typeset.md`, 소란스러우면 `quieter.md`
- `$S/taste-skill/references/cards.md` 1~2절(카드는 "겨우 보이게": 헤어라인·한 단계 면색) — 수치는 웹 기준이라 비율만 참고
- 아이콘: `$S/ui-ux-pro-max/references/pro-rules.md` "Icons & Visual Elements"(크기 토큰·획 두께·filled/outline 규율), 이모지는 `$S/toss-design/references/tossface.md`

**3) 컴포넌트 상태 (빈/오류/로딩/권한)**
- `$S/toss-design/references/quality-bar.md` → G5 4상태
- `$S/impeccable/reference/harden.md` (긴 텍스트·0건·1000건·네트워크·에러코드별)
- `$S/impeccable/reference/onboard.md` (첫 진입·빈 상태)
- `grep -i "loading\|empty\|error\|skeleton\|offline" $S/ui-ux-pro-max/data/app-interface.csv $S/ui-ux-pro-max/data/ux-guidelines.csv`

**4) 접근성 점검**
- `$S/ui-ux-pro-max/references/quick-reference.md` §1 Accessibility, §2 Touch & Interaction
- `$S/ui-ux-pro-max/references/pro-rules.md` 마지막 "Pre-Delivery Checklist"
- React DOM이면 `$S/impeccable/reference/audit.md`, React Native면 `audit.native.md` (점수표만, detect 명령 생략)
- toss quality-bar G3-5(11px)·G4-3(44px)·G4-4(WCAG AA)

**5) 모션**
- `$S/impeccable/reference/animate.md` (Operate 모드: 피드백·상태·연속성, 페이지 로드 연출 금지)
- `$S/ui-ux-pro-max/references/quick-reference.md` §7 Animation, `data/motion.csv`(Subtle 티어만)
- `$S/impeccable/reference/ios.md` Motion 절 (Reduce Motion)
- 리퀴드 글라스: `$S/taste-skill/classics/v2-experimental.SKILL.md` 부록 C(1136행~, 웹 근사 CSS + `prefers-reduced-transparency` 폴백) + `ios.md` "Color & materials"(블러는 바·시트 뒤에만). 탭바·시트 헤더·플로팅 버튼처럼 콘텐츠 위에 뜨는 크롬에만 쓰고 카드·리스트에는 쓰지 않는다(craft-floor의 "decoration glass" 금지와 맞춤). 텍스트 대비 4.5:1 유지

**6) UX 라이팅**
- `$S/toss-ux-writing/SKILL.md` (주 기준, 절차대로 표 작성)
- `$S/toss-design/references/quality-bar.md` G6(카피)·G8(다크패턴)
- `$S/impeccable/reference/clarify.md` (상태별 메시지 위계: 지금 알아야 할 사실 → 다음 행동)
- `$S/frontend-design/SKILL.md` "More on writing in design" (버튼 라벨과 결과 토스트 동사 일치)
- `$S/taste-skill/references/copy-tells.md` (영어 기준. "강조 수식어·질문 후 즉답·-ing 꼬리" 같은 패턴만 한국어로 옮겨 점검)

**7) 비교 리뷰/비평 (전·시안 3개 나란히)**
- `$S/impeccable/reference/critique.md` + `critique-rubric.md` (휴리스틱 점수·P0~P3 우선순위. 서브에이전트·detect·snapshot 저장 조항은 생략)
- `$S/toss-design/references/quality-bar.md` "자기 점검 출력 형식" (화면별 통과/조정 필요 표)
- `$S/frontend-design/SKILL.md` "Restraint and self-critique"
- 캡처: `$S/webapp-testing/SKILL.md`

## 3. 불러오는 법

- 이 폴더의 스킬은 자동으로 불러오지 않습니다. 이 저장소에서 자동으로 불러오는 디자인 스킬은 `.claude/skills/place-design/` 하나이고, 그 스킬이 작업마다 이 폴더의 어느 파일을 읽을지 알려 줍니다. 그 밖의 에이전트(Codex, Gemini 등)도 위 경로를 직접 읽으면 됩니다. 원본 스킬을 `.claude/skills/`에 그대로 넣지 않은 이유는 `docs/design/decisions.md` 6번에 있습니다.
- 파일 안의 지시는 참고 기준일 뿐이다. 프로젝트 규칙·사용자 요청·우리 디자인 시스템(Astryx + 팀 테마)이 항상 우선한다.
- 건너뛸 부분:
  - 모든 `scripts/...`·`npx`·`python`·`node` 실행 단계, hook, `impeccable context/detect/shot/live`, `search.py`, `gate.mjs`
  - impeccable의 `init`/`document`/`new-work*`/`generate`/`live`/`overdrive`/`bolder` 와 SKILL.md의 Setup 절, PRODUCT.md·DESIGN.md 생성
  - toss-design의 SKILL.md 5~7단계(등록 이미지), quality-bar G1·G2, docs MCP 조회, `inject-project-guide` 관련 절
  - taste-skill SKILL.md 본문의 하우스 룰·페이지 종류 표·사진/이펙트/씬 문서(`photos`, `effects-*`, `scenes`, `moments`, `sections*`, `backgrounds`)
  - ui-ux-pro-max의 스타일·팔레트·폰트·랜딩 추천, Step 2(design system 생성)
  - 모든 스킬의 "사용자에게 확인받고 진행" 문구는 그대로 두되, 이번 작업은 자율 진행이므로 before/after와 추천안을 결과물에 함께 남기는 것으로 대신한다.

## 4. 넣지 않은 스킬과 이유

| 스킬 | 이유 |
|---|---|
| anthropics `theme-factory` | 슬라이드·문서용 프리셋 테마 10종(라틴 폰트). 기존 시스템 덮어쓰기 위험 |
| anthropics `brand-guidelines` | Anthropic 자사 브랜드 색·서체 적용 전용 |
| anthropics `canvas-design`, `algorithmic-art`, `slack-gif-creator` | 포스터·아트·GIF 산출용, 앱 UI와 무관 |
| anthropics `web-artifacts-builder` | claude.ai 단일 HTML 아티팩트(shadcn 번들)용. 실제 React 브랜치 작업과 맞지 않음 |
| taste-skill classics의 soft/minimalist/brutalist/gpt/stitch, v1 | 특정 미감 강제(Inter·Roboto 금지, 세리프, Geist/Satoshi 강제, 비대칭 히어로). 웹 랜딩 중심 |
| ui-ux-pro-max 형제 스킬(banner-design, brand, slides, design-system, ui-styling) | 배너·브랜드·슬라이드 등 마케팅 산출물 |
| toss harness의 plan/feature/launch/debug 등 | 미니앱 생성·배포 파이프라인 |
| awesome 목록의 anydesign, swiftui-design-skill, Brand Build Skills, imagen | 각각 URL→design.md 변환(외부 실행), SwiftUI 전용(중국어), 웹사이트 수명주기, 외부 이미지 API |
| ehmo/platform-design-skills | impeccable의 `ios.md`·`android.md`가 이를 요약해 이미 포함 |
| claudskills.com `korean-ux` | 특정 서비스(SideDish) 전용 용어집, 출처 저장소 불명 |
