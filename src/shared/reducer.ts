/**
 * 방을 바꾸는 규칙입니다(2판).
 *
 * - 응답자(주최자 me) 한 명이 화면에서 보낸 행동(applyAction), 정해진 시각에 일어나는 친구의 일(settle),
 *   서버가 고른 대화 의도(applyIntent)를 받아 새 방을 돌려줍니다. 원래 방은 건드리지 않습니다.
 * - 지금 단계에서 할 수 없는 행동은 무시하고 방을 그대로 둡니다(같은 객체를 돌려줌).
 * - 모든 함수는 now(밀리초)를 받습니다. 검사(scripts/check-v2.mjs)는 이 값으로 시간을 앞당깁니다.
 * - 친구의 숨긴 조건 값은 대화 글, 카드, 에이전트끼리 나눈 말 어디에도 쓰지 않습니다.
 */
import type {Action, RoomRequest} from './actions.js';
import {FRIEND_IDS, MEETING, PEOPLE, TRANSPORT_LABEL, budgetText, josa, type Conditions, type FriendId, type UserId} from './people.js';
import {HUBS_WITH_PLACES, MORE_STEP, PLACES, isPlaceId, withChange, type PlaceId, type Ranked} from './places.js';
import {
  conditionHolders,
  countWord,
  currentPlaces,
  hasMoreCandidates,
  initialRoom,
  notSubmitted,
  pendingReply,
  submitted,
  type AgentEntry,
  type Booking,
  type HubView,
  type QueuedAction,
  type Room,
  type VoteCount,
} from './room.js';
import type {Intent} from './v2/intent.js';
import {chatButtons, placesInText} from './v2/chatButtons.js';
import {
  BOOKING_APPROVE_DELAY,
  FRIEND_REPLY_DELAY,
  FRIEND_VOTE_DELAY,
  SEOYEON_CONDITIONS_DELAY,
  SEOYEON_REQUEST_DELAY,
  agentOf,
  friendReply,
  friendVote,
  requestText,
  type TalkEvent,
} from './v2/script.js';
import {HUBS, ORIGINS, rankHubs, type HubId} from './v2/travel.js';

/** 한 번 바꾸는 동안 쓰는 방과 시각입니다. */
/** quiet이면 행동이 응답자 말풍선을 따로 붙이지 않습니다(응답자가 이미 입력창에 쓴 말로 버튼을 누른 경우). */
type Ctx = {room: Room; now: number; quiet?: boolean};

const ME: UserId = 'me';
const EVERYONE: UserId[] = ['me', ...FRIEND_IDS];

/* ---------- 작은 도구 ---------- */

function log(c: Ctx, type: string, payload?: Record<string, unknown>) {
  (c.room.log ??= []).push({ts: c.now, type, ...(payload ? {payload} : {})});
}

function talk(c: Ctx, thread: TalkEvent['thread'], from: TalkEvent['from'], text: string, kind: TalkEvent['kind']) {
  (c.room.talk ??= []).push({id: c.room.nextId++, at: c.now, thread, from, text, kind});
}

function say(c: Ctx, text: string) {
  if (c.quiet) return;
  c.room.people.me.feed.push({id: c.room.nextId++, from: 'user', text});
}

function agent(c: Ctx, entry: Omit<AgentEntry, 'id' | 'from'>): number {
  const id = c.room.nextId++;
  c.room.people.me.feed.push({id, from: 'agent', ...entry});
  return id;
}

function enqueue(c: Ctx, delay: number, action: QueuedAction) {
  (c.room.queue ??= []).push({id: c.room.nextId++, dueAt: c.now + delay, action});
}

function unqueue(c: Ctx, match: (action: QueuedAction) => boolean) {
  c.room.queue = (c.room.queue ?? []).filter((item) => !match(item.action));
}

function friendName(id: FriendId): string {
  return `${PEOPLE[id].name} 님`;
}

function placeName(place: PlaceId): string {
  return PLACES[place]?.name ?? place;
}

function area(hub: HubId): string {
  return HUBS[hub].area;
}

/* ---------- 바깥에서 부르는 함수 ---------- */

/** 화면에서 보낸 행동을 적용합니다. 먼저 시각이 지난 친구의 일을 적용합니다. */
export function applyAction(current: Room, request: RoomRequest, now = Date.now()): Room {
  const {user, action} = request;
  if (action.type === 'reset' && user === 'admin') {
    const fresh = initialRoom(Math.max(now, current.createdAt + 1));
    fresh.version = current.version + 1;
    if (current.session) {
      fresh.session = {...current.session, attempt: current.session.attempt + 1, startedAt: now};
      fresh.log = [{ts: now, type: 'session_start', payload: {rid: current.session.rid, attempt: fresh.session.attempt, ...current.session.cell}}];
    }
    return fresh;
  }
  if (user === 'admin') {
    if (action.type === 'openFeedback' && !current.feedbackOpen) return {...current, feedbackOpen: true, version: current.version + 1};
    return settle(current, now);
  }
  // 응답자는 주최자(me) 한 명입니다. 친구 화면은 없습니다.
  if (user !== ME) return settle(current, now);
  const base = settle(current, now);
  const c: Ctx = {room: structuredClone(base), now};
  if (!apply(c, action)) return base;
  c.room.version = base.version + 1;
  return c.room;
}

/** 시각이 지난 일(queue)을 차례로 적용합니다. 바뀐 것이 없으면 같은 방을 돌려줍니다. */
export function settle(current: Room, now = Date.now()): Room {
  const due = (current.queue ?? []).filter((item) => item.dueAt <= now);
  if (due.length === 0) return current;
  const c: Ctx = {room: structuredClone(current), now};
  // 일 하나가 새 일을 넣을 수 있으므로(예: 투표 → 결과), 시각이 지난 일이 없을 때까지 돕니다.
  for (let guard = 0; guard < 50; guard += 1) {
    const next = (c.room.queue ?? []).filter((item) => item.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt || a.id - b.id)[0];
    if (!next) break;
    c.room.queue = (c.room.queue ?? []).filter((q) => q.id !== next.id);
    c.now = next.dueAt;
    runQueued(c, next.action);
  }
  c.now = now;
  c.room.version = current.version + 1;
  return c.room;
}

/** 다음에 일어날 일의 시각입니다. 화면은 이때 다시 불러옵니다. */
export function nextDueAt(room: Room): number | undefined {
  const times = (room.queue ?? []).map((item) => item.dueAt);
  return times.length ? Math.min(...times) : undefined;
}

/**
 * 서버(chat-service)가 고른 의도를 적용합니다. entryId는 답을 기다리는 말입니다.
 * 질문(ask)이면 아무것도 하지 않습니다(서버가 GPT 답을 채웁니다).
 * 나머지는 기다리는 말을 정해진 말로 채우거나, 지우고 카드를 붙입니다.
 */
