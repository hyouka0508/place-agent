/**
 * 대화 화면입니다. 참가자 한 사람의 대화 목록(feed)을 위에서부터 그립니다.
 *
 * - 헤더의 캐릭터 상태는 마지막으로 상태를 정한 에이전트 말을 따릅니다.
 * - 에이전트 말 하나는 알림 띠 → 글 → 카드 → 작은 회색 글 순서입니다.
 * - 투표하는 동안에는 입력창 자리에 'N곳에 투표하기' 버튼을 놓습니다(F01-1).
 * - 조건 비교 시트는 Participant가 엽니다(상세 화면에서도 열 수 있도록).
 * - GPT 답은 Markdown으로 그립니다. 답을 쓰는 동안에는 오는 글자를 차례로 보여 주고(isStreaming), 그동안 입력창을 막습니다.
 * - 새로 온 말은 하나씩 나타나고, 글은 한 글자씩 써집니다(components/useReveal.ts, chatMotion.tsx, 2026-12-07 팀 요청).
 *   GPT 답은 스스로 '답을 쓰고 있어요'를 보여 주므로 점 세 개 없이 바로 나타납니다.
 */
import {reminderRoute} from '../cards/v2helpers';
import {ActionChip, SuggestionRow} from '../components/ActionChip';
import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {Markdown} from '@astryxdesign/core/Markdown';
import {Button} from '@astryxdesign/core/Button';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {useStudy} from '../survey/studyContext';
import {ManualScroll, endOf, glideTo, headerOverlap, scrollerOf} from '../components/smoothScroll';
import {SCROLL_EDGE} from '../components/conversationLayout';
import AppHeader, {ScenarioButton} from '../components/AppHeader';
import {logEvent} from '../survey/log';
import ChatInput from '../components/ChatInput';
import {BottomCTA, NoticeBand} from '../components/cards';
import {CardReveal, MotionEntry, MotionPart, TypedText} from '../components/chatMotion';
import {cardRevealMs, typingMs, useReveal} from '../components/useReveal';
import {useChatCovered} from '../components/chatCover';
import {AgentMessage, AgentText, UserMessage} from '../components/messages';
import {PlaceCandidate} from '../cards/CandidateList';
import {ConditionInputCard, MySubmittedCard, SavedConditionsCard} from '../cards/ConditionCards';
import {InvitationCard, InviteStatusCard, MeetingSummaryCard} from '../cards/InviteCards';
import {
  AdjustCard,
  AggregateCard,
  PeekCard,
  RecommendCard,
  VoteStartButton,
  RejectReasonCard,
  ResearchCard,
  ResumeVoteCard,
} from '../cards/RecommendCards';
import {RegionCard} from '../cards/RegionCard';
import {FinalCard, ReservedNoticeCard, VoteCard, VoteFooter, VoteResultCard} from '../cards/VoteCards';
import {BookingConfirmCard, BookingPickerCard, BookingStatusCard} from '../cards/BookingCards';
import {FriendRequestCard} from '../cards/FriendCards';
import {currentMascot, currentPlaces, isDeciding, pendingReply, voteHostId, type AgentEntry, type Entry, type Person, type Room} from '../shared/room';
import {useChat} from '../state/room';

// 카드 아래 회색 글: SEED의 부가 정보 글(articleNote)과 같은 14/22, 굵기 400입니다(2026-12-07 팀 요청으로 12에서 바꿈).
const NOTE: CSSProperties = {lineHeight: 'var(--pa-note-leading)'};

