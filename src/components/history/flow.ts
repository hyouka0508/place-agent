/**
 * 사이드바에 보여 줄 '약속이 정해지는 흐름'을 방(Room)에서 만듭니다. 화면 없이 계산만 합니다(2026-12-17 사용자 요청).
 * 다섯 단계(조건, 지역, 식당, 투표, 예약)를 늘 모두 보여 줍니다. 끝난 단계는 정해진 결과를, 남은 단계는 무엇을 할지를 씁니다.
 * 친구가 숨긴 조건은 화면에 오지 않으므로 여기에도 나오지 않습니다.
 */
import {FRIEND_IDS, MEETING, josa, type UserId} from '../../shared/people';
import {PLACES, type PlaceId} from '../../shared/places';
import {currentPlaces, invitedPeople, isDeciding, nameOf, submitted, type HubView, type Room} from '../../shared/room';
import {HUBS, ORIGINS} from '../../shared/v2/travel';

export type FlowState = 'done' | 'now' | 'next';
export type FlowStep = {
  key: 'conditions' | 'region' | 'places' | 'vote' | 'booking';
  /** 단계 이름입니다. */
  label: string;
  state: FlowState;
  /** 정해진 결과나 지금 하는 일입니다. */
  title: string;
  detail?: string;
  /** 사진으로 보여 줄 가게입니다. 한 곳이면 크게 보여 줍니다. */
  places?: PlaceId[];
  /** 사람마다 걸리는 시간입니다. */
  legs?: {who: UserId; minutes: number}[];
};

/** 대화에 나온 지역 비교에서 그 지역의 이동 시간을 찾습니다. */
function hubView(room: Room): {chosen?: HubView; compared: HubView[]} {
  let compared: HubView[] = [];
  let chosen: HubView | undefined;
  for (const entry of room.people.me.feed) {
    if (entry.from !== 'agent' || entry.card?.kind !== 'region' || !entry.card.hubs) continue;
    compared = entry.card.hubs;
    chosen = entry.card.hubs.find((hub) => hub.hub === room.hub) ?? chosen;
  }
  return {chosen, compared};
}

function originText(room: Room, people: UserId[]): string | undefined {
  const starts = people.map((id) => room.people[id].conditions?.start).filter((start) => start !== undefined);
  if (starts.length < people.length) return undefined;
  return `${starts.map((start) => ORIGINS[start].name.replace(/역$/, '')).join(', ')}에서 출발해요`;
}

export function flowSteps(room: Room): FlowStep[] {
  const people = invitedPeople(room);
  const ready = submitted(room).filter((id) => people.includes(id));
  // 추천 카드가 나오기 전에는 후보를 미리 보여 주지 않습니다.
  const isRecommended = room.recommend === 'provisional' || room.recommend === 'final';
  const places = isRecommended ? currentPlaces(room) : [];
  const {chosen, compared} = hubView(room);
  const friends = FRIEND_IDS.map((id) => nameOf(room, id)).join(', ');
  const booking = room.reservation;
  const final = room.finalPlace;
  const votes = [...(room.voteResult ?? [])].filter((item) => item.count > 0).sort((a, b) => b.count - a.count);
  const voteText = votes.map((item) => `${PLACES[item.place].name} ${item.count}표`).join(', ');

  const isDone = [
    people.length > 0 && ready.length >= people.length,
    !!room.hub,
    room.voting !== 'none' || !!final,
    !!final,
    booking?.status === 'confirmed',
  ];
  // 뒤 단계가 끝났으면 앞 단계도 끝난 것으로 봅니다(서연 조건이 늦게 와도 흐름이 거꾸로 보이지 않습니다).
  const last = isDone.lastIndexOf(true);
  const stateOf = (index: number): FlowState => (index <= last ? 'done' : index === last + 1 ? 'now' : 'next');
  const pick = (index: number, text: Record<FlowState, Omit<FlowStep, 'key' | 'label' | 'state'>>) => ({state: stateOf(index), ...text[stateOf(index)]});

  const found = places.length > 0 && {
    title: `식당 ${places.length}곳을 찾았어요`,
    // 한 곳으로 정한 뒤에는 사진을 '투표' 단계에만 둡니다.
    ...(final ? {detail: places.map((item) => PLACES[item.place].name).join(', ')} : {places: places.slice(0, 3).map((item) => item.place)}),
  };
  const when = `${MEETING.time}, ${booking?.people ?? MEETING.size}명`;
  return [
    {key: 'conditions', label: '조건', ...pick(0, {
      done: {title: '세 명의 조건을 모았어요', detail: originText(room, people)},
      now: ready.includes('me')
        ? {title: '친구 조건을 기다리고 있어요', detail: friends}
        : {title: '내 조건을 고르고 있어요', detail: '출발지, 예산, 먹고 싶은 것'},
      next: {title: '세 명의 조건 모으기'},
    })},
    {key: 'region', label: '지역', ...pick(1, {
      done: {title: `${room.hub ? HUBS[room.hub].name : ''}에서 만나요`, legs: chosen?.legs.map(({who, minutes}) => ({who, minutes}))},
      now: {title: '만날 지역을 고르고 있어요', detail: compared.length > 1 ? `${compared.map((hub) => hub.area).join(', ')} 중에서` : undefined},
      next: {title: '모두 오기 편한 역 고르기'},
    })},
    {key: 'places', label: '식당', ...pick(2, {
      done: found || {title: '식당을 찾았어요'},
      now: found || {title: '모은 조건을 확인하고 있어요', detail: '확인하면 식당을 추천받아요'},
      next: {title: '조건에 맞는 식당 찾기'},
    })},
    {key: 'vote', label: '투표', ...pick(3, {
      done: {title: final ? `${josa(PLACES[final].name, '으로', '로')} 정했어요` : '', detail: voteText || undefined, places: final ? [final] : undefined},
      now: isDeciding(room) ? {title: '표를 모두 모았어요', detail: voteText} : {title: '마음에 드는 곳을 고르고 있어요', detail: `${friends}도 함께 골라요`},
      next: {title: '마음에 드는 곳에 투표하기'},
    })},
    {key: 'booking', label: '예약', ...pick(4, {
      done: {title: `${when} 예약했어요`, detail: final && PLACES[final].name},
      now: booking?.status === 'requested' ? {title: '가게의 답을 기다리고 있어요', detail: when} : {title: '예약만 남았어요', detail: when},
      next: {title: '정한 곳 예약하기'},
    })},
  ];
}