export function applyIntent(current: Room, entryId: number, intent: Intent, source: 'llm' | 'fallback' | 'rule', now = Date.now()): Room {
  const base = settle(current, now);
  const entry = base.people.me.feed.find((item) => item.id === entryId);
  if (!entry || entry.from !== 'agent' || !entry.gpt || entry.gpt.state === 'done') return base;
  if (intent.kind === 'ask') return base;
  const c: Ctx = {room: structuredClone(base), now};
  const feed = c.room.people.me.feed;
  const index = feed.findIndex((item) => item.id === entryId);
  const pending = feed[index] as AgentEntry;
  log(c, 'intent', {intent: intent.kind, source});
  // 기다리는 말을 잠시 빼고, 할 일이 붙인 말 앞에 정해진 말을 다시 넣습니다.
  feed.splice(index, 1);
  const reply = runIntent(c, intent);
  if (reply) {
    const filled: AgentEntry = {id: pending.id, from: 'agent', text: reply.text, mascot: reply.mascot ?? 'Default', gpt: {state: 'done'}};
    if (reply.suggestions) filled.suggestions = reply.suggestions;
    const after = c.room.people.me.feed.findIndex((item) => item.id > entryId);
    c.room.people.me.feed.splice(after === -1 ? c.room.people.me.feed.length : after, 0, filled);
  }
  c.room.version = base.version + 1;
  return c.room;
}

/* ---------- 행동 ---------- */