function renderCard(entry: AgentEntry): ReactNode {
  const card = entry.card;
  if (!card) return null;
  const id = entry.id;
  switch (card.kind) {
    case 'meetingSummary':
      return <MeetingSummaryCard />;
    case 'invitation':
      return <InvitationCard />;
    case 'inviteStatus':
      return <InviteStatusCard />;
    case 'savedConditions':
      return <SavedConditionsCard entryId={id} />;
    case 'conditionInput':
      return <ConditionInputCard entryId={id} />;
    case 'mySubmitted':
      return <MySubmittedCard entryId={id} />;
    case 'aggregate':
      return <AggregateCard entryId={id} />;
    case 'region':
      return <RegionCard entryId={id} hubs={card.hubs} people={card.people} />;
    case 'recommend':
      return <RecommendCard entryId={id} card={card} />;
    case 'peek':
      return <PeekCard item={card.item} rank={card.rank} />;
    case 'rejectReason':
      return <RejectReasonCard entryId={id} place={card.place} reason={card.reason} />;
    case 'adjust':
      return <AdjustCard entryId={id} />;
    case 'research':
      return <ResearchCard entryId={id} widened={card.widened} places={card.places} />;
    case 'resumeVote':
      return <ResumeVoteCard entryId={id} />;
    case 'vote':
    case 'voteWait':
      return <VoteCard places={card.places} />;
    case 'friendRequest':
      return <FriendRequestCard entryId={id} from={card.from} text={card.text} variant={card.variant} />;
    case 'voteResult':
      return <VoteResultCard entryId={id} counts={card.counts} top={card.top} />;
    case 'final':
      return <FinalCard entryId={id} place={card.place} />;
    case 'bookingConfirm':
      return <BookingConfirmCard entryId={id} />;
    case 'bookingPicker':
      return <BookingPickerCard entryId={id} />;
    case 'bookingStatus':
      return <BookingStatusCard entryId={id} />;
    // 1판 카드(재투표, 예약 카드)는 2판에서 그리지 않습니다.
    case 'revote':
    case 'reservation':
      return null;
    case 'reservedNotice':
      return <ReservedNoticeCard />;
    case 'place':
      return <PlaceCandidate item={card.item} rank={card.rank} />;
  }
}

/**
 * 대화에서 그리지 않을 말인지 봅니다.
 * '후보 1곳 더 보기'로 연 셋째 후보 카드는, 그 위의 추천 카드에서 투표를 시작하면 숨깁니다.
 * 투표하는 카드가 모든 후보를 순위대로 보여 주므로, 그대로 두면 같은 순위가 두 번 나옵니다.
 */
function isHidden(person: Person, entry: AgentEntry): boolean {
  if (entry.card?.kind === 'conditionInput' && person.cond === 'submitted' && person.feed.some(next => next.id > entry.id && next.from === 'agent' && next.card?.kind === 'region')) return true;
  if (entry.card?.kind !== 'peek' || !person.voteStarted) return false;
  const hostId = voteHostId(person);
  return hostId !== undefined && entry.id > hostId;
}

/** GPT 답 글입니다. 쓰는 중이면 지금까지 온 글자를, 아직 한 글자도 오지 않았으면 안내를 보여 줍니다. */
function GptText({entry}: {entry: AgentEntry}) {
  const {streaming} = useChat();
  if (entry.gpt?.state === 'done') return entry.text ? <Markdown density="compact">{entry.text}</Markdown> : null;
  const text = streaming?.entryId === entry.id ? streaming.text : '';
  if (!text) {
    return (
      <Text color="secondary" role="status">
        답을 쓰고 있어요
      </Text>
    );
  }
  return (
    <Markdown density="compact" isStreaming>
      {text}
    </Markdown>
  );
}

/** 에이전트의 정해진 말을 한 글자씩 쓰는 시간(밀리초)입니다. GPT 답은 스스로 글자가 차례로 오므로 0입니다. */
function entryTypeMs(entry: AgentEntry): number {
  return entry.text && !entry.gpt ? typingMs(entry.text) : 0;
}

/** 말 하나가 다 나타나는 데 걸리는 시간(밀리초)입니다. 다음 말은 이 시간이 지난 뒤 점 세 개부터 시작합니다. */
function entryHoldMs(entry: Entry): number {
  if (entry.from === 'user') return 30;
  const shownMs = entry.card ? cardRevealMs(entryTypeMs(entry)) : entryTypeMs(entry);
  // 앞 말이 다 올라온 뒤(320ms) 다음 말이 나타나야 여러 줄이 한꺼번에 밀리지 않습니다.
  return Math.max(shownMs + 25, 300);
}

