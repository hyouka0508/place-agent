/**
 * 방을 바꾸는 규칙입니다. 화면에서 보낸 행동 하나를 받아 새 방을 돌려줍니다.
 *
 * - 카드와 버튼은 정해진 순서대로 나옵니다. 후보와 순위도 정해져 있습니다(places.ts).
 * - 지금 단계에서 할 수 없는 행동(이미 누른 버튼을 다시 누름 등)은 무시하고 방을 그대로 둡니다.
 * - 에이전트가 하는 말은 피그마 시안의 글을 그대로 썼습니다. 사람 이름과 개수만 상황에 맞게 바꿉니다.
 * - 참가자가 직접 입력한 글 중 흐름과 상관없는 글에는 GPT가 답합니다.
 *   여기서는 '답을 기다리는 말'만 대화에 넣고, 실제 답은 server/chat-service.ts가 GPT에게 받아서 채웁니다.
 */
import type {Action, RoomRequest} from './actions.js';
import {MEETING, USER_IDS, inferredProfile, josa, type UserId} from './people.js';
import {PLACES, rankPlaces, type PlaceId} from './places.js';
import {
  conditionCount,
  countWord,
  currentPlaces,
  hostOf,
  initialRoom,
  isHostChosen,
  joinNames,
  nameOf,
  invitedPeople,
  members,
  notSubmitted,
  pendingReply,
  submitted,
  supporters,
  type AgentEntry,
  type Entry,
  type Room,
  type Widen,
} from './room.js';
import {isCompleteSurvey} from './survey.js';

const WIDEN_NOTICE: Record<Exclude<Widen, 'keep'>, string> = {
  area: '강남역에서 걸어서 15분까지 넓혀 다시 찾았어요.',
  budget: '예산을 1인 4만 원까지 넓혀 다시 찾았어요.',
  waiting: '웨이팅을 10분까지 허용해 다시 찾았어요.',
};



function say(room: Room, user: UserId, text: string) {
  room.people[user].feed.push({id: room.nextId++, from: 'user', text});
}

function agent(room: Room, user: UserId, entry: Omit<AgentEntry, 'id' | 'from'>) {
  room.people[user].feed.push({id: room.nextId++, from: 'agent', ...entry});
}

/**
 * 주최자를 정합니다. 서버(server/host-service.ts)가 GPT의 답을 받은 뒤 부릅니다.
 * 이미 정했거나 아직 세 사람이 다 답하지 않았으면 false를 돌려주고 방을 바꾸지 않습니다.
 */
export function chooseHost(room: Room, host: UserId, reason: string, byAi: boolean): boolean {
  if (isHostChosen(room) || !USER_IDS.every((id) => room.people[id].survey)) return false;
  room.host = host;
  room.people[host].invite = 'host';
  room.hostPick = {state: 'done', reason, byAi};
  return true;
}

/** 방을 바꿉니다. 원래 방은 건드리지 않고 바뀐 사본을 돌려줍니다. */
export function applyAction(current: Room, request: RoomRequest): Room {
  const {user, action} = request;
  // 되돌리기는 진행자만 합니다. 비밀번호는 서버(server/room-service.ts)가 먼저 확인합니다.
  if (action.type === 'reset' && user === 'admin') {
    const fresh = initialRoom();
    fresh.createdAt = Math.max(fresh.createdAt, current.createdAt + 1);
    fresh.version = current.version + 1;
    return fresh;
  }
  if (user === 'admin') {
    if (action.type === 'openFeedback' && !current.feedbackOpen && USER_IDS.some((id) => current.people[id].survey)) {
      return {...current, feedbackOpen: true, version: current.version + 1};
    }
    return current;
  }
  if (current.feedbackOpen) {
    if (action.type !== 'submitFeedback' || current.people[user].feedback) return current;
    const next = structuredClone(current);
    next.people[user].feedback = action.answers;
    next.version++;
    return next;
  }

  const room = structuredClone(current);
  const changed = apply(room, user, action);
  if (!changed) return current;
  room.version = current.version + 1;
  return room;
}

