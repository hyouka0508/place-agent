/**
 * 햄버거 메뉴의 대화 기록에 보여 줄 내용을 방(Room)에서 만듭니다. 화면 없이 계산만 합니다.
 *
 * 대화 기록은 세 종류입니다(2026-12-15 사용자 요청, 계획서 5장).
 * - 모임 방: 지금 보고 있는 나 ↔ 그린이 대화입니다. 누르면 서랍을 닫습니다.
 * - 친구와의 대화(민지, 서연): 내가 그린이에게 부탁해 전한 말, 친구가 보낸 말, 그린이가 내 대신 친구에게 알린 말입니다.
 * - 에이전트끼리 나눈 대화: 그린이와 민지·서연 님 에이전트가 주고받은 말입니다. 단계(조건 모으기, 친구 요청, 투표, 장소 결정, 예약)로 묶습니다.
 *   대화 화면(채팅)에는 최종 결정만 나오고, 이 주고받은 말은 여기에서만 봅니다.
 *
 * 재료는 서버가 쌓는 room.talk(TalkEvent)와 서연 요청(room.request)입니다(C1 메모 §9).
 * 글을 쪼개 뜻을 읽지 않습니다. 친구 기록에 서연 요청을 넣을 때는 요청 글(room.request.text)을 그대로 씁니다.
 */
import {PEOPLE, type FriendId} from '../../shared/people';
import type {Room} from '../../shared/room';
import type {TalkEvent, TalkFrom} from '../../shared/v2/script';

export type HistoryThreadId = FriendId | 'agents';

export const FRIEND_THREADS: FriendId[] = ['minji', 'seoyeon'];

/** 대화 기록의 말 한 줄입니다. side는 말풍선이 놓이는 쪽입니다(나와 그린이는 오른쪽). */
export type HistoryMessage = {
  /** 기록 번호입니다. talk 번호를 그대로 씁니다. */
  id: number;
  at: number;
  from: TalkFrom;
  text: string;
  side: 'start' | 'end';
  /** 말풍선 위에 작게 붙이는 설명입니다. 예: 그린이가 전했어요 */
  caption?: string;
  kind: TalkEvent['kind'];
};

/** 에이전트끼리 대화의 단계 묶음입니다. */
export type HistoryGroup = {
  stage: Stage;
  label: string;
  messages: HistoryMessage[];
};

type Stage = 'conditions' | 'request' | 'vote' | 'final' | 'booking';

const STAGE_OF: Record<TalkEvent['kind'], Stage> = {
  invite: 'conditions',
  conditions: 'conditions',
  request: 'request',
  answer: 'request',
  relay: 'request',
  reply: 'request',
  vote: 'vote',
  final: 'final',
  booking: 'booking',
};

const STAGE_LABEL: Record<Stage, string> = {
  conditions: '조건 모으기',
  request: '친구 요청',
  vote: '투표',
  final: '장소 결정',
  booking: '예약',
};

/** 말한 사람 이름입니다. 친구 에이전트는 '민지 님 에이전트'처럼 씁니다. */
export function speakerName(from: TalkFrom): string {
  switch (from) {
    case 'greeni':
      return '그린이';
    case 'minjiAgent':
      return `${PEOPLE.minji.name} 님 에이전트`;
    case 'seoyeonAgent':
      return `${PEOPLE.seoyeon.name} 님 에이전트`;
    case 'me':
      return '나';
    default:
      return PEOPLE[from].name;
  }
}

/** 말한 사람의 아바타 색입니다. 친구 에이전트는 그 친구의 색을 씁니다. 그린이는 캐릭터 그림을 씁니다. */
export function speakerColor(from: TalkFrom): 'blue' | 'green' | 'orange' | 'greeni' {
  if (from === 'greeni') return 'greeni';
  if (from === 'minjiAgent') return PEOPLE.minji.avatarColor;
  if (from === 'seoyeonAgent') return PEOPLE.seoyeon.avatarColor;
  return PEOPLE[from].avatarColor;
}

const AGENT_OF: Partial<Record<TalkFrom, FriendId>> = {minjiAgent: 'minji', seoyeonAgent: 'seoyeon'};

/** 친구 한 사람과의 대화 기록입니다. 시간순입니다. */
export function friendMessages(room: Room, friend: FriendId): HistoryMessage[] {
  const talk = room.talk ?? [];
  const out: HistoryMessage[] = [];
  for (const event of talk) {
    if (event.thread === friend) {
      if (event.from === 'me') {
        out.push({...base(event), side: 'end', caption: '그린이가 전했어요'});
      } else if (event.from === 'greeni') {
        out.push({...base(event), side: 'end', caption: '그린이가 내 대신 답했어요'});
      } else {
        out.push({...base(event), side: 'start'});
      }
      continue;
    }
    if (event.thread !== 'agents') continue;
    // 그린이가 두 친구 에이전트에게 함께 보낸 말(초대, 최종 장소, 예약 확정)은 친구에게도 간 말이므로 친구 기록에도 둡니다.
    if (event.from === 'greeni' && (event.kind === 'invite' || event.kind === 'final' || event.kind === 'booking')) {
      out.push({...base(event), side: 'end', caption: '그린이가 알렸어요'});
      continue;
    }
    // 서연 요청은 서연 님이 직접 보낸 말입니다(요청 카드의 '서연 님이 직접 보낸 말'과 같음). 요청 글을 그대로 씁니다.
    if (event.kind === 'request' && AGENT_OF[event.from] === friend && room.request?.text) {
      out.push({id: event.id, at: event.at, from: friend, text: room.request.text, side: 'start', kind: 'request'});
    }
  }
  return out;
}

