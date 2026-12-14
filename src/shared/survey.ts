/**
 * 실험 전에 앱 안에서 받는 사전설문입니다(2026-12-07 팀 요청).
 * 세 사람이 모두 답하면 서버(server/host-service.ts)가 GPT에게 주최자에 가장 맞는 사람을 고르게 합니다.
 *
 * 이 폴더(src/shared)는 브라우저와 서버 함수(api/)가 함께 씁니다.
 */
import {USER_IDS, type UserId} from './people.js';

export const SURVEY_KEYS = ['visits', 'uses', 'role', 'gather', 'decide'] as const;
export type SurveyKey = (typeof SURVEY_KEYS)[number];

export type SurveyQuestion = {
  key: SurveyKey;
  /** 화면과 진행자 화면에 쓰는 번호입니다. 예: Q1 */
  number: string;
  /** 설문을 나눈 주제입니다. 같은 주제의 질문은 한 묶음으로 보여 줍니다. */
  topic: string;
  title: string;
  type: 'single' | 'multiple';
  options: string[];
  /** 마지막 선택지가 '기타'이고, 고르면 글을 쓸 수 있습니다. */
  hasEtc?: boolean;
  /** 선택지 글이 길어서 칩 대신 한 줄씩 보여 줍니다. */
  isLong?: boolean;
};

export const ETC = '기타';
export const UNUSED = '사용해 본 적이 없다';

export const SURVEY: SurveyQuestion[] = [
  {
    key: 'visits',
    number: 'Q1',
    topic: '네이버 지도·플레이스 이용 정도',
    title: '네이버 지도나 네이버 플레이스를 얼마나 자주 여나요?',
    type: 'single',
    // 자주 여는 순서가 뒤로 갈수록 점수(hostScore)가 높습니다. 순서를 바꾸면 점수도 함께 봅니다.
    options: ['거의 열지 않는다', '한 달에 몇 번', '일주일에 한두 번', '이틀에 한 번', '매일'],
  },
  {
    key: 'uses',
    number: 'Q2',
    topic: '네이버 지도·플레이스 이용 정도',
    title: '네이버 지도나 플레이스를 주로 무엇을 할 때 쓰나요?',
    type: 'multiple',
    options: [
      '길찾기(대중교통, 자동차, 도보)',
      '음식점이나 카페 찾기',
      '방문자 리뷰나 블로그 리뷰 보기',
      '영업시간, 메뉴, 가격 확인',
      '예약이나 주문',
      '장소 저장',
      '다른 사람에게 장소 보내기',
      UNUSED,
      ETC,
    ],
    hasEtc: true,
  },
  {
    key: 'role',
    number: 'Q3',
    topic: '주최자인지 초대받는 사람인지',
    title: '가장 최근에 여러 명과 식사 약속을 잡았을 때, 나는 어느 쪽이었나요?',
    type: 'single',
    options: [
      '내가 먼저 만나자고 했고, 장소도 내가 정했다',
      '내가 먼저 만나자고 했지만, 장소는 다른 사람이 정했다',
      '다른 사람이 만나자고 했고, 나는 장소 정하기를 도왔다',
      '다른 사람이 만나자고 했고, 나는 정해진 대로 따랐다',
      '기억나지 않는다',
      '이런 약속을 잡아 본 적이 없다',
    ],
    isLong: true,
  },
  {
    key: 'gather',
    number: 'Q4',
    topic: '조율하는 방식',
    title: '각자 원하는 것(음식, 위치, 예산)을 주로 어떻게 모으나요?',
    type: 'multiple',
    options: [
      '단톡방에서 각자 말한다',
      '한 사람이 후보 링크를 올리고 다른 사람의 반응을 본다',
      '단톡방의 투표 기능을 쓴다',
      '따로 묻지 않고 주최하는 사람이 알아서 정한다',
      '만나서 그 자리에서 정한다',
      ETC,
    ],
    hasEtc: true,
    isLong: true,
  },
  {
    key: 'decide',
    number: 'Q5',
    topic: '조율하는 방식',
    title: '의견이 갈리면 주로 어떻게 정하나요?',
    type: 'single',
    options: [
      '투표나 다수결로 정한다',
      '주최하는 사람이 정한다',
      '조건이 가장 까다로운 사람에게 맞춘다',
      '의견이 모일 때까지 이야기한다',
      '의견이 갈린 적이 거의 없다',
      ETC,
    ],
    hasEtc: true,
    isLong: true,
  },
];

/** 한 사람의 답입니다. 하나만 고르는 질문은 글 하나, 여러 개 고르는 질문은 글 목록입니다. */
export type SurveyAnswers = {
  visits: string;
  uses: string[];
  role: string;
  gather: string[];
  decide: string;
  /** '기타'를 고르고 쓴 글입니다. */
  etc?: Partial<Record<SurveyKey, string>>;
};

/** 답이 질문의 선택지 안에 있고, 빠진 질문이 없는지 봅니다. 서버가 받은 답을 저장하기 전에 확인합니다. */
export function isCompleteSurvey(answers: SurveyAnswers): boolean {
  return SURVEY.every((question) => {
    const value = answers[question.key];
    const values = Array.isArray(value) ? value : [value];
    if (values.length === 0 || (question.type === 'single' && values.length !== 1)) return false;
    if (new Set(values).size !== values.length || (values.includes(UNUSED) && values.length > 1)) return false;
    return values.every((item) => question.options.includes(item));
  });
}

/** 답 하나를 글로 씁니다. '기타'를 고르고 글을 썼으면 '기타(쓴 글)'로 씁니다. */
export function answerText(answers: SurveyAnswers, key: SurveyKey): string {
  const value = answers[key];
  const etc = answers.etc?.[key]?.trim();
  return (Array.isArray(value) ? value : [value])
    .map((item) => (item === ETC && etc ? `${ETC}(${etc})` : item))
    .join(', ');
}

/**
 * GPT를 부를 수 없을 때 쓰는 점수입니다. 높을수록 주최자에 맞습니다.
 * 최근 약속에서 먼저 만나자고 하고 장소를 정한 경험(Q3)을 가장 크게 보고,
 * 네이버 지도를 여는 횟수(Q1), 장소를 찾고 고르는 데 쓰는지(Q2), 조율을 이끄는 방식(Q4, Q5)을 더합니다.
 */
export function hostScore(answers: SurveyAnswers): number {
  const role = [6, 4, 3, 0, 1][SURVEY[2].options.indexOf(answers.role)] ?? 0;
  const visits = Math.max(0, SURVEY[0].options.indexOf(answers.visits));
  const planningUses = ['음식점이나 카페 찾기', '방문자 리뷰나 블로그 리뷰 보기', '예약이나 주문', '장소 저장', '다른 사람에게 장소 보내기'];
  const uses = answers.uses.filter((item) => planningUses.includes(item)).length;
  const leads = ['한 사람이 후보 링크를 올리고 다른 사람의 반응을 본다', '따로 묻지 않고 주최하는 사람이 알아서 정한다'];
  const gather = answers.gather.some((item) => leads.includes(item)) ? 1 : 0;
  const decide = answers.decide === '주최하는 사람이 정한다' ? 1 : 0;
  return role * 2 + visits + uses + gather + decide;
}

/** 점수(hostScore)가 가장 높은 사람입니다. 같으면 앞 번호(P1) 사람입니다. */
export function topScorer(surveys: Record<UserId, SurveyAnswers>): UserId {
  let best: UserId = USER_IDS[0];
  for (const id of USER_IDS) {
    if (hostScore(surveys[id]) > hostScore(surveys[best])) best = id;
  }
  return best;
}
