/** 메모리 서버에서 플로우 A의 조건 입력, 지역 결정, 취합, 투표, 예약과 설문 내보내기를 검사합니다. */
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createServer} from 'vite';

const vite = await createServer({
  configFile: false,
  server: {middlewareMode: true, hmr: false, watch: null},
  appType: 'custom',
  logLevel: 'error',
});
try {
  const service = await vite.ssrLoadModule('/server/room-service.ts');
  const logs = await vite.ssrLoadModule('/server/log-service.ts');
  const input = await vite.ssrLoadModule('/src/assets/onboarding/conditionDraft.ts');
  const {studyItems, sequence, questions, answered} = await vite.ssrLoadModule('/src/survey/study.ts');
  const {ANSWER_COLUMNS, isValidAnswer} = await vite.ssrLoadModule('/src/survey/core.ts');

  const {voteHostId} = await vite.ssrLoadModule('/src/shared/room.ts');
  assert.deepEqual(
    sequence.map((group) => questions(group).length),
    [3, 3, 3, 3, 3, 5],
  );
  assert.equal(new Set(studyItems.map(({id}) => id)).size, 20);
  assert.equal(studyItems.filter(({type}) => type === 'multi').length, 1);
  for (const item of studyItems) {
    assert.ok(ANSWER_COLUMNS.includes(item.id));
    assert.equal(isValidAnswer(item, item.type === 'multi' ? '  ' : '8'), false);
    assert.equal(isValidAnswer(item, item.type === 'multi' ? '조건 취합;출발 알림' : '5'), true);
  }
  const empty = input.draftFromServices([]);
  assert.equal(input.draftToConditions(empty), null);
  const manual = input.draftFromMessage(empty, '홍대입구역에서 지하철로 갈게. 예산은 2~3만 원, 한식 먹고 싶어');
  assert.deepEqual(input.draftToConditions(manual), {
    start: 'hongdae',
    transport: 'transit',
    budget: '2~3만원',
    foods: ['한식'],
    avoid: [],
    hidden: [],
  });
  const edited = input.draftFromMessage(manual, '해산물은 빼고 조용한 곳이 좋아');
  assert.deepEqual(edited.avoid, ['해산물', '시끄러운 곳']);
  assert.deepEqual(edited.foods, ['한식']);
  const services = ['pay', 'blog'];
  const draft = input.draftFromServices(services);
  assert.deepEqual(input.missingConditions(draft), ['start']);
  assert.deepEqual(draft.avoid, ['날것']);
  // 빼고 싶은 것은 더하고, '~만'일 때만 바꿉니다. 먹고 싶은 것은 '~도'일 때만 더합니다.
  assert.deepEqual(input.draftFromMessage(draft, '매운 음식도 빼 줘').avoid, ['날것', '매운 음식']);
  assert.deepEqual(input.draftFromMessage(draft, '매운 음식 빼 줘').avoid, ['날것', '매운 음식']);
  assert.deepEqual(input.draftFromMessage(draft, '매운 음식만 빼 줘').avoid, ['매운 음식']);
  assert.deepEqual(input.draftFromMessage(manual, '고기도 먹고 싶어').foods, ['한식', '고기']);
  assert.deepEqual(input.draftFromMessage(manual, '고기 먹고 싶어').foods, ['고기']);
  const submitted = input.toggleHidden(input.draftFromMessage(draft, '잠실역에서 자동차로 갈게'), 'budget');
  assert.equal(submitted.transport, 'car');
  assert.deepEqual(submitted.edited, ['transport']);

  const auth = {password: 'local-test', isRequired: true};
  const backend = service.createMemoryBackend();
  const store = logs.createMemoryLogStore();
  const time = 1800000000000;
  const now = () => time;
  const session = await service.createSession(backend, {}, auth, '127.0.0.1', now);
  const {sid, room: initial} = session.body;
  let room = initial;
  const post = async (action) => {
    const result = await service.postAction(backend, {sid, user: 'me', action}, auth, now);
    assert.equal(result.status, 200, action.type);
    room = result.body;
  };
  const last = () => room.people.me.feed.at(-1).card;
  await post({type: 'goOnboarding', step: 'connect'});
  await post({type: 'saveServices', services});
  await post({type: 'finishOnboarding'});
  assert.equal(room.meeting, false);
  await post({type: 'say', text: '친구들과 만날 곳 함께 정하기'});
  assert.equal(room.people.me.cond, 'input');
  await post({type: 'setConditions', conditions: input.draftToConditions(submitted)});
  assert.equal(last().kind, 'region');
  const [first, ...others] = last().hubs;
  assert.equal(first.legs.length, 3);
  assert.ok(others.every((h) => h.transfers >= first.transfers));
  await post({type: 'chooseRegion', region: 'other'});
  assert.notEqual(first.hub, last().hubs[0].hub);
  await post({type: 'chooseRegion', region: last().hubs[0].hub});
  assert.equal(last().kind, 'aggregate');
  assert.equal(room.people.minji.conditions.budget, undefined);
  await post({type: 'requestRecommend'});
  assert.equal(last().kind, 'recommend');
  assert.equal(last().places.length, 3);
  assert.ok(last().places.every((p) => p.evidence.length > 0));
  await post({type: 'startVote'});
  assert.equal(room.voting, 'open');
  assert.equal(room.request, undefined);
  assert.equal(voteHostId(room.people.me), room.people.me.feed.at(-1).id);
  await post({type: 'toggleVote', place: room.ballot[0]});
  await post({type: 'finishVote'});
  assert.equal(last().kind, 'voteResult');
  await post({type: 'chooseFinal', place: last().top[0]});
  await post({type: 'startReservation', where: 'final_card'});
  await post({type: 'agreeBooking'});
  assert.equal(room.reservation.status, 'confirmed');

  const save = (answers, complete = false) =>
    logs.postLog(
      backend,
      store,
      {
        sid,
        attempt: 1,
        answers,
        complete,
        progress: JSON.stringify({phase: complete ? 'done' : 'demo', page: 0}),
      },
      now,
    );
  assert.equal((await save({V4_CONNECT_1: '0'})).status, 400);
  assert.equal((await save({V4_CONNECT_1: '1'}, true)).status, 400);
  assert.equal((await save({V4_CONNECT_1: '6'})).status, 400);
  assert.equal((await save({V4_POST_1: '조건 취합;조건 취합'})).status, 400);
  assert.ok(isValidAnswer(questions('connect', 3)[0], '7'));
  const answers = {S3: '동의해요'};
  for (const group of sequence) {
    assert.equal(answered(group, answers), false);
    for (const item of questions(group)) answers[item.id] = item.type === 'multi' ? '조건 취합;출발 알림' : '5';
    assert.ok(answered(group, answers));
    assert.equal((await save(answers, group === 'post')).status, 200);
  }
  assert.equal((await save(answers, true)).status, 200);
  assert.equal((await save({V4_CONNECT_1: '1'})).status, 200);
  assert.equal((await save({V3_CONNECT_1: '7'})).status, 400);
  const progress = (await logs.getOwnProgress(backend, store, sid)).body;
  assert.equal(progress.completed, true);
  assert.equal(JSON.parse(progress.progress).phase, 'done');
  assert.deepEqual(progress.answers, answers);
  const summary = password => logs.exportLog(backend, store, {kind: 'summary', password}, auth);
  assert.equal((await summary('wrong')).status, 401);
  assert.equal(service.deviceLabel('Macintosh', true), 'iPad · iPadOS');
  assert.equal(service.deviceLabel('Android Mobile'), '스마트폰 · Android');
  // 자세한 기기 이름(2026-12-16 팀 요청): 아이폰은 화면 크기로 모델 후보를, 크롬 계열은 힌트로 모델 번호와 버전을 씁니다.
  const iosSafari = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.1 Mobile/15E148 Safari/604.1';
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '393x852@3'}), 'iPhone 14 Pro · 15 · 15 Pro · 16 중 하나 · iOS 26.1');
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '852x393@3'}), 'iPhone 14 Pro · 15 · 15 Pro · 16 중 하나 · iOS 26.1');
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '402x874@3'}), 'iPhone 16 Pro · 17 · 17 Pro 중 하나 · iOS 26.1');
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '420x912@3'}), 'iPhone Air · iOS 26.1');
  // iOS 26을 깔 수 없는 XS는 후보에서 빠집니다.
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '375x812@3'}), 'iPhone 11 Pro · 12 mini · 13 mini 중 하나 · iOS 26.1');
  assert.equal(service.deviceLabel(iosSafari, true, {screen: '400x800@3'}), 'iPhone (화면 400x800) · iOS 26.1');
  assert.equal(service.deviceLabel('Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 CriOS/126.0 Mobile/15E148 Safari/604.1', true, {screen: '390x844@3'}),
    'iPhone 12 · 12 Pro · 13 · 13 Pro · 14 · 16e 중 하나 · iOS 17.5');
  const chromeAndroid = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';
  assert.equal(service.deviceLabel(chromeAndroid, true, {model: 'SM-S928N', platformVersion: '15.0.0'}), 'Galaxy S24 Ultra (SM-S928N) · Android 15');
  assert.equal(service.deviceLabel(chromeAndroid, true, {model: 'Pixel%209', platformVersion: '16.0.0'}), 'Pixel 9 · Android 16');
  assert.equal(service.deviceLabel(chromeAndroid, true), '스마트폰 · Android');
  assert.equal(service.deviceLabel('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/140.0', false, {platformVersion: '15.2.0'}), 'Mac · macOS 15.2');
  assert.equal(service.deviceLabel('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0', false, {platformVersion: '15.0.0'}), 'PC · Windows 11');
  assert.equal(service.deviceLabel('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/26.1 Safari/605.1.15'), 'Mac · macOS');
  await service.getRoom(backend, {sid, userAgent: 'iPhone'}, auth, now);
  await service.getRoom(backend, {sid, password: auth.password, userAgent: 'Windows'}, auth, now);
  const report = await summary(auth.password);
  assert.equal(report.status, 200);
  assert.ok(!report.body.includes(sid));
  const [row] = JSON.parse(report.body).rows;
  assert.equal(row.device, 'iPhone · iOS');
  assert.equal(row.count, 20);
  assert.equal(row.completed, true);
  assert.equal(row.stage, '제출 완료');
  for (const kind of ['responses', 'codebook']) {
    const file = await logs.exportLog(backend, store, {kind, password: auth.password}, auth);
    assert.equal(file.status, 200);
    assert.ok(studyItems.every(({id, ko}) => file.body.includes(id) && (kind === 'responses' || file.body.includes(ko))));
    if (process.env.STUDY_TEST_OUT) writeFileSync(join(process.env.STUDY_TEST_OUT, kind + '.csv'), file.body);
  }
  const reset = (target, password = auth.password) => logs.resetParticipants(backend, store, target, password, auth);
  const preview = password => logs.exportLog(backend, store, {kind: 'preview', password}, auth);
  assert.equal((await preview('wrong')).status, 401);
  const second = await service.createSession(backend, {}, auth, '127.0.0.1', now);
  await logs.postLog(backend, store, {sid: second.body.sid, attempt: 1, answers: {S3: '동의해요'}}, now);
  const one = {scope: 'one', rid: row.rid, attempt: 1};
  assert.equal((await reset({scope: 'all'}, 'wrong')).status, 401);
  assert.equal((await reset({scope: 'all', rid: row.rid})).status, 400);
  // 개별 초기화는 그 참여자의 설문 결과를 지웁니다(2026-12-16 팀 요청). 다른 참여자(second)의 답은 남습니다.
  assert.deepEqual((await reset(one)).body, {reset: 1, failed: 0, cleared: 1});
  assert.deepEqual(await store.readAnswers(sid, 1), {});
  assert.deepEqual(await store.readEvents(sid, 1), []);
  assert.equal(await store.readSnapshot(sid, 1), null);
  assert.deepEqual(await store.readAnswers(second.body.sid, 1), {S3: '동의해요'});
  const afterOne = await logs.exportLog(backend, store, {kind: 'responses', password: auth.password}, auth);
  assert.ok(!afterOne.body.includes(row.rid + '-1'), '개별 초기화 뒤 그 참여자의 응답이 CSV에 남으면 안 돼요');
  assert.deepEqual(JSON.parse((await preview(auth.password)).body).rows, []);
  assert.equal((await reset(one)).status, 409);
  assert.equal((await save(answers)).status, 409);
  const current = async id => JSON.parse(await backend.room(id).read());
  assert.equal((await current(sid)).session.attempt, 2);
  assert.ok(!(await current(sid)).meeting);
  assert.equal((await current(second.body.sid)).session.attempt, 1);
  assert.equal((await logs.postLog(backend, store, {sid, attempt: 2, answers: {V4_CONNECT_1: '3'}}, now)).status, 200);
  // 현황판에 표시되지 않는 예전 참여자도 전체 초기화와 내보내기 대상이다.
  for (let i = 0; i < 100; i++) {
    await service.createSession(backend, {cb: 0, password: auth.password}, auth, '127.0.0.1', () => time + i + 1);
  }
  const recent = JSON.parse((await summary(auth.password)).body).rows;
  assert.equal(recent.length, 100);
  assert.ok(!recent.some(r => r.rid === row.rid));
  // 개별 초기화 뒤에 새로 낸 답(2차)만 남아 있습니다(전체 초기화 전 확인).
  const beforeAll = JSON.parse((await preview(auth.password)).body).rows;
  assert.deepEqual(beforeAll.map(r => r.attemptId), [row.rid + '-2']);
  const beforeCsv = await logs.exportLog(backend, store, {kind: 'responses', password: auth.password}, auth);
  for (const attempt of beforeAll) assert.ok(beforeCsv.body.includes(attempt.attemptId));
  // 전체 초기화는 화면을 되돌리고 설문 결과(답, 화면 기록, 서버 기록)를 모든 시도에서 지웁니다(2026-12-16 팀 요청).
  assert.deepEqual((await reset({scope: 'all'})).body, {reset: 102, failed: 0, cleared: 102});
  assert.equal((await current(sid)).session.attempt, 3);
  assert.equal((await current(second.body.sid)).session.attempt, 2);
  assert.deepEqual(JSON.parse((await summary(auth.password)).body).rows, []);
  for (const n of [1, 2, 3]) {
    assert.deepEqual(await store.readAnswers(sid, n), {});
    assert.deepEqual(await store.readEvents(sid, n), []);
    assert.equal(await store.readSnapshot(sid, n), null);
  }
  assert.ok(!store.keys().some((key) => key.includes(sid) || key.includes(second.body.sid)), '전체 초기화 뒤 설문 기록 키가 남으면 안 돼요');
  // 다시 눌러도 되돌릴 화면은 없지만, 기다리는 방에 남은 기록은 다시 지웁니다.
  assert.deepEqual((await reset({scope: 'all'})).body, {reset: 0, failed: 0, cleared: 102});
  await service.postAction(backend, {sid, user: 'me', action: {type: 'goOnboarding', step: 'connect'}}, auth, now);
  const restarted = JSON.parse((await summary(auth.password)).body).rows;
  assert.deepEqual(restarted.map(r => r.rid), [row.rid]);
  assert.deepEqual(JSON.parse((await preview(auth.password)).body).rows, []);
  const csv = await logs.exportLog(backend, store, {kind: 'responses', password: auth.password}, auth);
  for (const attempt of beforeAll) assert.ok(!csv.body.includes(attempt.attemptId));
  // 다시 시작한 응답자의 새 답은 정상으로 모입니다.
  assert.equal((await logs.postLog(backend, store, {sid, attempt: 3, answers: {V4_CONNECT_1: '4'}}, now)).status, 200);
  assert.equal(JSON.parse((await preview(auth.password)).body).rows.length, 1);
  // 삭제(2026-12-16 재원 님 요청)는 참여자를 목록, 방, 모든 시도의 설문 기록에서 아예 지웁니다. 다른 참여자는 남습니다.
  const del = (input, password = auth.password) => logs.deleteParticipant(backend, store, input, password, auth);
  assert.equal((await del({rid: row.rid}, 'wrong')).status, 401);
  assert.equal((await del({rid: 'x'})).status, 400);
  assert.deepEqual((await del({rid: row.rid})).body, {deleted: 1});
  assert.equal(await backend.room(sid).read(), null);
  assert.ok(!(await backend.listMeta()).some(meta => meta.sid === sid));
  assert.ok(!store.keys().some(key => key.includes(sid)), '삭제 뒤 설문 기록 키가 남으면 안 돼요');
  assert.ok(!backend.dump().has('pa:v2:meta:' + sid));
  assert.deepEqual(JSON.parse((await preview(auth.password)).body).rows, []);
  assert.ok((await backend.room(second.body.sid).read()) !== null);
  assert.equal((await del({rid: row.rid})).status, 404);
  console.log('✓ 관리자 권한, 자세한 기기 이름, 개별 초기화와 전체 초기화의 설문 결과 삭제, 참여자 삭제, 미리보기 및 통합 CSV 검사 통과');

  // 실제 저장소 코드(createRedisLogStore)를 Upstash REST 흉내 위에서 돌립니다.
  // automaticDeserialization: false인 클라이언트는 HGETALL을 [필드, 값, …] 배열로 돌려주므로, 이를 객체로 읽는지 봅니다(진행자 '제출 완료' 버그).
  const realFetch = globalThis.fetch;
  const hashes = new Map();
  const run = ([command, key, ...rest]) => {
    switch (String(command).toLowerCase()) {
      case 'hset': {
        const hash = hashes.get(key) ?? new Map();
        for (let i = 0; i < rest.length; i += 2) hash.set(String(rest[i]), String(rest[i + 1]));
        hashes.set(key, hash);
        return rest.length / 2;
      }
      case 'hgetall':
        return [...(hashes.get(key) ?? new Map())].flat();
      case 'expire':
        return 1;
      case 'del':
        return [key, ...rest].filter((k) => hashes.delete(k)).length;
      default:
        throw new Error('흉내 내지 않은 명령: ' + command);
    }
  };
  const encode = (value) => (Array.isArray(value) ? value.map(encode) : typeof value === 'string' ? Buffer.from(value).toString('base64') : value);
  globalThis.fetch = async (url, init) => {
    const body = JSON.parse(init.body);
    const base64 = new Headers(init.headers).get('upstash-encoding') === 'base64';
    const wrap = (result) => ({result: base64 ? encode(result) : result});
    const batch = /\/(pipeline|multi-exec)$/.test(String(url));
    return new Response(JSON.stringify(batch ? body.map((command) => wrap(run(command))) : wrap(run(body))), {status: 200, headers: {'content-type': 'application/json'}});
  };
  const env = {url: process.env.KV_REST_API_URL, token: process.env.KV_REST_API_TOKEN, upUrl: process.env.UPSTASH_REDIS_REST_URL, upToken: process.env.UPSTASH_REDIS_REST_TOKEN};
  process.env.KV_REST_API_URL = 'https://redis.invalid';
  process.env.KV_REST_API_TOKEN = 'check-study';
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  try {
    const redisStore = logs.createRedisLogStore();
    await redisStore.saveAnswers('redis-check', 1, {...answers, _progress: '{"phase":"done"}', _completed_at: '2026-12-15T14:00:00.000Z'});
    const read = await redisStore.readAnswers('redis-check', 1);
    assert.ok(!Array.isArray(read), 'HGETALL 배열을 객체로 바꿔야 해요');
    assert.equal(read._completed_at, '2026-12-15T14:00:00.000Z');
    assert.equal(read.V4_POST_1, '조건 취합;출발 알림');
    assert.equal(read.V4_CONNECT_1, '5');
    assert.equal(typeof read.V4_CONNECT_1, 'string');
    assert.deepEqual(await redisStore.readAnswers('redis-check', 2), {});
    assert.ok(logs.isCompleted(read));
    await redisStore.clearAttempt('redis-check', 1);
    assert.deepEqual(await redisStore.readAnswers('redis-check', 1), {}, '전체 초기화가 Upstash의 답을 지워야 해요');
  } finally {
    globalThis.fetch = realFetch;
    for (const [name, value] of [['KV_REST_API_URL', env.url], ['KV_REST_API_TOKEN', env.token], ['UPSTASH_REDIS_REST_URL', env.upUrl], ['UPSTASH_REDIS_REST_TOKEN', env.upToken]]) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
  assert.deepEqual(logs.hashFields(['a', '1', 'b', '{"x":1}']), {a: '1', b: '{"x":1}'});
  assert.deepEqual(logs.hashFields({a: 1, b: 'x'}), {a: '1', b: 'x'});
  assert.deepEqual(logs.hashFields(null), {});

  // 완료 요청이 남긴 _completed_at만 완료로 봅니다. 20문항이 다 있거나 phase가 done이어도 완료 표시가 없으면 미제출입니다.
  assert.ok(logs.isCompleted({S3: '동의해요', _completed_at: '2026-12-15T14:00:00.000Z'}));
  assert.equal(logs.isCompleted({...answers}), false, '20문항만 있고 완료 표시가 없으면 미제출');
  assert.equal(logs.isCompleted({S3: '동의해요', _progress: JSON.stringify({version: 4, phase: 'done', page: 0})}), false, 'phase done만으로는 완료가 아님');
  // 사후 2쪽에서 다 고른 뒤 '이전'을 누르면 20문항이 중간 저장됩니다. 이때도 진행자 현황은 미제출이어야 합니다.
  const back = await service.createSession(backend, {}, auth, '127.0.0.1', () => time + 500);
  assert.equal((await logs.postLog(backend, store, {sid: back.body.sid, attempt: 1, answers: {...answers}, progress: JSON.stringify({version: 4, phase: 'post', active: 'post', page: 0})}, now)).status, 200);
  const backRow = JSON.parse((await summary(auth.password)).body).rows.find((r) => r.rid === logs.ridLabel(back.body.room.session.rid));
  assert.ok(backRow, '중간 저장한 기록이 현황에 보여야 해요');
  assert.equal(backRow.count, 20);
  assert.equal(backRow.completed, false);
  assert.notEqual(backRow.stage, '제출 완료');
  assert.equal((await logs.getOwnProgress(backend, store, back.body.sid)).body.completed, false);
  // 사후 1번만 저장하고 쪽을 넘긴 응답자는 '사후 설문'이고 완료가 아닙니다(2쪽으로 나눈 뒤 생기는 중간 저장).
  const midway = await service.createSession(backend, {}, auth, '127.0.0.1', () => time + 600);
  const midAnswers = {S3: '동의해요'};
  for (const item of studyItems.filter(({block}) => block !== 'post')) midAnswers[item.id] = '4';
  midAnswers.V4_POST_1 = '조건 취합';
  assert.equal((await logs.postLog(backend, store, {sid: midway.body.sid, attempt: 1, answers: midAnswers, progress: JSON.stringify({version: 4, phase: 'post', active: 'post', page: 1})}, now)).status, 200);
  const midRow = JSON.parse((await summary(auth.password)).body).rows.find((r) => r.rid === logs.ridLabel(midway.body.room.session.rid));
  assert.equal(midRow.count, 16);
  assert.equal(midRow.completed, false);
  assert.equal(midRow.stage, '사후 설문');
  const midProgress = (await logs.getOwnProgress(backend, store, midway.body.sid)).body;
  assert.equal(midProgress.completed, false);
  assert.equal(JSON.parse(midProgress.progress).page, 1);
  // 완료 요청 뒤에 늦게 도착한 중간 저장은 완료를 지우지 않습니다.
  assert.equal((await logs.postLog(backend, store, {sid: midway.body.sid, attempt: 1, answers: {...midAnswers, ...Object.fromEntries(studyItems.filter(({block}) => block === 'post').slice(1).map(({id}) => [id, '5']))}, progress: JSON.stringify({version: 4, phase: 'done', page: 0}), complete: true}, now)).status, 200);
  assert.equal((await logs.postLog(backend, store, {sid: midway.body.sid, attempt: 1, answers: midAnswers, progress: JSON.stringify({version: 4, phase: 'post', page: 1})}, now)).status, 200);
  const doneRow = JSON.parse((await summary(auth.password)).body).rows.find((r) => r.rid === midRow.rid);
  assert.equal(doneRow.stage, '제출 완료');
  assert.equal(JSON.parse((await logs.getOwnProgress(backend, store, midway.body.sid)).body.progress).phase, 'done');
  console.log('✓ Upstash HGETALL 배열 읽기, 2쪽에서 이전을 눌러 20문항이 저장돼도 미제출로 보는지, 사후 설문 2쪽 중간 저장 검사 통과');
  console.log('✓ 플로우 A와 채팅 조건, 예약 확정, 설문 20문항 저장 및 CSV 검사 통과');
} finally {
  await vite.close();
}