/** 방을 바꾸면 true를 돌려줍니다. */
function apply(c: Ctx, action: Action): boolean {
  const room = c.room;
  const me = room.people.me;

  switch (action.type) {
    /* ---------- 1판 설문·주최자·초대: 2판에서는 쓰지 않음 ---------- */
    case 'submitSurvey':
    case 'closeHostNotice':
    case 'invite':
    case 'respondInvite':
    case 'remind':
    case 'peek':
    case 'adjust':
    case 'revote':
    case 'useSaved':
    case 'editSaved':
    case 'openFeedback':
    case 'submitFeedback':
    case 'reset':
    case 'checkAdmin':
      return false;

    /* ---------- 온보딩 ---------- */
    case 'goOnboarding': {
      if (me.onboarding === 'done') return false;
      me.onboarding = action.step;
      if (action.step === 'connect' && c.room.session?.awaitingRestart) {
        delete c.room.session.awaitingRestart;
        c.room.session.startedAt = c.now;
      }
      if (action.pendingText !== undefined) me.pendingText = action.pendingText.trim() || undefined;
      log(c, 'onboarding_step', {step: action.step});
      return true;
    }
    case 'saveServices': {
      if (me.onboarding === 'done') return false;
      me.services = action.services;
      me.onboarding = 'conditions';
      log(c, 'services_saved', {services: action.services.join(',')});
      return true;
    }
    case 'saveProfile': {
      // 1판 기본 정보 화면입니다.
      if (me.onboarding === 'done') return false;
      const {profile} = action;
      if (!profile.transport || !profile.budget) return false;
      const orNone = (items: string[]) => (items.length > 0 ? items : ['없음']);
      me.profile = {...profile, cantEat: orNone(profile.cantEat), avoid: orNone(profile.avoid), areas: orNone(profile.areas)};
      me.profileSaved = true;
      me.onboarding = 'review';
      return true;
    }
    case 'finishOnboarding': {
      if (me.onboarding === 'done') return false;
      me.onboarding = 'done';
      log(c, 'onboarding_done');
      if (me.pendingText) {
        const text = me.pendingText;
        me.pendingText = undefined;
        handleSay(c, text);
      }
      return true;
    }

    /* ---------- 대화 ---------- */
    case 'say': {
      const text = action.text.trim();
      if (!text || me.onboarding !== 'done' || pendingReply(me)) return false;
      handleSay(c, text);
      return true;
    }

    /* ---------- 조건 ---------- */
    case 'setConditions': {
      if (room.voting !== 'none') return false;
      const first = me.cond !== 'submitted';
      setHostConditions(c, action.conditions, room.meeting ? 'card' : 'onboarding');
      if (room.meeting) {
        if (first) {
          if (room.regionFirst) {
            const {start, transport, hidden} = action.conditions;
            say(c, hidden.includes('start') || hidden.includes('transport') ? '공개한 조건만 공유할게' : `${ORIGINS[start].name}에서 ${josa(TRANSPORT_LABEL[transport], '으로', '로')} 갈게`);
          } else say(c, '조건 보낼게');
          afterHostConditions(c);
        } else {
          agent(c, {text: '조건을 바꿨어요.', mascot: 'Default'});
          rerank(c, '조건을 바꿔 추천을 다시 정리했어요.');
        }
      }
      return true;
    }
    case 'setConditionVisibility': {
      const cond = me.conditions;
      if (!cond) return false;
      const hidden = new Set(cond.hidden);
      if (action.visible === !hidden.has(action.item)) return false;
      if (action.visible) hidden.delete(action.item);
      else hidden.add(action.item);
      cond.hidden = [...hidden];
      log(c, 'condition_visibility_change', {item: action.item, visible: action.visible});
      return true;
    }
    case 'submitConditions': {
      // 1판 조건 카드입니다. 먹고 싶은 것만 받고 나머지는 기본값으로 채웁니다.
      if (me.cond === 'submitted' || !room.meeting) return false;
      const foods = action.foods.filter((f): f is Conditions['foods'][number] => (FOOD_SET as Set<string>).has(f));
      setHostConditions(c, {...defaultHostConditions(), foods}, 'legacy_card');
      say(c, '조건 보낼게');
      afterHostConditions(c);
      return true;
    }
    case 'editConditions': {
      if (me.cond !== 'submitted' || room.voting !== 'none') return false;
      agent(c, {text: '바꿀 조건을 골라 주세요.', card: {kind: 'conditionInput'}, mascot: 'Typing'});
      return true;
    }

    /* ---------- 조건 취합과 지역 ---------- */
    case 'wait': {
      if (!room.aggregateShown || room.recommend !== 'none' || notSubmitted(room).length === 0) return false;
      say(c, '기다릴게');
      agent(c, {text: '서연 님 조건이 오면 바로 알려 드릴게요.', mascot: 'Default'});
      log(c, 'wait_for_friend');
      return true;
    }
    case 'requestRecommend': {
      if (!room.aggregateShown || room.recommend !== 'none' || me.cond !== 'submitted') return false;
      const early = notSubmitted(room).length > 0;
      say(c, early ? '먼저 추천받을게' : '추천받을게');
      log(c, 'recommend_requested', {early});
      if (room.regionFirst && room.hub) recommend(c);
      else showRegion(c);
      return true;
    }
    case 'chooseRegion': {
      if (room.recommend !== 'region') return false;
      if (action.region === 'other') {
        say(c, '다른 지역도 보여 줘');
        log(c, 'region_change_request', {source: 'card'});
        room.hubSkip = (room.hubSkip ?? 0) + 1;
        showRegion(c, true);
        return true;
      }
      if (!HUBS_WITH_PLACES.includes(action.region)) {
        agent(c, {text: `${area(action.region)}에는 아직 찾아 둔 가게가 없어요.`, mascot: 'Tired'});
        return true;
      }
      say(c, `${josa(area(action.region), '으로', '로')} 정할게`);
      setHub(c, action.region);
      return true;
    }

    /* ---------- 후보 ---------- */
    case 'moreCandidates':
      return more(c, 'card');
    case 'excludePlace':
      return exclude(c, action.place, action.reason, 'card');
    case 'reject':
      return exclude(c, action.place, action.reasons[0], 'card');
    case 'cancelReject': {
      if (me.closed.includes(action.entryId)) return false;
      me.closed.push(action.entryId);
      return true;
    }
    case 'answerRequest':
      return answerRequest(c, action.accept);

    /* ---------- 투표 ---------- */
    case 'startVote': {
      if (room.voting !== 'none' || me.voteStarted) return false;
      if (room.recommend !== 'final') {
        if (room.recommend !== 'provisional') return false;
        agent(c, {text: '서연 님 조건이 오면 투표를 열게요. 곧 도착해요.', mascot: 'Default'});
        return true;
      }
      if (room.regionFirst && room.request) {
        unqueue(c, a => a.type === 'friendRequest');
        room.request = undefined;
      }
      // 구판 실험에서만 추가 요청을 진행합니다.
      if (room.request?.state === 'queued') {
        unqueue(c, (a) => a.type === 'friendRequest');
        showRequest(c, 'seoyeon');
        return true;
      }
      if (room.request?.state === 'shown') {
        agent(c, {text: '투표 전에 서연 님 요청에 먼저 답해 주세요.', mascot: 'Noticing'});
        return true;
      }
      // 남은 후보가 없으면 투표를 열지 않습니다. 열면 입력창이 사라지고 고를 곳이 없어 멈춥니다(2026-12-16 검수).
      if (currentPlaces(room).length === 0) return false;
      room.ballot = currentPlaces(room).map((item) => item.place);
      me.voteStarted = true;
      room.voting = 'open';
      log(c, 'vote_started', {ballot: room.ballot.join(',')});
      return true;
    }
    case 'toggleVote': {
      if (room.voting !== 'open' || !me.voteStarted || me.voteDone || room.voteResult) return false;
      if (!room.ballot?.includes(action.place)) return false;
      me.votes = me.votes.includes(action.place) ? me.votes.filter((id) => id !== action.place) : [...me.votes, action.place];
      return true;
    }
    case 'finishVote': {
      if (room.voting !== 'open' || !me.voteStarted || me.voteDone || me.votes.length === 0 || room.voteResult) return false;
      me.voteDone = true;
      log(c, 'vote_cast', {places: me.votes.join(',')});
      for (const friend of FRIEND_IDS) {
        if (room.people[friend].voteDone) continue;
        if (!(room.queue ?? []).some((q) => q.action.type === 'friendVote' && q.action.friend === friend)) {
          if (room.regionFirst) runQueued(c, {type: 'friendVote', friend});
          else enqueue(c, FRIEND_VOTE_DELAY[friend], {type: 'friendVote', friend});
        }
      }
      maybeTally(c);
      return true;
    }
    case 'changeVote': {
      if (room.voting !== 'open' || !me.voteDone || room.voteResult) return false;
      me.voteDone = false;
      return true;
    }
    case 'chooseFinal': {
      if (room.voting !== 'open' || !room.voteResult || !room.ballot?.includes(action.place)) return false;
      const top = topOf(room.voteResult);
      say(c, `${josa(placeName(action.place), '으로', '로')} 정할게`);
      log(c, 'final_place', {place: action.place, followedMajority: top.length === 1 ? top[0] === action.place : null, hostFirst: me.votes[0] ?? null});
      finalize(c, action.place);
      return true;
    }

    /* ---------- 예약 (BOOKING-SPEC §7) ---------- */
    case 'startReservation':
      return startBooking(c, action.where ?? 'final_card');
    case 'openBookingPicker': {
      if (!room.reservation || room.reservation.status !== 'draft') return false;
      agent(c, {text: '예약할 날짜와 시간, 인원을 골라 주세요.', card: {kind: 'bookingPicker'}, mascot: 'Typing'});
      log(c, 'booking_change_open');
      return true;
    }
    case 'submitBookingPicker': {
      const booking = room.reservation;
      if (!booking || booking.status !== 'draft' || !room.finalPlace) return false;
      if (!productOf(room.finalPlace, action.productId)) return false;
      Object.assign(booking, {date: action.date, time: action.time, people: action.people, productId: action.productId});
      if (action.request !== undefined) booking.request = action.request.trim() || undefined;
      agent(c, {text: bookingConfirmText(room.finalPlace, booking), card: {kind: 'bookingConfirm'}, mascot: 'Paying'});
      log(c, 'booking_picker_submit', {date: action.date, time: action.time, people: action.people, productId: action.productId});
      return true;
    }
    case 'agreeBooking':
      return agreeBooking(c, action.request);
    case 'reserve': {
      // 1판 예약 카드: 바로 요청까지 합니다.
      if (!room.finalPlace) return false;
      if (!room.reservation) startBooking(c, 'final_card');
      if (!room.reservation || room.reservation.status !== 'draft') return false;
      room.reservation.seat = action.seat;
      room.reservation.mood = action.mood;
      return agreeBooking(c, action.request);
    }
    case 'viewReservation':
    case 'closeReserved': {
      if (!room.reservation || me.reservedSeen) return false;
      me.reservedSeen = true;
      if (action.type === 'viewReservation') log(c, 'booking_detail_open');
      return true;
    }

    /* ---------- 기록 ---------- */
    case 'track': {
      log(c, action.event, action.data ?? undefined);
      return true;
    }
  }
}

const FOOD_SET = new Set<string>(['회', '해산물', '국물', '고기', '한식', '중식', '일식', '양식', '면', '술자리']);

/* ---------- 대화 ---------- */

function handleSay(c: Ctx, text: string) {
  say(c, text);
  if (!c.room.meeting) {
    startMeeting(c);
    return;
  }
  // 그 밖의 글은 서버가 의도를 고릅니다(chat-service). 그동안 캐릭터는 '생각 중'입니다.
  agent(c, {mascot: 'Thinking', gpt: {state: 'waiting'}});
}