/** 방을 바꾸면 true를 돌려줍니다. */
function apply(room: Room, user: UserId, action: Action): boolean {
  const me = room.people[user];

  // 주최자를 정하기 전에는 사전설문에 답하는 일만 합니다.
  if (!isHostChosen(room)) {
    if (action.type !== 'submitSurvey' || me.survey) return false;
    const name = action.name.trim();
    if (!name || !isCompleteSurvey(action.answers)) return false;
    me.name = name;
    me.isNickname = action.isNickname;
    me.survey = action.answers;
    // 세 사람이 모두 답하면 주최자를 고를 차례입니다. 화면이 /api/host를 부르면 서버가 GPT에게 고르게 합니다.
    if (USER_IDS.every((id) => room.people[id].survey)) room.hostPick = {state: 'waiting'};
    return true;
  }

  switch (action.type) {
    /* ---------- 사전설문과 주최자 ---------- */
    case 'submitSurvey':
      return false;
    case 'closeHostNotice': {
      if (me.hostNoticeSeen) return false;
      me.hostNoticeSeen = true;
      return true;
    }

    /* ---------- 온보딩 (A01~A04-2) ---------- */
    case 'goOnboarding': {
      if (me.onboarding === 'done') return false;
      me.onboarding = action.step;
      if (action.pendingText !== undefined) me.pendingText = action.pendingText.trim() || undefined;
      return true;
    }
    case 'saveServices': {
      if (me.onboarding === 'done') return false;
      me.services = action.services;
      // 기본 정보를 아직 저장하지 않았으면, 연결한 서비스로 알 수 있는 값만 골라 둡니다(2026-12-07 팀 요청).
      // 한 번 저장한 뒤에는 사람이 고른 값을 지키려고 다시 채우지 않습니다.
      if (!me.profileSaved) me.profile = inferredProfile(user, action.services);
      me.onboarding = 'info';
      return true;
    }
    case 'saveProfile': {
      if (me.onboarding === 'done') return false;
      const {profile} = action;
      // 이동 수단과 예산은 꼭 골라야 합니다. 나머지를 비워 두면 '없음'으로 저장합니다.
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
      if (me.pendingText) {
        const text = me.pendingText;
        me.pendingText = undefined;
        handleSay(room, user, text);
      }
      return true;
    }

    /* ---------- 대화 ---------- */
    case 'say': {
      const text = action.text.trim();
      // GPT가 앞의 말에 답하는 동안에는 새 글을 받지 않습니다.
      if (!text || me.onboarding !== 'done' || pendingReply(me)) return false;
      handleSay(room, user, text);
      return true;
    }

    /* ---------- 만남 만들기와 초대 (B01~B04) ---------- */
    case 'invite': {
      if (user !== hostOf(room) || !room.meeting || room.invited) return false;
      const invitees = action.invitees.filter((id) => id !== hostOf(room));
      if (new Set(invitees).size !== USER_IDS.length - 1) return false;
      room.invited = true;
      for (const id of invitees) {
        room.people[id].invite = 'pending';
        agent(room, id, {
          text: `${nameOf(room, hostOf(room))}님이 ${MEETING.date} ${MEETING.purpose} 모임에 초대하셨어요. 일정을 확인해보니 시간은 가능하시네요. 아래 내용을 확인 후 수락 및 거절을 눌러 주세요.`,
          card: {kind: 'invitation'},
          mascot: 'Noticing',
        });
      }
      agent(room, hostOf(room), {text: '초대를 보냈어요. 응답이 오면 알려 드릴게요.', card: {kind: 'inviteStatus'}, mascot: 'Default'});
      startConditions(room, hostOf(room));
      return true;
    }
    case 'respondInvite': {
      // 추천이 시작되기 전에는 실수로 거절한 동행자도 돌아올 수 있습니다.
      const rejoin = me.invite === 'declined' && action.accept && room.recommend === 'none';
      if (me.invite !== 'pending' && !rejoin) return false;
      if (action.accept) {
        me.invite = 'accepted';
        say(room, user, '수락할게');
        startConditions(room, user);
      } else {
        me.invite = 'declined';
        say(room, user, '거절할게');
        agent(room, user, {text: `초대를 거절했어요. ${nameOf(room, hostOf(room))} 님에게 알려 드릴게요.`, mascot: 'Default'});
        afterSubmit(room, user);
      }
      return true;
    }

    /* ---------- 조건 모으기 (C01~C03) ---------- */
    case 'useSaved': {
      if (me.cond !== 'saved') return false;
      me.cond = 'input';
      me.editingSaved = undefined;
      me.start = action.start;
      say(room, user, '그대로 쓸게');
      agent(room, user, {card: {kind: 'conditionInput'}, mascot: 'Typing'});
      return true;
    }
    case 'editSaved': {
      if (me.cond !== 'saved') return false;
      // 이 뒤에 입력창에 쓴 글은 GPT가 읽고 조건을 바꿉니다(server/chat-service.ts). 바꾼 조건은 새 '저장된 조건' 카드로 보여 줍니다.
      me.editingSaved = true;
      say(room, user, '고칠게');
      agent(room, user, {text: '고칠 조건을 말씀해 주세요. 말씀하신 내용으로 바꿔 드릴게요.', mascot: 'Default'});
      return true;
    }
    case 'submitConditions': {
      if (me.cond !== 'input') return false;
      me.cond = 'submitted';
      me.foods = action.foods;
      me.food = undefined;
      me.prefs = action.prefs;
      agent(room, user, {
        text: `조건을 받았어요. ${countWord(invitedPeople(room).length)} 분의 조건이 모이면 만날 지역부터 제안할게요.`,
        card: {kind: 'mySubmitted'},
        mascot: 'Default',
      });
      afterSubmit(room, user);
      return true;
    }
    case 'editConditions': {
      if (me.cond !== 'submitted') return false;
      if (room.recommend !== 'none') {
        agent(room, user, {text: '추천을 이미 시작해서 지금은 조건을 고칠 수 없어요.', mascot: 'Default'});
        return true;
      }
      me.cond = 'input';
      say(room, user, '조건 고칠게');
      agent(room, user, {card: {kind: 'conditionInput'}, mascot: 'Typing'});
      return true;
    }

    /* ---------- 조건 취합과 지역 (D01, D02) ---------- */
    case 'remind': {
      if (user !== hostOf(room) || !room.aggregateShown) return false;
      const target = notSubmitted(room).find((id) => id !== hostOf(room));
      if (!target) return false;
      const waitingFor = room.people[target].invite === 'pending' ? '초대 응답을' : '조건을';
      agent(room, target, {
        text: `${nameOf(room, hostOf(room))} 님이 ${waitingFor} 기다리고 있어요.`,
        mascot: 'Calling',
      });
      agent(room, hostOf(room), {text: `${nameOf(room, target)} 님에게 다시 알렸어요.`, mascot: 'Calling'});
      return true;
    }
    case 'wait': {
      if (user !== hostOf(room) || !room.aggregateShown || room.recommend !== 'none') return false;
      const missing = notSubmitted(room);
      if (missing.length === 0) return false;
      say(room, user, '기다릴게');
      agent(room, user, {text: `${joinNames(room, missing)}의 응답을 기다릴게요. 응답이 오면 알려 드릴게요.`, mascot: 'Default'});
      return true;
    }
    case 'requestRecommend': {
      if (user !== hostOf(room) || !room.aggregateShown || room.recommend !== 'none') return false;
      const done = submitted(room);
      if (done.length < 2 || me.cond !== 'submitted') return false;
      const isEveryone = notSubmitted(room).length === 0;
      say(room, user, isEveryone ? '추천받을게' : '먼저 추천받을게');
      agent(room, user, {
        text: `${countWord(done.length)} 분 모두 40분 안에 올 수 있는 곳은 강남이에요.`,
        card: {kind: 'region'},
        mascot: 'Thinking',
      });
      room.recommend = 'region';
      return true;
    }
    case 'chooseRegion': {
      if (user !== hostOf(room) || room.recommend !== 'region') return false;
      if (action.region === 'other') {
        say(room, user, '다른 지역도 보여 줘');
        agent(room, user, {
          text: '지금은 강남이 모두에게 가장 가까워요. 다른 지역은 이동 시간이 10분 넘게 늘어나요.',
          mascot: 'Thinking',
        });
        return true;
      }
      say(room, user, '강남으로 정할게');
      recommend(room);
      return true;
    }

    /* ---------- 후보 빼기와 다시 찾기 (E01~E03) ---------- */
    case 'peek': {
      if (me.peeked || room.voting !== 'none') return false;
      const places = currentPlaces(room);
      if (places.length < 3) return false;
      me.peeked = true;
      agent(room, user, {card: {kind: 'peek', item: places[2], rank: 3}, mascot: 'Default'});
      return true;
    }
    case 'reject': {
      if (!canReject(room, action.place)) return false;
      room.rejected = {place: action.place, by: user, reasons: action.reasons};
      const left = currentPlaces(room).length;
      agent(room, user, {
        text: `남은 후보가 ${left}곳이에요. 조건을 조금 넓히면 후보를 더 찾을 수 있어요.`,
        card: {kind: 'adjust'},
        mascot: 'Tired',
      });
      for (const id of audience(room)) {
        if (id === user) continue;
        agent(room, id, {
          text: `${nameOf(room, user)} 님이 ${josa(PLACES[action.place].name, '을', '를')} 후보에서 뺐어요. ${nameOf(room, user)} 님이 조건을 다시 정하면 알려 드릴게요.`,
          mascot: 'Noticing',
        });
      }
      return true;
    }
    case 'cancelReject': {
      if (me.closed.includes(action.entryId)) return false;
      me.closed.push(action.entryId);
      say(room, user, '취소할게');
      agent(room, user, {text: '후보를 그대로 둘게요.', mascot: 'Default'});
      return true;
    }
    case 'adjust': {
      if (!room.rejected || room.rejected.by !== user || room.widened) return false;
      room.widened = action.option;
      const places = currentPlaces(room);
      if (action.option === 'keep') {
        say(room, user, '그대로 둘게');
        for (const id of audience(room)) {
          agent(room, id, {
            text:
              id === user
                ? `후보 ${places.length}곳으로 비교해 볼게요.`
                : `${nameOf(room, user)} 님이 남은 후보 ${places.length}곳으로 비교하기로 했어요.`,
            card: {kind: 'research', widened: 'keep', places},
            mascot: 'Default',
          });
        }
        return true;
      }
      for (const id of audience(room)) {
        agent(room, id, {
          notice: {tone: 'info', text: WIDEN_NOTICE[action.option]},
          text: '새 후보 1곳을 더했어요. 뺀 후보는 다시 추천하지 않아요.',
          card: {kind: 'research', widened: action.option, places},
          mascot: 'Noticing',
        });
      }
      return true;
    }

    /* ---------- 투표와 확정 (F01~F03) ---------- */
    case 'startVote': {
      if (room.recommend !== 'final' || me.voteStarted) return false;
      if (room.voting !== 'none' && room.voting !== 'open') return false;
      if (room.rejected && !room.widened) return false;
      if (!audience(room).includes(user)) return false;
      // 새 카드를 붙이지 않습니다. 추천 카드 안의 버튼이 '투표하기'로 바뀝니다(voteHostId).
      me.voteStarted = true;
      room.voting = 'open';
      return true;
    }
    case 'toggleVote': {
      if (room.voting !== 'open' || !me.voteStarted || me.voteDone) return false;
      if (!currentPlaces(room).some((item) => item.place === action.place)) return false;
      me.votes = me.votes.includes(action.place)
        ? me.votes.filter((id) => id !== action.place)
        : [...me.votes, action.place];
      return true;
    }
    case 'finishVote': {
      if (room.voting !== 'open' || !me.voteStarted || me.voteDone || me.votes.length === 0) return false;
      // 진행 상황은 추천 카드 안의 상태 줄로 보여 주고, 새 말을 붙이지 않습니다.
      me.voteDone = true;
      const waiting = audience(room).filter((id) => !room.people[id].voteDone);
      if (waiting.length === 0) tally(room);
      return true;
    }
    case 'changeVote': {
      if (room.voting !== 'open' || !me.voteDone) return false;
      me.voteDone = false;
      return true;
    }
    case 'revote': {
      if (room.voting !== 'revote' || me.revote || !room.tie?.includes(action.place)) return false;
      if (!audience(room).includes(user)) return false;
      me.revote = action.place;
      const waiting = audience(room).filter((id) => !room.people[id].revote);
      agent(room, user, {
        text:
          waiting.length > 0
            ? `${josa(PLACES[action.place].name, '으로', '로')} 다시 투표했어요. ${waiting.length}명의 투표를 기다리고 있어요.`
            : `${josa(PLACES[action.place].name, '으로', '로')} 다시 투표했어요.`,
        mascot: 'Default',
      });
      if (waiting.length === 0) {
        const tie = room.tie;
        const counts = new Map(tie.map((id) => [id, 0]));
        for (const id of audience(room)) {
          const choice = room.people[id].revote;
          if (choice) counts.set(choice, (counts.get(choice) ?? 0) + 1);
        }
        const max = Math.max(...counts.values());
        // 다시 투표해도 같으면 순위가 높은 곳으로 정합니다.
        const order = currentPlaces(room).map((item) => item.place);
        const winner = order.find((id) => counts.get(id) === max) ?? tie[0];
        finalize(room, winner);
      }
      return true;
    }
    case 'startReservation': {
      if (user !== hostOf(room) || !room.finalPlace || room.reservation) return false;
      if (me.feed.some((entry) => entry.from === 'agent' && entry.card?.kind === 'reservation')) return false;
      agent(room, user, {text: '예약 내용을 확인해 주세요.', card: {kind: 'reservation'}, mascot: 'Paying'});
      return true;
    }
    case 'reserve': {
      if (user !== hostOf(room) || !room.finalPlace || room.reservation) return false;
      room.reservation = {seat: action.seat, mood: action.mood, request: action.request};
      const placeName = PLACES[room.finalPlace].name;
      agent(room, hostOf(room), {
        text: `${josa(placeName, '을', '를')} 예약했어요. 동행자 ${members(room).length - 1}명에게도 알렸어요.`,
        mascot: 'Enjoying',
      });
      for (const id of members(room)) {
        if (id === hostOf(room)) continue;
        agent(room, id, {
          text: `${nameOf(room, hostOf(room))} 님이 ${josa(placeName, '을', '를')} 예약했어요. ${MEETING.dateTime}, ${members(room).length}명 · ${action.seat} · ${josa(action.mood, '이에요', '예요')}.`,
          card: {kind: 'reservedNotice'},
          mascot: 'Enjoying',
        });
      }
      return true;
    }
    case 'viewReservation':
    case 'closeReserved': {
      if (!room.reservation || me.reservedSeen || !members(room).includes(user)) return false;
      if ((action.type === 'closeReserved') !== (user === hostOf(room))) return false;
      me.reservedSeen = true;
      return true;
    }
    case 'openFeedback':
    case 'submitFeedback':
    case 'reset':
    case 'checkAdmin':
      return false;
  }
}

