/**
 * 저장된 조건(C01)에서 '고치기'를 누른 뒤 입력창에 쓴 말로 조건이 바뀌는지 시험합니다. OpenAI 키 없이 시험용 모델을 씁니다.
 * - 고치는 중: GPT가 돌려준 값으로 조건이 바뀌고, 답 아래에 새 '저장된 조건' 카드가 붙어야 합니다.
 * - '그대로 쓰기'를 누르면 고치는 상태가 끝나고 이번 만남 조건(C02)으로 넘어가야 합니다.
 * - 고치는 중이 아닐 때 GPT가 같은 값을 돌려줘도 조건은 바뀌지 않아야 합니다.
 *
 * 실행: node scripts/check-edit.mjs
 */
import {createServer} from 'vite';
import {simulateReadableStream} from 'ai';
import {MockLanguageModelV4} from 'ai/test';
import {chooseAra} from './survey-fixture.mjs';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
let failed = 0;
const check = (label, ok) => {
  if (!ok) failed++;
  console.log(`${ok ? '통과' : '실패'}  ${label}`);
};

/** 정해진 JSON을 돌려주는 시험용 모델입니다. */
const modelReturning = (json) =>
  new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          {type: 'text-start', id: 't'},
          {type: 'text-delta', id: 't', delta: JSON.stringify(json)},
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

// 재연의 처음 조건은 대중교통, 못 먹는 음식 없음입니다.
const CAR = {
  text: '이동 수단을 대중교통에서 자동차로 바꾸고, 못 먹는 음식에 견과류를 넣었어요. 아래 카드를 확인하고 그대로 쓰기를 눌러 주세요.',
  mascot: 'Talking',
  place: 'none',
  profile: {transport: '자동차', cantEat: ['없음', '견과류'], avoid: null, budget: null},
};

try {
  const rooms = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const prompt = await vite.ssrLoadModule('/server/agent-prompt.ts');
  const store = rooms.createMemoryStore();
  const act = async (user, action) => {
    const result = await rooms.postAction(store, {user, action}, {isRequired: false});
    if (result.status !== 200) throw new Error(JSON.stringify(result.body));
  };
  const read = async () => JSON.parse(await store.read());
  const reply = async (user, json) => {
    const pending = (await read()).people[user].feed.at(-1);
    const response = await chat.streamReply(store, {user, entryId: pending.id}, {testModel: modelReturning(json)});
    await response.body.pipeTo(new WritableStream());
    return pending.id;
  };

  // 재연이 초대를 받아들여 저장된 조건 카드를 봅니다.
  await chooseAra(vite, store, act);
  await act('ara', {type: 'finishOnboarding'});
  await act('ara', {type: 'say', text: '12일 저녁에 동기들 만날 장소 찾아줘'});
  await act('ara', {type: 'invite', invitees: ['jaeyeon', 'jiwon']});
  await act('jaeyeon', {type: 'finishOnboarding'});
  await act('jaeyeon', {type: 'respondInvite', accept: true});

  // 고치는 중이 아닐 때는 GPT가 값을 돌려줘도 바꾸지 않습니다.
  const before = (await read()).people.jaeyeon.profile.transport;
  await act('jaeyeon', {type: 'say', text: '차로 갈게'});
  await reply('jaeyeon', CAR);
  let room = await read();
  check('고치기 전에는 조건을 바꾸지 않음', room.people.jaeyeon.profile.transport === before && room.people.jaeyeon.feed.at(-1).card === undefined);

  // '고치기'를 누르고 입력창에 씁니다.
  await act('jaeyeon', {type: 'editSaved'});
  room = await read();
  const built = prompt.buildPrompt(room, 'jaeyeon', room.people.jaeyeon.feed.at(-1).id);
  check('고치는 중이면 답 형식에 profile 칸이 있음', built.canEditProfile === true);
  check("지시문이 '고치기'를 다시 누르라고 하지 않음", built.system.includes("'고치기'를 누르라고 안내하지 않습니다"));

  await act('jaeyeon', {type: 'say', text: '버스가 아니라 차로 갈 거고, 견과류는 못 먹어'});
  const replyId = await reply('jaeyeon', CAR);
  room = await read();
  const person = room.people.jaeyeon;
  const saved = person.feed.find((entry) => entry.id === replyId);
  check('이동 수단이 자동차로 바뀜', person.profile.transport === '자동차');
  check("'없음'과 다른 음식이 함께 오면 '없음'을 뺌", JSON.stringify(person.profile.cantEat) === '["견과류"]');
  check('답 아래에 새 저장된 조건 카드가 붙음', saved.card?.kind === 'savedConditions' && saved.gpt?.state === 'done');

  // 바꾼 값이 같으면 카드를 다시 붙이지 않습니다.
  await act('jaeyeon', {type: 'say', text: '차로 해 줘'});
  const sameId = await reply('jaeyeon', CAR);
  room = await read();
  check('바뀐 것이 없으면 카드를 붙이지 않음', room.people.jaeyeon.feed.find((entry) => entry.id === sameId).card === undefined);

  // '그대로 쓰기'로 넘어갑니다.
  await act('jaeyeon', {type: 'useSaved', start: '안양'});
  room = await read();
  check("'그대로 쓰기' 뒤에는 고치는 상태가 끝남", room.people.jaeyeon.cond === 'input' && room.people.jaeyeon.editingSaved === undefined);
} finally {
  await vite.close();
}
if (failed > 0) {
  console.error(`\n${failed}개가 기대와 다릅니다.`);
  process.exit(1);
}
