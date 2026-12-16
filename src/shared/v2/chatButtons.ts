/**
 * 지금 채팅에서 누를 수 있는 카드 버튼입니다(2026-12-16 사용자 요청).
 *
 * 응답자가 입력창에 '사당으로 할게'처럼 카드 버튼이 하는 일을 쓰면, 버튼을 누르라고 안내하지 않고 같은 일을 합니다.
 * 서버는 이 목록을 GPT에게 보여 주고(intent 'press'), 고른 버튼의 행동을 reducer가 버튼을 눌렀을 때와 똑같이 처리합니다.
 * 목록은 방 상태로만 정하므로, 화면에 없는 버튼(이미 지난 단계)은 고를 수 없습니다.
 */
import type {Action} from '../actions.js';
import {josa} from '../people.js';
import {PLACES, type PlaceId} from '../places.js';
import {currentPlaces, isDeciding, notSubmitted, type Card, type Room} from '../room.js';

export const CHAT_BUTTON_IDS = [
  'recommend',
  'wait',
  'chooseRegion',
  'otherRegion',
  'keepCandidates',
  'acceptRequest',
  'startVote',
  'vote',
  'finishVote',
  'changeVote',
  'chooseFinal',
  'book',
  'agreeBooking',
  'changeBooking',
] as const;
export type ChatButtonId = (typeof CHAT_BUTTON_IDS)[number];

export type ChatButton = {
  id: ChatButtonId;
  /** 화면의 버튼 글입니다. */
  label: string;
  /** GPT에게 보여 줄 설명입니다. */
  does: string;
  /** 가게를 골라야 하는 버튼(vote, chooseFinal)은 action이 없고 reducer가 가게를 찾아 행동을 만듭니다. */
  action?: Action;
};

export function isChatButtonId(value: unknown): value is ChatButtonId {
  return typeof value === 'string' && (CHAT_BUTTON_IDS as readonly string[]).includes(value);
}

/** 대화에 남은 마지막 지역 카드입니다. 첫 줄이 그때 추천한 지역입니다. */
export function lastRegionCard(room: Room): Extract<Card, {kind: 'region'}> | undefined {
  const feed = room.people.me.feed;
  for (let i = feed.length - 1; i >= 0; i -= 1) {
    const entry = feed[i];
    if (entry.from === 'agent' && entry.card?.kind === 'region') return entry.card;
  }
  return undefined;
}

function placeNames(ids: PlaceId[]): string {
  return ids.map((id) => PLACES[id]?.name ?? id).join(', ');
}

