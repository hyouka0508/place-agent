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
  assert.deepEqual((await reset(one)).body, {reset: 1, failed: 0});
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
  assert.deepEqual((await reset({scope: 'all'})).body, {reset: 102, failed: 0});
  assert.equal((await current(sid)).session.attempt, 3);
  assert.equal((await current(second.body.sid)).session.attempt, 2);
  assert.deepEqual(JSON.parse((await summary(auth.password)).body).rows, []);
  assert.deepEqual((await reset({scope: 'all'})).body, {reset: 0, failed: 0});
  await service.postAction(backend, {sid, user: 'me', action: {type: 'goOnboarding', step: 'connect'}}, auth, now);
  const restarted = JSON.parse((await summary(auth.password)).body).rows;
  assert.deepEqual(restarted.map(r => r.rid), [row.rid]);
  const result = await preview(auth.password);
  assert.ok(!result.body.includes(sid));
  const attempts = JSON.parse(result.body).rows;
  assert.equal(attempts.length, 2);
  assert.deepEqual(attempts.find(r => r.completed).answers, answers);
  const csv = await logs.exportLog(backend, store, {kind: 'responses', password: auth.password}, auth);
  for (const attempt of attempts) assert.ok(csv.body.includes(attempt.attemptId));
  console.log('✓ 관리자 권한, 개별·전체 초기화, 이전 응답 보존, 미리보기 및 통합 CSV 검사 통과');
  console.log('✓ 플로우 A와 채팅 조건, 예약 확정, 설문 20문항 저장 및 CSV 검사 통과');
} finally {
  await vite.close();
}
