/**
 * 추천을 본 뒤 쓴 글 가운데 빼 달라는 말에만 '빼는 이유' 카드(E01)가 열리는지 시험합니다.
 * 질문이나 다른 후보를 가리키는 말에는 GPT가 답할 자리('답을 기다리는 말')가 생겨야 합니다.
 *
 * 실행: node scripts/check-remove.mjs
 */
import {createServer} from 'vite';
import {simulateReadableStream} from 'ai';
import {MockLanguageModelV4} from 'ai/test';
import {chooseAra} from './survey-fixture.mjs';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
let failed = 0;
try {
  const rooms = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const testModel = new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          {type: 'text-start', id: 't'},
          {type: 'text-delta', id: 't', delta: '{"text":"조건을 보고 골랐어요.","mascot":"Talking","place":"none"}'},
          {type: 'text-end', id: 't'},
          {
            type: 'finish',
            finishReason: {unified: 'stop', raw: undefined},
            usage: {
              inputTokens: {total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined},
              outputTokens: {total: 1, text: 1, reasoning: undefined},
            },
          },
        ],
      }),
    }),
  });

  /** 마지막 GPT 답을 시험용 모델로 끝냅니다. */
  const finishReply = async (store) => {
    const pending = JSON.parse(await store.read()).people.ara.feed.at(-1);
    const response = await chat.streamReply(store, {user: 'ara', entryId: pending.id}, {testModel});
    await response.body.pipeTo(new WritableStream());
  };

  /** 강남으로 정해 추천 카드가 나온 방을 새로 만듭니다. */
  const setup = async () => {
    const store = rooms.createMemoryStore();
    const act = async (user, action) => {
      const result = await rooms.postAction(store, {user, action}, {isRequired: false});
      if (result.status !== 200) throw new Error(JSON.stringify(result.body));
    };
    await chooseAra(vite, store, act);
    await act('ara', {type: 'finishOnboarding'});
    await act('ara', {type: 'say', text: '12일 저녁에 동기들 만날 장소 찾아줘'});
    await act('ara', {type: 'invite', invitees: ['jaeyeon', 'jiwon']});
    for (const user of ['jaeyeon', 'jiwon']) {
      await act(user, {type: 'finishOnboarding'});
      await act(user, {type: 'respondInvite', accept: true});
    }
    for (const user of ['ara', 'jaeyeon', 'jiwon']) {
      await act(user, {type: 'useSaved', start: '출발지'});
      await act(user, {type: 'submitConditions', foods: ['회']});
    }
    await act('ara', {type: 'requestRecommend'});
    await act('ara', {type: 'chooseRegion', region: 'gangnam'});
    return {store, act};
  };

  // [보낸 글, 카드가 열려야 하는지]
  const cases = [
    ['각 장소의 이동 시간은 어떻게 계산했어?', false],
    ['왜 자매수산이 1순위야?', false],
    ['3순위는 빼줘', true],
    ['빼 주세요', true],
    ['할머니의 부뚜막은 제외해 줘', true],
    ['마지막 후보 지워 줘', true],
    ['1순위 빼줘', false],
    ['구구당은 빼 주세요', false],
  ];
  // 추천 카드 바로 뒤에 쓴 경우와, 질문을 하고 GPT 답을 받은 뒤에 쓴 경우를 모두 봅니다.
  for (const askFirst of [false, true]) {
    console.log(askFirst ? '\n질문과 GPT 답 뒤에 쓴 글' : '추천 카드 바로 뒤에 쓴 글');
    for (const [text, shouldOpen] of cases) {
      const {store, act} = await setup();
      if (askFirst) {
        await act('ara', {type: 'say', text: '추천 이유가 궁금해'});
        await finishReply(store);
      }
      await act('ara', {type: 'say', text});
      const last = JSON.parse(await store.read()).people.ara.feed.at(-1);
      const opened = last.card?.kind === 'rejectReason';
      const ok = opened === shouldOpen;
      if (!ok) failed++;
      console.log(`${ok ? '통과' : '실패'}  "${text}" → ${opened ? '빼는 이유 카드' : last.gpt ? 'GPT 답' : '다른 말'}`);
    }
  }
} finally {
  await vite.close();
}
if (failed > 0) {
  console.error(`\n${failed}개가 기대와 다릅니다.`);
  process.exit(1);
}
