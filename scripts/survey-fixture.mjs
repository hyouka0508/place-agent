/**
 * 시험 스크립트가 함께 쓰는 사전설문 답입니다.
 * 아라는 주최자에 맞게, 재연과 지원은 초대받는 쪽에 맞게 답합니다.
 * chooseAra는 세 사람의 답을 보내고 GPT 없이(점수로) 주최자를 고르게 해서 아라를 주최자로 만듭니다.
 */
export const HOST_SURVEY = {
  visits: '매일',
  uses: ['음식점이나 카페 찾기', '방문자 리뷰나 블로그 리뷰 보기', '예약이나 주문'],
  role: '내가 먼저 만나자고 했고, 장소도 내가 정했다',
  gather: ['한 사람이 후보 링크를 올리고 다른 사람의 반응을 본다'],
  decide: '주최하는 사람이 정한다',
};

export const GUEST_SURVEY = {
  visits: '한 달에 몇 번',
  uses: ['길찾기(대중교통, 자동차, 도보)'],
  role: '다른 사람이 만나자고 했고, 나는 정해진 대로 따랐다',
  gather: ['단톡방에서 각자 말한다'],
  decide: '투표나 다수결로 정한다',
};

/** 세 사람이 사전설문에 답하고, 점수로 아라를 주최자로 고릅니다. */
export async function chooseAra(vite, store, act) {
  const host = await vite.ssrLoadModule('/server/host-service.ts');
  await act('ara', {type: 'submitSurvey', name: '유아라', answers: HOST_SURVEY});
  await act('jaeyeon', {type: 'submitSurvey', name: '심재연', answers: GUEST_SURVEY});
  await act('jiwon', {type: 'submitSurvey', name: '유지원', answers: GUEST_SURVEY});
  const result = await host.pickHost(store, {});
  if (result.body.host !== 'ara') throw new Error(`아라가 주최자가 아닙니다: ${JSON.stringify(result.body)}`);
}
