# 화면별 레퍼런스 모음

place-agent 화면을 새로 그리거나 다듬을 때 먼저 보는 참고 자료입니다. 여러 조사(당근 블로그, 뱅크샐러드 블로그, 토스 기술 블로그, 토스피드, App Store 한국 앱 스크린샷, wwit, 유아이볼, pttrns, Apple HIG)에서 우리 화면에 바로 쓸 수 있는 것만 골라 화면별로 묶었습니다.

작성일 2026-12-16. 조사 원본 노트는 저장소 밖 공유 폴더(`/mnt/project-files/design-research/`)에 있습니다. 사이트별 요약은 [sites.md](sites.md)에 있습니다.

## 이 문서를 쓰는 방법

1. 작업할 화면의 절을 끝까지 읽습니다. 맨 아래 "이 화면에 적용할 원칙"을 먼저 기억합니다.
2. 레퍼런스 중 2~3개를 고르고 이미지를 열어 봅니다. 고를 때는 새로움보다 우리 흐름과 맞는지를 먼저 봅니다.
3. 고른 레퍼런스의 "가져올 점"을 시안에 옮기고, 시안 설명에 어떤 레퍼런스의 어떤 점을 썼는지 한 줄씩 적습니다.
4. "피할 점"과 [공통 패턴](#공통-패턴)의 금지 항목에 걸리지 않는지 확인합니다.
5. 해피 패스만 그리지 않습니다. 응답하지 않은 친구, 추천 0개, 지도 실패, 연결 실패, 예약 불가 상태를 함께 그립니다.

### 지켜야 할 기본 방향

- 지금의 느낌을 유지합니다. SEED에 가까운 정돈된 화면, 당근·토스 수준의 완성도, 강조색 `#006CFF`, 글꼴 Pretendard.
- 리퀴드 글라스는 떠 있는 조작부(헤더 버튼과 이름표, 입력창, 하단 CTA 영역, 지도 위 버튼)에만 씁니다. 카드, 말풍선, 목록 행, 시트 본문에는 쓰지 않습니다.
- 카드를 겹겹이 쓰지 않습니다. 카드 안의 회색 상자, 진한 그러데이션, 큰 그림자, 곳곳의 배지를 피합니다. 묶음은 여백, 정렬, 구분선으로 만듭니다.
- 문구는 [라이팅 원칙](../../writing-principles.md)을 따릅니다. 해요체, 짧고 쉬운 말, 버튼은 행동이 보이게 씁니다.

### 표기

- 각 레퍼런스는 `앱 · 화면 — 원본 링크 · 이미지` 다음에 "가져올 점"과 필요하면 "피할 점"을 적었습니다. 화면 이미지 없이 글로만 본 근거가 그 레퍼런스와 같은 내용을 뒷받침하면 "같이 볼 글" 줄로 붙였습니다.
- 수치는 조사 노트에 적힌 값입니다. 캡처에서 눈으로 잰 값이 많아 ±2px 정도 차이가 있을 수 있습니다. 우리 토큰(여백 16·20, 카드 안쪽 16, 버튼 lg 52)에 맞춰 옮깁니다.
- wwit 이미지는 노트에 화면별 원본 주소가 없어 사이트 주소만 적었습니다.
- 당근, 뱅크샐러드, 토스 기술 블로그, 토스피드, Apple HIG는 글과 문서가 근거라 이미지가 없거나 적습니다.

---

## 1. 시작과 온보딩

대상: `src/pages/StartPage.tsx`, `Onboarding.tsx` (첫 화면 A01, 시나리오 안내, 소개 화면)

- **피클 · 둘러보기 작업 목록** — [원본][ub-pickle-trip] · [이미지](img/uibowl-start-pickle-task-list.webp)
  - 가져올 점: 제안 행을 버튼 대신 "결과를 약속하는 문장형 제목 15/700 + 설명 13 보조색 1~2줄"로 씁니다. 행 사이는 상자 없이 간격 16~20만 둡니다. 예: "다 같이 가기 좋은 동네부터 골라 드릴게요". 행 앞 아이콘은 Tossface 28 하나로 성격만 구분합니다.
  - 피할 점: 오른쪽 검정 "시작" 버튼은 행마다 두지 않습니다. 행 전체를 누르게 합니다.
- **뤼튼 · 빈 채팅 첫 화면** — [wwit][wwit] · [이미지](img/wwit-start-wrtn-empty-chat.webp)
  - 가져올 점: 빈 화면에 예시 요청을 목록 행 3개(높이 52, 왼쪽 정렬, 오른쪽 화살표 16)로 둡니다. 칩보다 길게 쓸 수 있어 "금요일 저녁 6명, 강남이나 사당 근처로 찾아 줘"처럼 실제 말투를 보여 줄 수 있습니다.
  - 피할 점: 가운데 큰 로고와 보라색 강조 문구는 가져오지 않습니다.
- **당근 · "정답 없는 AI 시대" 글** — [원본][dg-ds09]
  - 가져올 점: 사용자는 대화체로 잘 치지 않고 예시를 누릅니다. 첫 화면에 "이번 주 금요일 저녁, 4명" 같은 예시 칩을 두고, 누르면 조건이 채워진 채로 시작하게 합니다.
- **당근 · 디자인 시스템 팀 글(12개 질문)** — [원본][dg-ds02]
  - 가져올 점: 소개 화면을 길게 두지 않습니다. 네이버 연결이나 위치 권한은 그 기능을 처음 쓸 때 이유 한 줄과 함께 묻습니다. 소개를 남긴다면 장마다 제목 1개와 본문 1문장, 건너뛰기를 늘 보이게 둡니다.
- **뱅크샐러드 · 샐러드게임 UX 글** — [원본][bs-salad2]
  - 가져올 점: 사용자는 규칙 설명을 읽지 않고 버튼을 누릅니다. 시나리오 안내는 제목 한 줄 + 할 일 3단계("1 조건 알려 주기 · 2 지역과 식당 고르기 · 3 예약하기") + 꼭 알아야 할 한 가지로 줄이고, 나머지는 접힌 "자세히"에 둡니다. 연구 동의 문구는 줄이지 않습니다.
- **토스 · 가치 먼저, 수고는 나중에** — [원본][tt-value-first]
  - 가져올 점: 입력을 묻기 전에 결과 화면을 먼저 보여 주자 완료율이 67% 올랐습니다. 질문은 5초 안에 답할 수 있게 씁니다.

**이 화면에 적용할 원칙**
- 인사는 왼쪽 정렬 26 bold 한 줄 + 보조 16 한 줄, 그 아래 제안 목록. 가운데 정렬 큰 글과 380px 그러데이션은 줄입니다(220px, 더 옅은 색).
- 제안은 사용자가 그대로 보낼 수 있는 문장이어야 합니다. 누르면 그 문장으로 대화가 시작됩니다.
- 권한과 연결은 소개 화면에서 묻지 않고 필요한 순간에 묻습니다.

---

## 2. 에이전트와의 채팅

대상: `src/pages/ChatScreen.tsx`, `src/components/messages.tsx`, `ChatInput.tsx`, 헤더

- **카카오톡 · 그룹 채팅방(iOS 26)** — [원본][as-kakaotalk] · [이미지](img/korean-apps-chat-kakaotalk-glass-header.webp)
  - 가져올 점: 헤더 구조의 1순위 근거입니다. 왼쪽은 글라스 원 하나(뒤로·메뉴), 오른쪽은 여러 버튼을 글라스 캡슐 하나로 묶고, 제목은 버튼 밖 맨 글자로 둡니다. 우리 헤더의 "시나리오" 칩도 메뉴 버튼과 같은 글라스 알약(높이 36, 좌우 14, 14 medium, `#111`)으로 맞춰 재질을 하나로 만듭니다.
  - 피할 점: 노란 내 말풍선 같은 브랜드 색 말풍선은 가져오지 않습니다. 우리 내 말풍선은 `#EDEDED`를 유지합니다.
  - 같이 볼 글([HIG Materials][hig-materials] · [HIG Layout][hig-layout]): 흰 바탕 위 글라스는 regular(흐림 약 16px, saturate 180%, 흰 72% 출발값)로 올립니다. 지금 3.5px 흐림은 유리로 읽히지 않습니다. 글라스 위 아이콘과 글자는 검정 계열 단색, 색은 보내기 버튼 바탕(`#006CFF` 원 32)에만 둡니다. 비활성 보내기는 `rgba(0,0,0,.08)` 원 + 회색 화살표.
- **뤼튼 · 답을 본문으로 쓰는 화면** — [wwit][wwit] · [이미지](img/wwit-chat-wrtn-answer-as-body.webp)
  - 가져올 점: 에이전트 답은 말풍선 없이 본문(16/24)으로 두고 내 메시지만 말풍선에 넣습니다. 그러면 지역·후보·투표 카드가 말풍선 안의 상자로 겹쳐 보이지 않습니다. 답 아래 후속 제안은 구분선 목록 행으로 둡니다.
- **뤼튼 · 답을 만드는 중** — [wwit][wwit] · [이미지](img/wwit-chat-wrtn-generating.webp)
  - 가져올 점: 생성 중에는 보내기 버튼이 정지 버튼으로 바뀝니다. 문구는 "답을 쓰고 있어요" 대신 지금 하는 일을 씁니다. 예: "세 분의 출발지로 이동 시간을 계산하고 있어요".
- **피클 · 제안을 눌러 보낸 말풍선** — [원본][ub-pickle-trip] · [이미지](img/uibowl-chat-pickle-quoted-suggestion.webp)
  - 가져올 점: 제안 칩을 눌러 보낸 내 말풍선 위에 12px 인용 줄("추천 질문 / 원문 한 줄")을 붙여 맥락을 남깁니다. 에이전트 질문은 한 번에 두 개까지, 굵은 질문 + 보통 굵기 답 예시("어디서 출발하세요? 역 이름만 알려 주셔도 돼요.")로 씁니다. 헤더 아래에는 위로 갈수록 강해지는 블러 층을 둡니다.
  - 같이 볼 글([토스 AI 상담][tt-ai-chatbot]): 단계마다 자주 묻는 질문을 입구에 두자 AI 사용률이 약 5배 늘었습니다. 입력창 위에 단계별 추천 질문 칩 2~3개를 둡니다(조건 단계: "예산 바꾸기", 추천 단계: "왜 여기예요?").
- **카카오 T · 맥락 제안 카드** — [원본][as-kakaot] · [이미지](img/korean-apps-chat-kakaot-nudge-card.webp)
  - 가져올 점: 에이전트가 먼저 알려 줄 때(투표 마감 임박, 예약 확인) 라벨 한 줄 + 본문 2줄 + 행동 칩 2개 구조를 씁니다. 예: "투표가 곧 끝나요 / 지민 님만 남았어요" + [다시 알리기] [결과 미리 보기].
  - 피할 점: 보라→파랑 그러데이션 배경과 반짝이 아이콘은 쓰지 않습니다. 흰 면 또는 `#F5F6F8` 면으로 둡니다.
- **토스 · 새 홈의 맥락 배너** — [원본][tf-new-home] · [이미지](img/tossfeed-chat-newhome-context-banner.webp)
  - 가져올 점: 배너를 두 줄로만 씁니다. 위는 회색 질문(14), 아래는 파란 할 일 문장(15 bold)입니다. 채팅 위 띠 문구와 에이전트가 먼저 거는 말에 그대로 씁니다. 예: "아직 2명이 투표하지 않았어요" / "다시 알리기".
  - 피할 점: 배너 안에 버튼, 닫기, 설명 문단을 더 넣지 않습니다. 할 일 문장 자체가 누르는 곳입니다.

**이 화면에 적용할 원칙**
- 대화 간격 리듬: 같은 화자의 연속 말 8, 화자가 바뀔 때 20, 카드 앞뒤 12.
- 말풍선은 카드에 없는 내용(왜 지금 이걸 보여 주는지)만 1~2문장 씁니다. "AI가 알아서", "최적의"는 쓰지 않습니다.
- 글라스는 헤더 버튼·이름표·입력창·하단 CTA 영역 네 곳만. 카드와 말풍선은 불투명합니다.
- 기다림은 무엇을 하는지 말합니다. 스피너만 쓸 때는 글을 달지 않습니다.

---

## 3. 조건 모으기 카드

대상: `src/cards/ConditionCards.tsx` (조건 입력, 저장된 조건, 조건 모음 현황)

- **피클 · 번호 선택 행** — [원본][ub-pickle] · [이미지](img/uibowl-condition-pickle-numbered-choices.webp)
  - 가져올 점: 선택지는 회색 숫자 원 18 + 이름의 번호 행으로 두고, 행 전체를 누르게 합니다. 마지막 행은 "다른 곳 (직접 알려 줄게요)" 같은 빠져나갈 길로 둡니다. 번호만 입력해도 답이 되게 합니다.
- **소모임 · 내 지역 설정** — [원본][as-somoim] · [이미지](img/korean-apps-condition-somoim-my-area.webp)
  - 가져올 점: 출발지를 아이콘(집/직장/관심 지역) + 회색 필드 3행 키-값으로 받습니다. "집과 회사 중 어디서 출발하세요?"를 그대로 이 형식으로 묻습니다.
- **당근 · 검색 필터 사용성 개선** — [원본][dg-nx03]
  - 가져올 점: 칩을 누르면 바텀시트가 열리고, 고른 값이 칩 글자에 그대로 보입니다("가격 ▾" → "1만~2만원"). 이렇게 바꾼 뒤 필터 사용이 16% 늘었습니다. 가격은 직접 입력보다 구간 버튼을 씁니다(+11%). 고른 칩만 `#E8F1FF` 바탕으로 두고, 되돌리기 쉬우니 확인 단계 없이 바로 반영합니다.
- **뱅크샐러드 · 샐러드게임 팀원 상태 줄** — [원본][bs-salad2] · [이미지](img/banksalad-vote-saladgame-member-status-row.webp)
  - 가져올 점: "3명 중 2명이 조건을 보냈어요" 문장 대신 나(맨 앞, 세로선으로 분리) · 민지 · 서연 아바타를 한 줄로 두고 아래에 상태 알약("● 보냄" / "● 고르는 중")을 답니다. 아직 안 들어온 사람은 빈 자리로 보입니다. 이 줄은 늘 같은 자리에 둡니다.
  - 피할 점: 일러스트 배경과 3D 동전 같은 장식은 가져오지 않습니다.
- **토스 · 입력을 줄이는 4가지 방법** — [원본][tt-min-input]
  - 가져올 점: 질문 하나에 화면 하나, 단일 선택은 고르는 즉시 넘어가고 "다음" 버튼을 없앱니다. 저장된 조건을 미리 채워 "처음에 정리한 조건이에요. 그대로 보낼까요?"로 묻습니다(미제출 40%→5%).
- **당근 · 디자인 시스템 팀 글** — [원본][dg-ds02] / **당근 · 당근스러운 화면 글** — [원본][dg-ds01]
  - 가져올 점: 저장된 조건 고치기처럼 짧게 바꾸고 원래 흐름으로 돌아오는 일은 바텀시트가 맞습니다. 설명이 길어지면 시트에 넣지 않습니다. "조용한 곳"처럼 모호하면 거절하지 말고 2지선다 칩으로 되묻습니다("대화하기 편한 정도면 될까요, 룸이 있어야 할까요?").

**이 화면에 적용할 원칙**
- 공개 범위를 칩마다 보이게 합니다("나만 봐요" / "모두에게 보여요"). 예산처럼 민감한 질문은 뒤로 보냅니다.
- 남은 사람을 주어로 씁니다. "서연 님만 남았어요" + [서연 님에게 알리기]. 재촉 문구는 상대를 탓하지 않게("재원 님이 조건을 기다리고 있어요").
- 같은 성격의 카드(내가 보낸 조건, 조건 모음, 임시 추천 띠)는 한 카드로 합칩니다.
- 칩 높이는 하나(32~36)로 맞추고, 선택은 진한 채움이나 `#E8F1FF` 바탕 중 하나로 통일합니다.

---

## 4. 지역 카드 (사당 vs 강남, 지도)

대상: 지역 제안 카드(D02), `RecommendCards.tsx`의 지역 부분, 사람별 이동

- **카카오 T · 목적지 시트의 수단 비교** — [원본][as-kakaot] · [이미지](img/korean-apps-region-kakaot-three-way-compare.webp)
  - 가져올 점: 가로 3칸 비교 카드(이동 시간 · 비용)를 씁니다. 가장 공평한 칸에만 파랑 1px 테두리, 금액이나 분만 파랑 굵게 둡니다. 메타 1줄("영업중 · 거리")은 회색 13.
- **헤이딜러 · 두 선택지 나란히** — [wwit][wwit] · [이미지](img/wwit-region-heydealer-side-by-side.webp)
  - 가져올 점: 사당과 강남을 같은 크기 카드 두 장으로 나란히 둡니다. 폭은 (화면 − 16×2 − 8)/2, 반경 16, 선택 전 1px `#E5E7EB`, 선택 시 1.5px `#006CFF` + `#E8F1FF`. 카드 안은 지역명 20 bold + "평균 32분", "가장 먼 사람 48분" 두 줄만. 아래 "이런 분께 맞아요" 한 줄 이유 2~3개, CTA는 "강남으로 정하기" 하나.
  - 피할 점: 차량 일러스트처럼 큰 그림은 넣지 않습니다.
- **티맵 · 경로 주변 검색의 증분 표기** — [원본][as-tmap] · [이미지](img/korean-apps-region-tmap-detour-delta.webp)
  - 가져올 점: 기준 대비 차이를 말로 씁니다. "경유 시 4분 추가"처럼 "강남은 사당보다 평균 6분 더 걸려요".
- **뱅크샐러드 · 홈의 변동 금액** — [원본][bs-home1] · [이미지](img/banksalad-region-home-delta-amount.webp)
  - 가져올 점: 첫 줄에 비교 기준 + 굵은 숫자 + 방향을 씁니다("강남보다 가장 먼 분이 **12분** 덜 걸려요"), 아래에 절대값("세 분 모두 35분 안에 와요")을 회색 보조로 둡니다. 작은 회색 라벨 위, 굵은 값 아래 순서입니다.
  - 피할 점: 빨강/파랑 증감 색은 좋고 나쁨으로 읽히므로 쓰지 않습니다. 방향 기호와 굵기만 씁니다.
- **피클 · 길 안내 카드** — [원본][ub-recommend] · [이미지](img/uibowl-region-pickle-route-label-value.webp)
  - 가져올 점: "사람별 이동 보기"를 펼치지 않아도 보이는 라벨/값 3줄로 씁니다. 라벨 "민지 · 강남역에서"(12 보조색), 값 "2호선 12분, 환승 없음"(14~15). 맨 위나 아래에 "19:20 기준 · 네이버 지도" 한 줄을 둡니다. 핀은 출발과 도착 두 종류만.
  - 같이 볼 글([당근 거래 희망 장소][dg-ds08]): 지도 썸네일과 "000m 근처" 같은 거리 문장을 함께 보여 주자 장소 클릭이 약 40% 늘었습니다. 핀만으로는 비교가 어려우니 지도 아래에 사람별 이동 시간 목록을 나란히 둡니다.
- **Apple HIG · Color, Materials** — [Color][hig-color] · [Materials][hig-materials]
  - 가져올 점: 지도는 카드 윗변까지 꽉 채우고(위 모서리 16은 카드와 공유), 둥근 상자 안의 둥근 상자를 없앱니다. 지도 위 이름표만 clear 글라스(흰 28%, blur 8px, 글자 12 bold `#111`). 도착 지역은 색 대신 검정 채움 + 흰 글자로 구분합니다.

**이 화면에 적용할 원칙**
- 카드의 주인공 숫자를 하나 정합니다(예: "최대 32분"). 나머지는 14 보조색 한 줄로 내립니다.
- 사람 단위로 씁니다: 가능("모두 40분 안에 와요"), 선호("민지 님이 원한 곳이에요"), 양보("서연 님이 10분 더 와요"). 근거: [토스 challenge2026][tt-challenge2026].
- 숫자에는 기준 시각과 출처를 한 줄로 붙입니다.
- 계산이 실패하면 그 줄만 "이동 시간을 계산하지 못했어요 · 다시 계산"으로 바꾸고 카드의 나머지는 그대로 둡니다.

---

## 5. 후보 목록과 비교

대상: `RecommendCards.tsx`, `CandidateCard.tsx`, 추천 근거 시트, 후보 빼기·다시 찾기

- **배달의민족 · 가게 목록 행** — [원본][as-baemin] · [이미지](img/korean-apps-candidate-baemin-list-rows.webp)
  - 가져올 점: 목록 행 밀도의 기준입니다. 왼쪽 썸네일 + 오른쪽 4줄(태그 → 이름 굵게 → 평점·조건 → 시간). 우리 후보는 "한식 · 교대역 도보 4분 · 1인 2~3만원"을 한 줄 메타(13 회색)로 묶고 이름과 6px 간격을 둡니다. 강조색은 한 줄에 한 곳만.
  - 피할 점: 할인 배지, 배달팁 배지처럼 배지를 여러 개 겹치지 않습니다. 상태 배지는 하나까지.
- **토스 · 새 홈의 목록 줄** — [원본][tf-new-home] · [이미지](img/tossfeed-candidate-newhome-label-value-rows.webp)
  - 가져올 점: 원형 아이콘 44 + 위 회색 라벨(13) + 아래 굵은 값(17 bold) 두 줄입니다. 2·3순위 후보 압축 행과 친구 줄(`PersonRow`)을 이 구조로 맞춥니다. 예: 라벨 "교대역 · 한식", 값 "평균 22분". 숫자는 굵게(700), 단위는 한 단계 가볍게(500) 씁니다.
  - 피할 점: 회색 바탕 위 흰 카드를 겹겹이 쌓지 않습니다. 우리 채팅은 흰 바탕이므로 묶음은 카드 하나 또는 구분선으로만 나눕니다.
- **피클 · 비교 답 카드** — [원본][ub-compare] · [이미지](img/uibowl-candidate-pickle-compare-table.webp)
  - 가져올 점: 비교가 필요할 때 제목 15/700 + 메타 11("12월 15일 · 네이버 평점 · 4명 이동 시간 기준"), 테두리 없는 2열 표(라벨/값), 섹션은 캡션 11로만 나눕니다.
- **Foursquare · 지도와 목록의 번호** — [원본][pt-5666] · [이미지](img/pttrns-candidate-foursquare-numbered-pins.webp)
  - 가져올 점: 후보 카드 번호 = 지도 핀 번호, 고른 것만 색을 바꿉니다. 비교 화면에서 효과가 가장 큰 장치입니다.
  - 피할 점: 근거 없는 점수 배지(9.4)와 2016년식 파란 헤더는 가져오지 않습니다. 우리 숫자는 이동 시간처럼 계산 근거가 분명한 것만 씁니다.
- **토스 · 하나만 추천하기** — [원본][tt-recommend-one]
  - 가져올 점: 1위 하나를 보여 준 화면의 전환이 높았습니다. 우리는 셋이 투표하므로 "1+2" 구조를 씁니다. 1순위는 사진·이유·이동 시간을 모두, 2·3순위는 사진 56(r8) 압축 행으로. 1순위 표시는 배지 대신 "가장 잘 맞아요" 글로 씁니다.
  - 같이 볼 글([토스피드 PO 노하우][tf-po-knowhow]): 상세 정보를 접어 둔 "더보기"를 지우자 전환이 9%p 넘게 올랐습니다. 추천 근거처럼 고를 때 쓰는 정보는 접지 말고 짧게 펼쳐 둡니다. 1순위 카드의 근거 한 문장은 항상 보이게 둡니다.
- **당근 · RAG 검색, LLM 활용** — [RAG][dg-ai07] · [LLM][dg-ai01]
  - 가져올 점: 근거는 40자 이내 한 문장("세 분 모두 25분 안이고, 주차할 수 있어요"). "AI 추천" 배지는 달지 않습니다.

**이 화면에 적용할 원칙**
- 파랑은 "고름/누를 수 있음"에만 씁니다. 순위 표시는 사진 위 검정 원 20 + 흰 숫자로 바꿉니다.
- 조건 일치는 칩 대신 "조건 4/4"(12) 또는 빠진 것을 글로("조건 3/4 · 주차 없음"). 일치 표시는 버튼처럼 보이지 않게 테두리 없는 글 + 아이콘.
- 카드 버튼은 하나로 줄입니다. 카드 전체를 누르면 상세, 근거는 텍스트 버튼 "왜 추천했나요?"(14 medium, 터치 높이 36).
- 근거 시트는 결론 한 문장("요청과 다른 점이 1개 있어요")으로 시작하고, 시트 바탕 흰색 위 구분선 목록. "이 후보 빼기"는 주 버튼 옆이 아니라 목록 끝 빨간 텍스트 행.
- 빼기는 되돌릴 수 있으니 확인 없이 바로 빼고 "되돌리기" 스낵바를 띄웁니다. 다시 찾기 전에는 "무엇이 아쉬웠나요?" 칩(거리, 가격, 분위기, 메뉴)으로 한 번 좁힙니다.

---

## 6. 장소 상세

대상: `PlaceSheet.tsx`, `PlaceDetailScreen.tsx`

- **토스 스팟 · 가게 시트와 글라스 액션바** — [원본][as-tossspot] · [이미지](img/korean-apps-place-tossspot-sheet-glass-actionbar.webp)
  - 가져올 점: 지도 위 시트에서 이름 + "영업 중 · 거리 · 분류" 한 줄, 가로 사진 줄, 그 아래 목록. 하단 행동 묶음(길찾기·저장·공유)은 떠 있는 글라스 바로 둡니다. 우리 상세의 "예약하기"는 이 바 위의 불투명 파란 버튼으로 둡니다.
- **캐치테이블 · 가게 상세 편의 정보** — [원본][as-catchtable] · [이미지](img/korean-apps-place-catchtable-detail-amenities.webp)
  - 가져올 점: 아이콘 정보 줄(가격대, 영업시간)을 20 선 아이콘 + 14 글로 같은 열에 맞추고, 편의 아이콘 4개(주차, 콜키지 등)는 아이콘 위 · 라벨 아래로 한 줄에 둡니다. 하단 고정 CTA 왼쪽에 저장 수.
  - 피할 점: 주황 브랜드 색 버튼과 시간 칩 색을 그대로 쓰지 않습니다.
- **뭄뭄 · 사람별 한마디** — [wwit][wwit] · [이미지](img/wwit-place-mmm-people-reasons.webp)
  - 가져올 점: "원픽으로 선정한 사람들의 한마디"처럼 사람 아바타 + 한 줄로 근거를 보여 줍니다. 우리는 "민준 님 — 걸어서 5분이에요" 형식. 메타 줄 옆 "길찾기"는 밑줄 텍스트 링크로 위계를 낮춥니다.
- **당근 · 매너온도 글로벌, 거래 희망 장소** — [매너온도][dg-pr08] · [장소][dg-ds08]
  - 가져올 점: 숫자 지표보다 사람의 후기를 위로 올렸습니다. 상세 맨 위에 "우리에게 맞는 이유" 한 줄과 사람별 이동 시간을, 영업시간·메뉴 같은 일반 정보는 그 아래로 둡니다. 영업시간과 가격은 출처와 함께 씁니다.

**이 화면에 적용할 원칙**
- 가장 중요한 숫자를 가장 크게(토스 [bad-reference-uses][tt-bad-ref]에서 지도 사용 39~46% 증가).
- 상세는 가능하면 시트로 열어 채팅 맥락을 끊지 않습니다. 시트가 길면 위아래 흐림으로 더 있다는 것을 알립니다.
- 데이터가 없으면 사실대로 씁니다. "메뉴 정보를 준비하고 있어요" 대신 "가게가 올린 메뉴가 없어요".

---

## 7. 투표

대상: `src/cards/VoteCards.tsx`, 투표 진행, 결과, 동점

- **픽해 · 투표 결과** — [원본][as-pickhae] · [이미지](img/korean-apps-vote-pickhae-result-bars.webp)
  - 가져올 점: 우리 결과 화면에 가장 가까운 레퍼런스입니다. 맨 위 한 장에 "다 같이 고른 곳 / 장소 이름 / 3명 중 3명이 골랐어요" + [이곳으로 정하기], 아래 후보별 행에 n/3과 누적 막대.
  - 피할 점: 어두운 히어로 카드와 연두색 브랜드 색은 우리 톤과 맞지 않습니다. 흰 면 + 굵은 이름으로 옮깁니다.
- **모행 · 후보가 뽑혔어요 → 물어보기** — [원본][as-mohaeng] · [이미지](img/korean-apps-vote-mohaeng-picked-ask.webp)
  - 가져올 점: 투표를 열 때 근거 한 줄("내 일정을 기준으로 추천한 시간이에요")과 마감 안내("내일 오후 9시에 응답이 마감돼요"), CTA에 대상 인원("6명에게 물어보기")을 씁니다.
  - 같이 볼 글([당근 거래 후기 실험][dg-pr01]): 별도 화면보다 기존 대화 안 시스템 메시지로 요청하고 서로 주고받게 하자 참여가 올랐습니다. 투표 요청은 대화 흐름 안 카드로 둡니다.
- **문토 · 진행 현황 카드** — [원본][as-munto] · [이미지](img/korean-apps-vote-munto-progress.webp)
  - 가져올 점: "3명 중 **2명** 투표했어요"처럼 문장 속 숫자만 강조색, 아래 얇은 진행 막대. 막대는 칸 3개(높이 4, 간격 4, 완료 `#111`, 대기 `#E5E7EB`)로 끝이 보이게 합니다.
- **네이버페이 · 계좌 선택 시트** — [wwit][wwit] · [이미지](img/wwit-vote-npay-select-rows.webp)
  - 가져올 점: 선택 행은 오른쪽 체크(24) + 행 전체 틴트, 고를 수 없는 행은 흐리게 + 이유 태그. 예약이 안 되는 후보 표시에 씁니다.
- **뭄뭄 · 검은 알약 토스트** — [wwit][wwit] · [이미지](img/wwit-vote-mmm-toast.webp)
  - 가져올 점: 친구가 투표하면 상단에 검은 알약 토스트(높이 약 44, 반경 22, 흰 글자 14)를 2초 띄웁니다. "서연 님이 투표했어요". 지금 FriendReplyToast를 이 모양으로 맞춥니다.
- **뱅크샐러드 · 샐러드게임 상태 줄** — [원본][bs-salad2] · [이미지](img/banksalad-vote-saladgame-member-status-row.webp)
  - 가져올 점: 조건 모으기와 같은 아바타 줄을 재사용하고 알약만 "투표함" / "고르는 중"으로 바꿉니다. 체크 배지는 아바타와 배경색 틈(cut-out)을 늘 같은 두께로 둡니다([아이콘 2편][bs-icon2]).

**이 화면에 적용할 원칙**
- 후보마다 "투표하기" 버튼을 두지 않습니다. 카드 전체를 눌러 고르고(오른쪽 원형 체크 22), 강조 버튼은 하단 "2곳에 투표하기" 하나.
- 질문은 한 줄로 단일/복수를 말합니다: "가고 싶은 곳을 모두 골라 주세요".
- 결과는 막대 하나씩, 1등만 강조색. 동점은 실패가 아니라 다음 행동: "두 곳이 2표로 같아요. 한 번 더 골라 주세요."
- 기다리는 사람은 이름으로: "서연 님이 고르는 중이에요". "대기 중"은 쓰지 않습니다.

---

## 8. 예약, 확정, 출발 알림

대상: `src/cards/BookingCards.tsx`, `ReservedScreen.tsx`, 출발 알림

- **캐치테이블 · 날짜·인원·시간 시트** — [원본][as-catchtable] · [이미지](img/korean-apps-booking-catchtable-date-party-time.webp)
  - 가져올 점: 월 달력 → 인원 원형 칩 → 시간 가로 칩 순서, 하단 "취소"(보조) + "적용하기"(주, 넓게) 버튼 쌍. 시간 칩은 오전/오후 소제목 + 3열 그리드(높이 44, 간격 8, 지난 시간은 흐리게)로도 씁니다.
  - 피할 점: 주황 채움 색은 우리 파랑으로 바꿉니다.
- **뱅크샐러드 약관 시트(wwit 수집)** — [wwit][wwit] · [이미지](img/wwit-booking-banksalad-consent-rows.webp)
  - 가져올 점: "전체 동의" 한 행 + [필수] 하위 행(체크 원 + 글 + 오른쪽 "보기"). 전체 체크 전에는 CTA를 비활성으로 둡니다. 버튼 문구는 "동의하고 예약 신청하기".
- **헤이딜러 · 진행 상황 타임라인** — [wwit][wwit] · [이미지](img/wwit-booking-heydealer-status-timeline.webp)
  - 가져올 점: 신청 → 가게 확인 → 확정 세 점을 세로선으로 잇고 지금 단계만 진하게, 단계마다 한 줄 설명. "확정 대기" 칩은 "사장님 확인 중"처럼 누구를 기다리는지 씁니다.
  - 피할 점: 화면 위 파란 큰 헤더 영역은 가져오지 않습니다.
- **모행 · 약속 티켓** — [원본][as-mohaeng] · [이미지](img/korean-apps-booking-mohaeng-ticket.webp)
  - 가져올 점: 확정 내용을 날짜·장소(크게)·주소·시간·참여 키-값으로 묶고, 하단에 [카톡으로 공유](주) + [캘린더에 추가](보조).
  - 피할 점: 민트 테두리, 도장, 바코드 같은 장식은 가져오지 않습니다.
- **토스 · 완료 화면** — [원본][as-toss] · [이미지](img/korean-apps-booking-toss-success.webp)
  - 가져올 점: 아이콘 하나 + 결과 제목 + 회색 한 줄, 여백 크게. "다음에 일어날 일" 한 줄을 붙입니다("사장님이 확인하면 바로 알려 드릴게요.").
  - 같이 볼 글([토스피드 디자이너 인터뷰][tf-designer] · [토스피드 모션][tf-motion]): 완료 화면은 받는 쪽 + 한 줄 결과("자매수산에 예약했어요") + 라벨-값 행 2~3개 + 버튼 하나입니다. 한 화면에 고를 것이 하나뿐이어야 명쾌하다는 것이 개편 기준이었습니다. 기다리는 동안 움직이던 요소가 체크로 바뀌며 끝나는 방식은 예약 확정 순간에 씁니다. 폭죽 같은 축하 모션은 확정 한 곳에서 짧게만 쓰고, 출발 알림과 설문 완료에는 쓰지 않습니다.
- **Events from Facebook · 이벤트 상세 정보 행** — [원본][pt-fbevents] · [이미지](img/pttrns-booking-fb-event-detail-rows.webp)
  - 가져올 점: 제목 왼쪽 날짜 블록(월 11 굵게 + 일 26), 아래 아이콘 행 3개(일시 / 장소+주소 / 예약 상태). 행마다 첫 줄은 사실, 둘째 줄은 맥락("이번 주 금요일 · 4명"). 아이콘 열 폭 24 고정, 글자와 간격 12.

**이 화면에 적용할 원칙**
- 요약은 회색 상자 대신 2열 목록(라벨 14 보조색 너비 56 / 값 14 medium `#111`, 행 간격 8). 라벨이 말하는 아이콘은 뺍니다.
- 동의는 한 번: 버튼 바로 위 12 한 줄 + "자세히" 링크 하나. 시트 위에 시트를 띄우지 않습니다.
- 완료 화면은 막다른 길이 되지 않게 다음 행동 2개("출발 알림 받기", "채팅으로 돌아가기")를 둡니다([토스 deadend][tt-deadend]). 출발 알림이 완료 화면의 주인공입니다.
- 출발 알림 문구는 답으로 씁니다: "오후 6:20에 출발하면 돼요". 알린 사람은 이름으로: "민지, 서연 님에게도 알렸어요".
- 네이버 예약이 안 되는 가게는 후보 카드 단계부터 "전화 예약"을 표시해 투표 뒤에 막히지 않게 합니다.

---

## 9. 초대와 친구

대상: `src/cards/InviteCards.tsx`, `FriendCards.tsx`

- **모행 · 친구 초대 코드** — [원본][as-mohaeng] · [이미지](img/korean-apps-invite-mohaeng-code.webp)
  - 가져올 점: 헤드라인 + 보조 한 줄("이 코드나 링크를 친구에게 보내 주세요"), 코드는 자간 넓은 큰 글자, 복사하면 버튼 자리에서 "복사했어요"로 바뀝니다.
  - 피할 점: 어두운 카드와 민트 안내 상자는 쓰지 않습니다.
- **픽해 · 카톡 링크 미리보기** — [원본][as-pickhae] · [이미지](img/korean-apps-invite-pickhae-link-preview.webp)
  - 가져올 점: 단톡방에 보이는 공유 카드(OG) 문구: 질문형 제목 + "[모임 이름] 장소 정하기 / 후보 3곳 · 탭 한 번이면 끝". 우리 초대 링크 공유 이미지에 그대로 씁니다.
- **토스 · 버튼 하나 실험, 라이팅 원칙** — [실험][tt-45391] · [라이팅][tt-8writing] · [이미지](img/toss-tech-common-writing-predictable-hint.webp)
  - 가져올 점: 버튼을 하나에서 둘로 늘리자 전환율이 3% 넘게 떨어졌습니다. 주 버튼은 "수락하고 조건 고르기" 하나, 거절은 글자 버튼. 버튼 위에 "수락하면 공개한 조건만 민지 님에게 보여요" 한 줄.
- **당근 · 모두를 위한 알림 경험** — [원본][dg-nx01]
  - 가져올 점: 알림은 받는 사람 이름 + 행동 하나, 제목과 본문이 짝을 이룹니다("지민 님, 조건 1개만 골라 주세요"). 덜 보낼수록 장기 지표가 좋아졌으므로 재알림은 1회, 진행자가 누를 때만.

**이 화면에 적용할 원칙**
- 수락 성공은 토스트보다 목록 안 상태 변화("대기 → 참여")로 보여 줍니다.
- 카카오톡 인앱 브라우저에서 꼭 확인합니다. 링크로 들어온 사람에게 앱 설치를 요구하지 않습니다.
- 버튼은 누른 뒤를 예고합니다("수락하기" → "수락하고 조건 고르기").

---

## 10. 중간 설문(리커트)과 사후 설문

대상: `src/survey/*`, `SurveyScreen.tsx`, 대화 위 하단 패널

- **HowWeFeel · 한 화면 한 질문** — [원본][pt-howwefeel] · [이미지](img/pttrns-survey-howwefeel-one-question.webp)
  - 가져올 점: 질문 하나를 크게, 탭 영역이 큰 선택지, 뒤로 화살표 옆 얇은 진행 막대 하나. "언제든 바꿀 수 있어요" 같은 안심 보조줄, 맨 아래 "건너뛰기" 텍스트. 완료 화면은 "답해 주셔서 고마워요. 장소 추천 순서를 고치는 데 쓸게요."처럼 고마움 + 답의 쓰임.
- **필라이즈 · 선택 문항** — [wwit][wwit] · [이미지](img/wwit-survey-pillyze-option-rows.webp)
  - 가져올 점: 오른쪽 위 "3/10", 2줄 질문 + 왜 묻는지 한 줄(14 회색), 큰 옵션 행(약 64~80, 선택 시 틴트 + 체크).
  - 피할 점: 보라색 CTA와 그림자 있는 옵션 카드는 가져오지 않습니다.
- **플랜핏 · 엄지 닿는 곳의 답** — [wwit][wwit] · [이미지](img/wwit-survey-planfit-thumb-answers.webp)
  - 가져올 점: 질문은 위, 답 버튼은 화면 아래에 붙입니다. 고르면 0.25~0.3초 뒤 다음 문항으로 넘어가 탭 수를 줄입니다(마지막 문항만 "완료").
- **Apple HIG · Sheets, Progress indicators** — [Sheets][hig-sheets] · [Progress][hig-progress]
  - 가져올 점: 접힌 설문 패널을 입력창과 같은 글라스 알약(높이 52)으로 두고 "설문 1/3 · 이 화면이 이해됐나요?" 한 줄. 펼치면 화면 절반, 뒤 어둡게 35%. 진행은 끝을 알 수 있는 막대로.
- **당근 · 당근스러운 화면 글** — [원본][dg-ds01]
  - 가져올 점: 평가 입력은 슬라이더보다 탭이 직관적이고 오탭이 적습니다. 5점 척도 칸은 최소 44px, 엄지 영역에 둡니다.

**이 화면에 적용할 원칙**
- 리커트 UI는 하나로 통일합니다: 같은 크기 버튼 5개(높이 48, 간격 8, 반경 12, 바탕 `#F5F6F8`, 테두리 없음), 고르면 파란 채움 + 흰 숫자, 양끝 문구는 버튼 아래 12 보조색.
- 헤더는 "설문 1/3"(보조색), 질문이 주인공입니다. "온보딩 설문" 같은 섹션 이름은 참여자에게 보이지 않게 합니다.
- 사후 설문을 팝업으로 열지 않습니다(필라이즈 만족도 팝업은 반례). 시작 화면에 "2쪽, 1분 정도 걸려요"를 씁니다.
- 척도 버튼은 `role=radio` + 문항 이름으로, 패널 접기 버튼은 `aria-expanded`로 표시합니다([뱅크샐러드 접근성 글][bs-a11y]).

---

## 11. 네이버 서비스 연결

대상: `src/components/connect/ServiceAccordion.tsx`, 연결 화면(A03, A04)

- **카카오페이 · 한 번에 연결** — [wwit][wwit] · [이미지](img/wwit-connect-kakaopay-connect-all.webp)
  - 가져올 점: 큰 CTA "모두 연결하기", 그 아래 밑줄 텍스트 "골라서 연결하기", 맨 아래 "연결 없이 계속하기". 세 갈래가 위계로 구분됩니다.
  - 피할 점: 노란 브랜드 버튼 색은 가져오지 않습니다.
- **카카오페이 · 서비스 고르기** — [wwit][wwit] · [이미지](img/wwit-connect-kakaopay-pick-services.webp)
  - 가져올 점: 상단 오른쪽 "전체 선택", 아무것도 고르지 않으면 떠 있는 CTA를 비활성으로 둡니다.
  - 같이 볼 글([HIG Layout][hig-layout]): 서비스 목록은 iOS 설정식 inset 목록(바탕 `#F5F6F8` 위 흰 그룹, r16, 행 60, 아이콘 32 r8, 이름 16 medium + 13 설명, 오른쪽 토글). 구분선은 아이콘 오른쪽부터. 펼침 안은 색 상자 3개 대신 "가져와요" / "가져오지 않아요" 두 소제목 아래 들여쓴 목록.
- **삼쩜삼 · 계산 중 화면** — [wwit][wwit] · [이미지](img/wwit-connect-3o3-progress-wait.webp)
  - 가져올 점: 기다리는 화면에 무엇을·얼마나·나가면 어떻게 되는지를 씁니다. 왼쪽 정렬 24 bold "재원 님의 네이버 기록을 확인하고 있어요", 회색 "지금 나가면 가져오던 기록이 사라져요", 진행 "6개 중 4개 확인했어요"(숫자만 강조색).
- **페이히어 · 마지막 동의 시트** — [원본][ub-payhere-consent] · [이미지](img/uibowl-connect-payhere-consent-sheet.webp)
  - 가져올 점: 가치 → 방법 → 동의 순서로 두고, 동의는 맨 끝 바텀시트 한 장. "(필수) ..." 행 + 오른쪽 >, 버튼은 "동의하고 연결하기"처럼 동의와 행동을 한 문구로.
  - 같이 볼 글([토스피드 안심 문구][tf-understand]): 인터뷰에서 공통 오해를 찾은 날 바로 안심 문구("신용정보에 영향을 미치지 않으니 안심하세요")로 고쳤습니다. 연결 버튼 바로 위에 걱정을 푸는 한 줄을 둡니다. 예: "예약 내역만 가져오고, 비밀번호는 저장하지 않아요".
- **Things 3 · 흐름 안의 연결 요청** — [원본][pt-things3] · [이미지](img/pttrns-connect-things3-inline-ask.webp)
  - 가져올 점: 별도 화면 대신 흐름 안 회색 인라인 상자(배경 `#F7F8FA`, r16, 안쪽 16): 제목 + 이유 한 줄 + "연결하기" / "나중에". 예약이 필요한 순간에만 "네이버 예약도 여기서 할까요?"로 묻습니다.
- **뱅크샐러드 · 샐러드게임 퀘스트** — [원본][bs-salad2] / **토스 · 가치 먼저** — [원본][tt-value-first]
  - 가져올 점: 서비스가 "가져왔어요"로 바뀌는 순간 그 서비스가 찾은 한 줄을 바로 펼칩니다("최근 예약 3번, 모두 강남 · 1인 2~3만 원대 한식이었어요"). 완료 문구는 연결 수보다 얻은 것: "2개 서비스에서 조건 3개를 채웠어요".

**이 화면에 적용할 원칙**
- 네이버 로고는 원래 초록 N을 그대로 씁니다(브랜드 표기). 다른 초록은 "성공"에만 씁니다.
- "체험용 가상 연결이에요. 실제 네이버 기록은 가져오지 않아요." 같은 안심 문장을 한 줄 둡니다.
- 연결 버튼 아래 "나중에 할게요"는 텍스트 버튼(14 medium 보조색, 터치 높이 44).

---

## 12. 진행자 화면

대상: 진행자(host, `?user=admin`) 화면

- **모모 · 모임 대시보드** — [원본][as-momo] · [이미지](img/korean-apps-host-momo-dashboard.webp)
  - 가져올 점: "모임이 진행 중이에요" + D-day, 단계별 진척 막대 3줄(일정 확정 / 투표 1/3 / 체크 4/9). 우리 세션 진행 요약을 같은 모양으로 둡니다.
  - 피할 점: 세그먼트 탭 6개처럼 탭을 늘리지 않습니다.
- **토스 · 홈 그룹** — [wwit][wwit] · [이미지](img/wwit-host-toss-home-groups.webp)
  - 가져올 점: 회색 배경 위 흰 그룹, 그룹 제목 15/700 + 오른쪽 "18:40 기준", 큰 숫자 22/700("응답 12명"), 행 안 보조 행동은 작은 회색 버튼(28h, r8). 파란 버튼은 화면당 하나.
- **Apple HIG · Buttons** — [원본][hig-buttons]
  - 가져올 점: 파괴적 동작에는 주요 역할을 주지 않습니다. "결과 지우기"는 빨강, Enter는 "취소"에. 행별 "초기화"는 행 끝 "…" 메뉴 안으로.

**이 화면에 적용할 원칙**
- 맨 위에 "지금 손대야 할 것" 하나("지현 님 투표를 5분째 기다려요 · 다시 알리기"), 그 아래 사람 × 단계 표(칸에는 상태 문장).
- 통계 3개는 카드 없이 한 줄(숫자 28 bold + 라벨 13).
- "초기화 실패" 같은 명사형 대신 "초기화하지 못했어요. 다시 시도해 주세요."

---

## 공통 패턴

여러 화면에서 반복되는 부품입니다. 화면 절의 내용과 겹치면 이 절의 값을 기준으로 맞춥니다.

### 하단 CTA
- 꽉 찬 버튼은 화면당 하나, 높이 52, 반경 12, 좌우 16, 불투명 `#006CFF`. 근거: 당근은 주 버튼을 흰 배경 하단 플로팅으로 옮겼다가 클릭이 21.3% 떨어졌습니다([당근 PM 글][dg-pr04]).
- 결정 화면의 하단 바는 왼쪽 요약 + 오른쪽 동사 버튼("2곳 골랐어요 · 투표하기"). 이미지: [헤이딜러 스티키 바](img/wwit-state-heydealer-skeleton-sticky-bar.webp).
- 보조 행동은 버튼이 아니라 밑줄 텍스트나 텍스트 버튼으로 내립니다.
- 버튼 문구는 동사로 시작하고 12자 이내, 누른 뒤를 예고합니다. "확인", "다음"만 있는 버튼은 줄입니다. 이미지: [토스 라이팅 Predictable hint](img/toss-tech-common-writing-predictable-hint.webp). 토스는 라벨을 상태("내 대출 한도")에서 행동("새 대출 비교하기")으로 바꾸자 사용이 144% 늘었습니다([토스피드 사용자 중심 리서치][tf-usercentric]).

### 목록 행과 라벨/값
- 행 = 아이콘이나 썸네일 + 제목 16 굵게 + 메타 13~14 회색, 행 높이 56~72, 구분선 또는 간격만.
- 정보 카드의 기본 단위는 라벨(12 보조색) 위 값(14~15 `#111`) 쌍입니다. 지역 이동, 예약 요약, 근거 시트를 모두 이 형식으로 맞춥니다.
- 숫자에는 기준 시각과 출처를 한 줄로("19:20 기준 · 네이버 지도").

### 칩
- 높이 32~36 하나, 알약형. 선택 = 진한 채움(`#111`) 또는 `#E8F1FF` 바탕 중 하나로 통일, 비선택 = `#F2F3F5` 바탕.
- 칩 묶음 위에 13 회색 소제목. 칩 안 아이콘은 하나 이하.
- 정보를 담은 표시(일치 조건)와 누르는 칩은 모양을 다르게 합니다.

### 시트
- 한 번에 하나만 띄웁니다. 손잡이 36×5 `#D1D5DB`, 위 모서리 24, 왼쪽 위 닫기 원 32. 제목 20 bold는 손잡이 아래 8. 이미지: [HIG 시트](img/inspicado-common-hig-sheet-large-detent.webp).
- 근거 시트처럼 짧게 보는 것은 화면 절반(medium)으로 시작합니다.
- 시트 하나에는 질문 하나: 질문형 제목 → 도움말 한 줄 → 선택 영역 → 꽉 찬 CTA.

### 토스트와 스낵바
- 검은 알약(높이 44, 반경 22, 흰 14), 2~3초. 행동이 있으면 하나만("되돌리기").
- 토스트는 3~5초면 사라지므로 설명이 길면 시트나 대화 메시지로 씁니다.
- 오버레이(스낵바, 시트, 안내)가 겹치면 하나씩 순서대로 띄웁니다.

### 빈 상태, 로딩, 오류
- 빈 상태: 무엇이 없는지 + 다음 행동 하나. "아직 고른 후보가 없어요 / 조건을 하나 더 알려 주시면 다시 찾아볼게요." 일러스트는 없어도 됩니다.
- 로딩: 짧으면 실제 카드와 같은 크기의 스켈레톤(이미지: [헤이딜러 스켈레톤](img/wwit-state-heydealer-skeleton-sticky-bar.webp)), 길면 하는 일을 단계별로 쓰고 3초가 넘으면 문구를 바꿉니다. "불러오는 중", "로딩 중"처럼 막연한 말은 쓰지 않습니다.
- 오류: 상황 + 이유 + 해결 버튼 하나. 입력 오류는 필드 바로 아래 한 줄(빨강 12~13), 입력값은 유지합니다. 카드 하나가 실패하면 그 카드 안에서만 "불러오지 못했어요 · 다시 불러오기", 채팅 전체를 덮지 않습니다.
- 피할 것: 화면을 가리는 로딩 일러스트, 습니다체 안내, 행동 없는 빈 화면, "확인/취소"만 있는 빈 상태.

### 문구
- 빈 문장을 지웁니다. 제목을 반복하는 설명은 빼고 새 정보만 남깁니다. 이미지: [토스 Remove empty sentences](img/toss-tech-common-writing-remove-empty-sentences.webp).
- 같은 대상은 같은 이름으로 씁니다("예약 내역 보기"로 통일).
- 요약 한 줄은 40자 이내. "AI" 라벨을 붙이지 않습니다.
- 한 문장에는 한 메시지만 씁니다. 뜻 없는 단어를 걷어 내고, 토스트는 끝난 일을 짧게 씁니다("네이버를 연결했어요"). 근거: [토스피드 UX 라이팅 인터뷰][tf-uxwriter].
- 질문은 3초 안에 답할 수 있게 씁니다. 화면 하나에는 할 일 하나, 기다림은 줄이고 이유는 설명합니다. 근거: [토스 Product Principles][tf-principles]. 새 화면을 검토할 때 이 원칙 목록을 점검표로 씁니다.

### 아이콘
- 조작 아이콘(뒤로, 닫기, 펼치기)은 선 아이콘 한 벌, 굵기 하나(1.75), 크기 20(본문 옆)과 24(헤더)만.
- 값 옆에 붙는 아이콘은 조연입니다. 채운 아이콘 16~20 회색 한 색이거나 아예 뺍니다([뱅크샐러드 아이콘 1편][bs-icon1]).
- Tossface는 정해진 자리에만 씁니다("미리 알아둘 점", 첫 화면 제안, 빈 상태). 크기는 28 단독, 40 원 안 28, 64 세 가지. Tossface는 흰 바탕과 검정 바탕 모두에 맞는 한 팔레트로 그려져 있어 따로 색을 바꾸지 않습니다([토스피드 토스페이스 제작기][tf-tossface]).

### 색과 글자
- 파랑은 "누를 수 있음/고름"에만. 초록은 성공에만. 한 화면 강조색은 한 곳. 습관처럼 파랑을 넣지 않습니다([토스피드 에디토리얼 디자인][tf-editorial]).
- 숫자(분, 명, 원)는 700, 단위는 500으로 한 단계 가볍게, 표에서는 `tabular-nums`. 토스 서체는 숫자를 한글보다 조금 크고 굵게 그립니다([토스피드 TPS][tf-tps]).
- 글자 6단계: 26/34 bold(첫 화면·완료 제목), 20/28 bold(시트·전체 화면 제목), 16/22 bold(카드 제목), 16/24(본문), 14/20(정보 줄·칩), 12/16 medium(캡션). 행간은 1.25와 1.5 두 가지.
- 오버레이 어둡기는 35% 하나.

### 리퀴드 글라스
- 쓰는 곳: 헤더 버튼과 이름표, 입력창, 하단 CTA 영역, 지도 위 버튼과 이름표, 접힌 설문 바. 쓰지 않는 곳: 카드, 말풍선, 목록, 시트 본문, 폼 필드.
- 흰 바탕 위는 regular(흰 72%, blur 16, saturate 180), 지도·사진 위는 clear(흰 28%, blur 8). `prefers-reduced-transparency`에서는 불투명 흰색.
- 근거: [HIG Materials][hig-materials], 카카오톡·토스 스팟·당근·카카오맵의 떠 있는 탭바와 헤더. 자세한 값은 공유 폴더의 `foundation/liquid-glass.md`.

### 모션
- 이징은 bezier와 spring만, 한 대상에 모션 하나. 여러 요소는 배경 → 카드 → 버튼 순서로 시간차([토스 interaction][tt-interaction]).
- 투표 완료와 확정 순간에만 짧은 모션이나 햅틱. 첫 프레임에 실제 UI 윤곽을 먼저 보여 줍니다([당근 Lynx 글][dg-ds06]).

---

## 출처와 저작권

이 폴더의 이미지는 팀 안에서 화면을 참고하려고 모은 다른 회사의 화면입니다. 제품 화면, 마케팅 자료, 발표 자료의 소재로 쓰지 않습니다. 저장소가 공개되더라도 스크린샷을 커밋해도 된다고 팀이 정했지만, 쓰임은 내부 참고로 한정합니다. 원본 저작권은 각 앱과 회사에 있습니다.

| 이미지 접두어 | 원래 앱·회사 | 모은 곳 |
|---|---|---|
| `korean-apps-*` | 카카오톡, 카카오 T, 티맵, 배달의민족, 토스, 토스 스팟, 캐치테이블, 모행, 픽해, 문토, 소모임, 모모 | 각 앱의 App Store 대한민국 공식 스크린샷(앱 회사가 올린 화면). 앱별 주소는 아래 링크 목록 |
| `wwit-*` | 뤼튼, 헤이딜러, 뭄뭄, 네이버페이, 카카오페이, 삼쩜삼, 뱅크샐러드, 필라이즈, 플랜핏, 토스 | wwit.design (로그인 없이 열람) |
| `uibowl-*` | 피클, 페이히어 | 유아이볼 uibowl.io (무료 회원) |
| `pttrns-*` | Foursquare, Events from Facebook, Things 3, How We Feel | pttrns app.pttrns.com (로그인) |
| `banksalad-*` | 뱅크샐러드 | 뱅크샐러드 공식 블로그 글의 그림 |
| `tossfeed-*` | 토스 | 토스피드 "토스가 새로워졌어요" 글의 그림 |
| `toss-tech-*` | 토스 | 토스 기술 블로그 "토스의 8가지 라이팅 원칙들" 글의 그림 |
| `inspicado-*` | Apple | Apple Human Interface Guidelines Sheets 문서 그림 |

이미지별 원본:

| 이미지 | 원래 앱 | 모은 곳 / 원본 |
|---|---|---|
| uibowl-start-pickle-task-list | 피클 | [유아이볼][ub-pickle-trip] |
| wwit-start-wrtn-empty-chat | 뤼튼 | [wwit][wwit] |
| korean-apps-chat-kakaotalk-glass-header | 카카오톡 | [App Store][as-kakaotalk] |
| uibowl-chat-pickle-quoted-suggestion | 피클 | [유아이볼][ub-pickle-trip] |
| wwit-chat-wrtn-answer-as-body | 뤼튼 | [wwit][wwit] |
| wwit-chat-wrtn-generating | 뤼튼 | [wwit][wwit] |
| korean-apps-chat-kakaot-nudge-card | 카카오 T | [App Store][as-kakaot] |
| tossfeed-chat-newhome-context-banner | 토스 | [토스피드][tf-new-home] |
| uibowl-condition-pickle-numbered-choices | 피클 | [유아이볼][ub-pickle] |
| korean-apps-condition-somoim-my-area | 소모임 | [App Store][as-somoim] |
| korean-apps-region-kakaot-three-way-compare | 카카오 T | [App Store][as-kakaot] |
| wwit-region-heydealer-side-by-side | 헤이딜러 | [wwit][wwit] |
| korean-apps-region-tmap-detour-delta | 티맵 | [App Store][as-tmap] |
| banksalad-region-home-delta-amount | 뱅크샐러드 | [블로그 홈 1편][bs-home1] |
| uibowl-region-pickle-route-label-value | 피클 | [유아이볼][ub-recommend] |
| korean-apps-candidate-baemin-list-rows | 배달의민족 | [App Store][as-baemin] |
| tossfeed-candidate-newhome-label-value-rows | 토스 | [토스피드][tf-new-home] |
| uibowl-candidate-pickle-compare-table | 피클 | [유아이볼][ub-compare] |
| pttrns-candidate-foursquare-numbered-pins | Foursquare | [pttrns][pt-5666] |
| korean-apps-place-tossspot-sheet-glass-actionbar | 토스 스팟 | [App Store][as-tossspot] |
| korean-apps-place-catchtable-detail-amenities | 캐치테이블 | [App Store][as-catchtable] |
| wwit-place-mmm-people-reasons | 뭄뭄 | [wwit][wwit] |
| korean-apps-vote-pickhae-result-bars | 픽해 | [App Store][as-pickhae] |
| korean-apps-vote-mohaeng-picked-ask | 모행 | [App Store][as-mohaeng] |
| korean-apps-vote-munto-progress | 문토 | [App Store][as-munto] |
| wwit-vote-npay-select-rows | 네이버페이 | [wwit][wwit] |
| wwit-vote-mmm-toast | 뭄뭄 | [wwit][wwit] |
| banksalad-vote-saladgame-member-status-row | 뱅크샐러드 | [블로그 샐러드게임 2편][bs-salad2] |
| korean-apps-booking-catchtable-date-party-time | 캐치테이블 | [App Store][as-catchtable] |
| wwit-booking-banksalad-consent-rows | 뱅크샐러드 | [wwit][wwit] |
| wwit-booking-heydealer-status-timeline | 헤이딜러 | [wwit][wwit] |
| korean-apps-booking-mohaeng-ticket | 모행 | [App Store][as-mohaeng] |
| korean-apps-booking-toss-success | 토스 | [App Store][as-toss] |
| pttrns-booking-fb-event-detail-rows | Events from Facebook | [pttrns][pt-fbevents] |
| korean-apps-invite-mohaeng-code | 모행 | [App Store][as-mohaeng] |
| korean-apps-invite-pickhae-link-preview | 픽해 | [App Store][as-pickhae] |
| pttrns-survey-howwefeel-one-question | How We Feel | [pttrns][pt-howwefeel] (격자 화면에서 세 화면만 잘라냄) |
| wwit-survey-pillyze-option-rows | 필라이즈 | [wwit][wwit] |
| wwit-survey-planfit-thumb-answers | 플랜핏 | [wwit][wwit] |
| wwit-connect-kakaopay-connect-all | 카카오페이 | [wwit][wwit] |
| wwit-connect-kakaopay-pick-services | 카카오페이 | [wwit][wwit] |
| wwit-connect-3o3-progress-wait | 삼쩜삼 | [wwit][wwit] |
| uibowl-connect-payhere-consent-sheet | 페이히어 | [유아이볼][ub-payhere-consent] |
| pttrns-connect-things3-inline-ask | Things 3 | [pttrns][pt-things3] |
| korean-apps-host-momo-dashboard | 모모 | [App Store][as-momo] |
| wwit-host-toss-home-groups | 토스 | [wwit][wwit] |
| wwit-state-heydealer-skeleton-sticky-bar | 헤이딜러 | [wwit][wwit] |
| toss-tech-common-writing-predictable-hint | 토스 | [토스 기술 블로그][tt-8writing] |
| toss-tech-common-writing-remove-empty-sentences | 토스 | [토스 기술 블로그][tt-8writing] |
| inspicado-common-hig-sheet-large-detent | Apple | [HIG Sheets][hig-sheets] |

모든 이미지는 가로 최대 540px WebP(품질 약 70)로 줄였고 한 장에 120KB를 넘지 않습니다. 실제 사람 얼굴이 크게 나온 화면은 고르지 않았습니다.

---

## 새 조사 노트 합치는 법

1. **폴더 규칙**: 새 사이트 조사는 공유 폴더 `/mnt/project-files/design-research/<사이트>/`에 둡니다. 종합 노트는 `notes.md` 하나, 원본 캡처는 같은 폴더나 `shots/`, 글별 메모는 `posts/`나 `raw/`에 둡니다. 노트에는 조사일, 출처 주소, 읽은 방법, 읽지 못한 것을 적습니다.
2. **이미지 고르기**: 노트가 인용한 캡처를 실제로 열어 보고, 파일 이름과 내용이 맞는지 확인합니다(이번에 이름과 다른 화면이 들어 있는 파일이 두 개 있었습니다. [sites.md](sites.md)의 유아이볼 절 참고). 화면당 1~3장, 우리 흐름에 맞는 것만 고릅니다. 실제 사람 얼굴과 실명·연락처가 보이는 화면은 피합니다.
3. **이미지 변환과 이름**: `img/<사이트>-<화면>-<짧은-설명>.webp`, 소문자 영문과 하이픈만 씁니다. 화면 이름은 `start, chat, condition, region, candidate, place, vote, booking, invite, survey, connect, host, state, common` 중에서 고릅니다. 변환은 Python PIL로 가로 최대 540px, WebP 품질 약 70, 한 장 120KB 이하입니다. 격자 캡처는 필요한 화면만 잘라 냅니다.
   ```
   python3 -c "from PIL import Image; im=Image.open('in.png').convert('RGB'); im.thumbnail((540, 4000)); im.save('out.webp','WEBP',quality=70,method=6)"
   ```
4. **README에 더하기**: 해당 화면 절에 레퍼런스 한 줄을 더합니다(앱 · 화면 — 원본 링크 · 이미지, 가져올 점, 필요하면 피할 점). 원본 링크는 노트에 적힌 주소만 씁니다. 주소를 짐작해서 만들지 않습니다. 링크 정의는 문서 맨 아래 목록에 더합니다. 한 화면에 레퍼런스가 6개를 넘으면 약한 것을 빼거나, 글로만 본 근거는 관련 레퍼런스의 "같이 볼 글" 줄로 옮깁니다. 새 근거로 "이 화면에 적용할 원칙"이 바뀌면 원칙 줄도 고칩니다.
5. **출처 표 갱신**: "출처와 저작권"의 두 표에 새 이미지를 더합니다.
6. **sites.md 갱신**: 사이트 절을 하나 더합니다(잘 쓰이는 곳, 가장 강한 통찰 3~8개, 원본 노트 경로).
7. **"아직 합치지 않은 조사"에서 지웁니다.**

---

## 아직 합치지 않은 조사

- 카카오 기술 블로그, 우아한형제들 기술 블로그, 화해 블로그: 공유 폴더의 `kakao/notes.md`, `woowahan/notes.md`, `hwahae/notes.md`(그림은 각 `img/`)에 노트가 있고, 아직 이 문서에 합치지 않았습니다. 위 절차로 합칩니다.
- 합친 조사 9곳: 당근, inspicado(→ Apple HIG), 한국 앱, pttrns, 유아이볼, wwit, 뱅크샐러드, 토스 기술 블로그, 토스피드.
- 참고: `foundation/`(SEED, TDS, 아이콘, 리퀴드 글라스 기초 문서)과 `skills/`는 사이트 조사가 아니라 기준 문서라 이 목록에 넣지 않았습니다. 토큰 값을 정할 때 함께 봅니다.

<!-- 링크 목록 -->

[ub-pickle-trip]: https://uibowl.io/?imgId=cmxcrepf4010ejp079n8igwgm
[ub-compare]: https://uibowl.io/?detail=1&patterns=%EB%B9%84%EA%B5%90%ED%95%98%EA%B8%B0
[ub-recommend]: https://uibowl.io/?detail=1&patterns=%EC%B6%94%EC%B2%9C
[ub-pickle]: https://uibowl.io/name/%ED%94%BC%ED%81%B4
[ub-payhere-consent]: https://uibowl.io/?imgId=cmnfn8r8h0019l30469t10iol
[wwit]: https://wwit.design
[pt-5666]: https://app.pttrns.com/patterns/5666
[pt-fbevents]: https://app.pttrns.com/applications/events-from-facebook-find-things-to-do-near-you
[pt-howwefeel]: https://app.pttrns.com/applications/howwefeel
[pt-things3]: https://app.pttrns.com/applications/things-3
[hig-materials]: https://developer.apple.com/design/human-interface-guidelines/materials
[hig-color]: https://developer.apple.com/design/human-interface-guidelines/color
[hig-buttons]: https://developer.apple.com/design/human-interface-guidelines/buttons
[hig-layout]: https://developer.apple.com/design/human-interface-guidelines/layout
[hig-sheets]: https://developer.apple.com/design/human-interface-guidelines/sheets
[hig-progress]: https://developer.apple.com/design/human-interface-guidelines/progress-indicators
[as-toss]: https://apps.apple.com/kr/app/%ED%86%A0%EC%8A%A4/id839333328
[as-tossspot]: https://apps.apple.com/kr/app/%ED%86%A0%EC%8A%A4-%EC%8A%A4%ED%8C%9F/id6758377033
[as-catchtable]: https://apps.apple.com/kr/app/%EC%BA%90%EC%B9%98%ED%85%8C%EC%9D%B4%EB%B8%94/id1485193566
[as-baemin]: https://apps.apple.com/kr/app/%EB%B0%B0%EB%8B%AC%EC%9D%98%EB%AF%BC%EC%A1%B1-%EB%B0%B0%EB%8B%AC%ED%8C%81-%EB%AC%B4%EB%A3%8C-%EB%B0%B0%EB%AF%BC%ED%81%B4%EB%9F%BD/id378084485
[as-kakaotalk]: https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4%ED%86%A1-kakaotalk/id362057947
[as-kakaot]: https://apps.apple.com/kr/app/%EC%B9%B4%EC%B9%B4%EC%98%A4-t-%ED%83%9D%EC%8B%9C-%EC%84%B8%EC%B0%A8-%EC%A3%BC%EC%B0%A8-%EB%B0%94%EC%9D%B4%ED%81%AC-%ED%95%AD%EA%B3%B5-%ED%80%B5/id981110422
[as-tmap]: https://apps.apple.com/kr/app/%ED%8B%B0%EB%A7%B5-%EC%9E%A5%EC%86%8C%EC%B6%94%EC%B2%9C-%EC%A7%80%EB%8F%84-%EC%9A%B4%EC%A0%84%EC%A0%90%EC%88%98-%EB%8C%80%EC%A4%91%EA%B5%90%ED%86%B5-%EB%8C%80%EB%A6%AC/id431589174
[as-munto]: https://apps.apple.com/kr/app/%EB%AC%B8%ED%86%A0-%EC%86%8C%EB%AA%A8%EC%9E%84-%EC%B7%A8%EB%AF%B8-%EB%8F%99%ED%98%B8%ED%9A%8C-%EB%8F%99%EB%84%A4%EC%B9%9C%EA%B5%AC-%EC%9B%90%EB%8D%B0%EC%9D%B4%ED%81%B4%EB%9E%98%EC%8A%A4/id1535886772
[as-somoim]: https://apps.apple.com/kr/app/%EC%86%8C%EB%AA%A8%EC%9E%84-%EC%B7%A8%EB%AF%B8%EB%AA%A8%EC%9E%84-%EB%8F%99%ED%98%B8%ED%9A%8C-%EC%95%B1-%EC%9A%B0%EB%A6%AC%EB%8F%99%EB%84%A4-%EC%B7%A8%EB%AF%B8-%EB%AA%A8%EC%9E%84/id582910479
[as-mohaeng]: https://apps.apple.com/kr/app/%EB%AA%A8%ED%96%89-%EB%94%B8%EA%B9%8D-%ED%95%9C-%EB%B2%88-%EC%95%BD%EC%86%8D-%ED%99%95%EC%A0%95/id6786574672
[as-pickhae]: https://apps.apple.com/kr/app/%ED%94%BD%ED%95%B4-%EC%95%BD%EC%86%8D-%EB%82%A0%EC%A7%9C-%EC%A0%95%ED%95%98%EA%B8%B0/id6790119153
[as-momo]: https://apps.apple.com/kr/app/%EB%AA%A8%EB%AA%A8-%EB%AA%A8%EB%91%90%EA%B0%80-%ED%95%A8%EA%BB%98-%EB%A7%8C%EB%93%9C%EB%8A%94-%EB%AA%A8%EC%9E%84/id6765892445
[dg-ds01]: https://medium.com/daangn/%ED%94%84%EB%A1%AC%ED%94%84%ED%8A%B8-%ED%95%9C-%EC%A4%84%EB%A1%9C-%ED%99%94%EB%A9%B4%EC%9D%B4-%EB%82%98%EC%98%A4%EB%8A%94-%EC%8B%9C%EB%8C%80-%EB%8B%B9%EA%B7%BC%EC%8A%A4%EB%9F%AC%EC%9A%B4-%ED%99%94%EB%A9%B4%EC%9D%84-%EB%A7%8C%EB%93%9C%EB%8A%94-%EB%B2%95-0bc268f819c7
[dg-ds02]: https://medium.com/daangn/%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C-%ED%8C%80%EC%9D%80-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C%EB%A7%8C-%EC%9E%98-%EB%A7%8C%EB%93%A4%EB%A9%B4-%EB%90%A0%EA%B9%8C-4f6f2478a8db
[dg-ds06]: https://medium.com/daangn/%EC%9B%B9%EB%B7%B0-%EB%8B%A4%EC%9D%8C%EC%9D%98-%EB%A0%88%EC%9D%BC%EC%9D%84-%EA%B9%94%EB%8B%A4-%EB%8B%B9%EA%B7%BC%EC%9D%B4-lynx%EB%A5%BC-%EC%84%A0%ED%83%9D%ED%95%9C-%EC%9D%B4%EC%9C%A0-34dd50abbfb7
[dg-ds08]: https://medium.com/daangn/are-you-karrot-%ED%94%84%EB%A1%9C%EB%8D%95%ED%8A%B8-%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88%EC%9D%98-%EB%8B%B9%EA%B7%BC%EB%A7%88%EC%BC%93-%EA%B5%AD%EB%82%B4%EC%99%80-%EA%B8%80%EB%A1%9C%EB%B2%8C%EC%9D%98-%EA%B1%B0%EB%9E%98-%ED%9D%AC%EB%A7%9D-%EC%9E%A5%EC%86%8C-%EB%A7%8C%EB%93%A4%EA%B8%B0-b13cda9e421
[dg-ds09]: https://medium.com/daangn/%EC%A0%95%EB%8B%B5-%EC%97%86%EB%8A%94-ai-%EC%8B%9C%EB%8C%80-%EB%8B%B9%EA%B7%BC%EC%9D%B4-%EC%83%88%EB%A1%9C%EC%9A%B4-%EA%B2%BD%ED%97%98%EC%9D%84-%EB%A7%8C%EB%93%9C%EB%8A%94-%EB%B0%A9%EC%8B%9D-05668d4d9dff
[dg-nx01]: https://medium.com/daangn/%EB%AA%A8%EB%91%90%EB%A5%BC-%EC%9C%84%ED%95%9C-%EC%95%8C%EB%A6%BC-%EA%B2%BD%ED%97%98-%EB%A7%8C%EB%93%A4%EA%B8%B0-d2de99e089b7
[dg-nx03]: https://medium.com/daangn/%EC%A4%91%EA%B3%A0%EA%B1%B0%EB%9E%98-%EA%B2%80%EC%83%89-%ED%95%84%ED%84%B0-%EC%82%AC%EC%9A%A9%EC%84%B1-%EA%B0%9C%EC%84%A0%ED%95%98%EA%B8%B0-71c9e000cfa3
[dg-pr01]: https://medium.com/daangn/%EA%B1%B0%EB%9E%98-%ED%9B%84%EA%B8%B0-%EC%8B%A4%ED%97%98%EC%9D%84-%ED%86%B5%ED%95%B4-%EB%94%B0%EB%9C%BB%ED%95%9C-%EA%B1%B0%EB%9E%98-%EA%B2%BD%ED%97%98-%EB%A7%8C%EB%93%A4%EA%B8%B0-3d7ac18d8e3
[dg-pr04]: https://medium.com/daangn/%EC%A7%81%EA%B4%80%EB%A7%8C-%EB%AF%BF%EA%B3%A0-%EA%B9%8C%EB%B6%88%EC%97%88%EB%8B%A4%EA%B0%80-%EB%A7%9D%ED%95%9C-pm%EC%9D%98-%EC%82%AC%EC%97%B0-61946dc969eb
[dg-pr08]: https://medium.com/daangn/%EA%B8%80%EB%A1%9C%EB%B2%8C-%EC%9C%A0%EC%A0%80%EB%A5%BC-%EC%9C%84%ED%95%9C-%EB%A7%A4%EB%84%88%EC%98%A8%EB%8F%84-%EB%A7%8C%EB%93%A4%EA%B8%B0-1-%EC%82%AC%EC%9A%A9%EC%9E%90%EC%A1%B0%EC%82%AC%EB%A1%9C-%EC%9C%A0%EC%A0%80%EC%9D%98-%EB%AA%A9%EC%86%8C%EB%A6%AC-%EB%93%A3%EA%B8%B0-4d90cb46553e
[dg-ai01]: https://medium.com/daangn/%EB%8B%B9%EA%B7%BC%EC%97%90%EC%84%9C-llm-%ED%99%9C%EC%9A%A9%ED%95%98%EA%B8%B0-76131ecebce1
[dg-ai07]: https://medium.com/daangn/rag%EB%A5%BC-%ED%99%9C%EC%9A%A9%ED%95%9C-%EA%B2%80%EC%83%89-%EC%84%9C%EB%B9%84%EC%8A%A4-%EB%A7%8C%EB%93%A4%EA%B8%B0-211930ec74a1
[bs-icon1]: https://corp.banksalad.com/blog/design/banksalad-icon-renewal-1/
[bs-icon2]: https://corp.banksalad.com/blog/design/banksalad-icon-renewal-2/
[bs-home1]: https://corp.banksalad.com/blog/design/building-brand-new-home-1/
[bs-salad2]: https://corp.banksalad.com/blog/design/banksalad-saladgame-2/
[bs-a11y]: https://corp.banksalad.com/blog/tech/the-illusion-of-supporting-accessibility/
[tt-value-first]: https://toss.tech/article/value-first-cost-later
[tt-recommend-one]: https://toss.tech/article/recommend-just-one
[tt-challenge2026]: https://toss.tech/article/challenge2026
[tt-8writing]: https://toss.tech/article/8-writing-principles-of-toss
[tt-ai-chatbot]: https://toss.tech/article/AI_chatbot
[tt-45391]: https://toss.tech/article/45391
[tt-min-input]: https://toss.tech/article/4-ways-for-minimum-input
[tt-deadend]: https://toss.tech/article/deadend
[tt-bad-ref]: https://toss.tech/article/bad-reference-uses
[tt-interaction]: https://toss.tech/article/interaction
[tf-new-home]: https://toss.im/tossfeed/article/new-home
[tf-po-knowhow]: https://toss.im/tossfeed/article/po-knowhow-for-success
[tf-designer]: https://toss.im/tossfeed/article/toss-designer-interview
[tf-motion]: https://toss.im/tossfeed/article/why-motion-in-finance
[tf-usercentric]: https://toss.im/tossfeed/article/usercentric
[tf-uxwriter]: https://toss.im/tossfeed/article/uxwriter-interview
[tf-principles]: https://toss.im/tossfeed/article/tossproductprinciples
[tf-editorial]: https://toss.im/tossfeed/article/editorial-design
[tf-tps]: https://toss.im/tossfeed/article/beginning-of-tps
[tf-understand]: https://toss.im/tossfeed/article/how-to-understand-users
[tf-tossface]: https://toss.im/tossfeed/article/outsight-tossface