/** 만남을 만들고, 친구 둘을 이미 초대한 것으로 봅니다. */
function startMeeting(c: Ctx) {
  const room = c.room;
  room.meeting = true;
  room.regionFirst = room.people.me.cond !== 'submitted';
  room.invited = true;
  log(c, 'meeting_created');
  if (!room.regionFirst) agent(c, {
    text: `${MEETING.dateTime}, 민지 님과 서연 님과의 ${MEETING.purpose} 모임을 만들었어요. 두 분은 초대를 받아들였어요.`,
    card: {kind: 'meetingSummary'},
    mascot: 'Talking',
  });
  talk(c, 'agents', 'greeni', `${MEETING.dateTime} ${MEETING.purpose} 모임이에요. 조건을 알려 주세요.`, 'invite');
  talk(c, 'agents', 'minjiAgent', `민지 님 조건을 보내요. ${publicSummary('minji')}`, 'conditions');
  talk(c, 'agents', 'seoyeonAgent', '서연 님이 지금 조건을 고르고 있어요. 조금 뒤에 보낼게요.', 'conditions');
  if (room.people.me.cond === 'submitted') {
    afterHostConditions(c);
  } else {
    room.people.me.cond = 'input';
    agent(c, {text: '토요일 저녁 7시, 민지·서연 님과 만날 때 쓸 조건이에요.', card: {kind: 'conditionInput'}, mascot: 'Typing'});
  }
}

/** 친구가 공개한 조건만 글로 씁니다. 숨긴 항목은 '공개하지 않은 조건 N개'로 셉니다. */
function publicSummary(id: FriendId): string {
  const cond = PEOPLE[id].conditions;
  if (!cond) return '';
  const parts: string[] = [];
  let secret = 0;
  const show = (key: Conditions['hidden'][number], text: string) => {
    if (cond.hidden.includes(key)) secret += 1;
    else parts.push(text);
  };
  show('start', `${PEOPLE[id].start} 출발`);
  show('transport', TRANSPORT_LABEL[cond.transport]);
  if (cond.foods.length) show('foods', `${cond.foods.join('·')} 좋아요`);
  if (cond.avoid.length) show('avoid', `${cond.avoid.join('·')} 빼고`);
  show('budget', budgetText(cond.budget));
  if (secret) parts.push(`공개하지 않은 조건 ${secret}개`);
  return parts.join(', ') + '.';
}

function defaultHostConditions(): Conditions {
  return {start: 'jamsil', transport: 'transit', budget: '2~3만원', foods: [], avoid: [], hidden: []};
}

function setHostConditions(c: Ctx, conditions: Conditions, source: string) {
  const me = c.room.people.me;
  me.conditions = structuredClone(conditions);
  me.foods = [...conditions.foods];
  me.cond = 'submitted';
  log(c, 'conditions_set', {
    source,
    start: conditions.start,
    transport: conditions.transport,
    budget: conditions.budget,
    foods: conditions.foods.join(','),
    avoid: conditions.avoid.join(','),
    hidden: conditions.hidden.join(','),
  });
}

/** 채팅에서 조건을 받으면 세 사람의 이동을 비교합니다. 이전 순서로 시작한 모임에서는 서연의 지연 응답을 유지합니다. */
function afterHostConditions(c: Ctx) {
  const room = c.room;
  if (room.regionFirst) {
    const friend = room.people.seoyeon;
    if (friend.cond !== 'submitted' && PEOPLE.seoyeon.conditions) {
      friend.conditions = structuredClone(PEOPLE.seoyeon.conditions);
      friend.foods = [...friend.conditions.foods];
      friend.cond = 'submitted';
      talk(c, 'agents', 'seoyeonAgent', publicSummary('seoyeon'), 'conditions');
      log(c, 'friend_cond_arrived', {friend:'seoyeon', stage:room.recommend});
    }
    showRegion(c);
    return;
  }
  if (room.people.seoyeon.cond !== 'submitted' && !(room.queue ?? []).some((q) => q.action.type === 'friendConditions')) {
    enqueue(c, SEOYEON_CONDITIONS_DELAY, {type: 'friendConditions', friend: 'seoyeon'});
  }
  room.aggregateShown = true;
  const missing = notSubmitted(room);
  agent(c, {
    text: missing.length ? '내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.' : '세 분의 조건이 모두 모였어요.',
    card: {kind: 'aggregate'},
    note: missing.length ? '먼저 추천받거나, 서연 님 조건을 기다릴 수 있어요.' : undefined,
    mascot: 'Default',
  });
}

/* ---------- 지역 ---------- */

function travelers(room: Room) {
  return conditionHolders(room).map(({id, conditions}) => ({id, origin: conditions.start, mode: conditions.transport}));
}

/** 지역 비교 줄입니다. 가게가 있는 허브만, 이동 시간이 공평한 순서로 돌려줍니다. */
export function hubViews(room: Room): HubView[] {
  const people = conditionHolders(room).map((p) => p.id);
  return rankHubs(travelers(room), HUBS_WITH_PLACES).map((score) => ({
    hub: score.hub,
    area: HUBS[score.hub].area,
    station: HUBS[score.hub].name,
    longest: score.longest,
    gap: score.gap,
    transfers: score.transfers,
    placeCount: Object.values(PLACES).filter((p) => p.hub === score.hub).length,
    legs: people.map((who) => {
      const leg = score.legs[who];
      return {who, minutes: leg.minutes, mode: leg.mode, transfers: leg.transfers, ...(leg.route ? {route: leg.route} : {}), estimated: leg.status !== 'measured'};
    }),
  }));
}

/** 지역 비교 카드를 보여 줍니다. hubSkip만큼 추천 지역을 넘깁니다. */
function showRegion(c: Ctx, isOther = false) {
  const room = c.room;
  const all = hubViews(room);
  if (room.regionFirst) all.sort((a,b) => a.transfers - b.transfers || a.longest - b.longest);
  const skip = (room.hubSkip ?? 0) % all.length;
  const hubs = [...all.slice(skip), ...all.slice(0, skip)];
  const first = hubs[0];
  const transit = first.legs.filter(leg => leg.mode === 'transit');
  const direct = transit.filter(leg => !leg.transfers).length;
  const reason = !transit.length ? '모두 차로 ' + first.longest + '분 안에 올 수 있어요.'
    : direct === transit.length ? '대중교통을 타는 분은 모두 환승 없이 올 수 있어요.'
    : direct > 0 ? '대중교통을 타는 ' + transit.length + '명 중 ' + direct + '명은 환승 없이 올 수 있어요.'
    : '대중교통으로 최대 ' + Math.max(...transit.map(leg => leg.transfers)) + '번 갈아타면 돼요.';
  room.recommend = 'region';
  const people = conditionHolders(room).map((p) => p.id);
  agent(c, {
    text: (isOther ? '그럼 ' : '') + first.station + ' 근처는 어때요? ' + reason,
    card: {kind: 'region', hubs, people},
    mascot: 'Thinking',
  });
  log(c, 'region_shown', {hubs: hubs.map((h) => h.hub).join(','), first: first.hub, people: people.length});
}

function setHub(c: Ctx, hub: HubId) {
  const room = c.room;
  room.hub = hub;
  room.extra = 0;
  room.shown = [];
  log(c, 'region_chosen', {hub});
  if (room.regionFirst && !room.aggregateShown) {
    room.aggregateShown = true;
    room.recommend = 'none';
    agent(c, {
      text: area(hub) + '에서 식당을 찾기 전에 세 사람의 조건을 모아 봤어요.',
      card: {kind:'aggregate'}, mascot:'Noticing',
    });
    return;
  }
  recommend(c);
}