/** 에이전트 말 아래 추천 문장 칩입니다. 누르면 그 문장을 내가 친 것처럼 보냅니다. 마지막 말에서만 누를 수 있습니다. */
/** 제안 칩을 이미 기록한 말입니다(다시 그려도 한 번만 남김). */
const shownSuggestions = new Set<number>();

function Suggestions({entryId, items}: {entryId: number; items: string[]}) {
  const {room, me, send, isSending} = useChat();
  const {enabled} = useStudy();
  const feed = room.people[me].feed;
  // 예약이 끝나 사후 설문 버튼이 나오면 다른 할 일을 권하지 않습니다(설문 버튼 하나만 남김, 2026-12-16 설문 전 정리 8).
  const isOver = enabled && room.reservation?.status === 'confirmed';
  const isLatest = feed[feed.length - 1]?.id === entryId && !isOver;
  useEffect(() => {
    // 에이전트가 먼저 건넨 제안(D6 보이기 조건)입니다. 한 말에 한 번만 남깁니다.
    if (!isLatest || shownSuggestions.has(entryId)) return;
    shownSuggestions.add(entryId);
    logEvent('proactive_card_shown', {kind: 'suggestion_chips'});
  }, [isLatest, entryId]);
  if (!isLatest) return null;
  return (
    // 대화를 이어 가는 말이라 카드 밖 알약 칩으로 둡니다. 카드 안 버튼(CardButton)과 모양을 나눕니다(2026-12-16 설문 전 정리 4).
    <SuggestionRow label="이어서 할 말">
      {items.map((text) => (
        <ActionChip
          key={text}
          label={text}
          isDisabled={isSending}
          onClick={() => {
            logEvent('proactive_card_accepted', {kind: 'suggestion_chips'});
            send({type: 'say', text});
          }}
        />
      ))}
    </SuggestionRow>
  );
}

function AgentEntryView({entry, isNew}: {entry: AgentEntry; isNew: boolean}) {
  // 새로 온 말이면 글을 한 글자씩 쓰고, 카드는 그동안 스켈레톤으로 보입니다. 회색 글은 카드가 나타난 뒤(카드가 없으면 글이 다 써진 뒤) 나타납니다.
  const typeMs = entryTypeMs(entry);
  const cardMs = cardRevealMs(typeMs);
  const noteDelay = isNew ? (entry.card ? cardMs : typeMs) / 1000 : 0;
  return (
    <AgentMessage>
      <VStack gap={3} width="100%">
        {entry.notice && (
          <MotionPart>
            <NoticeBand tone={entry.notice.tone}>{entry.notice.text}</NoticeBand>
          </MotionPart>
        )}
        {(entry.gpt || entry.text) && (
          <MotionPart>
            <AgentText>{entry.gpt ? <GptText entry={entry} /> : <TypedText text={entry.text ?? ''} isAnimated={isNew} />}</AgentText>
          </MotionPart>
        )}
        {entry.card && (
          <MotionPart>
            <CardReveal isNew={isNew} revealMs={cardMs}>
              {renderCard(entry)}
            </CardReveal>
          </MotionPart>
        )}
        {entry.suggestions && entry.suggestions.length > 0 && (
          <MotionPart delay={noteDelay}>
            <Suggestions entryId={entry.id} items={entry.suggestions} />
          </MotionPart>
        )}
        {entry.note && (
          <MotionPart delay={noteDelay}>
            <Text color="secondary" style={NOTE}>
              {entry.note}
            </Text>
          </MotionPart>
        )}
      </VStack>
    </AgentMessage>
  );
}