/* ---------- 흐름을 나눈 함수 ---------- */

/** 직접 입력한 글을 처리합니다. 흐름을 여는 글이 아니면 GPT가 답할 자리를 남깁니다. */
function handleSay(room: Room, user: UserId, text: string) {
  const me = room.people[user];
  say(room, user, text);

  // B01: 주최자의 첫 말로 만남을 만듭니다.
  if (user === hostOf(room) && !room.meeting) {
    room.meeting = true;
    agent(room, user, {
      text: `토요일 저녁 7시에 ${nameOf(room, hostOf(room))}님 일정이 비어 있어요. 오랜만에 좋은 만남 가지시네요. 반가운 친구들과의 모임 장소 탐색을 시작할게요. 다른 분들의 일정을 확인하려면 초대가 필요해요.`,
      card: {kind: 'meetingSummary'},
      mascot: 'Talking',
    });
    return;
  }

  // E01: 추천 카드를 본 뒤 '빼 줘'처럼 빼 달라고 분명히 말하면 3순위 후보를 빼는 흐름을 엽니다.
  // 처음에는 추천 카드 바로 뒤의 말을 모두 빼 달라는 말로 보았지만, UT에서 이동 시간을 묻는 질문에도
  // 이 카드가 떠서 바꿨습니다(2026-12-07 팀 요청). 다른 후보를 빼 달라는 말에는 GPT가 답합니다.
  const target = askedToRemove(text) ? removableThird(me.feed, text) : undefined;
  if (target && canReject(room, target)) {
    agent(room, user, {
      text: `${josa(PLACES[target].name, '을', '를')} 후보에서 뺄게요. 이유를 알려 주시면 다음 추천에 반영해요.`,
      card: {kind: 'rejectReason', place: target, reason: guessReason(text)},
      mascot: 'Default',
    });
    return;
  }

  // 그 밖의 글에는 GPT가 답합니다. 답이 올 때까지 캐릭터는 '생각 중'입니다.
  agent(room, user, {mascot: 'Thinking', gpt: {state: 'waiting'}});
}