/** 지역이 정해진 뒤 후보를 보여 줍니다. 서연 조건이 없으면 두 사람 조건으로 먼저 보여 줍니다. */
function recommend(c: Ctx, notice?: string) {
  const room = c.room;
  const final = notSubmitted(room).length === 0;
  room.recommend = final ? 'final' : 'provisional';
  const places = withChange(currentPlaces(room), room.shown ?? []);
  const people = submitted(room).length;
  agent(c, {
    notice: notice
      ? {tone: 'info', text: notice}
      : final
        ? undefined
        : {tone: 'warning', text: '서연 님 조건이 아직 없어 두 분 조건으로 먼저 추천했어요.'},
    text: `${area(room.hub!)}에서 ${countWord(people)} 분 조건에 맞는 후보 ${places.length}곳을 찾았어요.`,
    card: {kind: 'recommend', phase: final ? 'final' : 'provisional', places, hasVoteButton: final, hub: room.hub, hasMore: hasMoreCandidates(room)},
    mascot: 'Enjoying',
  });
  shown(c, places, final ? 'final' : 'provisional');
  if (final && !room.regionFirst) queueRequest(c);
}

function shown(c: Ctx, places: Ranked[], phase: string) {
  c.room.shown = places.map((p) => p.place);
  log(c, 'candidates_shown', {
    phase,
    hub: c.room.hub ?? null,
    places: places.map((p) => p.place).join(','),
    match: places.map((p) => p.match ?? '').join(','),
    extra: c.room.extra ?? 0,
  });
}

/** 순위를 다시 정해 보여 줍니다(조건이 바뀌거나 서연 조건이 도착했을 때). */
function rerank(c: Ctx, notice: string) {
  const room = c.room;
  if (room.recommend === 'provisional' || room.recommend === 'final') recommend(c, notice);
  else if (room.recommend === 'region') showRegion(c);
}

/* ---------- 서연 요청 ---------- */

function queueRequest(c: Ctx) {
  const room = c.room;
  if (room.request) return;
  room.request = {state: 'queued'};
  enqueue(c, SEOYEON_REQUEST_DELAY, {type: 'friendRequest', friend: 'seoyeon'});
}

function showRequest(c: Ctx, friend: FriendId) {
  const room = c.room;
  if (!room.hub) return;
  const variant = room.hub === 'gangnam' ? 'region' : 'more';
  const text = requestText(variant, area(room.hub));
  room.request = {state: 'shown', variant, text, shownAt: c.now};
  talk(c, 'agents', agentOf(friend), `${friendName(friend)}이 "${text}"라고 했어요.`, 'request');
  agent(c, {text: `${friendName(friend)}이 요청을 보냈어요.`, card: {kind: 'friendRequest', from: friend, text, variant}, mascot: 'Noticing'});
  log(c, 'friend_change_request_shown', {from: friend, variant});
}

function answerRequest(c: Ctx, accept: boolean): boolean {
  const room = c.room;
  if (room.request?.state !== 'shown' || room.voting !== 'none') return false;
  const variant = room.request.variant ?? 'more';
  const shownAt = room.request.shownAt;
  room.request.state = accept ? 'accepted' : 'declined';
  log(c, 'friend_change_request_handled', {accept, variant, ms: shownAt ? c.now - shownAt : null});
  if (!accept) {
    say(c, '지금 후보로 정할게');
    talk(c, 'seoyeon', 'greeni', '이번에는 지금 후보 안에서 정하기로 했어요.', 'answer');
    agent(c, {
      text: '서연 님에게 지금 후보로 정한다고 전했어요.',
      card: room.regionFirst ? {kind: 'resumeVote'} : undefined,
      mascot: 'Default',
    });
    return true;
  }
  say(c, variant === 'region' ? '다른 지역도 볼게' : '후보 더 볼게');
  talk(c, 'seoyeon', 'greeni', variant === 'region' ? '다른 지역도 찾아볼게요.' : '후보를 더 찾아볼게요.', 'answer');
  if (variant === 'region') {
    const next = hubViews(room).map((h) => h.hub).find((hub) => hub !== room.hub);
    if (next) {
      room.hub = next;
      room.extra = 0;
      room.shown = [];
      log(c, 'region_chosen', {hub: next, source: 'friend_request'});
      recommend(c, `서연 님 요청으로 ${area(next)}에서 다시 찾았어요.`);
      return true;
    }
  }
  more(c, 'friend_request');
  return true;
}

/* ---------- 후보 더 보기, 빼기 ---------- */

function more(c: Ctx, source: string): boolean {
  const room = c.room;
  if ((room.recommend !== 'final' && room.recommend !== 'provisional') || room.voting !== 'none') return false;
  log(c, 'more_candidates_requested', {source});
  if (!hasMoreCandidates(room)) {
    agent(c, {text: `${area(room.hub!)}에서 조건에 맞는 곳은 여기까지예요. 다른 지역도 볼까요?`, mascot: 'Tired', suggestions: ['다른 지역도 보여 줘']});
    return true;
  }
  room.extra = (room.extra ?? 0) + MORE_STEP;
  const places = withChange(currentPlaces(room), room.shown ?? []);
  const added = places.filter((p) => p.change === 'new').length;
  agent(c, {
    text: `후보 ${added}곳을 더 찾았어요.`,
    card: {kind: 'recommend', phase: room.recommend, places, hasVoteButton: room.recommend === 'final', hub: room.hub, hasMore: hasMoreCandidates(room)},
    mascot: 'Enjoying',
  });
  shown(c, places, room.recommend);
  return true;
}

function exclude(c: Ctx, place: PlaceId, reason: string | undefined, source: string): boolean {
  const room = c.room;
  if ((room.recommend !== 'final' && room.recommend !== 'provisional') || room.voting !== 'none') return false;
  if (!currentPlaces(room).some((item) => item.place === place)) return false;
  room.excluded = [...(room.excluded ?? []), place];
  log(c, 'place_excluded', {place, reason: reason ?? null, source});
  const places = withChange(currentPlaces(room), (room.shown ?? []).filter((id) => id !== place));
  const filled = places.some((p) => p.change === 'new');
  agent(c, {
    text: filled
      ? `${josa(placeName(place), '을', '를')} 뺐어요. 다음 후보를 넣었어요.`
      : `${josa(placeName(place), '을', '를')} 뺐어요. 이 지역에는 더 넣을 후보가 없어요.`,
    card: {kind: 'recommend', phase: room.recommend, places, hasVoteButton: room.recommend === 'final', hub: room.hub, hasMore: hasMoreCandidates(room)},
    mascot: 'Default',
  });
  shown(c, places, room.recommend);
  return true;
}

/* ---------- 투표 ---------- */

function topOf(counts: VoteCount[]): PlaceId[] {
  const max = Math.max(...counts.map((item) => item.count));
  return counts.filter((item) => item.count === max).map((item) => item.place);
}

