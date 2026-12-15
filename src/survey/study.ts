import type {SurveyItem} from './types.js';

export const sections = {
  connect: '온보딩',
  region: '중간 장소',
  merge: '조건 취합',
  picks: '식당 추천',
  remind: '출발 알림',
  post: '사후',
} as const;
export type Section = keyof typeof sections;
export const sequence = Object.keys(sections) as Section[];

const prompts: Record<Section, string[]> = {
  connect: [
    '내가 동의한 네이버 기록으로 내 취향과 기본 조건이 미리 채워져 있다면 어떤가요?',
    '네이버 기록을 연결하지 않고, 내 취향과 기본 조건을 직접 골라 입력한다면 어떤가요?',
    '네이버 기록으로 내 정보를 불러와 추천해 주는 데 거부감이 드나요?',
  ],
  region: [
    '출발지와 이동 수단을 보고, 모두가 가기 편한 지역을 먼저 제안해 준다면 어떤가요?',
    '지역을 먼저 제안하지 않고, 참가자끼리 만날 지역을 직접 정한다면 어떤가요?',
    '환승과 이동 시간을 따져 모이기 편한 지역을 찾아 주는 점이 편했나요?',
  ],
  merge: [
    '각자 넣은 조건을 에이전트가 한눈에 보이게 대신 모아 준다면 어떤가요?',
    '조건을 따로 모아 주지 않고, 참가자끼리 대화하면서 서로 조건을 맞춘다면 어떤가요?',
    '평소 약속을 잡을 때, 여러 사람의 의견을 직접 맞춰서 정하는 편인가요?',
  ],
  picks: [
    '모두의 조건에 맞는 식당과 어떤 조건이 맞았는지 이유를 함께 보여 준다면 어떤가요?',
    '이유는 따로 보여 주지 않고, 추천된 식당 목록만 보고 고른다면 어떤가요?',
    '식당을 추천할 때 이유를 함께 알려 주는 점이 선택에 도움이 되나요?',
  ],
  remind: [
    '출발 전에 약속 알림과 함께 가는 길을 바로 알려 준다면 어떤가요?',
    '따로 알림을 주지 않아, 출발 전에 약속 시간과 가는 길을 직접 확인한다면 어떤가요?',
    '평소 약속 당일에 출발 시간이나 가는 길을 지도에서 다시 찾아보는 편인가요?',
  ],
  post: [
    '특별히 마음에 들거나 기억나는 기능은 무엇인가요?',
    '에이전트가 조건을 모아 줘서 약속을 정하는 부담이 줄었어요.',
    '추천된 장소를 믿고 고를 수 있었어요.',
    '카카오톡으로 정할 때보다 이 서비스가 편했어요.',
    '다음 약속에도 이 서비스를 쓰고 싶어요.',
  ],
};

export const legacyItems: SurveyItem[] = sequence.flatMap((section) =>
  prompts[section].map((ko, index): SurveyItem => {
    const open = section === 'post' && index === 0;
    const preference = section !== 'post' && index < 2;
    return {
      id: 'V3_' + section.toUpperCase() + '_' + (index + 1),
      block: section,
      ko,
      required: true,
      type: open ? 'open' : 'likert7',
      short: sections[section] + ' · ' + (section === 'post' ? index + 1 : ['긍정', '부정', '추가'][index]),
      options: open ? undefined : preference ? ['1 매우 싫어요', '7 매우 좋아요'] : ['1 전혀 그렇지 않아요', '7 매우 그래요'],
    };
  }),
);
export const features = ['조건 자동 입력', '중간 장소 추천', '조건 취합', '식당 추천 근거', '출발 알림'];
export const studyItems: SurveyItem[] = legacyItems.map(item => ({
  ...item,
  id: item.id.replace('V3_', 'V4_'),
  ...(item.type === 'open'
    ? {type: 'multi' as const, ko: '특별히 마음에 들거나 기억에 남는 기능을 모두 골라 주세요.', options: features}
    : {type: 'likert5' as const, options: item.options?.map(label => label.replace(/^7 /, '5 '))}),
}));
export const questions = (section: Section, version = 4) =>
  (version === 3 ? legacyItems : studyItems).filter(item => item.block === section);
export const answered = (section: Section, answers: Record<string, string>, version = 4) =>
  questions(section, version).every(item => Boolean(answers[item.id]?.trim()));
/** 사후 설문 쪽 나누기입니다. 1번(가로로 넘기는 카드)은 혼자 한 쪽에 두어 세로 넘김과 겹치지 않게 하고, 2~5번은 다음 쪽에 둡니다(2026-12-16 팀 요청). */
export const postPages = (version = 4) => {
  const items = questions('post', version);
  return [items.slice(0, 1), items.slice(1)];
};
