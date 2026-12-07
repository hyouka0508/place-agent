/**
 * 사전설문으로 주최자를 고르는 흐름을 OpenAI 키 없이 시험합니다.
 * - 주최자를 정하기 전에는 사전설문만 받는지
 * - 세 사람이 모두 답하면 GPT(시험용 모델)가 고른 사람이 주최자가 되는지
 * - 아라가 아닌 사람(지원)이 주최자여도 만남 만들기부터 예약까지 이어지는지
 * - GPT가 없으면 점수로 고르는지, 사전설문을 넣기 전에 만든 방은 아라가 주최자인지
 *
 * 실행: node scripts/check-host.mjs
 */
import {createServer} from 'vite';
import {MockLanguageModelV4} from 'ai/test';
import {GUEST_SURVEY, HOST_SURVEY} from './survey-fixture.mjs';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
let failed = 0;
const check = (label, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? '통과' : '실패'}  ${label}${!ok && detail ? ` (${detail})` : ''}`);
};

/** 정해진 JSON을 한 번에 돌려주는 시험용 모델입니다. */
function modelReturning(json) {
  return new MockLanguageModelV4({
    doGenerate: async () => ({
      content: [{type: 'text', text: JSON.stringify(json)}],
      finishReason: {unified: 'stop', raw: undefined},
      usage: {
        inputTokens: {total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined},
        outputTokens: {total: 1, text: 1, reasoning: undefined},
      },
      warnings: [],
    }),
  });
}

try {
  const rooms = await vite.ssrLoadModule('/server/room-service.ts');
  const hostService = await vite.ssrLoadModule('/server/host-service.ts');
  const shared = await vite.ssrLoadModule('/src/shared/room.ts');

  const newRoom = () => {
    const store = rooms.createMemoryStore();
    const act = async (user, action) => {
      const result = await rooms.postAction(store, {user, action}, {isRequired: false});
      if (result.status !== 200) throw new Error(JSON.stringify(result.body));
      return result.body;
    };
    const read = async () => JSON.parse(await store.read());
    return {store, act, read};
  };

  /* ---------- 1. 사전설문 받기 ---------- */
  {
    const {act, read} = newRoom();
    const before = await act('ara', {type: 'finishOnboarding'});
    await act('ara', {type: 'submitSurvey', name: '  ', answers: HOST_SURVEY});
    check('이름이 비어 있으면 받지 않음', !(await read())?.people?.ara?.survey);
    check('주최자를 정하기 전에는 온보딩을 마칠 수 없음', before.people.ara.onboarding === 'entry');
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: {...HOST_SURVEY, role: '없는 선택지'}});
    check('선택지에 없는 답은 받지 않음', !(await read())?.people?.ara?.survey);
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: {...HOST_SURVEY, uses: []}});
    check('빠진 질문이 있으면 받지 않음', !(await read())?.people?.ara?.survey);
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: HOST_SURVEY});
    await act('jaeyeon', {type: 'submitSurvey', name: '이준', answers: GUEST_SURVEY});
    let room = await read();
    check('두 사람이 답해도 아직 고르지 않음', room.hostPick === undefined && room.host === null);
    await act('jiwon', {type: 'submitSurvey', name: '박서연', answers: {...GUEST_SURVEY, uses: ['기타'], etc: {uses: '친구 집 찾기'}}});
    room = await read();
    check('세 사람이 답하면 고를 차례가 됨', room.hostPick?.state === 'waiting');
    check('기타에 쓴 글을 저장함', room.people.jiwon.survey.etc?.uses === '친구 집 찾기');
    check('적은 이름을 저장하고 부르는 이름을 만듦', room.people.jiwon.name === '박서연' && shared.nameOf(room, 'jiwon') === '서연' && shared.nameOf(room, 'jaeyeon') === '이준');
    check('예시 순위 이유의 이름 자리에 적은 이름을 넣음', shared.fillNames(room, '{jiwon} 님 조건') === '서연 님 조건');
  }

  /* ---------- 2. GPT가 지원을 고르고, 지원이 주최자로 끝까지 진행 ---------- */
  {
    const {store, act, read} = newRoom();
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: HOST_SURVEY});
    await act('jaeyeon', {type: 'submitSurvey', name: '이준', answers: GUEST_SURVEY});
    await act('jiwon', {type: 'submitSurvey', name: '박서연', answers: GUEST_SURVEY});
    const reason = '최근 약속에서 장소 정하기를 도왔고, 네이버 지도를 자주 써서 이번 만남의 주최를 맡겼어요.';
    const testModel = modelReturning({host: 'jiwon', reason});
    const first = await hostService.pickHost(store, {testModel});
    const second = await hostService.pickHost(store, {testModel});
    let room = await read();
    check('GPT가 고른 지원이 주최자가 됨', first.status === 200 && room.host === 'jiwon');
    check('이유와 GPT가 골랐다는 표시를 저장함', room.hostPick?.state === 'done' && room.hostPick.reason === reason && room.hostPick.byAi);
    check('지원의 초대 상태가 주최자', room.people.jiwon.invite === 'host' && room.people.ara.invite === 'none');
    check('한 번 고른 뒤 다시 부르면 409', second.status === 409);

    for (const user of ['ara', 'jaeyeon', 'jiwon']) {
      await act(user, {type: 'closeHostNotice'});
      await act(user, {type: 'finishOnboarding'});
    }
    await act('ara', {type: 'say', text: '12일 저녁에 동기들 만날 장소 찾아줘'});
    room = await read();
    check('아라의 첫 말로는 만남을 만들지 않음', !room.meeting);
    await act('jiwon', {type: 'say', text: '12일 저녁에 동기들 만날 장소 찾아줘'});
    room = await read();
    check('지원의 첫 말로 만남을 만듦', room.meeting && room.people.jiwon.feed.at(-1)?.card?.kind === 'meetingSummary');
    await act('ara', {type: 'invite', invitees: ['jaeyeon']});
    check('아라는 초대할 수 없음', !(await read()).invited);
    await act('jiwon', {type: 'invite', invitees: ['ara', 'jaeyeon']});
    room = await read();
    const invite = room.people.ara.feed.at(-1);
    check('아라가 지원이 적은 이름(박서연 → 서연)으로 초대를 받음', room.people.ara.invite === 'pending' && invite?.text?.startsWith('서연님이'));
    for (const user of ['ara', 'jaeyeon']) await act(user, {type: 'respondInvite', accept: true});
    for (const user of ['jiwon', 'ara', 'jaeyeon']) {
      await act(user, {type: 'useSaved', start: '출발지'});
      await act(user, {type: 'submitConditions', foods: ['회']});
    }
    room = await read();
    check('주최자 지원에게 조건 취합 카드가 감', room.people.jiwon.feed.some((entry) => entry.card?.kind === 'aggregate'));
    await act('jiwon', {type: 'requestRecommend'});
    await act('jiwon', {type: 'chooseRegion', region: 'gangnam'});
    room = await read();
    const notice = room.people.ara.feed.findLast((entry) => entry.card?.kind === 'recommend');
    check('아라는 지원이 정한 지역으로 추천을 받음', notice?.text?.startsWith('서연 님이 만날 지역을'));
    for (const user of ['jiwon', 'ara', 'jaeyeon']) {
      await act(user, {type: 'startVote'});
      await act(user, {type: 'toggleVote', place: 'jamaesusan'});
      await act(user, {type: 'finishVote'});
    }
    await act('ara', {type: 'startReservation'});
    check('아라는 예약을 시작할 수 없음', !(await read()).people.ara.feed.some((entry) => entry.card?.kind === 'reservation'));
    await act('jiwon', {type: 'startReservation'});
    await act('jiwon', {type: 'reserve', seat: '룸', mood: '조용한 곳', request: ''});
    room = await read();
    const reserved = room.people.jaeyeon.feed.at(-1);
    check('지원이 예약하고 재연이 알림을 받음', room.reservation?.seat === '룸' && reserved?.text?.startsWith('서연 님이'));
  }

  /* ---------- 3. GPT가 없으면 점수로 고름 ---------- */
  {
    const {store, act, read} = newRoom();
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: GUEST_SURVEY});
    await act('jaeyeon', {type: 'submitSurvey', name: '이준', answers: HOST_SURVEY});
    await act('jiwon', {type: 'submitSurvey', name: '박서연', answers: GUEST_SURVEY});
    await hostService.pickHost(store, {});
    const room = await read();
    check('키가 없으면 점수가 가장 높은 재연을 고름', room.host === 'jaeyeon' && room.hostPick?.byAi === false);
  }

  /* ---------- 4. GPT가 실패하면 점수로 고름 ---------- */
  {
    const {store, act, read} = newRoom();
    await act('ara', {type: 'submitSurvey', name: '김하늘', answers: GUEST_SURVEY});
    await act('jaeyeon', {type: 'submitSurvey', name: '이준', answers: GUEST_SURVEY});
    await act('jiwon', {type: 'submitSurvey', name: '박서연', answers: HOST_SURVEY});
    const broken = new MockLanguageModelV4({doGenerate: async () => Promise.reject(new Error('시험용 실패'))});
    const originalError = console.error;
    console.error = () => {};
    await hostService.pickHost(store, {testModel: broken});
    console.error = originalError;
    const room = await read();
    check('GPT가 실패하면 점수로 지원을 고름', room.host === 'jiwon' && room.hostPick?.byAi === false);
  }

  /* ---------- 5. 사전설문을 넣기 전에 만든 방 ---------- */
  {
    const legacy = shared.initialRoom();
    delete legacy.host;
    legacy.people.ara.invite = 'host';
    const store = rooms.createMemoryStore();
    await store.writeIfUnchanged(null, JSON.stringify(legacy));
    await rooms.postAction(store, {user: 'ara', action: {type: 'finishOnboarding'}}, {isRequired: false});
    await rooms.postAction(store, {user: 'ara', action: {type: 'say', text: '동기들 만날 곳 찾아줘'}}, {isRequired: false});
    const room = JSON.parse(await store.read());
    check('예전 방은 아라가 주최자로 만남을 만듦', shared.hostOf(room) === 'ara' && room.meeting);
  }
} finally {
  await vite.close();
}

if (failed > 0) {
  console.log(`\n${failed}개 실패`);
  process.exit(1);
}
console.log('\n모두 통과');