export function chatButtons(room: Room): ChatButton[] {
  const me = room.people.me;
  const out: ChatButton[] = [];
  if (!room.meeting || me.cond !== 'submitted') return out;

  // 조건 모음 카드
  if (room.aggregateShown && room.recommend === 'none') {
    const missing = notSubmitted(room).length > 0;
    const label = room.regionFirst ? '식당 추천받기' : missing ? '먼저 추천받기' : '추천받기';
    out.push({id: 'recommend', label, does: room.regionFirst ? '정한 지역에서 식당 후보를 보여 준다' : '만날 지역부터 제안한다', action: {type: 'requestRecommend'}});
    if (missing) out.push({id: 'wait', label: '기다리기', does: '서연 님 조건이 올 때까지 기다린다', action: {type: 'wait'}});
  }

  // 지역 카드
  if (room.recommend === 'region') {
    const first = lastRegionCard(room)?.hubs?.[0];
    if (first) {
      out.push({
        id: 'chooseRegion',
        label: `${josa(first.area, '으로', '로')} 정하기`,
        does: `추천한 ${first.area}를 만날 지역으로 정한다`,
        action: {type: 'chooseRegion', region: first.hub},
      });
    }
    out.push({id: 'otherRegion', label: '다른 지역 보기', does: '다음으로 좋은 지역을 보여 준다', action: {type: 'chooseRegion', region: 'other'}});
  }

  // 서연 요청 카드(1판 흐름)
  if (room.request?.state === 'shown' && room.voting === 'none') {
    out.push({id: 'keepCandidates', label: '지금 후보 유지', does: '서연 님 요청을 받지 않고 지금 후보로 정한다', action: {type: 'answerRequest', accept: false}});
    out.push({
      id: 'acceptRequest',
      label: room.request.variant === 'region' ? '다른 지역 보기' : '추가 후보 받기',
      does: '서연 님 요청대로 다른 곳을 더 찾는다',
      action: {type: 'answerRequest', accept: true},
    });
  }

  // '추가 후보 받기'는 원래 있던 의도(more)가 처리하므로 여기에 넣지 않습니다.
  const canStartVote = room.recommend === 'final' && room.voting === 'none' && !me.voteStarted && room.request?.state !== 'shown' && currentPlaces(room).length > 0;
  if (canStartVote) {
    const list = currentPlaces(room).map((item) => item.place);
    out.push({id: 'startVote', label: `후보 ${list.length}곳 비교하고 투표하기`, does: '보여 준 후보로 투표를 시작한다(어느 곳에 투표할지는 말하지 않았을 때)', action: {type: 'startVote'}});
    out.push({id: 'vote', label: '투표하기', does: `투표를 열고 말한 후보에 투표한 뒤 투표를 마친다(후보 순서대로: ${placeNames(list)})`});
  }

  // 투표
  if (room.voting === 'open' && !room.voteResult) {
    if (!me.voteDone) {
      out.push({id: 'vote', label: '투표하기', does: `말한 후보에 투표하고 투표를 마친다(후보 순서대로: ${placeNames(room.ballot ?? [])})`});
      if (me.votes.length > 0) {
        out.push({id: 'finishVote', label: `${me.votes.length}곳에 투표하기`, does: `지금 고른 ${placeNames(me.votes)}로 투표를 마친다`, action: {type: 'finishVote'}});
      }
    } else {
      out.push({id: 'changeVote', label: '투표 바꾸기', does: '투표를 다시 고른다', action: {type: 'changeVote'}});
    }
  }
  if (isDeciding(room) && !room.finalPlace) {
    out.push({id: 'chooseFinal', label: '정하기', does: `말한 후보를 최종 장소로 정한다(후보 순서대로: ${placeNames(room.ballot ?? [])})`});
  }

  // 예약
  if (room.finalPlace) {
    if (!room.reservation) out.push({id: 'book', label: '예약하기', does: '예약 내용을 확인한다', action: {type: 'startReservation', where: 'text'}});
    else if (room.reservation.status === 'draft') {
      out.push({id: 'agreeBooking', label: '예약 신청하기', does: '개인정보 제공에 동의하고, 보여 준 예약 내용으로 예약을 신청한다', action: {type: 'agreeBooking'}});
      out.push({id: 'changeBooking', label: '예약 변경', does: '예약 날짜, 시간, 인원을 고르는 카드를 연다', action: {type: 'openBookingPicker'}});
    }
  }
  return out;
}

/** GPT 지시문에 넣는 줄입니다. */
export function chatButtonLines(room: Room): string[] {
  return chatButtons(room).map((b) => `- ${b.id}: '${b.label}' 버튼. ${b.does}.`);
}

/* ---------- 규칙으로 고르기 ---------- */

// '~로 할게', '~로 정할게', '~로 하자', '거기로 가자'처럼 고른 것을 분명히 말하는 끝말입니다. '할까?'처럼 묻는 말은 넣지 않습니다.
const DECIDE = /(으로|로)\s*(할게|할께|할래|하자|해\s*줘|해요|할게요|정할게|정할께|정하자|정해\s*줘|정했어|결정|갈게|가자|가요)|(정할게|정하자|정해\s*줘|그걸로|그것으로|거기로|여기로)/;
// 물음표 없이 묻는 말('왜 1번에 투표했어'), 거절('동의 안 해'), '~하면' 조건문은 규칙으로 누르지 않고 모델에게 넘깁니다.
// 전에는 '동의'만 보고 예약을 확정하거나 '에 투표'만 보고 최종 장소를 정했습니다(2026-12-16 검수).
const QUESTION = /[?？]|할까|갈까|어때|어떨까|괜찮을까|좋을까|말고|왜|뭐|무엇|몇|어디|언제|누가|어떻게|했어|거야|건가|나요|(돼|되나|있어|있나)\s*$/;
const REFUSE = /안\s*(해|할|갈|가|돼|될|하|살)|않|싫|말자|마요|하지\s*마|빼고|취소|아니|못\s*(해|하|가)/;
const CONDITIONAL = /(하|되|이|으|한|된)면(\s|$)/;

/**
 * GPT를 부르지 않고도 분명히 알 수 있는 버튼 고르기입니다(모델이 없거나 늦을 때, 그리고 빠른 답을 위해 먼저 봅니다).
 * 확실할 때만 돌려주고, 조금이라도 헷갈리면 undefined를 돌려 GPT에게 맡깁니다.
 */
export type TextPress = {button: ChatButtonId; name?: string; ranks?: number[]};

