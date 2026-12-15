/**
 * 채팅으로 카드 버튼 누르기와 미리 데우기 검사입니다(2026-12-16). 키와 네트워크 없이 돕니다.
 *
 * 확인하는 것
 * - 지역 카드 앞에서 '사당으로 할게'처럼 쓰면 모델을 기다리지 않고 '정하기' 버튼과 같은 일을 함(말풍선은 다시 붙이지 않음)
 * - 묻는 말('사당으로 할까?')은 버튼을 누르지 않음
 * - 모델이 press를 고르면 같은 일을 하고, 지금 없는 버튼이면 하지 않음
 * - 식당 추천받기, 투표(순서·이름), 최종 장소 정하기, 예약 동의까지 채팅으로 진행
 * - 지시문에 '지금 누를 수 있는 버튼' 목록
 * - 미리 데우기(warmUp): 키가 없으면 모델을 부르지 않고, 있으면 짧게 한 번 부르고 10분 안에는 다시 부르지 않음, 저장소를 쓰지 않음
 *
 * 실행: npm run check:press
 */
import {createServer} from 'vite';
import {simulateReadableStream} from 'ai';
import {MockLanguageModelV4} from 'ai/test';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
let failed = 0;
let passed = 0;

function check(name, ok, detail) {
  if (ok) {
    passed += 1;
    return;
  }
  failed += 1;
  console.error(`✗ ${name}${detail !== undefined ? `\n  ${typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 800)}` : ''}`);
}

const usage = {
  inputTokens: {total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined},
  outputTokens: {total: 1, text: 1, reasoning: undefined},
};

function mockModel(json, calls = []) {
  return new MockLanguageModelV4({
    doStream: async () => {
      calls.push('stream');
      return {
        stream: simulateReadableStream({
          chunks: [
            {type: 'text-start', id: 't'},
            {type: 'text-delta', id: 't', delta: JSON.stringify(json)},
            {type: 'text-end', id: 't'},
            {type: 'finish', finishReason: {unified: 'stop', raw: undefined}, usage},
          ],
        }),
      };
    },
    doGenerate: async () => {
      calls.push('generate');
      return {content: [{type: 'text', text: '네'}], finishReason: {unified: 'stop', raw: undefined}, usage, warnings: []};
    },
  });
}

const EMPTY_REPLY = {
  button: null, ranks: null, hub: null, rank: null, placeName: null, budget: null, foods: null, avoid: null, transport: null,
  to: null, message: null, date: null, time: null, people: null, text: '', mascot: 'Default',
};