function maybeTally(c: Ctx) {
  const room = c.room;
  if (room.voteResult || !room.ballot) return;
  if (!EVERYONE.every((id) => room.people[id].voteDone)) return;
  const counts: VoteCount[] = room.ballot.map((place) => {
    const voters = EVERYONE.filter((id) => room.people[id].votes.includes(place));
    return {place, count: voters.length, voters};
  });
  room.voteResult = counts;
  const top = topOf(counts);
  log(c, 'vote_result', {counts: counts.map((item) => `${item.place}:${item.count}`).join(','), top: top.join(','), script: room.session?.cell.vote ?? 'split'});
  agent(c, {
    text:
      top.length === 1
        ? `${josa(placeName(top[0]), '이', '가')} ${counts.find((item) => item.place === top[0])!.count}표로 가장 많아요. 최종 장소를 정해 주세요.`
        : `표가 ${countWord(top.length)} 곳으로 나뉘었어요. 최종 장소를 정해 주세요.`,
    card: {kind: 'voteResult', counts, top},
    mascot: 'Noticing',
  });
}

function finalize(c: Ctx, place: PlaceId) {
  const room = c.room;
  room.voting = 'done';
  room.finalPlace = place;
  agent(c, {text: `${josa(placeName(place), '으로', '로')} 정했어요. 민지 님과 서연 님에게 알렸어요.`, card: {kind: 'final', place}, mascot: 'Enjoying'});
  talk(c, 'agents', 'greeni', `모임 장소를 ${josa(placeName(place), '으로', '로')} 정했어요.`, 'final');
  talk(c, 'agents', 'minjiAgent', '민지 님에게 전했어요.', 'final');
  talk(c, 'agents', 'seoyeonAgent', '서연 님에게 전했어요.', 'final');
}

/* ---------- 예약 ---------- */

/** 예약 상품 id입니다. 데이터에 id가 없으면 'p순서'를 씁니다. */
export function productIdOf(product: {id?: string}, index: number): string {
  return product.id ?? `p${index}`;
}

function productOf(place: PlaceId, productId: string) {
  const products = PLACES[place]?.record.booking?.products ?? [];
  return products.find((p, index) => productIdOf(p, index) === productId);
}

/** B2 그린이 글입니다(BOOKING-SPEC §4 B2-1, 네이버 보도자료 문구). */
function bookingConfirmText(place: PlaceId, booking: Booking): string {
  const when = `${booking.date} ${booking.time} ${booking.people}명`;
  return booking.confirmType === 'instant'
    ? `${placeName(place)} ${josa(when, '으로', '로')} 예약할게요. 예약은 바로 확정돼요.`
    : `${placeName(place)} ${josa(when, '으로', '로')} 예약을 신청할게요. 사장님 승인 후 네이버앱 알림으로 알려 드릴게요.`;
}

function startBooking(c: Ctx, where: 'final_card' | 'text' | 'place_card', slots: Partial<Pick<Booking, 'date' | 'time' | 'people'>> = {}): boolean {
  const room = c.room;
  if (!room.finalPlace) return false;
  if (room.reservation && room.reservation.status !== 'draft') return false;
  const record = PLACES[room.finalPlace].record;
  if (record.amenities.reservation === false || !record.booking?.products.length) {
    agent(c, {text: `${josa(placeName(room.finalPlace), '은', '는')} 네이버 예약을 받지 않아요. 전화로 예약할 수 있어요.`, mascot: 'Tired'});
    return true;
  }
  const people = slots.people ?? room.reservation?.people ?? MEETING.size;
  const products = record.booking.products;
  const fit = products.findIndex((p) => (p.minPeople ?? 1) <= people && people <= (p.maxPeople ?? 99));
  const index = fit === -1 ? 0 : fit;
  const booking: Booking = room.reservation ?? {
    status: 'draft',
    date: MEETING.date,
    time: '오후 7:00',
    people,
    productId: productIdOf(products[index], index),
    confirmType: record.booking.confirmType ?? 'approval',
  };
  Object.assign(booking, slots);
  room.reservation = booking;
  log(c, 'booking_start', {where});
  // B1: 카드 버튼에서 왔으면 네이버처럼 내 말풍선 한 줄을 남깁니다(입력창에서 왔으면 친 문장이 이미 있음).
  if (where !== 'text') say(c, where === 'place_card' ? `${placeName(room.finalPlace)} 예약해줘` : `토요일 저녁 7시에 ${placeName(room.finalPlace)} ${booking.people}명 예약해줘`);
  agent(c, {text: bookingConfirmText(room.finalPlace, booking), card: {kind: 'bookingConfirm'}, mascot: 'Paying'});
  log(c, 'booking_confirm_shown');
  return true;
}

function agreeBooking(c: Ctx, request?: string): boolean {
  const room = c.room;
  const booking = room.reservation;
  if (!booking || booking.status !== 'draft' || !room.finalPlace) return false;
  if (request !== undefined) booking.request = request.trim() || undefined;
  booking.requestedAt = c.now;
  log(c, 'booking_agree', {confirmType: booking.confirmType});
  if (room.regionFirst || booking.confirmType === 'instant') {
    confirmBooking(c);
    return true;
  }
  booking.status = 'requested';
  agent(c, {text: '예약을 신청했어요. 사장님이 확인하면 네이버앱 알림으로 알려 드릴게요.', card: {kind: 'bookingStatus'}, mascot: 'Paying'});
  enqueue(c, BOOKING_APPROVE_DELAY, {type: 'bookingApproved'});
  return true;
}

function confirmBooking(c: Ctx) {
  const room = c.room;
  const booking = room.reservation;
  if (!booking || !room.finalPlace) return;
  booking.status = 'confirmed';
  booking.confirmedAt = c.now;
  const name = placeName(room.finalPlace);
  agent(c, {
    text: `${name} 예약이 확정됐어요. 민지, 서연 님에게도 알렸어요.`,
    card: {kind: 'bookingStatus'},
    mascot: 'Enjoying',
  });
  talk(c, 'agents', 'greeni', `${name} 예약이 확정됐어요. ${booking.date} ${booking.time}, ${booking.people}명이에요.`, 'booking');
  for (const friend of FRIEND_IDS) {
    room.people[friend].feed.push({id: room.nextId++, from: 'agent', text: `${name} 예약이 확정됐어요.`, card: {kind: 'reservedNotice'}});
  }
  log(c, 'booking_approved', {ms: booking.requestedAt ? c.now - booking.requestedAt : null});
}

/* ---------- 정해진 시각의 일 ---------- */