/**
 * 새로 온 말을 보여 줄 자리입니다. 화면보다 긴 카드(조건 카드, 후보 목록)는 맨 아래로 내리면 첫 질문과 제목이
 * 그린이 머리 아래에 가려지므로, 카드 위끝을 머리 바로 아래에 맞춥니다(2026-12-15 V2 흐름 검수 4).
 */
function newTop(node: HTMLElement, endElement: HTMLElement): number {
  const target = endElement.previousElementSibling;
  const end = endOf(node)();
  if (!target) return end;
  const top = node.getBoundingClientRect().top;
  const overlap = headerOverlap(node);
  const rect = target.getBoundingClientRect();
  // 아래 입력창과 위 캐릭터가 차지하는 공간을 모두 빼고 목록의 첫 행을 맞춥니다.
  const bottomSpace = node.scrollHeight - (rect.bottom - top + node.scrollTop);
  if (rect.height <= node.clientHeight - overlap - bottomSpace - 12) return end;
  return node.scrollTop + rect.top - top - overlap - 12;
}

/**
 * 투표를 시작하면 투표할 후보 목록의 첫 후보로 올립니다. 질문을 여러 번 한 뒤에는 후보 카드가 한참 위에 있어서,
 * 아래 띠의 '투표할 곳을 골라 주세요'만 보이고 고를 곳이 보이지 않았습니다(2026-12-16 검수).
 */
function voteTop(node: HTMLElement, endElement: HTMLElement): number {
  const vote = [...node.querySelectorAll('[data-vote-start]')].at(-1);
  if (!vote) return newTop(node, endElement);
  return node.scrollTop + vote.getBoundingClientRect().top - node.getBoundingClientRect().top - headerOverlap(node) - 12;
}

/**
 * 대화 화면을 떠났다가(상세보기, 예약 내역) 돌아올 때 보던 자리입니다. 사람과 방마다 하나씩 둡니다.
 * 대화 화면은 상세 화면과 자리를 바꿔 그려서 돌아오면 새로 그려집니다. 전에는 그때마다 맨 위에서 시작한 뒤
 * 마지막 카드 위끝으로 뛰어서, 투표 중 셋째 후보의 상세보기를 보고 오면 첫 후보로 튀었습니다(2026-12-16 설문 전 정리 5).
 */
const savedScroll = new Map<string, {top: number; lastId: number}>();

const DockStack = motion.create(VStack);
// 대화 틀의 아래 칸은 좌우와 아래에 12를 둡니다. 화면 폭을 채우는 버튼 띠는 그만큼 넓힙니다.
const FULL_DOCK: CSSProperties = {marginInline: 'calc(-1 * var(--spacing-3))', marginBlockEnd: 'calc(-1 * var(--spacing-3))'};

/** 입력창 자리에 새로 나타나는 버튼 띠입니다. 아래에서 12px 올라오며 나타납니다. */
function DockIn({isFull = false, children}: {isFull?: boolean; children: ReactNode}) {
  const reduced = useReducedMotion();
  return (
    <DockStack initial={{opacity: 0, y: reduced ? 0 : 12}} animate={{opacity: 1, y: 0}} transition={{duration: reduced ? 0.15 : 0.28, ease: [0.4, 0, 0.1, 1]}} style={isFull ? FULL_DOCK : undefined}>
      {children}
    </DockStack>
  );
}

/** 아직 대화가 없을 때 보여 주는 안내입니다. */
/** 투표 띠가 입력창보다 높은 만큼입니다(안내 글 한 줄과 여백). */
const VOTE_DOCK_EXTRA = 29;

/**
 * 투표를 마치면 아래 띠가 낮아져, 맨 아래를 보던 대화가 한 번에 그만큼 내려앉습니다. 낮아진 만큼 자리를 잡아 두었다가 서서히 줄입니다.
 * 투표하다가 바뀐 때만 씁니다(화면을 새로 열 때는 움직이지 않음).
 */