try {
  const service = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const prompt = await vite.ssrLoadModule('/server/agent-prompt.ts');
  const roomLib = await vite.ssrLoadModule('/src/shared/room.ts');
  const placesLib = await vite.ssrLoadModule('/src/shared/places.ts');
  const buttons = await vite.ssrLoadModule('/src/shared/v2/chatButtons.ts');

  const backend = service.createMemoryBackend();
  const auth = {password: 'test-password', isRequired: true};
  let t = 1_800_000_000_000;
  const now = () => t;
  const get = async (sid) => (await service.getRoom(backend, {sid}, auth, now)).body;
  const post = async (sid, action) => {
    const res = await service.postAction(backend, {sid, user: 'me', action}, auth, now);
    if (res.status !== 200) throw new Error(`POST ${action.type} ${res.status} ${JSON.stringify(res.body)}`);
    return res.body;
  };
  const raw = async (sid) => JSON.parse(await backend.room(sid).read());
  const lastCard = (room, kind) => [...room.people.me.feed].reverse().find((e) => e.from === 'agent' && e.card?.kind === kind)?.card;
  const userTexts = (room) => room.people.me.feed.filter((e) => e.from === 'user').map((e) => e.text);

  let ip = 1;
  async function regionRoom() {
    const res = await service.createSession(backend, {}, auth, `10.8.0.${ip++}`, now, () => 0.3);
    const sid = res.body.sid;
    await post(sid, {type: 'goOnboarding', step: 'intro'});
    await post(sid, {type: 'goOnboarding', step: 'connect'});
    await post(sid, {type: 'saveServices', services: ['calendar', 'contacts']});
    await post(sid, {type: 'finishOnboarding'});
    await post(sid, {type: 'say', text: '토요일 저녁 모임 장소 정해 줘'});
    await post(sid, {type: 'setConditions', conditions: {start: 'jamsil', transport: 'transit', budget: '2~3만원', foods: ['국물'], avoid: ['날것'], hidden: []}});
    return sid;
  }
  /** 입력창에 쓰고 답을 끝까지 받습니다. env를 주지 않으면 키가 없는 서버입니다(규칙만). */
  async function type(sid, text, env = {vars: {}}) {
    await post(sid, {type: 'say', text});
    const room = await get(sid);
    const pending = roomLib.pendingReply(room.people.me);
    if (!pending) throw new Error(`기다리는 말이 없어요: ${text}`);
    const response = await chat.streamReply(backend, {sid, entryId: pending.id, createdAt: room.createdAt}, {now, ...env});
    const streamed = await response.text();
    const after = await get(sid);
    const reply = after.people.me.feed.find((e) => e.id === pending.id);
    return {room: after, streamed, reply, raw: await raw(sid)};
  }

  /* ---------- 지역 카드: 규칙으로 바로 ---------- */
  let sid = await regionRoom();
  let room = await get(sid);
  const region = lastCard(room, 'region');
  const first = region?.hubs?.[0];
  check('지역 카드', room.recommend === 'region' && Boolean(first), room.recommend);
  check('추천 지역에 가게가 있음(시험 전제)', placesLib.HUBS_WITH_PLACES.includes(first.hub), first);
  {
    const r = await raw(sid);
    const {system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id);
    const list = system.split('## 지금 누를 수 있는 버튼')[1]?.slice(0, 400) ?? '';
    check('지시문: 누를 수 있는 버튼에 지역 정하기와 다른 지역 보기', list.includes('chooseRegion') && list.includes('otherRegion') && !list.includes('agreeBooking'), list);
  }
  const ask = await type(sid, `${first.area}으로 할까?`);
  check('묻는 말은 버튼을 누르지 않음', ask.room.hub === undefined && ask.room.recommend === 'region', ask.streamed);
  const choose = await type(sid, `${first.area}${/[가-힣]/.test(first.area.slice(-1)) && (first.area.charCodeAt(first.area.length - 1) - 0xac00) % 28 ? '으로' : '로'} 할게`);
  check('"OO으로 할게" → 지역이 정해짐', choose.room.hub === first.hub && choose.room.aggregateShown === true, {hub: choose.room.hub, streamed: choose.streamed});
  check('지역을 정한 뒤 조건 모음 카드', Boolean(lastCard(choose.room, 'aggregate')));
  check('말풍선을 다시 붙이지 않음', !userTexts(choose.room).some((text) => text.endsWith('정할게')), userTexts(choose.room));
  check('버튼을 누르라는 답이 없음', !JSON.stringify(choose.room.people.me.feed.slice(-3)).includes('누르면'), choose.room.people.me.feed.slice(-3));
  check('기록: chat_button chooseRegion, 규칙', (choose.raw.log ?? []).some((e) => e.type === 'chat_button' && e.payload.button === 'chooseRegion') && (choose.raw.log ?? []).some((e) => e.type === 'intent' && e.payload.intent === 'press' && e.payload.source === 'rule'));

  /* ---------- 조건 모음: 식당 추천받기 ---------- */
  const rec = await type(sid, '식당 추천해 줘');
  check('"식당 추천해 줘" → 후보 카드', rec.room.recommend === 'final' && Boolean(lastCard(rec.room, 'recommend')), rec.room.recommend);
  check('추천받은 뒤 말풍선 "추천받을게"를 붙이지 않음', !userTexts(rec.room).includes('추천받을게'), userTexts(rec.room));

  /* ---------- 투표: 순서로 ---------- */
  const list = roomLib.currentPlaces(rec.room).map((item) => item.place);
  const vote = await type(sid, '1번에 투표할게');
  check('"1번에 투표할게" → 투표를 열고 1번에 투표', vote.room.voting === 'open' && vote.room.people.me.voteDone && JSON.stringify(vote.room.people.me.votes) === JSON.stringify([list[0]]), {voting: vote.room.voting, votes: vote.room.people.me.votes});
  check('투표했다는 답', vote.reply?.text?.includes('투표했어요'), vote.reply);
  check('친구 투표까지 모여 정할 차례', roomLib.isDeciding(vote.room), vote.room.voteResult);

  {
    // 묻는 말, 거절은 최종 장소를 정하지 않습니다.
    const deciding = await raw(sid);
    for (const [text, want] of [['민지는 왜 1번에 투표했어', undefined], ['2번 빼고 투표하자', undefined], ['2번으로 정할게', 'chooseFinal']]) {
      const got = buttons.pressFromText(text, deciding)?.button;
      check(`규칙(최종 장소): "${text}" → ${want ?? '없음'}`, got === want, got);
    }
  }

  /* ---------- 최종 장소: 이름으로 ---------- */
  const target = vote.room.ballot[1] ?? vote.room.ballot[0];
  const head = placesLib.PLACES[target].name.split(/[ (]/)[0];
  const fin = await type(sid, `${head}로 정할게`);
  check('"가게로 정할게" → 최종 장소', fin.room.finalPlace === target, {final: fin.room.finalPlace, target, head});
  check('최종 장소 말풍선을 다시 붙이지 않음', userTexts(fin.room).filter((text) => text.includes(head)).length === 1, userTexts(fin.room));

  /* ---------- 예약: 동의 ---------- */
  const book = await type(sid, '예약해 줘');
  check('"예약해 줘" → 예약 확인', book.room.reservation?.status === 'draft', book.room.reservation);
  {
    const draft = await raw(sid);
    for (const [text, want] of [['동의 안 해', undefined], ['개인정보 동의하면 진짜 예약 진행돼', undefined], ['이대로 예약 요청해 줘', 'agreeBooking']]) {
      const got = buttons.pressFromText(text, draft)?.button;
      check(`규칙(예약): "${text}" → ${want ?? '없음'}`, got === want, got);
    }
  }
  const agree = await type(sid, '이대로 예약 요청해 줘');
  check('"이대로 예약 요청해 줘" → 예약 요청', agree.room.reservation && agree.room.reservation.status !== 'draft', agree.room.reservation);

  /* ---------- 모델이 press를 고를 때 ---------- */
  sid = await regionRoom();
  room = await get(sid);
  const second = lastCard(room, 'region').hubs[0];
  const viaModel = await type(sid, '음 거기 괜찮은 듯 확정', {testModel: mockModel({intent: 'press', ...EMPTY_REPLY, button: 'chooseRegion'})});
  check('모델 press(chooseRegion) → 지역이 정해짐', viaModel.room.hub === second.hub, {hub: viaModel.room.hub, reply: viaModel.reply});
  check('기록: press, llm', (viaModel.raw.log ?? []).some((e) => e.type === 'intent' && e.payload.intent === 'press' && e.payload.source === 'llm'));
  const wrong = await type(sid, '예약 동의할게', {testModel: mockModel({intent: 'press', ...EMPTY_REPLY, button: 'agreeBooking'})});
  check('지금 없는 버튼이면 하지 않고 안내', !wrong.room.reservation && wrong.reply?.text?.includes('지금은 그 일을 할 수 없어요'), wrong.reply);
  const voteModel = await type(sid, '식당 보여 줘');
  check('규칙: "식당 보여 줘" → 추천', voteModel.room.recommend === 'final', voteModel.room.recommend);
  const names = roomLib.currentPlaces(voteModel.room).map((item) => item.place);
  const two = await type(sid, '둘째랑 셋째 둘 다 좋아, 그 두 곳으로 투표', {testModel: mockModel({intent: 'press', ...EMPTY_REPLY, button: 'vote', ranks: [2, 3]})});
  check('모델 press(vote, ranks 2·3) → 두 곳 투표', two.room.people.me.voteDone && two.room.people.me.votes.length === 2 && two.room.people.me.votes.includes(names[1]) && two.room.people.me.votes.includes(names[2]), two.room.people.me.votes);

  /* ---------- 규칙 단위 ---------- */
  {
    const fresh = await raw(await regionRoom());
    const area = lastCard(fresh, 'region').hubs[0].area;
    const cases = [
      [`${area} 좋아`, 'chooseRegion'],
      ['거기로 정하자', 'chooseRegion'],
      [`${area}으로 할까?`, undefined],
      [`${area} 말고 다른 데`, undefined],
      ['다른 지역 보여 줘', 'otherRegion'],
      ['1번에 투표할게', undefined],
      ['이대로 예약해 줘', undefined],
      ['왜 거기로 추천했어', undefined],
      ['거기로 안 갈래', undefined],
    ];
    for (const [text, want] of cases) {
      const got = buttons.pressFromText(text, fresh)?.button;
      check(`규칙: "${text}" → ${want ?? '없음'}`, got === want, got);
    }
    check('순서 읽기', JSON.stringify(buttons.ranksInText('2번이랑 세 번째')) === JSON.stringify([2, 3]), buttons.ranksInText('2번이랑 세 번째'));
  }

  /* ---------- 미리 데우기 ---------- */
  {
    const before = JSON.stringify(await Promise.all((await backend.listMeta()).map((m) => backend.room(m.sid).read())));
    const none = await chat.warmUp({vars: {}});
    check('키가 없으면 모델을 부르지 않음', none.ok === false && none.provider === 'none' && none.model === false, none);
    const calls = [];
    const model = mockModel({}, calls);
    const one = await chat.warmUp({testModel: model});
    const two = await chat.warmUp({testModel: model});
    check('키가 있으면 짧게 한 번 부름', one.ok && one.model && calls.filter((c) => c === 'generate').length === 1, {one, calls});
    check('10분 안에는 다시 부르지 않음', two.ok && !two.model && calls.length === 1, {two, calls});
    const after = JSON.stringify(await Promise.all((await backend.listMeta()).map((m) => backend.room(m.sid).read())));
    check('미리 데우기는 저장소를 쓰지 않음', before === after);
  }
} catch (error) {
  failed += 1;
  console.error('✗ 검사 중 오류', error);
} finally {
  await vite.close();
}

console.log(`${failed === 0 ? '✓' : '✗'} 채팅 버튼·미리 데우기 검사: ${passed}개 통과, ${failed}개 실패`);
process.exit(failed === 0 ? 0 : 1);