function runQueued(c: Ctx, action: QueuedAction) {
  const room = c.room;
  switch (action.type) {
    case 'friendConditions': {
      const friend = room.people[action.friend];
      const cond = PEOPLE[action.friend].conditions;
      if (friend.cond === 'submitted' || !cond) return;
      friend.conditions = structuredClone(cond);
      friend.foods = [...cond.foods];
      friend.cond = 'submitted';
      talk(c, 'agents', agentOf(action.friend), `${PEOPLE[action.friend].name} 님 조건을 보내요. ${publicSummary(action.friend)}`, 'conditions');
      log(c, 'friend_cond_arrived', {friend: action.friend, stage: room.recommend});
      if (room.voting !== 'none') return;
      if (room.recommend === 'none') {
        agent(c, {notice: {tone: 'info', text: `${friendName(action.friend)} 조건이 도착했어요.`}, text: '세 분의 조건이 모두 모였어요.', card: {kind: 'aggregate'}, mascot: 'Noticing'});
      } else {
        rerank(c, `${friendName(action.friend)} 조건이 도착해 추천을 다시 정리했어요.`);
      }
      return;
    }
    case 'friendRequest': {
      if (room.regionFirst || room.request?.state !== 'queued') return;
      if (room.voting !== 'none' || room.recommend !== 'final') {
        room.request = {state: 'skipped'};
        log(c, 'friend_change_request_skipped');
        return;
      }
      showRequest(c, action.friend);
      return;
    }
    case 'friendVote': {
      const person = room.people[action.friend];
      if (person.voteDone || !room.ballot) return;
      const script = room.session?.cell.vote ?? 'split';
      const choice = friendVote(script, action.friend, room.ballot, room.people.me.votes, room.people.minji.votes[0]);
      person.votes = [choice];
      person.voteStarted = true;
      person.voteDone = true;
      talk(c, 'agents', agentOf(action.friend), `${friendName(action.friend)}이 ${placeName(choice)}에 투표했어요.`, 'vote');
      log(c, 'friend_vote', {friend: action.friend, place: choice, script});
      maybeTally(c);
      return;
    }
    case 'friendReply': {
      const answer = friendReply(action.friend, action.message);
      talk(c, action.friend, action.friend, answer, 'reply');
      if (room.regionFirst) agent(c, {text: `${friendName(action.friend)}의 답변이에요. “${answer}”`, mascot: 'Talking'});
      return;
    }
    case 'bookingApproved': {
      if (room.reservation?.status !== 'requested') return;
      confirmBooking(c);
      return;
    }
  }
}

/* ---------- 대화 의도 ---------- */

type IntentReply = {text: string; mascot?: AgentEntry['mascot']; suggestions?: string[]};

/** 지금 단계에서 해 볼 만한 말입니다(모름 칩). */
export function suggestionsFor(room: Room): string[] {
  if (room.finalPlace) return room.reservation ? ['민지한테 예약했다고 전해 줘'] : ['예약해 줘', '서연한테 장소 정했다고 전해 줘'];
  if (room.recommend === 'final' || room.recommend === 'provisional') return ['후보 더 보여 줘', '다른 지역도 보여 줘', '민지한테 주차 되는지 물어봐 줘'];
  if (room.recommend === 'region') return ['다른 지역도 보여 줘'];
  return ['예산 2~3만원으로 바꿔 줘', '서연한테 조건 보내 달라고 전해 줘'];
}