export function pressFromText(raw: string, room: Room): TextPress | undefined {
  const text = raw.trim();
  if (!text || QUESTION.test(text) || REFUSE.test(text) || CONDITIONAL.test(text)) return undefined;
  const buttons = new Set(chatButtons(room).map((b) => b.id));

  // 지역 카드: '사당으로 할게', '거기로 정하자', '사당 좋아'
  if (buttons.has('chooseRegion')) {
    const hubs = lastRegionCard(room)?.hubs ?? [];
    const namesFirst = hubs[0] ? text.includes(hubs[0].area) : false;
    const namesOther = hubs.slice(1).some((h) => text.includes(h.area));
    if (!namesOther && DECIDE.test(text) && (namesFirst || /(거기|여기|그곳|그쪽|추천한\s*(곳|데|지역))/.test(text))) return {button: 'chooseRegion'};
    if (!namesOther && namesFirst && /^\s*\S+?\s*(으로|로)?\s*(좋아|좋아요|좋네|오케이|ok|ㅇㅋ|콜)\s*[.!~]*$/i.test(text)) return {button: 'chooseRegion'};
  }
  if (buttons.has('otherRegion') && /^\s*(다른\s*(지역|곳|데)\s*(보여\s*줘|볼래|볼게|추천해\s*줘))/.test(text)) return {button: 'otherRegion'};

  // 조건 모음 카드
  if (buttons.has('recommend') && /((식당|후보|가게)\s*(추천)?\s*(받을게|보여\s*줘|추천해\s*줘|찾아\s*줘)|추천\s*(받을게|해\s*줘|받기)|먼저\s*(볼게|추천))/.test(text)) return {button: 'recommend'};
  if (buttons.has('wait') && /^\s*(기다릴게|기다리자|기다려\s*줘|좀\s*기다려)/.test(text)) return {button: 'wait'};

  // 투표와 최종 장소: 가게 이름이나 순서를 하나만 말했을 때
  if ((buttons.has('vote') || buttons.has('chooseFinal')) && /(투표할게|투표\s*해\s*줘|에\s*투표|투표하자|찍을게|정할게|정하자|(으로|로)\s*(할게|하자|정해|갈게|가자))/.test(text)) {
    const list = room.voting === 'none' ? currentPlaces(room).map((item) => item.place) : (room.ballot ?? []);
    const hit = placesInText(text, list);
    const ranks = ranksInText(text).filter((rank) => rank <= list.length);
    const button = buttons.has('chooseFinal') ? 'chooseFinal' : 'vote';
    if (hit.length === 1 && !ranks.length) return {button, name: PLACES[hit[0]]!.name};
    if (!hit.length && ranks.length === 1) return {button, ranks};
    if (hit.length || ranks.length) return undefined;
  }
  if (buttons.has('startVote') && /투표\s*(시작|하자|할게|열어|해\s*줘)/.test(text)) return {button: 'startVote'};
  if (buttons.has('finishVote') && /투표\s*(완료|끝|마칠게|마무리)/.test(text)) return {button: 'finishVote'};
  if (buttons.has('changeVote') && /투표\s*(바꿀게|바꿔|다시|고칠게)/.test(text)) return {button: 'changeVote'};

  // 예약 확인 카드: 날짜, 시간, 인원을 바꾸는 말은 예약 의도(booking)가 처리합니다.
  if (buttons.has('agreeBooking') && /(동의|이대로|그대로|예약\s*(요청|진행|넣어|해\s*줘|할게|하자))/.test(text) && !/(바꿔|변경|날짜|시간|\d\s*(시|명|일|분))/.test(text)) {
    return {button: 'agreeBooking'};
  }
  return undefined;
}

/** 글에 나온 후보입니다. 가게 이름 전체나 첫 낱말(두 글자 이상)로 찾습니다. */
export function placesInText(text: string, list: PlaceId[]): PlaceId[] {
  return list.filter((id) => {
    const name = PLACES[id]?.name ?? '';
    if (!name) return false;
    const head = name.split(/[ (]/)[0];
    // '강남역 룸 이자카야'처럼 역 이름으로 시작하는 가게는 첫 낱말만으로 찾지 않습니다('강남역 근처로 할게'와 헷갈림, 2026-12-16 검수).
    return text.includes(name) || (head.length >= 2 && !head.endsWith('역') && text.includes(head));
  });
}

const RANK_WORD: Record<string, number> = {첫: 1, 두: 2, 세: 3, 네: 4, 다섯: 5};
/** '1번', '2순위', '두 번째' 같은 순서입니다. */
export function ranksInText(text: string): number[] {
  const out = new Set<number>();
  for (const m of text.matchAll(/(\d{1,2})\s*(번|순위|위)/g)) out.add(Number(m[1]));
  for (const m of text.matchAll(/(첫|두|세|네|다섯)\s*번\s*째/g)) out.add(RANK_WORD[m[1]]);
  return [...out].filter((n) => n >= 1);
}
