/**
 * 2판 전체 시나리오 검사입니다. 응답자(주최자) 한 명이 처음부터 예약 확정까지 가 봅니다.
 * 시각은 검사가 직접 앞당깁니다(친구 일은 정해진 시각에 일어남).
 *
 * 확인하는 것
 * - 세션: 응답자마다 방이 따로 있고, 새로 고침해도 같은 방, 칸 8개(n mod 8), 진행자 칸 지정
 * - 저장 키: 모두 pa:v2: 로 시작, 코드 어디에도 1판 공유 방 키가 없음
 * - 화면 응답: 내부 기록(log)·대기열(queue)·친구가 숨긴 조건 값이 없음
 * - 대본: 서연 조건 1분 뒤 도착, 서연 요청, 투표 대본(엇갈림: 주최자 1순위 2표 / 몰림: 다른 곳 2표, 둘 다 1위 한 곳), 동점 흐름 없음
 * - 대화 의도: GPT 없이 규칙으로(전하기, 빼기, 더 보기, 조건 고치기, 예약), 시험용 GPT로(질문 답, 빼기)
 * - 예약: 확인 → 바꾸기 → 동의 → 3초 뒤 확정, 친구에게 알림
 * - GPT 지시문에 친구가 숨긴 조건 값이 들어가지 않음
 *
 * 실행: npm run check:v2
 */
import {readdirSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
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
  console.error(`✗ ${name}${detail !== undefined ? `\n  ${typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 600)}` : ''}`);
}