function DockEase({isVoting}: {isVoting: boolean}) {
  const reduced = useReducedMotion();
  const [was, setWas] = useState(isVoting);
  const [turn, setTurn] = useState(0);
  if (was !== isVoting) {
    setWas(isVoting);
    if (was) setTurn(turn + 1);
  }
  if (!turn || isVoting || reduced) return null;
  return <motion.div key={turn} initial={{height: VOTE_DOCK_EXTRA}} animate={{height: 0}} transition={{duration: 0.3, ease: [0.2, 0, 0, 1]}} />;
}

function EmptyHint() {
  const {me, host} = useChat();
  return (
    <AgentMessage
      text={
        me === host
          ? '누구와 언제 만나는지 말씀해 주시면 장소 찾기를 시작할게요.'
          : '아직 받은 초대가 없어요. 초대가 오면 여기에 보여 드릴게요.'
      }
    />
  );
}

/** 입력창 안내 글입니다. 지금 단계에서 글로도 할 수 있는 일만 씁니다(chatButtons, intent). */
function placeholderOf(room: Room): string {
  if (room.finalPlace) return !room.reservation || room.reservation.status === 'draft' ? '날짜나 인원을 바꿔 말해도 돼요' : '궁금한 걸 물어봐도 돼요';
  if (isDeciding(room)) return '정한 곳을 말해도 돼요';
  if (room.recommend === 'region') return '다른 지역이 좋으면 말해 주세요';
  if (room.recommend !== 'none') return '궁금한 걸 물어봐도 돼요';
  return '그린이에게 물어보세요';
}

