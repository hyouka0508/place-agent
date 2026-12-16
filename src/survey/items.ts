/**
 * 2판 짧은 설문(짧은 판) 문항입니다. 손으로 고치지 않습니다.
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
  "answerKeys": {},
  "screens": [
    {
      "id": "start",
      "block": "S",
      "title": "참여 조건",
      "description": "플레이스 에이전트 수업 프로젝트 설문이에요. 시연까지 11~15분 걸려요.",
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
        "PRE6"
      ]
    },
    {
      "id": "ev_1",
      "block": "EV",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "EV_{x}1"
      ]
    },
    {
      "id": "ev_2",
      "block": "EV",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "EV_{y}1"
      ],
      "label": "설명 2"
    },
    {
      "id": "cn_1",
      "block": "CN",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "CN_{x}_SEL"
      ]
    },
    {
      "id": "cn_2",
      "block": "CN",
      "title": "토요일 모임에서 이런 화면을 본다면",
      "items": [
        "CN_{y}_SEL"
      ],
      "label": "화면 2"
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
      "items": []
    },
    {
      "id": "post_a",
      "block": "A",
      "title": "써 보니 어땠나요",
      "items": [
        "A1",
        "A2",
        "B1",
        "F8"
      ]
    },
    {
      "id": "nav",
      "block": "NAV",
      "title": "찾기 질문 3개",
      "items": [
        "NAV2"
      ],
      "display": "tns_sheet"
    },
    {
      "id": "kano",
      "block": "K",
      "title": "이런 기능이 있다면",
      "items": [
        "K9f",
        "K9d"
      ]
    },
    {
      "id": "open",
      "block": "O",
      "title": "한마디",
      "items": [
        "O5",
        "O4"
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
      "ko": "플레이스 에이전트 수업 프로젝트를 평가하는 설문이에요. 가상의 약속을 정하는 시연과 설문을 해요(11~15분). 설문 답과 화면에서 누른 기록, 나이대만 모아요. 이름·연락처는 받지 않아요. 결과는 수업 발표와 보고서에 묶은 숫자로만 쓰고, 자유 응답은 누가 썼는지 알 수 없게 고쳐 인용할 수 있어요. 수업이 끝나면 지워요. 언제든 그만둘 수 있고, 그만둔 응답은 쓰지 않아요. 위 내용을 읽었고 참여에 동의해요.",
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
      "ko": "이번 주 토요일 저녁 7시, 3명 모임을 연 사람은 나예요. 민지(안양·자동차)와 서연(수유·지하철)은 이미 모임에 들어와 있어요. 그린이로 세 사람의 조건을 확인하고, 만날 지역과 식당을 정해 예약 신청까지 해 보세요. 민지·서연과 두 분의 에이전트는 미리 정한 대로 움직여요. 시연용 화면이라 실제로 예약되지 않아요. 내 네이버 기록은 쓰지 않고, 연결 화면의 기록은 예시예요. 11~15분 걸려요. 새로고침해도 이어서 할 수 있어요.",
      "required": false,
      "button": "확인했어요",
      "role": "Q"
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
      "id": "END1",
      "block": "END",
      "type": "info",
      "ko": "참여해 주셔서 감사해요. 이제 창을 닫아도 돼요.",
      "required": false,
      "role": "Q"
    }
  ]
};