/** 후보를 빼 달라는 말이 들어 있는지 봅니다. 질문이나 다른 이야기는 GPT가 답합니다. */
function askedToRemove(text: string): boolean {
  return /빼|뺄|뺍|뺐|제외|지워|지우|삭제|없애|없앨/.test(text);
}

/**
 * 빼 달라는 말에서 뺄 후보를 정합니다. 내 대화의 마지막 추천 카드에서 3순위 후보입니다.
 * 다른 후보(1순위, 2순위, 그 이름)를 가리키면 빼지 않습니다. 이 흐름은 3순위만 뺄 수 있습니다.
 */
function removableThird(feed: Entry[], text: string): PlaceId | undefined {
  const card = feed.findLast(
    (entry): entry is AgentEntry =>
      entry.from === 'agent' && (entry.card?.kind === 'recommend' || entry.card?.kind === 'peek'),
  )?.card;
  const items = card?.kind === 'recommend' ? card.places.map((item) => item.place) : [];
  const third = card?.kind === 'recommend' ? items[2] : card?.kind === 'peek' ? card.item.place : undefined;
  if (!third) return undefined;
  const others = items.filter((place) => place !== third);
  const pointsElsewhere =
    /[12]\s*순위|1등|2등|첫\s*번째|두\s*번째|첫째|둘째/.test(text) ||
    others.some((place) => text.includes(shortName(PLACES[place].name)));
  return pointsElsewhere ? undefined : third;
}