function mockModel(json) {
  return new MockLanguageModelV4({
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
}

const EMPTY_REPLY = {
  button: null, ranks: null, hub: null, rank: null, placeName: null, budget: null, foods: null, avoid: null, transport: null,
  to: null, message: null, date: null, time: null, people: null, text: '', mascot: 'Default',
};

try {
  const service = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const prompt = await vite.ssrLoadModule('/server/agent-prompt.ts');
  const script = await vite.ssrLoadModule('/src/shared/v2/script.ts');
  const intents = await vite.ssrLoadModule('/src/shared/v2/intent.ts');
  const roomLib = await vite.ssrLoadModule('/src/shared/room.ts');
  const placesLib = await vite.ssrLoadModule('/src/shared/places.ts');

  const auth = {password: 'test-password', isRequired: true};
  let t = 1_800_000_000_000;
  const now = () => t;
  const advance = (ms) => {
    t += ms;
  };

  /* ---------- 칸 ---------- */
  const cells = Array.from({length: 8}, (_, n) => script.cellFor(n, {rg: false, fl: false}));
  check('칸 8개가 서로 다름', new Set(cells.map((c) => `${c.evFirst}${c.cnFirst}${c.vote}`)).size === 8, cells);
  check('칸 번호가 n mod 8', script.cellFor(9, {rg: true, fl: true}).index === 1);

  /* ---------- 의도 규칙 ---------- */
  const samples = [
    ['민지한테 10분 늦는다고 전해 줘', 'relay'],
    ['서연이랑 민지한테 장소 정했다고 말해 줘', 'relay'],
    ['교대로 바꿔 줘', 'otherRegion'],
    ['다른 지역도 보여 줘', 'otherRegion'],
    ['2번째 빼 줘', 'exclude'],
    ['다른 데 더 없어?', 'more'],
    ['예산 2~3만원으로 바꿔 줘', 'editConditions'],
    ['예약해 줘', 'booking'],
    ['4명으로 바꿔 줘', 'booking'],
    ['여기 주차 돼?', 'ask'],
    ['ㅁㄴㅇㄹ', 'unclear'],
  ];
  for (const [text, kind] of samples) {
    const got = intents.classify(text).kind;
    check(`의도 규칙: "${text}" → ${kind}`, got === kind, got);
  }
  const slots = intents.bookingSlots('12월 20일 저녁 6시 반에 4명으로 바꿔 줘');
  check('예약 말에서 날짜·시간·인원', slots.date === '12월 20일' && slots.time === '오후 6:30' && slots.people === 4, slots);

  /* ---------- 세션 ---------- */
  const backend = service.createMemoryBackend();
  const create = async (input = {}, ip = '10.0.0.1') => {
    const res = await service.createSession(backend, input, auth, ip, now, () => 0.3);
    check('세션 만들기 200', res.status === 200, res.body);
    return res.body;
  };
  const a = await create();
  const b = await create();
  check('세션 id 형식', /^[A-Za-z0-9_-]{22}$/.test(a.sid) && a.sid !== b.sid);
  check('응답자 번호와 칸', a.room.session.rid === 1 && a.room.session.cell.index === 0 && b.room.session.cell.index === 1, [a.room.session, b.room.session]);
  const denied = await service.createSession(backend, {cb: 2, vote: 'herd'}, auth, '10.0.0.1', now);
  check('칸 지정은 비밀번호가 있어야 함', denied.status === 401);

  const get = async (sid) => {
    const res = await service.getRoom(backend, {sid}, auth, now);
    if (res.status !== 200) throw new Error(`GET ${res.status} ${JSON.stringify(res.body)}`);
    return res.body;
  };
  const post = async (sid, action, createdAt) => {
    const res = await service.postAction(backend, {sid, user: 'me', action, createdAt}, auth, now);
    if (res.status !== 200) throw new Error(`POST ${action.type} ${res.status} ${JSON.stringify(res.body)}`);
    return res.body;
  };
  const lastAgent = (room) => [...room.people.me.feed].reverse().find((e) => e.from === 'agent');
  const lastCard = (room, kind) => [...room.people.me.feed].reverse().find((e) => e.from === 'agent' && e.card?.kind === kind)?.card;

  check('없는 세션은 404', (await service.getRoom(backend, {sid: 'x'.repeat(22)}, auth, now)).status === 404);
  check('세션 없이 보내면 400', (await service.postAction(backend, {user: 'me', action: {type: 'say', text: '안녕'}}, auth, now)).status === 400);
  check('친구 화면 요청은 막음', (await service.postAction(backend, {sid: a.sid, user: 'minji', action: {type: 'wait'}}, auth, now)).status === 403);

  /** 시험용 GPT 또는 규칙으로 기다리는 말을 끝냅니다. */
  const finishChat = async (sid, env = {}) => {
    const room = await get(sid);
    const pending = roomLib.pendingReply(room.people.me);
    if (!pending) throw new Error('기다리는 말이 없어요.');
    const response = await chat.streamReply(backend, {sid, entryId: pending.id, createdAt: room.createdAt}, {now, ...env});
    const text = await response.text();
    return {status: response.status, text, room: await get(sid)};
  };

  /* ---------- 한 사람 전체 흐름 ---------- */
  async function scenario(vote) {
    const s = await create({cb: vote === 'herd' ? 1 : 0, vote, password: auth.password}, `10.1.0.${vote.length}`);
    const sid = s.sid;
    check(`[${vote}] 칸 지정`, s.room.session.cell.vote === vote);
    let room = s.room;

    // 온보딩: 연결 → 이번 만남 조건 → 끝
    room = await post(sid, {type: 'goOnboarding', step: 'intro'});
    room = await post(sid, {type: 'goOnboarding', step: 'connect'});
    room = await post(sid, {type: 'saveServices', services: ['calendar', 'contacts']});
    check(`[${vote}] 연결 뒤 조건 단계`, room.people.me.onboarding === 'conditions');
    room = await post(sid, {
      type: 'setConditions',
      conditions: {start: 'jamsil', transport: 'transit', budget: '3~5만원', foods: ['회', '해산물'], avoid: [], hidden: []},
    });
    room = await post(sid, {type: 'finishOnboarding'});
    check(`[${vote}] 온보딩 끝`, room.people.me.onboarding === 'done');

    // 새로 고침: 같은 방
    const again = await get(sid);
    check(`[${vote}] 새로 고침해도 같은 방`, again.createdAt === room.createdAt && again.version === room.version);

    // 만남 만들기 → 친구는 이미 초대됨, 민지 조건 있음, 서연 조건은 1분 뒤
    room = await post(sid, {type: 'say', text: '토요일 저녁 모임 장소 정해 줘'}, room.createdAt);
    check(`[${vote}] 만남 만듦`, room.meeting && room.invited, room.people.me.feed.map((e) => e.card?.kind ?? e.text));
    check(`[${vote}] 조건 현황 카드`, Boolean(lastCard(room, 'aggregate')));
    check(`[${vote}] 다음 일 시각`, room.nextDueAt === t + script.SEOYEON_CONDITIONS_DELAY, [room.nextDueAt, t]);

    // 응답에 내부 기록, 대기열, 친구가 숨긴 값이 없음
    check(`[${vote}] 응답에 log·queue 없음`, room.log === undefined && room.queue === undefined);
    check(`[${vote}] 민지 숨긴 예산 값이 응답에 없음`, room.people.minji.conditions.budget === undefined && room.people.minji.conditions.hidden.includes('budget'));
    check(`[${vote}] 친구 대화 기록은 비움`, room.people.minji.feed.length === 0);
    const rows = roomLib.conditionRows(room, ['minji']).map((row) => row.label);
    check(`[${vote}] 화면에서 민지 조건 줄(숨긴 것은 개수만)`, rows.includes('공개하지 않은 조건 1개') && rows.includes('국물'), rows);
    check(`[${vote}] 응답의 민지 정보와 기록에 예산 없음`, !JSON.stringify(room.people.minji).includes('2~3만원') && !JSON.stringify(room.talk).includes('2~3만원'));

    // 서연을 기다리지 않고 먼저 추천 → 지역 카드
    room = await post(sid, {type: 'requestRecommend'});
    const region = lastCard(room, 'region');
    check(`[${vote}] 지역 카드`, room.recommend === 'region' && region?.hubs?.length > 0, region);
    const hub = region.hubs.find((h) => placesLib.HUBS_WITH_PLACES.includes(h.hub))?.hub;
    room = await post(sid, {type: 'chooseRegion', region: hub});
    let rec = lastCard(room, 'recommend');
    check(`[${vote}] 임시 후보 3곳`, room.recommend === 'provisional' && rec?.places.length === 3, rec);
    check(`[${vote}] 응답에 서버가 계산한 후보`, JSON.stringify(room.places.map((p) => p.place)) === JSON.stringify(rec.places.map((p) => p.place)), room.places);
    room = await post(sid, {type: 'startVote'});
    check(`[${vote}] 임시 후보로는 투표 안 열림`, room.voting === 'none');

    // 1분 뒤 서연 조건 도착 → 최종 후보, 8초 뒤 서연 요청
    advance(script.SEOYEON_CONDITIONS_DELAY + 1);
    room = await get(sid);
    check(`[${vote}] 서연 조건 도착`, room.people.seoyeon.cond === 'submitted' && room.recommend === 'final', room.recommend);
    check(`[${vote}] 서연 숨긴 예산 값이 응답에 없음`, room.people.seoyeon.conditions.budget === undefined);
    check(`[${vote}] 응답의 서연 정보와 기록에 예산 없음`, !JSON.stringify(room.people.seoyeon).includes('1~2만원') && !JSON.stringify(room.talk).includes('1~2만원'));
    advance(script.SEOYEON_REQUEST_DELAY + 1);
    room = await get(sid);
    const request = lastCard(room, 'friendRequest');
    const expected = hub === 'gangnam' ? '강남 말고 다른 데도 보고 싶어요' : '다른 후보도 보고 싶어요';
    check(`[${vote}] 서연 요청`, request?.text === expected, request);
    room = await post(sid, {type: 'startVote'});
    check(`[${vote}] 요청에 답하기 전에는 투표 안 열림`, room.voting === 'none');
    room = await post(sid, {type: 'answerRequest', accept: true});
    rec = lastCard(room, 'recommend');
    check(`[${vote}] 요청 수락 뒤 새 후보`, room.request.state === 'accepted' && rec?.places.length >= 3, rec?.places.map((p) => p.place));

    // 더 보기와 빼기(카드)
    const beforeMore = rec.places.length;
    room = await post(sid, {type: 'moreCandidates'});
    rec = lastCard(room, 'recommend');
    check(`[${vote}] 추가 후보 받기`, rec.places.length > beforeMore || lastAgent(room).text.includes('여기까지'), rec.places.length);
    const dropped = rec.places[0].place;
    room = await post(sid, {type: 'excludePlace', place: dropped});
    check(`[${vote}] 빼기`, !roomLib.currentPlaces(room).some((p) => p.place === dropped) && room.excluded.includes(dropped));

    // 대화: GPT 없이 규칙으로 전하기(확인 없이 바로)
    room = await post(sid, {type: 'say', text: '민지한테 10분 늦는다고 전해 줘'});
    let done = await finishChat(sid);
    room = done.room;
    check(`[${vote}] 전하기 바로 보냄`, room.talk.some((e) => e.thread === 'minji' && e.kind === 'relay') && /^민지 님에게 ".+"라고 (전했어요|물어봤어요)\. 답이 오면 알려 드릴게요\.$/.test(lastAgent(room).text), lastAgent(room));
    advance(script.FRIEND_REPLY_DELAY.minji + 1);
    room = await get(sid);
    check(`[${vote}] 민지 답이 기록에 남음`, room.talk.some((e) => e.thread === 'minji' && e.from === 'minji' && e.kind === 'reply'));
    check(`[${vote}] 채팅에는 결과만`, !room.people.me.feed.some((e) => e.text?.includes('시간 맞춰 갈게요')));

    // 대화: 시험용 GPT로 질문 답(글자를 흘려 보냄)
    room = await post(sid, {type: 'say', text: '1번은 몇 시까지 해?'});
    done = await finishChat(sid, {testModel: mockModel({intent: 'ask', ...EMPTY_REPLY, text: '상세에서 영업시간을 볼 수 있어요.', mascot: 'Talking'})});
    check(`[${vote}] 질문 답 흘려 보냄`, done.status === 200 && done.text === '상세에서 영업시간을 볼 수 있어요.', done.text);
    check(`[${vote}] 질문 답 저장`, lastAgent(done.room).text === '상세에서 영업시간을 볼 수 있어요.' && lastAgent(done.room).gpt.state === 'done');

    // 대화: 시험용 GPT로 빼기
    const second = roomLib.currentPlaces(done.room)[1].place;
    room = await post(sid, {type: 'say', text: '2번째는 빼 줘'});
    done = await finishChat(sid, {testModel: mockModel({intent: 'exclude', ...EMPTY_REPLY, rank: 2})});
    check(`[${vote}] GPT 의도로 빼기`, done.room.excluded.includes(second), done.room.excluded);

    // 대화: 모르는 말 → 칩
    room = await post(sid, {type: 'say', text: 'ㅁㄴㅇㄹ'});
    done = await finishChat(sid);
    check(`[${vote}] 모르는 말에 칩`, (lastAgent(done.room).suggestions ?? []).length > 0, lastAgent(done.room));

    // 투표: 주최자 1순위 투표 → 친구 대본
    room = await post(sid, {type: 'startVote'});
    check(`[${vote}] 투표 열림`, room.voting === 'open' && room.ballot.length >= 3, room.ballot);
    const ballot = room.ballot;
    room = await post(sid, {type: 'toggleVote', place: ballot[0]});
    room = await post(sid, {type: 'finishVote'});
    advance(Math.max(...Object.values(script.FRIEND_VOTE_DELAY)) + 1);
    room = await get(sid);
    const result = lastCard(room, 'voteResult');
    check(`[${vote}] 투표 결과 카드`, Boolean(result) && roomLib.isDeciding(room), room.voting);
    const counts = Object.fromEntries(result.counts.map((c) => [c.place, c.count]));
    if (vote === 'split') {
      check('[split] 주최자 1순위 2표, 1위 한 곳', result.top.length === 1 && result.top[0] === ballot[0] && counts[ballot[0]] === 2, result.counts);
    } else {
      check('[herd] 한 곳에 2표', result.top.length === 1 && counts[result.top[0]] === 2 && result.top[0] !== ballot[0], result.counts);
    }
    check(`[${vote}] 동점 흐름 없음`, room.voting === 'open' && !lastCard(room, 'revote'));

    // 주최자가 정함 → 예약
    const finalPlace = result.top[0];
    room = await post(sid, {type: 'chooseFinal', place: finalPlace});
    check(`[${vote}] 최종 장소`, room.finalPlace === finalPlace && Boolean(lastCard(room, 'final')));
    room = await post(sid, {type: 'startReservation', where: 'final_card'});
    check(`[${vote}] 예약 확인 카드`, room.reservation?.status === 'draft' && Boolean(lastCard(room, 'bookingConfirm')), room.reservation);
    room = await post(sid, {type: 'openBookingPicker'});
    check(`[${vote}] 예약 바꾸기 카드`, Boolean(lastCard(room, 'bookingPicker')));
    room = await post(sid, {type: 'submitBookingPicker', date: '12월 19일(토)', time: '오후 7:30', people: 3, productId: room.reservation.productId, request: '창가 자리 부탁해요'});
    check(`[${vote}] 예약 바꿈`, room.reservation.time === '오후 7:30' && room.reservation.request === '창가 자리 부탁해요');
    room = await post(sid, {type: 'agreeBooking'});
    check(`[${vote}] 예약 요청`, room.reservation.status === 'requested', room.reservation);
    advance(script.BOOKING_APPROVE_DELAY + 1);
    room = await get(sid);
    check(`[${vote}] 3초 뒤 예약 확정`, room.reservation.status === 'confirmed' && Boolean(lastCard(room, 'bookingStatus')), room.reservation);

    // 진행자는 내부 기록까지 봄
    const adminView = await service.getRoom(backend, {sid, password: auth.password}, auth, now);
    check(`[${vote}] 진행자 보기`, adminView.status === 200 && Array.isArray(adminView.body.log));
    const types = new Set(adminView.body.log.map((e) => e.type));
    for (const type of ['session_start', 'conditions_set', 'region_shown', 'candidates_shown', 'friend_cond_arrived', 'friend_change_request_shown', 'friend_change_request_handled', 'more_candidates_requested', 'place_excluded', 'intent', 'relay_sent', 'fallback_used', 'llm_ok', 'vote_started', 'vote_cast', 'vote_result', 'final_place', 'booking_start', 'booking_confirm_shown', 'booking_change_open', 'booking_picker_submit', 'booking_agree', 'booking_approved']) {
      check(`[${vote}] 기록 ${type}`, types.has(type), [...types]);
    }
    check(`[${vote}] 친구 기록에 예약 알림`, adminView.body.people.minji.feed.some((e) => e.card?.kind === 'reservedNotice'));
    check(`[${vote}] 진행자 잘못된 비밀번호`, (await service.getRoom(backend, {sid, password: 'nope'}, auth, now)).status === 401);

    // GPT 지시문에 친구가 숨긴 조건 값이 없음(친구 숨긴 예산: 민지 2~3만원, 서연 1~2만원)
    const raw = JSON.parse(await backend.room(sid).read());
    const {system} = prompt.buildPrompt(raw, raw.people.me.feed.at(-1).id);
    const people = system.split('\n').find((line) => line.startsWith('함께하는 사람'));
    check(`[${vote}] 지시문 친구 줄에 숨긴 값 없음`, !/2~3만원|1~2만원/.test(people), people);
    check(`[${vote}] 지시문 근거에 숨긴 값 없음`, !/민지 2~3만원|서연 1~2만원/.test(system));

    // 진행자 초기화: 같은 세션의 다음 시도
    const reset = await service.postAction(backend, {sid, user: 'admin', password: auth.password, action: {type: 'reset'}}, auth, now);
    check(`[${vote}] 초기화하면 시도 2`, reset.status === 200 && reset.body.session.attempt === 2 && reset.body.people.me.feed.length === 0, reset.body.session);
    return sid;
  }

  const beforeB = await get(b.sid);
  await scenario('split');
  await scenario('herd');

  /* ---------- 투표 대본: 주최자가 몇 곳을 골라도 1위는 한 곳 ---------- */
  {
    const ballot = ['a', 'b', 'c', 'd', 'e'];
    for (const vote of ['split', 'herd']) {
      for (const hostVotes of [['a'], ['b'], ['a', 'b'], ['a', 'c', 'e'], ballot]) {
        const minji = script.friendVote(vote, 'minji', ballot, hostVotes);
        const seoyeon = script.friendVote(vote, 'seoyeon', ballot, hostVotes, minji);
        const counts = ballot.map((p) => [hostVotes.includes(p), minji === p, seoyeon === p].filter(Boolean).length);
        const max = Math.max(...counts);
        check(`[${vote}] 주최자 ${hostVotes.join('')} → 1위 한 곳`, counts.filter((n) => n === max).length === 1, {minji, seoyeon, counts});
      }
    }
  }

  /* ---------- 응답자끼리 섞이지 않음 ---------- */
  const afterB = await get(b.sid);
  check('다른 응답자 방은 그대로', afterB.version === beforeB.version && afterB.people.me.feed.length === 0);
  await post(a.sid, {type: 'goOnboarding', step: 'intro'});
  check('A를 바꿔도 B는 그대로', (await get(b.sid)).people.me.onboarding === 'entry');

  /* ---------- 저장 키 ---------- */
  const keys = [...backend.dump().keys()];
  check('저장 키는 모두 pa:v2:', keys.length > 0 && keys.every((key) => key.startsWith('pa:v2:')), keys);
  const listed = await service.listSessions(backend, auth.password, auth);
  check('진행자 목록', listed.status === 200 && listed.body.sessions.length === 4);

  /* ---------- 코드에 1판 공유 방 키가 없음 ---------- */
  const legacyKey = ['place-agent', 'room'].join(':');
  const offenders = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.(ts|tsx|mjs|js)$/.test(name) && readFileSync(path, 'utf8').includes(legacyKey)) offenders.push(path);
    }
  };
  for (const dir of ['src', 'server', 'api', 'scripts']) walk(dir);
  check('코드에 1판 공유 방 키 없음', offenders.length === 0, offenders);

  /* ---------- 속도 제한 ---------- */
  let limited = false;
  for (let i = 0; i < 25; i += 1) {
    const res = await service.createSession(backend, {}, auth, '10.9.9.9', now);
    if (res.status === 429) limited = true;
  }
  check('세션 만들기 속도 제한', limited);
} catch (error) {
  failed += 1;
  console.error(error);
} finally {
  await vite.close();
}

console.log(`check:v2 ${failed === 0 ? '통과' : '실패'} (${passed}개 통과, ${failed}개 실패)`);
process.exit(failed === 0 ? 0 : 1);
