// 실제 저장소에는 접근하지 않고, 동시에 도착하는 요청을 같은 메모리 방에 적용합니다.
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {GUEST_SURVEY, HOST_SURVEY} from './survey-fixture.mjs';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
try {
  const {createMemoryStore, getRoom, postAction} = await vite.ssrLoadModule('/server/room-service.ts');
  const {resultsCsv} = await vite.ssrLoadModule('/src/pages/utResults.ts');
  const {pickHost} = await vite.ssrLoadModule('/server/host-service.ts');
  const ids = ['ara', 'jaeyeon', 'jiwon'];
  const store = createMemoryStore();
  const auth = {isRequired: true, password: 'local-test'};
  const read = async () => JSON.parse(await store.read());
  const sessions = await Promise.all(ids.map(async (id) => (await getRoom(store, id)).body.createdAt));
  assert.equal(new Set(sessions).size, 1);
  const createdAt = sessions[0];
  const act = async (user, type, data = {}, status = 200) => {
    const result = await postAction(
      store,
      {user, createdAt, action: {type, ...data}, password: user === 'admin' ? auth.password : undefined},
      auth,
    );
    assert.equal(result.status, status, user + ' ' + type);
    return result.body;
  };
  const all = (type, data) => Promise.all(ids.map((id) => act(id, type, data)));
  const submitted = await Promise.all(
    ids.map((id, i) => act(id, 'submitSurvey', {name: 'P' + (i + 1), answers: i ? GUEST_SURVEY : HOST_SURVEY})),
  );
  for (const room of submitted) for (const id of ids) assert.equal(room.people[id].survey, undefined);
  assert.equal((await read()).hostPick.state, 'waiting');
  const picks = await Promise.all(ids.map(() => pickHost(store, {})));
  assert.deepEqual(picks.map((p) => p.status).sort(), [200, 409, 409]);
  assert.equal((await read()).host, 'ara');
  console.log('통과 · 동시 설문, 응답 분리, 주최자 한 번 선정');
  await all('finishOnboarding');
  await act('ara', 'say', {text: '동기들 만날 곳 찾아줘'});
  await act('ara', 'invite', {invitees: ['jaeyeon']});
  assert.equal((await read()).invited, false);
  await act('ara', 'invite', {invitees: ids.slice(1)});
  await act('jaeyeon', 'respondInvite', {accept: false});
  await act('jaeyeon', 'respondInvite', {accept: true});
  assert.equal((await read()).people.jaeyeon.invite, 'accepted');
  await Promise.all(
    ids.slice(0, 2).map(async (id) => {
      await act(id, 'useSaved', {start: '출발지'});
      await act(id, 'submitConditions', {foods: ['회']});
    }),
  );
  await act('ara', 'requestRecommend');
  await act('ara', 'chooseRegion', {region: 'gangnam'});
  const provisional = await store.read();
  assert.equal(JSON.parse(provisional).recommend, 'provisional');
  await act('jiwon', 'respondInvite', {accept: false});
  assert.equal((await read()).recommend, 'final');
  const pair = (await read()).people.ara.feed.at(-1).card;
  assert.ok(pair.hasVoteButton);
  assert.deepEqual(pair.places, JSON.parse(provisional).people.ara.feed.at(-1).card.places);
  await act('ara', 'startVote');
  assert.equal((await read()).voting, 'open');
  console.log('통과 · 누락 초대 방지, 임시 추천 후 거절해도 투표 가능');
  // 같은 준비 상태에서 이번에는 늦게 수락합니다.
  assert.ok(await store.writeIfUnchanged(await store.read(), provisional));
  await act('jiwon', 'respondInvite', {accept: true});
  await act('jiwon', 'useSaved', {start: '출발지'});
  await act('jiwon', 'submitConditions', {foods: ['회']});
  const late = (await read()).people.jiwon.feed.at(-1).card;
  assert.ok(late.places.every(item => !item.change));
  await all('startVote');
  const places = (await read()).people.ara.feed.findLast((e) => e.card?.kind === 'recommend').card.places;
  await Promise.all(ids.map((id, i) => act(id, 'toggleVote', {place: places[i].place})));
  await all('finishVote');
  assert.equal((await read()).voting, 'revote');
  await all('revote', {place: places[0].place});
  assert.equal((await read()).finalPlace, places[0].place);
  await act('ara', 'startReservation');
  await act('ara', 'reserve', {seat: '룸', mood: '조용한 곳', request: ''});
  assert.equal((await read()).reservation.seat, '룸');
  await act('jiwon', 'viewReservation');
  const receipt = await act('jaeyeon', 'viewReservation');
  assert.equal(receipt.people.jiwon.reservedSeen, true);
  assert.equal(receipt.people.jiwon.feed.length, 0);
  assert.deepEqual(receipt.people.jiwon.profile.cantEat, []);
  assert.equal(receipt.people.ara.reservedSeen, false);
  console.log('통과 · 지연 수락, 세 명 동시 투표, 동점 재투표, 예약');
  await act('ara', 'openFeedback');
  assert.ok(!(await read()).feedbackOpen);
  for (const type of ['reset', 'openFeedback', 'checkAdmin']) {
    assert.equal((await postAction(store, {user: 'admin', action: {type}, createdAt}, auth)).status, 401);
  }
  const before = await read();
  await act('admin', 'openFeedback');
  await act('admin', 'reset', {expectedVersion: before.version}, 409);
  assert.ok((await read()).feedbackOpen);
  await act('ara', 'submitFeedback', {answers: {ease: 6}}, 400);
  await Promise.all(
    ids.map((id, i) => act(id, 'submitFeedback', {answers: i === 2 ? {} : {ease: 3 + i, comment: '비공개' + i}})),
  );
  await act('ara', 'submitFeedback', {answers: {ease: 1}});
  const admin = await act('admin', 'checkAdmin');
  assert.equal(admin.people.ara.feedback.ease, 3);
  assert.equal(admin.people.jaeyeon.feedback.comment, '비공개1');
  assert.deepEqual(admin.people.jiwon.feedback, {});
  admin.people.ara.name = '내보내지 않는 별명';
  admin.people.ara.feedback.comment = '=1+1, "특수문자"';
  const csv = resultsCsv(admin);
  assert.ok(csv.includes(`"'=1+1, ""특수문자"""`));
  assert.ok(!csv.includes('내보내지 않는 별명'));
  assert.ok(csv.includes('건너뜀'));
  for (const room of [(await getRoom(store)).body, await act('ara', 'checkAdmin')]) {
    assert.ok(!JSON.stringify(room).includes('비공개'));
    for (const id of ids) {
      assert.equal(room.people[id].survey, undefined);
      assert.ok(room.people[id].feedbackSubmitted);
    }
  }
  console.log('통과 · 진행자 권한, 사후 답변 범위와 중복, 건너뛰기, 원문 비공개');
  const fresh = await act('admin', 'reset');
  assert.ok(fresh.createdAt > createdAt);
  await act('ara', 'submitSurvey', {name: '이전', answers: HOST_SURVEY}, 409);
  await act('admin', 'reset', {}, 409);
  assert.ok(!(await read()).people.ara.survey);
  assert.ok(!(await read()).feedbackOpen);
  console.log('통과 · 초기화 뒤 이전 방의 설문과 중복 초기화 차단');
} finally {
  await vite.close();
}