/** 가게 이름에서 지점 이름을 뺀 짧은 이름입니다. 예: '구구당 강남본점' → '구구당' */
function shortName(placeName: string): string {
  return placeName.split(' ')[0];
}

/** 입력한 글에서 빼는 이유를 짐작합니다. 짐작한 이유는 '빼는 이유' 카드에서 미리 골라 둡니다. */
function guessReason(text: string): string {
  if (/멀|거리/.test(text)) return '거리가 멀어요';
  if (/메뉴|입맛|안 맞/.test(text)) return '메뉴가 안 맞아요';
  if (/비싸|가격|부담/.test(text)) return '가격이 부담돼요';
  return '최근에 다녀왔어요';
}

/** C01: 저장된 조건 확인을 시작합니다. */
function startConditions(room: Room, user: UserId) {
  room.people[user].cond = 'saved';
  agent(room, user, {
    text: '이번 만남에 쓸 조건을 확인할게요.',
    card: {kind: 'savedConditions'},
    mascot: 'Typing',
  });
}

/** 추천을 받는 사람입니다. 초대를 받아들이고 조건을 보낸 사람입니다. */
function audience(room: Room): UserId[] {
  return members(room).filter((id) => room.people[id].cond === 'submitted');
}

/** 조건이 도착하거나 초대를 거절했을 때 다음 단계로 넘어갈지 봅니다. */
function afterSubmit(room: Room, user: UserId) {
  const done = submitted(room);
  const missing = notSubmitted(room);

  // D01: 주최자를 포함해 두 사람의 조건이 모이면 주최자에게 조건 취합 현황을 보여 줍니다.
  if (!room.aggregateShown && room.people[hostOf(room)].cond === 'submitted' && done.length >= 2) {
    room.aggregateShown = true;
    const late = missing[0];
    const text = late
      ? `${joinNames(room, done)}의 조건이 모였어요. ${nameOf(room, late)} 님은 아직 ${
          room.people[late].invite === 'pending' ? '초대에 응답하지 않았어요' : '조건을 보내지 않았어요'
        }.`
      : `${countWord(done.length)} 분의 조건이 모두 모였어요.`;
    agent(room, hostOf(room), {
      text,
      card: {kind: 'aggregate'},
      note: late ? `${nameOf(room, late)} 님이 응답하면 추천을 다시 정리해요.` : undefined,
      mascot: 'Default',
    });
  }

  // D04: 두 사람 조건으로 먼저 추천한 뒤 마지막 사람의 조건이 오면 순위를 다시 정합니다.
  if (missing.length === 0 && room.recommend === 'provisional') {
    // 마지막 사람이 거절하면 기다릴 조건이 없습니다. 참여한 두 사람에게 투표 가능한 카드를 보냅니다.
    if (room.people[user].invite === 'declined') {
      recommend(room);
      return;
    }
    room.recommend = 'final';
    const places = rankPlaces('final', {
      rejected: room.rejected?.place,
      hasNewPlace: room.widened !== undefined && room.widened !== 'keep',
      withChange: true,
    });
    const others = done.filter((id) => id !== user);
    const added = conditionCount(room, user, others);
    for (const id of audience(room)) {
      const isLate = id === user;
      agent(room, id, {
        notice: {
          tone: 'info',
          text: isLate ? '세 분 조건으로 추천을 정리했어요.' : `${nameOf(room, user)} 님 조건이 도착해 추천을 다시 정리했어요.`,
        },
        text: isLate
          ? `${nameOf(room, hostOf(room))} 님이 정한 강남에서 ${countWord(done.length)} 분 조건에 맞춰 순위를 정했어요.`
          : `${nameOf(room, user)} 님 조건 ${added}개를 더해 순위를 다시 정했어요.`,
        card: {kind: 'recommend', phase: 'final', places: isLate ? currentPlaces(room) : places, hasVoteButton: true},
        mascot: 'Noticing',
      });
    }
  }
}

