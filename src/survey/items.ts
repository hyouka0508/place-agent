/**
 * 2판 짧은 설문 문항입니다. 손으로 고치지 않습니다.
 * 원본: 공유 폴더 survey/v2/items.json (R4). 다시 만들기: node scripts/check-survey-items.mjs <items.json> --write
 */
import type {SurveyData} from './types.js';

export const SURVEY_DATA: SurveyData = {
  "version": "v2-short",
  "scales": {
    "likert7": {
      "1": "매우 동의하지 않는다",
      "7": "매우 동의한다"
    },
    "trust7": {
      "1": "전혀 아니다",
      "7": "매우 그렇다"
    },
    "seq7": {
      "1": "매우 어려웠다",
      "7": "매우 쉬웠다"
    },
    "kano": [
      "마음에 든다",
      "당연히 그래야 한다",
      "상관없다",
      "참을 수 있다",
      "마음에 들지 않는다"
    ],
    "display": "7점은 1~7 숫자 버튼, 글은 양 끝만"
  },
  "answerKeys": {
    "N1": "세 사람의 이동 시간이 비슷한 곳",
    "N4": "에이전트가 나에게 어떻게 할지 물은 뒤 다시 찾아 줬다",
    "N3": "로그에서 계산(마지막 공개 설정)"
  },
  "screens": [
    {
      "id": "start",
      "block": "S",
      "title": "참여 조건",
      "items": [
        "S1",
        "S2"
      ],
      "end_if": {
        "S1": "아니요",
        "S2": "없다"
      }
    },
    {
      "id": "consent",
      "block": "S",
      "title": "동의",
      "items": [
        "S3"
      ]
    },
    {
      "id": "scenario",
      "block": "SCN",
      "title": "오늘 해 볼 일",
      "items": [
        "SCN1"
      ],
      "log_event": "scenario_viewed"
    },
    {
      "id": "pre",
      "block": "PRE",
      "title": "시작하기 전에",
      "items": [
        "PRE1",
        "PRE3",
        "PRE4",
        "PRE6",
        "PRE8"
      ]
    },
    {
      "id": "ev_1",
      "block": "EV",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "EV_{x}1",
        "EV_{x}2",
        "EV_{x}3"
      ]
    },
    {
      "id": "ev_2",
      "block": "EV",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "EV_{y}1",
        "EV_{y}2",
        "EV_{y}3"
      ],
      "label": "설명 2"
    },
    {
      "id": "ev_pref",
      "block": "EV",
      "title": "두 설명 견주기",
      "items": [
        "EV_PREF"
      ]
    },
    {
      "id": "cn_1",
      "block": "CN",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "CN_{x}_SEL",
        "CN_{x}_KNOW",
        "CN_{x}_GAIN"
      ]
    },
    {
      "id": "cn_2",
      "block": "CN",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "CN_{y}_SEL",
        "CN_{y}_KNOW",
        "CN_{y}_GAIN"
      ],
      "label": "화면 2"
    },
    {
      "id": "cn_pref",
      "block": "CN",
      "title": "두 화면 견주기",
      "items": [
        "CN_PREF"
      ]
    },
    {
      "id": "rg_1",
      "block": "RG",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "RG_{x}1"
      ]
    },
    {
      "id": "rg_2",
      "block": "RG",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "RG_{y}1"
      ]
    },
    {
      "id": "demo",
      "block": "DEMO",
      "title": "시연 T1~T6",
      "items": [
        "SEQ1",
        "SEQ2",
        "SEQ3",
        "SEQ4",
        "SEQ5"
      ]
    },
    {
      "id": "noticed",
      "block": "N",
      "title": "화면에서 본 것",
      "items": [
        "N1",
        "N2",
        "N3",
        "N4"
      ]
    },
    {
      "id": "post_a",
      "block": "A",
      "title": "써 보니 어땠나요",
      "items": [
        "A1",
        "A2"
      ]
    },
    {
      "id": "post_b",
      "block": "B",
      "title": "추천",
      "items": [
        "B1",
        "B2",
        "B3",
        "B5",
        "B8"
      ]
    },
    {
      "id": "post_c",
      "block": "C",
      "title": "그린이",
      "items": [
        "C1",
        "C2",
        "C3",
        "C4"
      ]
    },
    {
      "id": "post_d",
      "block": "D",
      "title": "내 정보와 선택",
      "items": [
        "D2",
        "D4",
        "D5",
        "D6",
        "D7",
        "D8",
        "D9"
      ]
    },
    {
      "id": "post_e",
      "block": "E",
      "title": "함께 정하기",
      "items": [
        "E1",
        "E3",
        "E4",
        "E5",
        "E6",
        "E7"
      ]
    },
    {
      "id": "post_f",
      "block": "F",
      "title": "다음에도",
      "items": [
        "ATT1",
        "F4",
        "F5",
        "F6",
        "F7",
        "F8",
        "F9"
      ],
      "shuffle": false
    },
    {
      "id": "flow_pref",
      "block": "FL",
      "title": "정하는 순서 두 가지",
      "items": [
        "FL_PREF"
      ]
    },
    {
      "id": "nav",
      "block": "NAV",
      "title": "찾기 질문 3개",
      "items": [
        "NAV1",
        "NAV2",
        "NAV3"
      ],
      "display": "tns_sheet"
    },
    {
      "id": "kano",
      "block": "K",
      "title": "이런 기능이 있다면",
      "items": [
        "K1f",
        "K1d",
        "K2f",
        "K2d",
        "K3f",
        "K3d",
        "K4f",
        "K4d",
        "K6f",
        "K6d",
        "K7f",
        "K7d",
        "K9f",
        "K9d",
        "K_TOP"
      ]
    },
    {
      "id": "open",
      "block": "O",
      "title": "한마디",
      "items": [
        "O4",
        "O5"
      ]
    },
    {
      "id": "privacy",
      "block": "T",
      "title": "평소 생각",
      "items": [
        "T1",
        "T2",
        "T3",
        "T4"
      ]
    },
    {
      "id": "end",
      "block": "END",
      "title": "마침",
      "items": [
        "END1"
      ],
      "log_event": "session_end"
    }
  ],
  "items": [
    {
      "id": "S1",
      "block": "S",
      "type": "single",
      "ko": "만 19세 이상인가요?",
      "options": [
        "예",
        "아니요"
      ],
      "required": true,
      "role": "Q"
    },
    {
      "id": "S2",
      "block": "S",
      "type": "single",
      "ko": "최근 3개월 안에 2명 이상과 함께 식사 장소를 정해 본 적이 있나요?",
      "options": [
        "있다",
        "없다"
      ],
      "required": true,
      "role": "Q"
    },
    {
      "id": "S3",
      "block": "S",
      "type": "consent",
      "ko": "플레이스 에이전트 수업 프로젝트를 평가하는 설문이에요. 가상의 약속을 정하는 시연과 설문을 해요(21~25분). 설문 답과 화면에서 누른 기록, 나이대만 모아요. 이름·연락처는 받지 않아요. 결과는 수업 발표와 보고서에 묶은 숫자로만 쓰고, 자유 응답은 누가 썼는지 알 수 없게 고쳐 인용할 수 있어요. 수업이 끝나면 지워요. 언제든 그만둘 수 있고, 그만둔 응답은 쓰지 않아요. 위 내용을 읽었고 참여에 동의해요.",
      "options": [
        "동의해요"
      ],
      "required": true,
      "role": "Q"
    },
    {
      "id": "SCN1",
      "block": "SCN",
      "type": "info",
      "ko": "이번 주 토요일 저녁 7시, 3명 모임을 연 사람은 나예요. 민지(안양·자동차)와 서연(수유·지하철)은 이미 모임에 들어와 있어요. 그린이로 세 사람의 조건을 확인하고, 만날 지역과 식당을 정해 예약 신청까지 해 보세요. 민지·서연과 두 분의 에이전트는 미리 정한 대로 움직여요. 시연용 화면이라 실제로 예약되지 않아요. 내 네이버 기록은 쓰지 않고, 연결 화면의 기록은 예시예요. 21~25분 걸려요. 새로고침해도 이어서 할 수 있어요.",
      "required": false,
      "button": "확인했어요",
      "role": "Q"
    },
    {
      "id": "PRE1",
      "block": "PRE",
      "type": "single",
      "ko": "나이대를 골라 주세요.",
      "options": [
        "19~24세",
        "25~29세",
        "30~34세",
        "35~39세",
        "40세 이상"
      ],
      "required": true,
      "role": "D"
    },
    {
      "id": "PRE3",
      "block": "PRE",
      "type": "single",
      "ko": "네이버 지도나 네이버 플레이스를 얼마나 자주 여나요?",
      "options": [
        "거의 열지 않는다",
        "한 달에 몇 번",
        "일주일에 한두 번",
        "이틀에 한 번",
        "매일"
      ],
      "required": true,
      "role": "X4"
    },
    {
      "id": "PRE4",
      "block": "PRE",
      "type": "multi",
      "ko": "음식점이나 카페를 찾을 때 주로 무엇을 쓰나요? (모두 고르기)",
      "options": [
        "네이버 지도",
        "카카오맵",
        "구글 지도",
        "인스타그램",
        "검색 포털",
        "유튜브",
        "기타"
      ],
      "required": true,
      "role": "D"
    },
    {
      "id": "PRE6",
      "block": "PRE",
      "type": "single",
      "ko": "가장 최근에 여러 명과 식사 약속을 잡았을 때, 나는 어느 쪽이었나요?",
      "options": [
        "내가 먼저 만나자고 했고, 장소도 내가 정했다",
        "내가 먼저 만나자고 했지만, 장소는 다른 사람이 정했다",
        "다른 사람이 만나자고 했고, 나는 장소 정하기를 도왔다",
        "다른 사람이 만나자고 했고, 나는 정해진 대로 따랐다",
        "기억나지 않는다"
      ],
      "required": true,
      "role": "X1"
    },
    {
      "id": "PRE8",
      "block": "PRE",
      "type": "single",
      "ko": "평소 생성형 AI 서비스(챗GPT 등)를 얼마나 자주 쓰나요?",
      "options": [
        "거의 쓰지 않는다",
        "월 1~3회",
        "주 1회",
        "주 2~3회",
        "거의 매일"
      ],
      "required": true,
      "role": "X5"
    },
    {
      "id": "EV_A1",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명을 보고 이 장소가 왜 추천됐는지 이해했다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "A"
      },
      "role": "H2"
    },
    {
      "id": "EV_A2",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명을 보니 이 추천을 믿을 수 있다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "A"
      },
      "role": "H2"
    },
    {
      "id": "EV_A3",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명만으로 이 장소를 고를지 판단하기에 충분하다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "A"
      },
      "role": "H2"
    },
    {
      "id": "EV_B1",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명을 보고 이 장소가 왜 추천됐는지 이해했다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "B"
      },
      "role": "H2"
    },
    {
      "id": "EV_B2",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명을 보니 이 추천을 믿을 수 있다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "B"
      },
      "role": "H2"
    },
    {
      "id": "EV_B3",
      "block": "EV",
      "type": "likert7",
      "ko": "이 설명만으로 이 장소를 고를지 판단하기에 충분하다.",
      "required": true,
      "ab": {
        "compare": "EV",
        "variant": "B"
      },
      "role": "H2"
    },
    {
      "id": "EV_PREF",
      "block": "EV",
      "type": "single",
      "ko": "두 설명 중 어느 쪽이 더 좋은가요?",
      "options": [
        "설명 A",
        "비슷하다",
        "설명 B"
      ],
      "required": true,
      "ab": {
        "compare": "EV",
        "display": [
          "설명 1",
          "비슷하다",
          "설명 2"
        ],
        "store": "화면 1·2를 A/B로 바꿔 '설명 A'/'비슷하다'/'설명 B'로 저장"
      },
      "role": "X"
    },
    {
      "id": "CN_A_SEL",
      "block": "CN",
      "type": "multi",
      "ko": "이 화면이라면 어떤 서비스를 연결하겠어요? (모두 고르기)",
      "options": [
        "캘린더",
        "주소록",
        "예약",
        "페이",
        "블로그",
        "카페",
        "연결하지 않겠다"
      ],
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "A"
      },
      "role": "H3"
    },
    {
      "id": "CN_A_KNOW",
      "block": "CN",
      "type": "likert7",
      "ko": "서비스마다 어떤 정보를 가져가는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "A"
      },
      "role": "X"
    },
    {
      "id": "CN_A_GAIN",
      "block": "CN",
      "type": "likert7",
      "ko": "연결하면 무엇이 좋아지는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "A"
      },
      "role": "X15"
    },
    {
      "id": "CN_B_SEL",
      "block": "CN",
      "type": "multi",
      "ko": "이 화면이라면 어떤 서비스를 연결하겠어요? (모두 고르기)",
      "options": [
        "캘린더",
        "주소록",
        "예약",
        "페이",
        "블로그",
        "카페",
        "연결하지 않겠다"
      ],
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "B"
      },
      "role": "H3"
    },
    {
      "id": "CN_B_KNOW",
      "block": "CN",
      "type": "likert7",
      "ko": "서비스마다 어떤 정보를 가져가는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "B"
      },
      "role": "X"
    },
    {
      "id": "CN_B_GAIN",
      "block": "CN",
      "type": "likert7",
      "ko": "연결하면 무엇이 좋아지는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "CN",
        "variant": "B"
      },
      "role": "X15"
    },
    {
      "id": "CN_PREF",
      "block": "CN",
      "type": "single",
      "ko": "두 연결 화면 중 어느 쪽이 더 좋은가요?",
      "options": [
        "화면 A",
        "비슷하다",
        "화면 B"
      ],
      "required": true,
      "ab": {
        "compare": "CN",
        "display": [
          "화면 1",
          "비슷하다",
          "화면 2"
        ],
        "store": "화면 1·2를 A/B로 바꿔 '화면 A'/'비슷하다'/'화면 B'로 저장"
      },
      "role": "X"
    },
    {
      "id": "RG_A1",
      "block": "RG",
      "type": "likert7",
      "ko": "왜 이 지역을 골랐는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "RG",
        "variant": "A"
      },
      "role": "X13"
    },
    {
      "id": "RG_B1",
      "block": "RG",
      "type": "likert7",
      "ko": "왜 이 지역을 골랐는지 알 수 있다.",
      "required": true,
      "ab": {
        "compare": "RG",
        "variant": "B"
      },
      "role": "X13"
    },
    {
      "id": "SEQ1",
      "block": "SEQ",
      "type": "seq7",
      "ko": "방금 단계(서비스 연결과 내 조건 확인)를 마치기가 얼마나 어렵거나 쉬웠나요?",
      "required": true,
      "trigger": {
        "after_event": "conditions_set",
        "task": "T1",
        "delay_ms": 600,
        "display": "inline_sheet",
        "skippable": false
      },
      "role": "X7"
    },
    {
      "id": "SEQ2",
      "block": "SEQ",
      "type": "seq7",
      "ko": "방금 단계(친구들 조건이 모였는지 확인)를 마치기가 얼마나 어렵거나 쉬웠나요?",
      "required": true,
      "trigger": {
        "after_event": "friends_ready",
        "task": "T2",
        "delay_ms": 600,
        "display": "inline_sheet",
        "skippable": false
      },
      "role": "X7"
    },
    {
      "id": "SEQ3",
      "block": "SEQ",
      "type": "seq7",
      "ko": "방금 단계(만날 지역 고르기)를 마치기가 얼마나 어렵거나 쉬웠나요?",
      "required": true,
      "trigger": {
        "after_event": "region_confirmed",
        "task": "T3",
        "delay_ms": 600,
        "display": "inline_sheet",
        "skippable": false
      },
      "role": "X7"
    },
    {
      "id": "SEQ4",
      "block": "SEQ",
      "type": "seq7",
      "ko": "방금 단계(식당 후보 보고 투표하기)를 마치기가 얼마나 어렵거나 쉬웠나요?",
      "required": true,
      "trigger": {
        "after_event": "final_place",
        "task": "T5",
        "delay_ms": 600,
        "display": "inline_sheet",
        "skippable": false
      },
      "role": "X7"
    },
    {
      "id": "SEQ5",
      "block": "SEQ",
      "type": "seq7",
      "ko": "방금 단계(예약 신청)를 마치기가 얼마나 어렵거나 쉬웠나요?",
      "required": true,
      "trigger": {
        "after_event": "reservation_submitted",
        "task": "T6",
        "delay_ms": 600,
        "display": "inline_sheet",
        "skippable": false
      },
      "role": "X7"
    },
    {
      "id": "N1",
      "block": "N",
      "type": "single",
      "ko": "추천된 지역은 무엇을 기준으로 골랐다고 생각하나요?",
      "options": [
        "세 사람의 이동 시간이 비슷한 곳",
        "환승이 적고 오가기 편한 곳",
        "세 사람 출발지의 가운데 지점",
        "식당이 많은 곳",
        "잘 모르겠다"
      ],
      "required": true,
      "role": "X9"
    },
    {
      "id": "N2",
      "block": "N",
      "type": "multi",
      "ko": "식당 추천 이유에서 무엇을 봤나요? (본 것을 모두 고르기)",
      "options": [
        "누구의 조건이 맞고 안 맞는지",
        "정보를 어디서 가져왔는지(출처)",
        "광고가 아니라는 안내",
        "사람마다 걸리는 이동 시간",
        "아무것도 보지 못했다"
      ],
      "required": true,
      "role": "X9"
    },
    {
      "id": "N3",
      "block": "N",
      "type": "multi",
      "ko": "내가 입력한 조건 중 친구들에게 보인 것은 무엇이라고 생각하나요? (모두 고르기)",
      "options": [
        "출발지",
        "이동 수단",
        "예산",
        "먹고 싶은 것",
        "빼고 싶은 것",
        "잘 모르겠다"
      ],
      "required": true,
      "role": "X9"
    },
    {
      "id": "N4",
      "block": "N",
      "type": "single",
      "ko": "친구 서연 님이 정해진 것을 바꾸고 싶다고 요청했을 때 어떻게 됐나요?",
      "options": [
        "에이전트가 다시 찾아 새 후보를 보여 줬다",
        "에이전트가 나에게 어떻게 할지 물은 뒤 다시 찾아 줬다",
        "아무 일도 일어나지 않았다",
        "그런 요청을 보지 못했다"
      ],
      "required": true,
      "role": "X9"
    },
    {
      "id": "A1",
      "block": "A",
      "type": "likert7",
      "ko": "이 서비스의 기능은 나의 요구사항을 충족한다.",
      "required": true,
      "role": "H1"
    },
    {
      "id": "A2",
      "block": "A",
      "type": "likert7",
      "ko": "이 서비스는 사용하기 쉽다.",
      "required": true,
      "role": "H1"
    },
    {
      "id": "B1",
      "block": "B",
      "type": "likert7",
      "ko": "추천된 장소들이 내가 입력한 조건에 맞았다.",
      "required": true,
      "role": "H4"
    },
    {
      "id": "B2",
      "block": "B",
      "type": "likert7",
      "ko": "에이전트가 왜 이 장소들을 추천했는지 이해했다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "B3",
      "block": "B",
      "type": "likert7",
      "ko": "추천 장소에 대해 보여 준 정보만으로 고르기에 충분했다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "B5",
      "block": "B",
      "type": "likert7",
      "ko": "사진과 지도만 보고도 장소의 분위기와 위치를 판단할 수 있었다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "B8",
      "block": "B",
      "type": "single",
      "ko": "후보 중 하나를 고를 때 가장 크게 본 것은 무엇인가요?",
      "options": [
        "음식·가게 사진",
        "리뷰",
        "이동 시간",
        "추천 이유",
        "가격",
        "친구들의 투표",
        "기타"
      ],
      "required": true,
      "role": "D"
    },
    {
      "id": "C1",
      "block": "C",
      "type": "trust7",
      "ko": "나는 그린이가 하는 일에 확신이 든다.",
      "required": true,
      "role": "X3"
    },
    {
      "id": "C2",
      "block": "C",
      "type": "trust7",
      "ko": "그린이는 믿을 만하게 작동한다.",
      "required": true,
      "role": "X3"
    },
    {
      "id": "C3",
      "block": "C",
      "type": "trust7",
      "ko": "나는 그린이를 신뢰할 수 있다.",
      "required": true,
      "role": "X3"
    },
    {
      "id": "C4",
      "block": "C",
      "type": "likert7",
      "ko": "추천이 광고가 아니라 우리가 입력한 조건으로 고른 결과라고 느꼈다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "D2",
      "block": "D",
      "type": "likert7",
      "ko": "에이전트의 제안이 마음에 들지 않을 때 다른 선택을 할 수 있다고 느꼈다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "D4",
      "block": "D",
      "type": "likert7",
      "ko": "내 정보가 다른 사람에게 어디까지 보이는지 알 수 있었다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "D5",
      "block": "D",
      "type": "likert7",
      "ko": "처음 연결 화면에서 서비스마다 어떤 정보를 가져가는지 알 수 있었다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "D6",
      "block": "D",
      "type": "likert7",
      "ko": "에이전트가 먼저 건넨 제안은 도움이 됐다.",
      "required": true,
      "show_if": {
        "event": "proactive_card_shown"
      },
      "role": "X2"
    },
    {
      "id": "D7",
      "block": "D",
      "type": "likert7",
      "ko": "친한 친구들과 장소를 정할 때, 내가 못 먹는 음식을 그 사람들이 봐도 괜찮다.",
      "required": true,
      "role": "X10"
    },
    {
      "id": "D8",
      "block": "D",
      "type": "likert7",
      "ko": "회사·학교 사람들과 장소를 정할 때, 내가 못 먹는 음식을 그 사람들이 봐도 괜찮다.",
      "required": true,
      "role": "X10"
    },
    {
      "id": "D9",
      "block": "D",
      "type": "likert7",
      "ko": "처음 만나는 사람들과 장소를 정할 때, 내가 못 먹는 음식을 그 사람들이 봐도 괜찮다.",
      "required": true,
      "role": "X10"
    },
    {
      "id": "E1",
      "block": "E",
      "type": "likert7",
      "ko": "정하는 과정에서 내 의견과 느낌을 충분히 표현할 수 있었다.",
      "required": true,
      "role": "X6"
    },
    {
      "id": "E3",
      "block": "E",
      "type": "likert7",
      "ko": "최종 장소는 세 사람 모두에게 공정했다.",
      "required": true,
      "role": "X6"
    },
    {
      "id": "E4",
      "block": "E",
      "type": "likert7",
      "ko": "우리가 고른 장소가 마음에 든다.",
      "required": true,
      "role": "X6"
    },
    {
      "id": "E5",
      "block": "E",
      "type": "likert7",
      "ko": "친구의 바꾸고 싶은 요청이 어떻게 처리되는지 알 수 있었다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "E6",
      "block": "E",
      "type": "likert7",
      "ko": "추천된 만날 지역은 세 사람 모두 오가기에 납득할 만했다.",
      "required": true,
      "role": "X"
    },
    {
      "id": "E7",
      "block": "E",
      "type": "likert7",
      "ko": "이 서비스 안에서 의견을 주고받고 다시 정하는 과정은 카카오톡 단톡방보다 번거로웠다.",
      "required": true,
      "role": "X11"
    },
    {
      "id": "ATT1",
      "block": "F",
      "type": "likert7",
      "ko": "응답을 확인하는 문항이에요. 이 문항에는 6을 골라 주세요.",
      "required": true,
      "role": "Q"
    },
    {
      "id": "F4",
      "block": "F",
      "type": "likert7",
      "ko": "네이버 지도에 이 기능이 생긴다면, 앞으로 3개월 안에 여러 사람과 약속 장소를 정할 때 쓸 생각이다.",
      "required": true,
      "role": "X1"
    },
    {
      "id": "F5",
      "block": "F",
      "type": "likert7",
      "ko": "네이버 지도에 이 기능이 생긴다면, 앞으로 3개월 안에 쓰게 될 것 같다.",
      "required": true,
      "role": "X1"
    },
    {
      "id": "F6",
      "block": "F",
      "type": "likert7",
      "ko": "네이버 지도에 이 기능이 생긴다면, 앞으로 3개월 안에 쓸 계획이다.",
      "required": true,
      "role": "X1"
    },
    {
      "id": "F7",
      "block": "F",
      "type": "single",
      "ko": "다음에 비슷한 약속을 잡는다면 무엇으로 정할 것 같나요?",
      "options": [
        "카카오톡 단톡방에서만",
        "주로 카카오톡, 가끔 그린이",
        "반반",
        "주로 그린이, 가끔 카카오톡",
        "그린이로만"
      ],
      "required": true,
      "role": "X5"
    },
    {
      "id": "F8",
      "block": "F",
      "type": "single",
      "ko": "다음에 비슷한 약속을 잡을 때 이 서비스를 다시 쓰고 싶은 마음은 몇 점인가요? (5점 만점)",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "required": true,
      "role": "X12"
    },
    {
      "id": "F9",
      "block": "F",
      "type": "single",
      "ko": "이번에는 주최자였어요. 내가 초대받는 친구 입장이라면 다시 쓰고 싶은 마음은 몇 점인가요? (5점 만점)",
      "options": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "required": true,
      "role": "X12"
    },
    {
      "id": "FL_PREF",
      "block": "FL",
      "type": "single",
      "ko": "두 가지 정하는 순서 중 어느 쪽이 더 좋은가요? [A] 가게 후보를 바로 받고 고르기 [B] 먹을 음식 종류(싫은 것 빼기 포함)를 먼저 정하고 가게 고르기",
      "options": [
        "A가 훨씬 좋다",
        "A가 조금 좋다",
        "비슷하다",
        "B가 조금 좋다",
        "B가 훨씬 좋다"
      ],
      "required": true,
      "ab": {
        "compare": "FL",
        "display": "왼쪽·오른쪽 위치는 fl_left 동전 던지기",
        "store": "−2(A 훨씬) ~ +2(B 훨씬)"
      },
      "role": "X14"
    },
    {
      "id": "NAV1",
      "block": "NAV",
      "type": "nav",
      "ko": "세 사람이 각자 무엇을 타고 얼마나 걸리는지 자세히 보려면 어디를 누를까요?",
      "required": true,
      "target_events": [
        "travel_detail_opened"
      ],
      "timeout_ms": 60000,
      "role": "NAV"
    },
    {
      "id": "NAV2",
      "block": "NAV",
      "type": "nav",
      "ko": "정한 식당이 민지 님 조건에 맞는지, 그 근거를 보려면 어디를 누를까요?",
      "required": true,
      "target_events": [
        "evidence_opened"
      ],
      "timeout_ms": 60000,
      "role": "NAV"
    },
    {
      "id": "NAV3",
      "block": "NAV",
      "type": "nav",
      "ko": "그린이가 민지·서연의 에이전트와 나눈 대화를 다시 보려면 어디를 누를까요?",
      "required": true,
      "target_events": [
        "history_opened"
      ],
      "timeout_ms": 60000,
      "role": "NAV"
    },
    {
      "id": "K1f",
      "block": "K",
      "type": "kano",
      "ko": "누구의 조건이 맞고 안 맞는지 보여 주는 추천 이유가 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K1",
      "side": "f",
      "feature": "누구의 조건이 맞고 안 맞는지 보여 주는 추천 이유",
      "short": "사람별 추천 이유",
      "role": "X8"
    },
    {
      "id": "K1d",
      "block": "K",
      "type": "kano",
      "ko": "누구의 조건이 맞고 안 맞는지 보여 주는 추천 이유가 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K1",
      "side": "d",
      "feature": "누구의 조건이 맞고 안 맞는지 보여 주는 추천 이유",
      "short": "사람별 추천 이유",
      "role": "X8"
    },
    {
      "id": "K2f",
      "block": "K",
      "type": "kano",
      "ko": "세 사람의 이동 수단과 환승을 따져 정한 만날 지역이 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K2",
      "side": "f",
      "feature": "세 사람의 이동 수단과 환승을 따져 정한 만날 지역",
      "short": "이동·환승 기준 지역",
      "role": "X8"
    },
    {
      "id": "K2d",
      "block": "K",
      "type": "kano",
      "ko": "세 사람의 이동 수단과 환승을 따져 정한 만날 지역이 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K2",
      "side": "d",
      "feature": "세 사람의 이동 수단과 환승을 따져 정한 만날 지역",
      "short": "이동·환승 기준 지역",
      "role": "X8"
    },
    {
      "id": "K3f",
      "block": "K",
      "type": "kano",
      "ko": "친구들의 조건과 투표를 한곳에 모아 주는 기능이 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K3",
      "side": "f",
      "feature": "친구들의 조건과 투표를 한곳에 모아 주는 기능",
      "short": "조건·투표 모으기",
      "role": "X8"
    },
    {
      "id": "K3d",
      "block": "K",
      "type": "kano",
      "ko": "친구들의 조건과 투표를 한곳에 모아 주는 기능이 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K3",
      "side": "d",
      "feature": "친구들의 조건과 투표를 한곳에 모아 주는 기능",
      "short": "조건·투표 모으기",
      "role": "X8"
    },
    {
      "id": "K4f",
      "block": "K",
      "type": "kano",
      "ko": "예약 신청까지 한 번에 끝내는 기능이 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K4",
      "side": "f",
      "feature": "예약 신청까지 한 번에 끝내는 기능",
      "short": "예약 신청 한 번에",
      "role": "X8"
    },
    {
      "id": "K4d",
      "block": "K",
      "type": "kano",
      "ko": "예약 신청까지 한 번에 끝내는 기능이 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K4",
      "side": "d",
      "feature": "예약 신청까지 한 번에 끝내는 기능",
      "short": "예약 신청 한 번에",
      "role": "X8"
    },
    {
      "id": "K6f",
      "block": "K",
      "type": "kano",
      "ko": "약속이 생길 것 같을 때 에이전트가 먼저 건네는 제안이 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K6",
      "side": "f",
      "feature": "약속이 생길 것 같을 때 에이전트가 먼저 건네는 제안",
      "short": "먼저 건네는 제안",
      "role": "X8"
    },
    {
      "id": "K6d",
      "block": "K",
      "type": "kano",
      "ko": "약속이 생길 것 같을 때 에이전트가 먼저 건네는 제안이 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K6",
      "side": "d",
      "feature": "약속이 생길 것 같을 때 에이전트가 먼저 건네는 제안",
      "short": "먼저 건네는 제안",
      "role": "X8"
    },
    {
      "id": "K7f",
      "block": "K",
      "type": "kano",
      "ko": "친구의 에이전트와 내 에이전트가 조건을 대신 주고받는 기능이 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K7",
      "side": "f",
      "feature": "친구의 에이전트와 내 에이전트가 조건을 대신 주고받는 기능",
      "short": "에이전트끼리 주고받기",
      "role": "X8"
    },
    {
      "id": "K7d",
      "block": "K",
      "type": "kano",
      "ko": "친구의 에이전트와 내 에이전트가 조건을 대신 주고받는 기능이 없다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K7",
      "side": "d",
      "feature": "친구의 에이전트와 내 에이전트가 조건을 대신 주고받는 기능",
      "short": "에이전트끼리 주고받기",
      "role": "X8"
    },
    {
      "id": "K9f",
      "block": "K",
      "type": "kano",
      "ko": "내 조건(예산, 빼고 싶은 것 등)을 친구에게 보일지 항목마다 내가 고를 수 있다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K9",
      "side": "f",
      "feature": "친구에게 보일 내 조건을 항목마다 고르는 기능",
      "short": "항목별 공개 범위",
      "role": "X8"
    },
    {
      "id": "K9d",
      "block": "K",
      "type": "kano",
      "ko": "항목마다 고를 수 없고, 내가 입력한 조건이 모두 친구에게 그대로 보인다면 어떤가요?",
      "options": [
        "마음에 든다",
        "당연히 그래야 한다",
        "상관없다",
        "참을 수 있다",
        "마음에 들지 않는다"
      ],
      "required": true,
      "pair": "K9",
      "side": "d",
      "feature": "친구에게 보일 내 조건을 항목마다 고르는 기능",
      "short": "항목별 공개 범위",
      "role": "X8"
    },
    {
      "id": "K_TOP",
      "block": "K",
      "type": "single",
      "ko": "위 기능 중 가장 쓰고 싶은 것 하나를 골라 주세요.",
      "options": [
        "추천 이유(사람별)",
        "만날 지역(이동·환승)",
        "조건과 투표 모으기",
        "예약 신청 한 번에",
        "먼저 건네는 제안",
        "에이전트끼리 주고받기",
        "항목별 공개 범위",
        "없다"
      ],
      "required": true,
      "role": "X8"
    },
    {
      "id": "O4",
      "block": "O",
      "type": "open",
      "ko": "(선택) 카카오톡 단톡방으로 정할 때와 비교해 나았던 점이나 아쉬웠던 점을 적어 주세요.",
      "required": false,
      "role": "D"
    },
    {
      "id": "O5",
      "block": "O",
      "type": "open",
      "ko": "이 서비스에서 가장 먼저 고쳤으면 하는 것은 무엇인가요?",
      "required": false,
      "role": "D"
    },
    {
      "id": "T1",
      "block": "T",
      "type": "likert7",
      "ko": "온라인 서비스가 내 개인정보를 요구하면 대개 신경이 쓰인다.",
      "required": true,
      "role": "X2"
    },
    {
      "id": "T2",
      "block": "T",
      "type": "likert7",
      "ko": "온라인 서비스가 개인정보를 요구하면 제공하기 전에 한 번 더 생각할 때가 있다.",
      "required": true,
      "role": "X2"
    },
    {
      "id": "T3",
      "block": "T",
      "type": "likert7",
      "ko": "너무 많은 온라인 서비스에 개인정보를 주는 것이 신경 쓰인다.",
      "required": true,
      "role": "X2"
    },
    {
      "id": "T4",
      "block": "T",
      "type": "likert7",
      "ko": "온라인 서비스가 나에 대한 개인정보를 너무 많이 모으는 것 같아 걱정된다.",
      "required": true,
      "role": "X2"
    },
    {
      "id": "END1",
      "block": "END",
      "type": "info",
      "ko": "참여해 주셔서 고마워요. 이제 창을 닫아도 돼요.",
      "required": false,
      "role": "Q"
    }
  ]
};
