/**
 * GPT 답 흐름을 OpenAI 키 없이 시험하는 스크립트입니다.
 * 실제 GPT 대신 정해진 글을 조금씩 돌려주는 시험용 모델을 써서, 글자가 차례로 오는지와 답이 방에 저장되는지 봅니다.
 *
 * 실행: node scripts/check-chat.mjs
 */
import {createServer} from 'vite';
import {simulateReadableStream} from 'ai';
import {MockLanguageModelV4} from 'ai/test';
import {chooseAra} from './survey-fixture.mjs';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
try {
  const rooms = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const prompt = await vite.ssrLoadModule('/server/agent-prompt.ts');
  const store = rooms.createMemoryStore();
  const act = async (user, action) => {
    const result = await rooms.postAction(store, {user, action}, {isRequired: false});
    if (result.status !== 200) throw new Error(JSON.stringify(result.body));
  };

  // 세 사람이 조건을 보내고 강남으로 정할 때까지 진행합니다.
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
    await act(user, {type: 'submitConditions', foods: user === 'jaeyeon' ? ['따뜻한 국물'] : ['회']});
  }
  await act('ara', {type: 'requestRecommend'});
  await act('ara', {type: 'chooseRegion', region: 'gangnam'});
  // 빼 달라는 말은 3순위 후보를 빼는 흐름(E01)으로 가므로, 투표를 시작한 뒤에 GPT에게 묻습니다.
  await act('ara', {type: 'startVote'});
  await act('ara', {type: 'say', text: '자매수산은 어떤 곳이야?'});

  let room = JSON.parse(await store.read());
  const pending = room.people.ara.feed.at(-1);
  console.log('기다리는 말:', pending.id, pending.gpt);

  const built = prompt.buildPrompt(room, 'ara', pending.id);
  console.log('\n--- 지시문(뒷부분) ---\n' + built.system.split('지금 상황:')[1]);
  console.log('\n--- 대화 ---\n' + built.prompt);

  const pieces = ['{"text":"자매수산은 회를', ' 먹을 수 있고 ', '조용한 자리가 있어요.","mascot":"Talking","place":"jamaesusan"}'];
  const testModel = new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunkDelayInMs: 50,
        chunks: [
          {type: 'text-start', id: 't'},
          ...pieces.map((delta) => ({type: 'text-delta', id: 't', delta})),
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

  const response = await chat.streamReply(store, {user: 'ara', entryId: pending.id}, {testModel});
  console.log('\n응답 상태:', response.status);
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  for (;;) {
    const {done, value} = await reader.read();
    if (done) break;
    console.log('받은 글자:', JSON.stringify(value));
  }

  room = JSON.parse(await store.read());
  const saved = room.people.ara.feed.find((entry) => entry.id === pending.id);
  console.log('\n저장된 답:', JSON.stringify({text: saved.text, mascot: saved.mascot, gpt: saved.gpt, card: saved.card?.kind, place: saved.card?.item?.place}));

  const again = await chat.streamReply(store, {user: 'ara', entryId: pending.id}, {testModel});
  console.log('같은 말에 다시 요청:', again.status);

  const ok = saved.gpt?.state === 'done' && saved.card?.item?.place === 'jamaesusan' && again.status === 409;
  console.log(ok ? '\n통과' : '\n실패');
  process.exitCode = ok ? 0 : 1;
} finally {
  await vite.close();
}