/** D03 또는 바로 최종 추천: 지역을 강남으로 정한 뒤 후보를 보여 줍니다. */
function recommend(room: Room) {
  const missing = notSubmitted(room);
  const done = submitted(room);
  if (missing.length === 0) {
    room.recommend = 'final';
    const places = currentPlaces(room);
    for (const id of audience(room)) {
      agent(room, id, {
        text:
          id === hostOf(room)
            ? `강남에서 ${countWord(done.length)} 분 조건에 맞는 후보 ${places.length}곳을 찾았어요.`
            : `${nameOf(room, hostOf(room))} 님이 만날 지역을 강남으로 정했어요. ${countWord(done.length)} 분 조건에 맞는 후보 ${places.length}곳을 찾았어요.`,
        card: {kind: 'recommend', phase: 'final', places, hasVoteButton: true},
        mascot: 'Enjoying',
      });
    }
    return;
  }
  room.recommend = 'provisional';
  const places = currentPlaces(room);
  for (const id of audience(room)) {
    agent(room, id, {
      notice: {
        tone: 'warning',
        text: `${joinNames(room, missing)} 조건이 아직 없어 ${countWord(done.length)} 분 조건으로 먼저 추천했어요.`,
      },
      text:
        id === hostOf(room)
          ? `강남에서 ${countWord(done.length)} 분 조건에 맞는 후보 ${places.length}곳을 찾았어요.`
          : `${nameOf(room, hostOf(room))} 님이 만날 지역을 강남으로 정했어요. ${countWord(done.length)} 분 조건에 맞는 후보 ${places.length}곳을 찾았어요.`,
      card: {kind: 'recommend', phase: 'provisional', places, hasVoteButton: false},
      mascot: 'Enjoying',
    });
  }
}