/** 의도대로 처리하고, 기다리던 말 자리에 넣을 글을 돌려줍니다(카드를 따로 붙였으면 undefined). */
function runIntent(c: Ctx, intent: Intent): IntentReply | undefined {
  const room = c.room;
  switch (intent.kind) {
    case 'press':
      return pressButton(c, intent);
    case 'relay': {
      const targets: FriendId[] = intent.to === 'all' ? [...FRIEND_IDS] : [intent.to];
      for (const friend of targets) {
        talk(c, friend, 'me', intent.message, 'relay');
        enqueue(c, room.regionFirst ? 100 : FRIEND_REPLY_DELAY[friend], {type: 'friendReply', friend, message: intent.message});
      }
      log(c, 'relay_sent', {to: intent.to, length: intent.message.length});
      const who = targets.map((id) => friendName(id)).join('과 ');
      const quote = intent.message.trim().replace(/[.。]+$/u, '');
      const asked = /[?？]$/u.test(quote);
      return {text: `${who}에게 "${quote}"라고 ${asked ? '물어봤어요' : '전했어요'}. 답이 오면 알려 드릴게요.`, mascot: 'Calling'};
    }
    case 'otherRegion': {
      log(c, 'region_change_request', {source: 'text', hub: intent.hub ?? null});
      if (room.regionFirst && !room.aggregateShown && intent.hub && HUBS_WITH_PLACES.includes(intent.hub)) {
        const list = hubViews(room).sort((a,b) => a.transfers - b.transfers || a.longest - b.longest);
        room.hubSkip = list.findIndex(h => h.hub === intent.hub);
        showRegion(c, true);
        return undefined;
      }
      if (room.voting !== 'none') return {text: '투표를 시작해서 지금은 지역을 바꿀 수 없어요.'};
      // 지역을 정한 뒤 조건 모음 단계(recommend 'none')에서는 바꿀 수 있습니다(2026-12-16 검수).
      if (room.recommend === 'none' && !room.hub) return {text: '조건이 모이면 만날 지역부터 제안할게요.'};
      if (intent.hub && !HUBS_WITH_PLACES.includes(intent.hub)) {
        return {
          text: `${area(intent.hub)}에는 아직 찾아 둔 가게가 없어요. ${HUBS_WITH_PLACES.map(area).join(', ')} 중에서 고를 수 있어요.`,
          suggestions: HUBS_WITH_PLACES.map((h) => `${josa(area(h), '으로', '로')} 바꿔 줘`),
        };
      }
      if (intent.hub) {
        // 다른 지역 카드를 보는 중에 원래 지역으로 돌아가는 말은 받아 줍니다.
        if (intent.hub === room.hub && room.recommend !== 'region') return {text: `이미 ${area(intent.hub)}에서 찾고 있어요.`};
        setHub(c, intent.hub);
        return undefined;
      }
      room.hubSkip = (room.hubSkip ?? 0) + 1;
      showRegion(c, true);
      return undefined;
    }
    case 'more':
      if (!more(c, 'text')) return {text: '후보를 보여 드린 뒤에 더 찾을 수 있어요.', suggestions: suggestionsFor(room)};
      return undefined;
    case 'exclude': {
      const list = currentPlaces(room);
      if (room.voting !== 'none' || list.length === 0 || (room.recommend !== 'final' && room.recommend !== 'provisional')) {
        return {text: '지금은 뺄 후보가 없어요.'};
      }
      const name = intent.name;
      const byName = name
        ? list.find((item) => PLACES[item.place].name.includes(name) || name.includes(PLACES[item.place].name.split(/[ (]/)[0]))
        : undefined;
      const byRank = intent.rank ? list[intent.rank - 1] : undefined;
      const target = byName ?? byRank ?? (name || intent.rank ? undefined : list[list.length - 1]);
      if (!target) return {text: '어느 후보를 뺄지 알려 주세요. 예: 2번째 빼 줘'};
      exclude(c, target.place, undefined, 'text');
      return undefined;
    }
    case 'editConditions': {
      const me = room.people.me;
      if (room.voting !== 'none') return {text: '투표를 시작해서 지금은 조건을 바꿀 수 없어요.'};
      const next: Conditions = {...(me.conditions ?? defaultHostConditions()), ...intent.patch} as Conditions;
      setHostConditions(c, next, 'chat');
      const parts = [
        intent.patch.budget && `예산 ${budgetText(intent.patch.budget)}`,
        intent.patch.foods && `먹고 싶은 것 ${intent.patch.foods.join('·')}`,
        intent.patch.avoid && `빼고 싶은 것 ${intent.patch.avoid.join('·') || '없음'}`,
        intent.patch.transport && `이동 수단 ${TRANSPORT_LABEL[intent.patch.transport]}`,
      ].filter(Boolean);
      const changed = `${parts.join(', ')}(으)로 바꿨어요.`;
      if (room.meeting && !room.aggregateShown && room.recommend === 'none') {
        afterHostConditions(c);
        return {text: changed};
      }
      if (room.recommend !== 'none') rerank(c, '조건을 바꿔 추천을 다시 정리했어요.');
      return {text: changed};
    }
    case 'booking': {
      const slots: Partial<Pick<Booking, 'date' | 'time' | 'people'>> = {};
      if (intent.date) slots.date = intent.date;
      if (intent.time) slots.time = intent.time;
      if (intent.people) slots.people = intent.people;
      if (!room.finalPlace) return {text: '장소를 정한 뒤에 예약할 수 있어요.'};
      if (room.reservation && room.reservation.status !== 'draft') return {text: '이미 예약을 신청했어요. 바꾸려면 가게에 전화로 알려 주세요.'};
      if (room.reservation && Object.keys(slots).length) {
        Object.assign(room.reservation, slots);
        // 인원을 바꾸면 그 인원을 받는 예약 상품으로 다시 고릅니다. 그대로 두면 '예약 변경'에서 고를 상품이 없어 막힙니다(2026-12-16 검수).
        if (slots.people) {
          const products = PLACES[room.finalPlace].record.booking?.products ?? [];
          const people = slots.people;
          const fit = products.findIndex((p) => (p.minPeople ?? 1) <= people && people <= (p.maxPeople ?? 99));
          if (fit !== -1) room.reservation.productId = productIdOf(products[fit], fit);
        }
        agent(c, {text: bookingConfirmText(room.finalPlace, room.reservation), card: {kind: 'bookingConfirm'}, mascot: 'Paying'});
        log(c, 'booking_picker_submit', {source: 'text', ...slots});
        return undefined;
      }
      startBooking(c, 'text', slots);
      return undefined;
    }
    case 'unclear':
      return {text: '무엇을 도와 드릴지 잘 모르겠어요. 이렇게 말해 보세요.', suggestions: suggestionsFor(room), mascot: 'Default'};
    case 'ask':
      return undefined;
  }
}

/**
 * 입력창에 쓴 말로 카드 버튼을 누릅니다(2026-12-16 사용자 요청: '사당으로 할게'에 '버튼을 누르라'고만 답하던 일).
 * 버튼을 눌렀을 때와 같은 행동(apply)을 하되, 응답자가 이미 쓴 말이 있으므로 '사당으로 정할게' 같은 말풍선은 다시 붙이지 않습니다.
 * 행동이 에이전트 말을 붙였으면 그 말로 답하고(undefined), 붙이지 않았으면 짧게 무엇을 했는지 답합니다.
 */
function pressButton(c: Ctx, intent: Extract<Intent, {kind: 'press'}>): IntentReply | undefined {
  const room = c.room;
  const button = chatButtons(room).find((item) => item.id === intent.button);
  if (!button) return {text: '지금은 그 일을 할 수 없어요. 이렇게 말해 보세요.', suggestions: suggestionsFor(room), mascot: 'Default'};
  const quiet: Ctx = {...c, quiet: true};
  const before = room.people.me.feed.length;
  const added = () => room.people.me.feed.slice(before).some((entry) => entry.from === 'agent');
  log(c, 'chat_button', {button: button.id});

  if (button.id === 'vote' || button.id === 'chooseFinal') {
    const list = room.voting === 'none' ? currentPlaces(room).map((item) => item.place) : (room.ballot ?? []);
    const byName = intent.name ? placesInText(intent.name, list).concat(list.filter((id) => PLACES[id].name.includes(intent.name!))) : [];
    const byRank = (intent.ranks ?? []).map((rank) => list[rank - 1]).filter((id): id is PlaceId => Boolean(id));
    const picked = [...new Set([...byName, ...byRank])];
    if (!picked.length) return {text: `어느 곳인지 알려 주세요. 후보는 ${list.map((id, i) => `${i + 1}. ${placeName(id)}`).join(', ')}예요.`};
    if (button.id === 'chooseFinal') {
      if (picked.length > 1) return {text: `한 곳만 정할 수 있어요. ${picked.map(placeName).join(', ')} 중 어디로 할까요?`};
      apply(quiet, {type: 'chooseFinal', place: picked[0]});
      return added() ? undefined : {text: `${josa(placeName(picked[0]), '으로', '로')} 정했어요.`};
    }
    if (room.voting === 'none' && !apply(quiet, {type: 'startVote'})) return {text: '지금은 투표를 시작할 수 없어요.'};
    if (room.voting !== 'open') return added() ? undefined : {text: '지금은 투표할 수 없어요.'};
    const me = room.people.me;
    for (const place of me.votes) if (!picked.includes(place)) apply(quiet, {type: 'toggleVote', place});
    for (const place of picked) if (!me.votes.includes(place)) apply(quiet, {type: 'toggleVote', place});
    if (!apply(quiet, {type: 'finishVote'})) return {text: '지금은 투표할 수 없어요.'};
    return {text: `${picked.map(placeName).join(', ')}에 투표했어요.`, mascot: 'Enjoying'};
  }

  if (!button.action || !apply(quiet, button.action)) return {text: '지금은 그 일을 할 수 없어요. 이렇게 말해 보세요.', suggestions: suggestionsFor(room)};
  if (added()) return undefined;
  switch (button.id) {
    case 'startVote':
      return {text: '투표를 열었어요. 가고 싶은 곳을 고른 뒤 투표를 완료해 주세요.'};
    case 'changeVote':
      return {text: '투표를 다시 고를 수 있어요.'};
    case 'finishVote':
      return {text: `${room.people.me.votes.map(placeName).join(', ')}에 투표했어요.`, mascot: 'Enjoying'};
    default:
      return {text: `'${button.label}'를 눌렀어요.`};
  }
}

/** 방에서 쓰는 가게가 모두 있는지 봅니다(장소 데이터를 바꾼 뒤 깨진 방을 찾을 때 씁니다). */
export function hasUnknownPlaces(room: Room): boolean {
  const ids = [...(room.ballot ?? []), ...(room.excluded ?? []), ...(room.finalPlace ? [room.finalPlace] : [])];
  return ids.some((id) => !isPlaceId(id));
}