/** 에이전트끼리 나눈 말을 단계별로 묶습니다. 같은 단계가 이어지면 한 묶음입니다. */
export function agentGroups(room: Room): HistoryGroup[] {
  const groups: HistoryGroup[] = [];
  for (const event of room.talk ?? []) {
    if (event.thread !== 'agents') continue;
    const stage = STAGE_OF[event.kind];
    const message: HistoryMessage = {...base(event), side: event.from === 'greeni' ? 'end' : 'start'};
    const last = groups[groups.length - 1];
    if (last?.stage === stage) last.messages.push(message);
    else groups.push({stage, label: STAGE_LABEL[stage], messages: [message]});
  }
  return groups;
}

/**
 * 친구가 직접 보낸 가장 새 말입니다(답장 등). 채팅 아래 잠깐 뜨는 알림에 씁니다.
 * 서연 요청은 채팅에 카드로 따로 오므로 빼고 셉니다.
 */
export function latestFriendReply(room: Room): {thread: FriendId; message: HistoryMessage} | null {
  let latest: {thread: FriendId; message: HistoryMessage} | null = null;
  for (const thread of FRIEND_THREADS) {
    for (const message of friendMessages(room, thread)) {
      if (message.side !== 'start' || message.kind === 'request') continue;
      if (!latest || message.id > latest.message.id) latest = {thread, message};
    }
  }
  return latest;
}

export function agentMessages(room: Room): HistoryMessage[] {
  return agentGroups(room).flatMap((group) => group.messages);
}

export function threadMessages(room: Room, thread: HistoryThreadId): HistoryMessage[] {
  return thread === 'agents' ? agentMessages(room) : friendMessages(room, thread);
}

/** 대화 목록의 한 줄에 쓰는 요약입니다. */
export type ThreadSummary = {
  thread: HistoryThreadId;
  title: string;
  /** 마지막 말 미리 보기입니다. 아직 말이 없으면 안내 글입니다. */
  preview: string;
  lastAt?: number;
  lastId: number;
  count: number;
};

export function threadSummary(room: Room, thread: HistoryThreadId): ThreadSummary {
  const messages = threadMessages(room, thread);
  const last = messages[messages.length - 1];
  const title = thread === 'agents' ? '그린이와 민지·서연 님 에이전트' : PEOPLE[thread].name;
  let preview: string;
  if (!last) preview = thread === 'agents' ? '아직 주고받은 말이 없어요' : '아직 나눈 말이 없어요';
  else if (thread === 'agents') preview = `${speakerName(last.from)}: ${last.text}`;
  else preview = last.side === 'end' ? `${speakerName(last.from)}: ${last.text}` : last.text;
  return {thread, title, preview, lastAt: last?.at, lastId: last?.id ?? 0, count: messages.length};
}

/** 지금까지 쌓인 대화 기록 중 가장 큰 번호입니다. 새 기록 표시(점)에 씁니다. */
export function latestHistoryId(room: Room): number {
  return Math.max(0, ...(['agents', ...FRIEND_THREADS] as HistoryThreadId[]).map((thread) => threadSummary(room, thread).lastId));
}

/**
 * 대화 화면의 이야기가 아직 닿지 않은 기록을 뺀 방입니다(2026-12-16 설문 전 정리 6).
 * 서버는 모임을 만들 때 에이전트끼리의 말(초대, 민지 조건, 서연 '고르는 중')을 미리 쌓아 두어서,
 * 내 조건을 넣기도 전에 메뉴에 빨간 점이 뜨고 서랍에 기록이 보였습니다.
 * until: 대화 화면에 지금까지 나타난 마지막 말 번호입니다. talk와 feed는 같은 번호 줄(room.nextId)을 써서 앞뒤를 견줄 수 있습니다.
 * 대화 화면의 말이 모두 나타났으면 Infinity를 넘겨, 그 뒤에 친구 쪽에서 생긴 기록(투표, 답장)도 바로 보이게 합니다.
 */
export function revealedRoom(room: Room, until: number): Room {
  const talk = room.talk ?? [];
  const kept = talk.filter((event) => event.id <= until);
  return kept.length === talk.length ? room : {...room, talk: kept};
}

/** 오후 7:05 모양의 시각입니다. 휴대폰 시계와 같은 한국 시간으로 씁니다. */
export function clockText(at: number): string {
  return new Intl.DateTimeFormat('ko-KR', {hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Seoul'}).format(at);
}

function base(event: TalkEvent): Omit<HistoryMessage, 'side'> {
  return {id: event.id, at: event.at, from: event.from, text: event.text, kind: event.kind};
}