function canReject(room: Room, place: PlaceId): boolean {
  if (room.rejected || room.voting !== 'none') return false;
  if (room.recommend !== 'provisional' && room.recommend !== 'final') return false;
  return currentPlaces(room).some((item) => item.place === place);
}

/** 모두 투표를 마치면 결과를 셉니다. 같은 표가 나오면 다시 투표합니다. */
function tally(room: Room) {
  const places = currentPlaces(room).map((item) => item.place);
  const counts = new Map(places.map((id) => [id, 0]));
  for (const id of audience(room)) {
    for (const vote of room.people[id].votes) counts.set(vote, (counts.get(vote) ?? 0) + 1);
  }
  const max = Math.max(...counts.values());
  const tied = places.filter((id) => counts.get(id) === max);
  if (tied.length === 1) {
    finalize(room, tied[0]);
    return;
  }
  room.voting = 'revote';
  room.tie = tied;
  for (const id of audience(room)) {
    agent(room, id, {
      text: `투표가 ${max}표씩 나뉘었어요. ${countWord(tied.length)} 곳 중 한 곳을 다시 골라 주세요.`,
      card: {kind: 'revote', places: tied},
      mascot: 'Tired',
    });
  }
}

function finalize(room: Room, place: PlaceId) {
  room.voting = 'done';
  room.finalPlace = place;
  const people = audience(room);
  const agreed = supporters(room, place).length;
  // 모두 고른 곳이 아니면 '모두 동의했어요'라고 쓰지 않고, 몇 분이 골랐는지 씁니다.
  const result =
    agreed === people.length
      ? `${countWord(people.length)} 분 모두 동의했어요.`
      : `${countWord(people.length)} 분 중 ${countWord(agreed)} 분이 골랐어요.`;
  for (const id of people) {
    agent(room, id, {
      text: `${josa(PLACES[place].name, '으로', '로')} 정해졌어요. ${result}`,
      card: {kind: 'final', place},
      mascot: 'Enjoying',
    });
  }
}

