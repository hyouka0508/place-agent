/**
 * 앱 안 설문과 내부 기록(C6) 검사입니다. 가짜 응답자 3명이 설문과 시연을 끝까지 하고,
 * 진행자가 받는 CSV를 survey/analysis.py가 읽는지 봅니다.
 *
 * 확인하는 것
 * - 답 저장: 형식이 틀린 답은 400, 다른 시도 번호는 409, 다른 브라우저에서 이어 받기(GET ?sid=)
 * - 시각: 화면 시계가 틀려도 서버 시각으로 맞춤
 * - 단계 시간 T1~T6: 스크립트가 직접 잰 시간과 stages.csv의 ms가 같음, T1 화면 전환 수가 맞음
 * - 내보내기: 비밀번호 없으면 401, 응답·기록·단계·코드북·정답 키 5개 파일
 * - analysis.py: 5개 파일로 끝까지 돌고 3명이 모두 분석 대상
 * - 저장 키: 모두 pa:v2: 로 시작
 *
 * 실행: npm run check:survey   (analysis.py 위치는 SURVEY_ANALYSIS로 바꿀 수 있어요)
 */
import {execFileSync} from 'node:child_process';
import {existsSync, mkdtempSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';

// 기본은 저장소의 survey/analysis.py입니다. 공유 폴더의 다른 판을 시험할 때만 SURVEY_ANALYSIS로 바꿉니다.
const ANALYSIS = process.env.SURVEY_ANALYSIS ?? join(dirname(fileURLToPath(import.meta.url)), '..', 'survey', 'analysis.py');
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

/** 따옴표 안 쉼표와 줄바꿈까지 읽는 작은 CSV 읽개입니다. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const body = text.replace(/^﻿/, '');
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    if (quoted) {
      if (ch === '"' && body[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && body[i + 1] === '\n') i += 1;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else cell += ch;
  }
  if (cell !== '' || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [header, ...rest] = rows;
  return rest.filter((r) => r.length > 1).map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ''])));
}

try {
  const service = await vite.ssrLoadModule('/server/room-service.ts');
  const logs = await vite.ssrLoadModule('/server/log-service.ts');
  const core = await vite.ssrLoadModule('/src/survey/core.ts');
  const HAS_SEQ = core.ITEM_BY_ID.has('SEQ1');
  const script = await vite.ssrLoadModule('/src/shared/v2/script.ts');
  const placesLib = await vite.ssrLoadModule('/src/shared/places.ts');

  const auth = {password: 'test-password', isRequired: true};
  let t = 1_800_000_000_000;
  const now = () => t;
  const advance = (ms) => {
    t += ms;
  };
  const backend = service.createMemoryBackend();
  const store = logs.createMemoryLogStore();

  const post = async (sid, action, createdAt) => {
    const res = await service.postAction(backend, {sid, user: 'me', action, createdAt}, auth, now);
    if (res.status !== 200) throw new Error(`POST ${action.type} ${res.status} ${JSON.stringify(res.body)}`);
    return res.body;
  };
  const get = async (sid) => {
    const res = await service.getRoom(backend, {sid}, auth, now);
    if (res.status !== 200) throw new Error(`GET ${res.status}`);
    return res.body;
  };
  const lastCard = (room, kind) => [...room.people.me.feed].reverse().find((e) => e.from === 'agent' && e.card?.kind === kind)?.card;

  /* ---------- 응답자 한 명 ---------- */

  /** 화면처럼 기록과 답을 보냅니다. skew는 화면 시계가 틀린 정도입니다. */
  function client(sid, attempt, skew = 0) {
    let queue = [];
    return {
      event(type, payload) {
        queue.push({ts: t + skew, type, payload});
      },
      async flush(extra = {}) {
        const res = await logs.postLog(backend, store, {sid, attempt, sentAt: t + skew, events: queue, ...extra}, now);
        queue = [];
        return res;
      },
    };
  }

  /** 문항마다 맞는 형식의 답입니다. n으로 사람마다 조금씩 다르게 합니다. */
  function answerFor(item, n, index) {
    switch (item.type) {
      case 'likert7':
      case 'trust7':
      case 'seq7':
        return item.id === 'ATT1' ? '6' : String(((index * 3 + n * 2) % 7) + 1);
      case 'consent':
        return item.options[0];
      case 'multi':
        return item.options.slice(0, 1 + ((index + n) % 2)).join(';');
      case 'open':
        return n === 0 ? '단톡방보다 "정리"가 빨랐어요, 다만 =SUM(A1) 같은 글도 안전해야 해요' : '';
      case 'nav':
        return ['correct', 'quit', 'timeout'][n];
      default:
        if (item.id === 'S1') return '예';
        if (item.id === 'S2') return '있다';
        if (item.id === 'FL_PREF') return String((n % 5) - 2);
        return item.options[(index + n) % item.options.length];
    }
  }

  const expectedStages = [];

  async function respondent(n, cb, vote) {
    const created = await service.createSession(backend, {cb, vote, password: auth.password}, auth, `10.9.0.${n}`, now, () => 0.3 + n * 0.2);
    check(`[${n}] 세션 만들기`, created.status === 200, created.body);
    const {sid} = created.body;
    let room = created.body.room;
    const attempt = room.session.attempt;
    const c = client(sid, attempt, n === 1 ? 90_000 : 0); // 두 번째 사람은 화면 시계가 1분 30초 빠름
    const cell = room.session.cell;
    const order = {evFirst: cell.evFirst, cnFirst: cell.cnFirst, rgFirst: cell.rgFirst, flLeft: cell.flLeft};
    const plan = core.buildPlan(order, sid);
    const answers = {};
    let index = 0;
    const answerPages = async (pages, gap) => {
      for (const page of pages) {
        c.event('screen_enter', {screen: `survey:${page.id}`, back: false});
        advance(gap);
        if (page.logEvent === 'scenario_viewed') c.event('scenario_viewed', {ms: gap});
        const pageAnswers = {};
        for (const id of page.items) {
          const item = core.itemOf(id);
          if (item.type === 'info') continue;
          if (item.show_if && !(n === 0)) continue; // D6은 제안 카드를 본 첫 사람만
          const value = answerFor(item, n, index++);
          if (value !== '') pageAnswers[id] = value;
        }
        Object.assign(answers, pageAnswers);
        c.event('survey_page', {page: page.id, ms: gap});
        const res = await c.flush({answers: pageAnswers, progress: JSON.stringify({phase: 'x', page: page.id})});
        check(`[${n}] ${page.id} 답 저장`, res.status === 200, res.body);
      }
    };

    // 시연 전 설문(쪽마다 25초. 짧은 판은 쪽이 적어 전체가 6분 아래로 떨어지지 않게)
    await answerPages(plan.pre, 25_000);

    // 시연 T1: 온보딩
    const expected = {};
    c.event('demo_start');
    await c.flush();
    const t1 = t;
    advance(5_000);
    room = await post(sid, {type: 'goOnboarding', step: 'intro'});
    c.event('screen_enter', {screen: 'onboarding:intro'});
    advance(7_000);
    room = await post(sid, {type: 'goOnboarding', step: 'connect'});
    c.event('screen_enter', {screen: 'onboarding:connect'});
    advance(9_000);
    room = await post(sid, {type: 'saveServices', services: n === 2 ? [] : ['calendar', 'pay']});
    c.event('screen_enter', {screen: 'onboarding:conditions'});
    advance(11_000);
    room = await post(sid, {
      type: 'setConditions',
      conditions: {start: 'jamsil', transport: 'transit', budget: '3~5만원', foods: ['회'], avoid: [], hidden: n === 1 ? ['budget'] : []},
    });
    expected.T1 = {ms: t - t1, transitions: 3};
    room = await post(sid, {type: 'finishOnboarding'});
    advance(1_000);
    if (HAS_SEQ) {
      c.event('seq_shown', {item: 'SEQ1'});
      advance(4_000);
      answers.SEQ1 = String(4 + n);
      c.event('seq_answered', {item: 'SEQ1', value: 4 + n});
      await c.flush({answers: {SEQ1: answers.SEQ1}});
    } else {
      advance(4_000);
      await c.flush();
    }
    c.event('screen_enter', {screen: 'chat'});

    // T2·T3: 만남 → 지역(서연 조건은 1분 뒤)
    advance(3_000);
    room = await post(sid, {type: 'say', text: '토요일 저녁 모임 장소 정해 줘'}, room.createdAt);
    const t2 = t;
    advance(6_000);
    room = await post(sid, {type: 'requestRecommend'});
    const t3 = t;
    const region = lastCard(room, 'region');
    const hub = region.hubs.find((h) => placesLib.HUBS_WITH_PLACES.includes(h.hub))?.hub;
    advance(8_000);
    room = await post(sid, {type: 'chooseRegion', region: hub});
    expected.T3 = {ms: t - t3};
    if (n === 0) c.event('proactive_card_shown', {kind: 'region'});
    advance(script.SEOYEON_CONDITIONS_DELAY - 14_000 + 1);
    room = await get(sid);
    check(`[${n}] 서연 조건 도착`, room.people.seoyeon.cond === 'submitted');
    expected.T2 = {ms: script.SEOYEON_CONDITIONS_DELAY};
    advance(script.SEOYEON_REQUEST_DELAY + 1);
    room = await get(sid);
    room = await post(sid, {type: 'answerRequest', accept: true});

    // T4·T5: 후보 → 투표 → 최종
    advance(10_000);
    room = await post(sid, {type: 'startVote'});
    const t5 = t;
    check(`[${n}] 투표 열림`, room.voting === 'open', room.voting);
    room = await post(sid, {type: 'toggleVote', place: room.ballot[0]});
    advance(5_000);
    room = await post(sid, {type: 'finishVote'});
    advance(Math.max(...Object.values(script.FRIEND_VOTE_DELAY)) + 1);
    room = await get(sid);
    const top = [...room.voteResult].sort((a, b) => b.count - a.count)[0];
    advance(7_000);
    room = await post(sid, {type: 'chooseFinal', place: top.place});
    expected.T5 = {ms: t - t5};

    // T6: 예약
    advance(4_000);
    room = await post(sid, {type: 'startReservation', where: 'final_card'});
    const t6 = t;
    advance(6_000);
    room = await post(sid, {type: 'agreeBooking'});
    expected.T6 = {ms: t - t6};
    advance(script.BOOKING_APPROVE_DELAY + 1);
    room = await get(sid);
    if (HAS_SEQ) {
      for (const id of ['SEQ2', 'SEQ3', 'SEQ4', 'SEQ5']) answers[id] = String(((n + id.length) % 7) + 1);
      await c.flush({answers: Object.fromEntries(['SEQ2', 'SEQ3', 'SEQ4', 'SEQ5'].map((id) => [id, answers[id]]))});
    } else {
      // 짧은 판: 예약 신청 뒤 '설문 이어 가기' 시트(DemoEndSheet)
      advance(2_500);
    }
    c.event('demo_end');

    // 시연 뒤 → 찾기 질문 → 마지막
    await answerPages(plan.post, 30_000);
    for (const task of plan.nav) {
      c.event('nav_task_shown', {task});
      advance(3_000);
      c.event('nav_task_started', {task});
      c.event('screen_enter', {screen: 'chat'});
      advance(8_000);
      const result = answerFor(core.itemOf(task), n, 0);
      c.event('nav_task_result', {task, result, ms: 8_000, transitions: 1, path: 'chat', used_in_demo: false});
      answers[task] = result;
      await c.flush({answers: {[task]: result}});
    }
    await answerPages(plan.final.filter((p) => p.screen !== 'end'), 15_000);
    c.event('session_end');
    const done = await c.flush({complete: true});
    check(`[${n}] 완료 저장`, done.status === 200, done.body);

    // 다른 브라우저에서 이어 받기
    const own = await logs.getOwnProgress(backend, store, sid);
    check(`[${n}] 이어 받기`, own.status === 200 && own.body.completed && own.body.answers.A1 === answers.A1 && own.body.answers.K9d === answers.K9d, own.body);

    expectedStages.push({rid: room.session.rid, expected, answers, sid, t1, t2});
    return {sid, attempt};
  }

  const people = [];
  people.push(await respondent(0, 0, 'split'));
  people.push(await respondent(1, 1, 'herd'));
  people.push(await respondent(2, 3, 'split'));

  /* ---------- 막는 것 ---------- */
  const bad = await logs.postLog(backend, store, {sid: people[0].sid, attempt: 1, answers: {A1: '9'}}, now);
  check('형식이 틀린 답은 400', bad.status === 400, bad.body);
  const stale = await logs.postLog(backend, store, {sid: people[0].sid, attempt: 2, answers: {A1: '6'}}, now);
  check('다른 시도 번호는 409', stale.status === 409, stale.body);
  const unknown = await logs.postLog(backend, store, {sid: 'x'.repeat(22), attempt: 1}, now);
  check('없는 응답자는 404', unknown.status === 404, unknown.body);
  const badEvent = await logs.postLog(backend, store, {sid: people[0].sid, attempt: 1, events: [{ts: t, type: 'Bad Name!'}]}, now);
  check('이벤트 이름 형식 검사', badEvent.status === 400, badEvent.body);
  const noPass = await logs.exportLog(backend, store, {kind: 'responses', password: null}, auth);
  check('비밀번호 없이 내보내기는 401', noPass.status === 401, noPass.status);

  /* ---------- 내보내기 ---------- */
  const dir = mkdtempSync(join(tmpdir(), 'check-survey-v2-'));
  const files = {};
  for (const kind of ['responses', 'events', 'stages', 'codebook', 'key']) {
    const res = await logs.exportLog(backend, store, {kind, password: auth.password}, auth);
    check(`${kind} 내보내기 200`, res.status === 200, res.body?.slice?.(0, 200));
    files[kind] = join(dir, res.filename);
    writeFileSync(files[kind], res.body);
  }
  const responses = parseCsv(readFileSync(files.responses, 'utf8'));
  check('응답 3줄', responses.length === 3, responses.length);
  check('응답에 완료 시각', responses.every((r) => r.completed_at));
  check('응답 열이 문항과 같음', Object.keys(responses[0]).filter((k) => core.ANSWER_COLUMNS.includes(k)).length === core.ANSWER_COLUMNS.length);
  check('자유 응답의 수식 글은 막음', responses.some((r) => r.O4?.includes("'=SUM") || r.O4?.startsWith("단톡방")), responses.map((r) => r.O4));

  const events = parseCsv(readFileSync(files.events, 'utf8'));
  const starts = events.filter((e) => e.type === 'session_start');
  check('session_start에 분석용 칸 정보', starts.length === 3 && starts.every((e) => {
    const p = JSON.parse(e.payload);
    return [1, 2, 3, 4].includes(p.cb) && ['split', 'against'].includes(p.vote) && 'fl_left' in p && 'rg_first' in p;
  }), starts.map((e) => e.payload));
  const toggles = events.filter((e) => e.type === 'service_toggle');
  check('서비스 연결을 service_toggle로 풀어 씀(사람마다 6개)', toggles.length === 18, toggles.length);
  const finals = events.filter((e) => e.type === 'final_place');
  check('final_place에 맞은 조건 비율', finals.length === 3 && finals.every((e) => typeof JSON.parse(e.payload).match === 'number'), finals.map((e) => e.payload));
  const shown = events.filter((e) => e.type === 'candidates_shown');
  check('candidates_shown에 후보 목록', shown.length > 0 && shown.every((e) => Array.isArray(JSON.parse(e.payload).candidates)));
  const visible = events.find((e) => e.type === 'conditions_set' && e.rid === 'R002');
  check('conditions_set에 보인 조건 이름(숨긴 예산 빠짐)', visible && !JSON.parse(visible.payload).visible.includes('예산'), visible?.payload);
  for (const derived of ['friends_ready', 'region_confirmed', 'reservation_submitted', 'session_end', 'scenario_viewed']) {
    check(`기록에 ${derived}`, events.filter((e) => e.type === derived).length === 3, events.filter((e) => e.type === derived).length);
  }
  const ordered = ['R001', 'R002', 'R003'].every((rid) => {
    const ts = events.filter((e) => e.rid === rid).map((e) => Number(e.ts));
    return ts.every((v, i) => i === 0 || v >= ts[i - 1]);
  });
  check('기록이 시각 순서', ordered);
  // 화면 시계가 1분 30초 빨랐던 두 번째 사람도 demo_start가 서버 시각과 같음
  const demo2 = events.find((e) => e.rid === 'R002' && e.type === 'demo_start');
  check('화면 시계 차이를 고침', demo2 && Number(demo2.ts) === expectedStages[1].t1, [demo2?.ts, expectedStages[1].t1]);

  /* ---------- 단계 시간 ---------- */
  const stages = parseCsv(readFileSync(files.stages, 'utf8'));
  check('단계 행 3명 × 6', stages.length === 18, stages.length);
  for (const [i, person] of expectedStages.entries()) {
    const rid = `R00${i + 1}`;
    for (const [stage, want] of Object.entries(person.expected)) {
      const row = stages.find((s) => s.rid === rid && s.stage === stage);
      check(`${rid} ${stage} 걸린 시간 ${want.ms}ms`, row && Number(row.ms) === want.ms, row);
      if (want.transitions !== undefined) check(`${rid} ${stage} 화면 전환 ${want.transitions}번`, row && Number(row.transitions) === want.transitions, row);
    }
    const t1 = stages.find((s) => s.rid === rid && s.stage === 'T1');
    if (HAS_SEQ) check(`${rid} T1에 SEQ1 답`, t1?.seq_item === 'SEQ1' && t1.seq_value === person.answers.SEQ1, t1);
    else check(`${rid} 짧은 판: 단계 행에 SEQ 칸이 비어 있음`, stages.filter((s) => s.rid === rid).every((s) => s.seq_item === '' && s.seq_value === ''), t1);
    const t2 = stages.find((s) => s.rid === rid && s.stage === 'T2');
    check(`${rid} T2 기다린 시간이 0보다 큼`, t2 && Number(t2.wait_ms) > 0 && Number(t2.wait_ms) <= Number(t2.ms), t2);
    const t4 = stages.find((s) => s.rid === rid && s.stage === 'T4');
    check(`${rid} T4 계산됨`, t4 && t4.ms !== '' && Number(t4.ms) >= 0, t4);
  }

  /* ---------- analysis.py ---------- */
  if (!existsSync(ANALYSIS)) {
    check('analysis.py 있음', false, ANALYSIS);
  } else {
    const out = join(dir, 'out');
    let stdout = '';
    try {
      stdout = execFileSync('python3', [ANALYSIS, '--data', files.responses, '--events', files.events, '--key', files.key, '--codebook', files.codebook, '--out', out], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe']});
      check('analysis.py가 끝까지 돎', true);
    } catch (error) {
      check('analysis.py가 끝까지 돎', false, `${error.stdout ?? ''}\n${error.stderr ?? ''}`.slice(-1500));
    }
    check('analysis.py: 3명 모두 분석 대상', /분석 대상 3명/.test(stdout), stdout.split('\n').slice(-8).join(' | '));
    check('REPORT.md 생김', existsSync(join(out, 'REPORT.md')));
  }

  /* ---------- 저장 키 ---------- */
  const keys = store.keys();
  check('기록 저장 키가 모두 pa:v2:', keys.length > 0 && keys.every((k) => k.startsWith('pa:v2:')), keys.filter((k) => !k.startsWith('pa:v2:')));

  console.log(`${failed === 0 ? '✓' : '✗'} 설문·기록 검사 ${passed}개 통과, ${failed}개 실패 (파일: ${dir})`);
} catch (error) {
  failed += 1;
  console.error(error);
} finally {
  await vite.close();
  process.exit(failed ? 1 : 0);
}