export default function ChatScreen() {
  const {room, me, say, isSending, streaming} = useChat();
  const person = room.people[me];
  const isVoting = room.voting === 'open' && person.voteStarted && !person.voteDone;
  const pending = pendingReply(person);
  const streamedText = pending && streaming?.entryId === pending.id ? streaming.text : '';
  const isCovered = useChatCovered();
  const {showScenario, enabled, finish} = useStudy();
  const showSurvey = enabled && room.reservation?.status === 'confirmed';

  // 새로 온 말을 하나씩 보여 줍니다. 에이전트의 정해진 말 앞에는 점 세 개를 보여 줍니다.
  const visible = person.feed.filter((entry) => entry.from === 'user' || (!isHidden(person, entry) && !(room.regionFirst && entry.card?.kind === 'friendRequest')));
  const {shownId, firstNewId, isTyping} = useReveal(
    visible.map((entry) => ({id: entry.id, hasTyping: entry.from === 'agent' && !entry.gpt, holdMs: entryHoldMs(entry)})),
    room.createdAt,
    `${me}:${room.createdAt}`,
    // 대화 기록 서랍이 덮고 있으면 새 말을 꺼내지 않고 기다립니다. 닫으면 이어서 하나씩 보여 주고 맨 아래로 내려갑니다.
    isCovered,
  );

  // 새 말이 나타나거나 점 세 개가 보이면 맨 아래로 내립니다.
  const endRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const seenKey = `${me}:${room.createdAt}`;
  // 돌아온 화면이면 떠날 때 본 말까지는 이미 본 것으로 두고, 그 뒤에 온 말만 따라 내립니다.
  const [saved] = useState(() => savedScroll.get(seenKey));
  const lastSeenRef = useRef(saved?.lastId ?? 0);
  // 투표 중에 다시 그려진 화면은 '투표를 막 시작함'으로 보지 않습니다(돌아올 때 첫 후보로 튀던 원인).
  const wasVoting = useRef(isVoting && !!saved);
  const lastId = Math.min(shownId, person.feed[person.feed.length - 1]?.id ?? 0);
  useEffect(() => {
    const startedVote = isVoting && !wasVoting.current;
    if (!isVoting) wasVoting.current = false;
    if (!startedVote && lastId === lastSeenRef.current) return;
    const isFirst = lastSeenRef.current === 0;
    const align = () => {
      // 취소된 프레임이 표시되지 않은 발화까지 읽음으로 남기지 않게 합니다.
      lastSeenRef.current = lastId;
      wasVoting.current = isVoting;
      const entry = savedScroll.get(seenKey);
      if (entry) entry.lastId = lastId;
      const end = endRef.current;
      const node = scrollerOf(end);
      if (node && end) glideTo(node, () => (startedVote ? voteTop : newTop)(node, end), isFirst || !!reduced);
    };
    // 처음에는 대화 틀의 첫 자동 스크롤을 마친 다음 프레임에 맞춥니다. 느린 기기에서도 순서를 지킵니다.
    let frame = requestAnimationFrame(() => {
      if (isFirst || reduced) frame = requestAnimationFrame(align);
      else align();
    });
    return () => cancelAnimationFrame(frame);
  }, [lastId, reduced, isVoting, seenKey]);

  // 넘길 때마다 지금 자리를 적어 둡니다. 대화 목록을 넘기는 영역이 투표 중과 아닐 때 달라서 문서에서 한 번에 받습니다.
  useEffect(() => {
    const onScroll = (event: Event) => {
      const node = scrollerOf(endRef.current);
      if (node && event.target === node) savedScroll.set(seenKey, {top: node.scrollTop, lastId: lastSeenRef.current});
    };
    document.addEventListener('scroll', onScroll, {capture: true, passive: true});
    return () => document.removeEventListener('scroll', onScroll, {capture: true});
  }, [seenKey]);
  // 돌아온 화면은 보던 자리로 바로 옮깁니다. Astryx 대화 틀은 처음 그릴 때 맨 아래로 한 번 내리므로, 손대기 전까지 몇 번 더 맞춥니다.
  useEffect(() => {
    const node = scrollerOf(endRef.current);
    if (!saved || !node) return;
    let isTouched = false;
    const stop = () => { isTouched = true; };
    const restore = () => { if (!isTouched) node.scrollTop = saved.top; };
    restore();
    node.addEventListener('pointerdown', stop, {passive: true});
    node.addEventListener('wheel', stop, {passive: true});
    node.addEventListener('touchstart', stop, {passive: true});
    const frame = requestAnimationFrame(restore);
    const timers = [60, 200].map((ms) => window.setTimeout(restore, ms));
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      node.removeEventListener('pointerdown', stop);
      node.removeEventListener('wheel', stop);
      node.removeEventListener('touchstart', stop);
    };
  }, [saved]);
  // GPT 답이 길어지는 동안에도 맨 아래를 보여 줍니다.
  useEffect(() => {
    const node = streamedText ? scrollerOf(endRef.current) : null;
    if (node) glideTo(node, endOf(node), !!reduced);
  }, [streamedText, reduced]);
  // GPT 답이 저장되면서 후보 카드가 붙으면 그만큼 더 내립니다.
  const lastEntry = person.feed[person.feed.length - 1];
  const lastIsDone = lastEntry?.from === 'agent' && lastEntry.gpt?.state === 'done';
  // 돌아와서 다시 그릴 때 이미 끝나 있던 답으로는 내리지 않습니다(보던 자리를 지킴).
  const doneIdRef = useRef(lastIsDone ? lastEntry.id : undefined);
  useEffect(() => {
    if (!lastIsDone || doneIdRef.current === lastEntry.id) return;
    doneIdRef.current = lastEntry.id;
    const node = scrollerOf(endRef.current);
    if (node) glideTo(node, endOf(node), !!reduced);
  }, [lastIsDone, lastEntry?.id, lastId, reduced]);

  // 대화 기록(햄버거 메뉴)은 여기까지 꺼내 보인 말과 같은 때까지만 보여 줍니다. 모두 보였으면 그 뒤 기록도 보입니다.
  // 한 번 보여 준 기록은 새 말이 꺼내지는 동안에도 다시 숨기지 않습니다(숨겼다 다시 보이면 빨간 점과 알림이 한 번 더 떠요).
  const lastVisibleId = visible.at(-1)?.id ?? 0;
  const allShown = shownId >= lastVisibleId;
  const [revealed, setRevealed] = useState({createdAt: room.createdAt, max: 0});
  const revealedMax = revealed.createdAt === room.createdAt ? revealed.max : 0;
  if (allShown && room.nextId - 1 > revealedMax) setRevealed({createdAt: room.createdAt, max: room.nextId - 1});
  const historyUntil = allShown ? Infinity : Math.max(shownId, revealedMax);
  const hostId = voteHostId(person);
  const canStart = room.regionFirst && room.recommend === 'final' && room.voting === 'none'
    && !person.voteStarted && hostId !== undefined && hostId <= shownId;
  const messages = (
    <ChatMessageList align="top" gap={3}>
      {person.feed.length === 0 && <EmptyHint />}
      {visible
        .filter((entry) => entry.id <= shownId)
        .map((entry) => (
          <MotionEntry key={entry.id} isNew={entry.id > firstNewId} isUser={entry.from === 'user'}>
            {entry.from === 'user' ? <UserMessage>{entry.text}</UserMessage> : <AgentEntryView entry={entry} isNew={entry.id > firstNewId} />}
          </MotionEntry>
        ))}
      <VStack ref={endRef} aria-hidden><DockEase isVoting={isVoting} /></VStack>
    </ChatMessageList>
  );
  return (
    <>
      <AppHeader
        historyUntil={historyUntil}
        endButton={<ScenarioButton onClick={showScenario} />}
        mascotState={streamedText ? 'Talking' : currentMascot(person)}
        isWorking={isTyping || !!streamedText || pending !== undefined}
        statusText={streamedText ? '답을 쓰고 있어요' : pending ? '잠시만 기다려 주세요' : undefined}
      />
      {/* 투표와 설문 때도 같은 대화 틀을 씁니다. 틀을 바꾸면 대화를 처음부터 다시 그려 자리가 한 번에 뛰었습니다(2026-12-16). */}
      <ChatLayout style={SCROLL_EDGE} scrollButton={null} composer={
        isVoting ? (
          <DockIn key="vote" isFull><VoteFooter /></DockIn>
        ) : showSurvey ? (
          // 대화가 끝나면 화면 아래에는 이 버튼 하나만 둡니다. 입력창과 다른 칩은 숨깁니다(2026-12-16 설문 전 정리 8).
          <DockIn key="survey" isFull>
            <BottomCTA hasDivider>
              <Button variant="primary" size="lg" width="100%" label="사후 설문 참여하기" onClick={() => {
                const conditions = person.conditions;
                if (room.finalPlace && conditions) {
                  const {route, time} = reminderRoute(room.finalPlace, conditions);
                  logEvent('reminder_viewed', {mode: route.mode, minutes: time});
                }
                finish();
              }} />
            </BottomCTA>
          </DockIn>
        ) : (
          <VStack style={canStart ? {position: 'relative'} : undefined}>
            {canStart && (
              <VStack aria-hidden style={{
                position: 'absolute', inset: '-44px -12px -12px', pointerEvents: 'none',
                background: 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.92) 26px, white 44px)',
                backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                maskImage: 'linear-gradient(transparent, black 30px)', WebkitMaskImage: 'linear-gradient(transparent, black 30px)',
              }} />
            )}
            {canStart && (
              <VStack style={{position: 'relative', zIndex: 1, paddingInline: 'calc(var(--pa-page-inset) - var(--spacing-3))'}} paddingBlockStart={3}>
                <VoteStartButton count={currentPlaces(room).length} isFixed />
              </VStack>
            )}
            <VStack style={canStart ? {position: 'relative', zIndex: 1} : undefined}>
              <ChatInput onSubmit={say} isDisabled={isSending || pending !== undefined} placeholder={placeholderOf(room)} />
            </VStack>
          </VStack>
        )
      }>
        {messages}
        <ManualScroll />
      </ChatLayout>
    </>
  );
}
