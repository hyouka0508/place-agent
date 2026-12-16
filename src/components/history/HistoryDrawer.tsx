// 햄버거 B안(모임 타임라인 + 대화별 전환):
// 원래 모임, 친구, 에이전트 대화 기록을 단계별 타임라인과 대화별 탭으로 정리해 보여 줍니다.
// 메뉴를 열 때 ConversationFrame이 본문을 오른쪽으로 밀고, 닫으면 메뉴 버튼으로 초점을 돌립니다.
import {useEffect, useRef, useState, type CSSProperties, type Ref} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Check, ChevronRight, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion, type PanInfo} from 'motion/react';
import {glassSurfaceStyle} from '../../design/glassStyle';
import {useReducedTransparency} from '../../design/useReducedTransparency';
import {Pressable} from '../Pressable';
import {MEETING} from '../../shared/people';
import {PLACES} from '../../shared/places';
import {currentPlaces, invitedPeople, submitted, type Room} from '../../shared/room';
import {HUBS} from '../../shared/v2/travel';
import {useStudy} from '../../survey/studyContext';
import {clockText, FRIEND_THREADS, latestHistoryId, threadSummary, type HistoryThreadId, type ThreadSummary} from './model';
import {NewDot, SpeakerAvatar} from './parts';
import {historyMotion} from './motion';
import ThreadView from './ThreadView';
import type {useHistorySeen} from './useHistorySeen';

const MotionStack = motion.create(VStack);

const ROOT: CSSProperties = {position: 'absolute', inset: 0, zIndex: 20};
const SCRIM: CSSProperties = {position: 'absolute', inset: 0, backgroundColor: 'transparent'};
const PANEL: CSSProperties = {
  position: 'absolute',
  insetBlock: 0,
  insetInlineStart: 0,
  width: 'var(--pa-drawer-width)',
  backgroundColor: 'var(--pa-drawer-bg)',
  paddingBlockStart: 'var(--pa-header-top)',
  outline: 'none',
};
const SCROLL: CSSProperties = {overflowY: 'auto', flex: 1, minHeight: 0};
const MEETING_CARD: CSSProperties = {
  backgroundColor: 'var(--color-background-body)',
  borderRadius: '18px',
  boxShadow: '0 2px 10px rgba(24, 53, 81, 0.06), 0 0 0 1px rgba(17, 24, 39, 0.04)',
};
const SEG_WRAP: CSSProperties = {
  padding: '3px',
  borderRadius: '12px',
  backgroundColor: 'var(--color-border)',
};
const SEG_BTN: CSSProperties = {
  flex: '1 1 0',
  minHeight: '34px',
  borderRadius: '9px',
};
const SEG_ACTIVE: CSSProperties = {
  ...SEG_BTN,
  backgroundColor: 'var(--color-background-body)',
  boxShadow: '0 1px 4px rgba(17, 24, 39, 0.08)',
};
const STAGE_PILL: CSSProperties = {
  paddingBlock: '2px',
  paddingInline: '8px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent-muted)',
};
const TL_CARD: CSSProperties = {
  backgroundColor: 'var(--color-background-body)',
  borderRadius: '12px',
  border: '1px solid var(--color-border)',
};
const TL_RAIL: CSSProperties = {width: '20px', flexShrink: 0, alignSelf: 'stretch'};
const TL_DOT_DONE: CSSProperties = {
  width: '18px',
  height: '18px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-text-primary)',
  color: 'var(--color-on-accent)',
  flexShrink: 0,
};
const TL_DOT_NOW: CSSProperties = {
  width: '18px',
  height: '18px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-background-body)',
  border: '2.5px solid var(--color-accent)',
  boxShadow: '0 0 0 3px var(--color-accent-muted)',
  flexShrink: 0,
};
const TL_DOT_TODO: CSSProperties = {
  width: '18px',
  height: '18px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-background-body)',
  border: '1.5px solid var(--color-border-emphasized)',
  flexShrink: 0,
};
const TL_LINE_DONE: CSSProperties = {
  width: '1.5px',
  flex: 1,
  minHeight: '16px',
  backgroundColor: 'var(--color-text-primary)',
  marginBlockStart: '4px',
};
const TL_LINE_TODO: CSSProperties = {
  width: '1.5px',
  flex: 1,
  minHeight: '16px',
  backgroundColor: 'var(--color-border-emphasized)',
  marginBlockStart: '4px',
};
const NEW_LINE: CSSProperties = {
  flex: 1,
  height: '1px',
  backgroundColor: 'var(--color-accent)',
  opacity: 0.45,
};
const STACKED_RING: CSSProperties = {
  border: '2px solid var(--color-background-body)',
  borderRadius: 'var(--pa-radius-full)',
  marginInlineStart: '-6px',
};
const FOOTER_BAR: CSSProperties = {
  flexShrink: 0,
  borderBlockStart: '1px solid var(--color-border)',
  paddingBlockStart: '10px',
  paddingBlockEnd: 'var(--pa-cta-bottom)',
  paddingInline: 'var(--pa-page-inset)',
};
const ROW: CSSProperties = {
  borderRadius: 'var(--pa-radius-notice)',
  backgroundColor: 'var(--color-background-body)',
  border: '1px solid var(--color-border)',
};
const SHRINK_0: CSSProperties = {flexShrink: 0};
const MIN_0: CSSProperties = {minWidth: 0};
const DRAG_LIMIT = {left: 0, right: 0};
const DRAG_ELASTIC = {left: 0.9, right: 0};

type Seen = ReturnType<typeof useHistorySeen>;

type HistoryDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  thread: HistoryThreadId | null;
  onThreadChange: (thread: HistoryThreadId | null) => void;
  room: Room;
  seen: Seen;
  onTrack: (event: string, data?: Record<string, string | number | boolean | null>) => void;
};

const DRAG_CLOSE_PX = 80;
const DRAG_CLOSE_SPEED = 500;
const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function HistoryDrawer({isOpen, onClose, thread, onThreadChange, room, seen, onTrack}: HistoryDrawerProps) {
  const reduce = useReducedMotion();
  const openedAt = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const {markSeen} = seen;
  const latest = latestHistoryId(room);

  useEffect(() => {
    if (!isOpen) return;
    openedAt.current = Date.now();
    const timer = window.setTimeout(() => closeRef.current?.focus({preventScroll: true}), 0);
    return () => window.clearTimeout(timer);
  }, [isOpen]);
  useEffect(() => {
    if (isOpen) markSeen('drawer', latest);
  }, [isOpen, latest, markSeen]);

  const close = (how: string) => {
    onTrack('history_closed', {ms: Date.now() - openedAt.current, thread: thread ?? 'list', how});
    onThreadChange(null);
    onClose();
  };
  const openThread = (id: HistoryThreadId) => {
    onTrack('history_thread_opened', {thread: id, from: 'list'});
    onThreadChange(id);
  };
  const onKeyDown = (event: globalThis.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      if (thread) onThreadChange(null);
      else close('esc');
      return;
    }
    if (event.key !== 'Tab' || !rootRef.current) return;
    const items = [...rootRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((item) => !item.closest('[inert]'));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !rootRef.current.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !rootRef.current.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };
  const keyRef = useRef(onKeyDown);
  useEffect(() => {
    keyRef.current = onKeyDown;
  });
  useEffect(() => {
    if (!isOpen) return;
    const listener = (event: globalThis.KeyboardEvent) => keyRef.current(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [isOpen]);
  useEffect(() => {
    if (isOpen && thread === null) closeRef.current?.focus({preventScroll: true});
  }, [isOpen, thread]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -DRAG_CLOSE_PX || info.velocity.x < -DRAG_CLOSE_SPEED) close('swipe');
  };

  const motionToken = historyMotion();
  const duration = reduce ? 0 : motionToken.duration;
  return (
    <AnimatePresence>
      {isOpen && (
        <VStack key="history" ref={rootRef} style={ROOT}>
          <MotionStack
            style={SCRIM}
            aria-hidden
            onClick={() => close('scrim')}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration}}
          />
          <MotionStack
            role="dialog"
            aria-modal="true"
            aria-label="대화 기록"
            inert={thread !== null}
            style={PANEL}
            drag="x"
            dragConstraints={DRAG_LIMIT}
            dragElastic={DRAG_ELASTIC}
            dragMomentum={false}
            onDragEnd={onDragEnd}
            initial={{x: '-18%', opacity: 0}}
            animate={{x: 0, opacity: 1}}
            exit={{x: '-18%', opacity: 0}}
            transition={{duration, ease: motionToken.ease}}>
            <ThreadList
              room={room}
              seen={seen.seen}
              onOpenThread={openThread}
              onClose={() => close('button')}
              closeRef={thread === null ? closeRef : undefined}
            />
          </MotionStack>
          <AnimatePresence>
            {thread && (
              <ThreadView
                key={thread}
                room={room}
                thread={thread}
                seenBefore={seen.seen[thread] ?? 0}
                onBack={() => onThreadChange(null)}
                onClose={() => close('button')}
                onSeen={(id) => markSeen(thread, id)}
                duration={duration}
              />
            )}
          </AnimatePresence>
        </VStack>
      )}
    </AnimatePresence>
  );
}

type StageState = 'done' | 'now' | 'todo';

function stageProgress(room: Room): {
  step: number;
  cond: StageState;
  place: StageState;
  vote: StageState;
  final: StageState;
  booking: StageState;
  hubName?: string;
} {
  const people = invitedPeople(room);
  const doneCount = submitted(room).filter((id) => people.includes(id)).length;
  const condDone = doneCount >= people.length && people.length > 0;
  const hasPlaces = room.recommend === 'provisional' || room.recommend === 'final' || room.voting !== 'none';
  const hasRegion = room.recommend !== 'none' || !!room.hub;
  const voteDone = room.voting === 'done' || !!room.finalPlace;
  const voteNow = room.voting === 'open' && !room.finalPlace;
  const finalDone = !!room.finalPlace;
  const bookingDone = room.reservation?.status === 'confirmed';
  const bookingNow = !!room.reservation && !bookingDone;

  const cond: StageState = condDone ? 'done' : 'now';
  const place: StageState = voteNow || voteDone || finalDone ? 'done' : hasRegion || hasPlaces ? 'now' : 'todo';
  const vote: StageState = voteDone ? 'done' : voteNow ? 'now' : 'todo';
  const final: StageState = finalDone ? 'done' : room.voteResult && !finalDone ? 'now' : 'todo';
  const booking: StageState = bookingDone ? 'done' : bookingNow || finalDone ? 'now' : 'todo';

  const step = bookingDone ? 5 : finalDone ? 5 : voteNow || voteDone ? 4 : hasRegion ? 3 : condDone ? 2 : 1;
  const hubName = room.hub ? HUBS[room.hub]?.area : room.finalPlace ? PLACES[room.finalPlace].final.area : undefined;
  return {step, cond, place, vote, final, booking, hubName};
}

type ThreadListProps = {
  room: Room;
  seen: Seen['seen'];
  onOpenThread: (thread: HistoryThreadId) => void;
  onClose: () => void;
  closeRef?: Ref<HTMLButtonElement>;
};

function ThreadList({room, seen, onOpenThread, onClose, closeRef}: ThreadListProps) {
  const opaque = useReducedTransparency();
  const {showScenario} = useStudy();
  const [tab, setTab] = useState<'flow' | 'chat'>('flow');
  const friends = FRIEND_THREADS.map((id) => threadSummary(room, id));
  const agents = threadSummary(room, 'agents');
  const isNew = (summary: ThreadSummary) => summary.lastId > (seen[summary.thread] ?? 0);
  const activeThreads = friends.filter((s) => s.count > 0).length + (agents.count > 0 ? 1 : 0);
  const progress = stageProgress(room);
  const people = invitedPeople(room);
  const doneCount = submitted(room).filter((id) => people.includes(id)).length;
  const placeCount = currentPlaces(room).length;
  const hasUnreadFriend = friends.some((s) => s.count > 0 && isNew(s));

  return (
    <VStack height="100%">
      {/* 헤더: 제목 + 원형 리퀴드 글라스 닫기 */}
      <HStack height={56} hAlign="between" vAlign="center" style={{...SHRINK_0, paddingInline: 'var(--pa-page-inset)'}}>
        <Text size="xl" weight="bold">
          대화 기록
        </Text>
        <Button
          ref={closeRef}
          variant="ghost"
          isIconOnly
          label="대화 기록 닫기"
          style={{...glassSurfaceStyle({shape: 'circle'}, opaque), width: 44, height: 44}}
          icon={<Icon icon={X} size="lg" />}
          onClick={onClose}
        />
      </HStack>

      {/* 상단 모임 요약 카드 (누르면 모임 방으로 복귀) */}
      <VStack style={{...SHRINK_0, paddingInline: 'var(--pa-page-inset)'}} paddingBlockStart={1} paddingBlockEnd={3}>
        <Pressable label="모임 방으로 돌아가기" onClick={onClose} width="100%" style={MEETING_CARD}>
          <VStack gap={3} padding={4} width="100%">
            <HStack hAlign="between" vAlign="center" gap={2}>
              <VStack gap={0.5} style={MIN_0}>
                <Text weight="bold" maxLines={1}>
                  그린이와 모임 정하기
                </Text>
                <Text type="supporting" size="sm" maxLines={1}>
                  {room.meeting ? `${MEETING.dateTime} · ${MEETING.size}명` : '지금 보고 있는 대화예요'}
                </Text>
              </VStack>
              <HStack vAlign="center" style={SHRINK_0} aria-hidden>
                <HStack style={{borderRadius: 'var(--pa-radius-full)', border: '2px solid var(--color-background-body)'}}>
                  <SpeakerAvatar from="me" size={24} hasAgentMark={false} />
                </HStack>
                <HStack style={STACKED_RING}>
                  <SpeakerAvatar from="minji" size={24} hasAgentMark={false} />
                </HStack>
                <HStack style={STACKED_RING}>
                  <SpeakerAvatar from="seoyeon" size={24} hasAgentMark={false} />
                </HStack>
              </HStack>
            </HStack>
            <HStack
              hAlign="between"
              vAlign="center"
              paddingBlockStart={2}
              style={{borderBlockStart: '1px solid var(--color-border)'}}>
              <Text size="sm" color="secondary" maxLines={1}>
                {progress.hubName ? `${progress.hubName} 근처 · ${MEETING.size}명 참여` : `${MEETING.size}명 참여`}
              </Text>
              <HStack vAlign="center" style={STAGE_PILL}>
                <Text size="xsm" weight="bold" color="accent">
                  {progress.step} / 5단계
                </Text>
              </HStack>
            </HStack>
          </VStack>
        </Pressable>
      </VStack>

      {/* 세그먼트 탭: 진행 흐름 / 대화별 */}
      <VStack style={{...SHRINK_0, paddingInline: 'var(--pa-page-inset)'}} paddingBlockEnd={3}>
        <HStack style={SEG_WRAP} role="tablist" aria-label="기록 보기 방식">
          <Pressable
            isRow
            hAlign="center"
            vAlign="center"
            label="진행 흐름"
            isPressed={tab === 'flow'}
            onClick={() => setTab('flow')}
            style={tab === 'flow' ? SEG_ACTIVE : SEG_BTN}>
            <Text size="sm" weight={tab === 'flow' ? 'bold' : 'medium'} color={tab === 'flow' ? 'primary' : 'secondary'}>
              진행 흐름
            </Text>
          </Pressable>
          <Pressable
            isRow
            hAlign="center"
            vAlign="center"
            label={`대화별 ${activeThreads}개`}
            isPressed={tab === 'chat'}
            onClick={() => setTab('chat')}
            style={tab === 'chat' ? SEG_ACTIVE : SEG_BTN}>
            <Text size="sm" weight={tab === 'chat' ? 'bold' : 'medium'} color={tab === 'chat' ? 'primary' : 'secondary'}>
              {activeThreads > 0 ? `대화별 (${activeThreads})` : '대화별'}
            </Text>
          </Pressable>
        </HStack>
      </VStack>

      {/* 본문: 진행 흐름 타임라인 OR 대화별 목록 */}
      <VStack style={{...SCROLL, paddingInline: 'var(--pa-page-inset)'}} paddingBlockStart={1} paddingBlockEnd={6}>
        {tab === 'flow' ? (
          <VStack gap={0}>
            {/* 1. 조건 모으기 */}
            <TimelineStage
              state={progress.cond}
              title="조건 모으기"
              badge={progress.cond === 'done' ? `${doneCount}/${people.length} 완료` : '진행 중'}
              badgeTone={progress.cond === 'done' ? 'positive' : 'accent'}>
              {friends.some((s) => s.count > 0) ? (
                <VStack style={TL_CARD} padding={3} gap={2}>
                  {friends
                    .filter((s) => s.count > 0)
                    .map((summary, idx) => {
                      const unread = isNew(summary);
                      const showDivider = idx === 1 && hasUnreadFriend && unread;
                      return (
                        <VStack key={summary.thread} gap={2}>
                          {showDivider && (
                            <HStack gap={1.5} vAlign="center" aria-hidden>
                              <HStack style={NEW_LINE} />
                              <Text size="xsm" weight="bold" color="accent">
                                여기부터 새 기록
                              </Text>
                              <HStack style={NEW_LINE} />
                            </HStack>
                          )}
                          <Pressable
                            isRow
                            gap={2}
                            vAlign="center"
                            width="100%"
                            label={`${summary.title} 대화 보기${unread ? ', 새 기록 있음' : ''}`}
                            onClick={() => onOpenThread(summary.thread)}
                            style={{borderRadius: '8px', padding: '4px'}}>
                            <SpeakerAvatar from={summary.thread as 'minji' | 'seoyeon'} size={32} />
                            <VStack gap={0} style={{flex: 1, ...MIN_0}}>
                              <HStack hAlign="between" vAlign="center" gap={1}>
                                <Text size="sm" weight="bold" maxLines={1}>
                                  {summary.title} 님과 나눈 말
                                </Text>
                                {unread && <NewDot />}
                              </HStack>
                              <Text size="xsm" color="secondary" maxLines={1}>
                                {summary.lastAt !== undefined ? `${clockText(summary.lastAt)} · ` : ''}
                                {summary.preview}
                              </Text>
                            </VStack>
                            <Icon icon={ChevronRight} size="sm" color="secondary" />
                          </Pressable>
                        </VStack>
                      );
                    })}
                </VStack>
              ) : (
                <Text size="sm" color="secondary" style={{paddingBlockStart: '4px'}}>
                  조건을 보내면 친구들과 나눈 말이 여기에 쌓여요.
                </Text>
              )}
            </TimelineStage>

            {/* 2. 지역 · 식당 후보 */}
            <TimelineStage
              state={progress.place}
              title="지역 · 식당 후보"
              badge={progress.place === 'now' ? '지금' : progress.place === 'done' ? '완료' : '아직이에요'}
              badgeTone={progress.place === 'now' ? 'accent' : progress.place === 'done' ? 'positive' : 'muted'}>
              {agents.count > 0 && (
                <VStack style={TL_CARD} padding={3}>
                  <Pressable
                    isRow
                    gap={2}
                    vAlign="center"
                    width="100%"
                    label={`${agents.title} 대화 보기${isNew(agents) ? ', 새 기록 있음' : ''}`}
                    onClick={() => onOpenThread('agents')}
                    style={{borderRadius: '8px', padding: '4px'}}>
                    <SpeakerAvatar from="greeni" size={32} />
                    <VStack gap={0} style={{flex: 1, ...MIN_0}}>
                      <HStack hAlign="between" vAlign="center" gap={1}>
                        <Text size="sm" weight="bold" maxLines={1}>
                          {placeCount > 0
                            ? `${progress.hubName ?? '추천 지역'} 후보 ${placeCount}곳을 찾았어요`
                            : '에이전트끼리 조건을 맞추고 있어요'}
                        </Text>
                        {isNew(agents) && <NewDot />}
                      </HStack>
                      <Text size="xsm" color="secondary" maxLines={1}>
                        에이전트 협의 {agents.count}건 · 자세히 보기
                      </Text>
                    </VStack>
                    <Icon icon={ChevronRight} size="sm" color="secondary" />
                  </Pressable>
                </VStack>
              )}
            </TimelineStage>

            {/* 3. 투표 */}
            <TimelineStage
              state={progress.vote}
              title="투표"
              badge={progress.vote === 'now' ? '지금' : progress.vote === 'done' ? '완료' : '아직이에요'}
              badgeTone={progress.vote === 'now' ? 'accent' : progress.vote === 'done' ? 'positive' : 'muted'}
            />

            {/* 4. 장소 결정 */}
            <TimelineStage
              state={progress.final}
              title="장소 결정"
              badge={
                room.finalPlace
                  ? PLACES[room.finalPlace].name
                  : progress.final === 'now'
                    ? '지금'
                    : '아직이에요'
              }
              badgeTone={room.finalPlace ? 'positive' : progress.final === 'now' ? 'accent' : 'muted'}
            />

            {/* 5. 예약 */}
            <TimelineStage
              state={progress.booking}
              title="예약"
              badge={
                room.reservation?.status === 'confirmed'
                  ? '예약 확정'
                  : progress.booking === 'now'
                    ? '진행 중'
                    : '아직이에요'
              }
              badgeTone={
                room.reservation?.status === 'confirmed' ? 'positive' : progress.booking === 'now' ? 'accent' : 'muted'
              }
              isLast
            />
          </VStack>
        ) : (
          <VStack gap={5}>
            <VStack gap={2}>
              <SectionLabel>친구</SectionLabel>
              {friends.some((summary) => summary.count > 0) ? (
                friends
                  .filter((summary) => summary.count > 0)
                  .map((summary) => (
                    <ThreadRow key={summary.thread} summary={summary} isNew={isNew(summary)} onClick={() => onOpenThread(summary.thread)} />
                  ))
              ) : (
                <EmptyNote>대화가 이어지면 민지 님, 서연 님과 나눈 말이 여기에 쌓여요.</EmptyNote>
              )}
            </VStack>
            <VStack gap={2}>
              <SectionLabel>에이전트끼리 나눈 대화</SectionLabel>
              {agents.count > 0 ? (
                <ThreadRow summary={agents} isNew={isNew(agents)} onClick={() => onOpenThread('agents')} />
              ) : (
                <EmptyNote>그린이가 친구 에이전트와 주고받은 말이 여기에 쌓여요.</EmptyNote>
              )}
            </VStack>
          </VStack>
        )}
      </VStack>

      {/* 하단 유틸리티 바 */}
      <HStack hAlign="between" vAlign="center" style={FOOTER_BAR}>
        <Pressable
          isRow
          vAlign="center"
          label="시나리오 보기"
          onClick={() => {
            onClose();
            showScenario();
          }}
          style={{minHeight: '32px', paddingInline: '2px'}}>
          <Text size="sm" weight="medium" color="secondary">
            시나리오 보기
          </Text>
        </Pressable>
        <Text size="xsm" color="secondary">
          메뉴 3초 누름 · 진행자
        </Text>
      </HStack>
    </VStack>
  );
}

function TimelineStage({
  state,
  title,
  badge,
  badgeTone,
  isLast = false,
  children,
}: {
  state: StageState;
  title: string;
  badge: string;
  badgeTone: 'positive' | 'accent' | 'muted';
  isLast?: boolean;
  children?: React.ReactNode;
}) {
  const badgeColor =
    badgeTone === 'positive'
      ? {color: 'var(--pa-color-positive)'}
      : badgeTone === 'accent'
        ? {color: 'var(--color-text-accent)'}
        : {color: 'var(--color-text-secondary)'};

  return (
    <HStack gap={3} vAlign="start" style={{paddingBlockEnd: isLast ? 0 : '14px'}}>
      <VStack hAlign="center" style={TL_RAIL} aria-hidden>
        <HStack
          hAlign="center"
          vAlign="center"
          style={state === 'done' ? TL_DOT_DONE : state === 'now' ? TL_DOT_NOW : TL_DOT_TODO}>
          {state === 'done' && <Icon icon={Check} size="sm" color="inherit" />}
        </HStack>
        {!isLast && <VStack style={state === 'done' ? TL_LINE_DONE : TL_LINE_TODO} />}
      </VStack>
      <VStack gap={2} style={{flex: 1, ...MIN_0}}>
        <HStack hAlign="between" vAlign="center" gap={2}>
          <Text size="base" weight="bold" color={state === 'todo' ? 'secondary' : 'primary'}>
            {title}
          </Text>
          <Text size="xsm" weight={badgeTone === 'muted' ? 'medium' : 'bold'} style={badgeColor} maxLines={1}>
            {badge}
          </Text>
        </HStack>
        {children}
      </VStack>
    </HStack>
  );
}

function SectionLabel({children}: {children: string}) {
  return (
    <HStack paddingInline={1}>
      <Text type="supporting" size="sm" weight="bold">
        {children}
      </Text>
    </HStack>
  );
}

function EmptyNote({children}: {children: string}) {
  return (
    <HStack paddingInline={1} paddingBlock={2}>
      <Text type="supporting">{children}</Text>
    </HStack>
  );
}

function ThreadRow({summary, isNew, onClick}: {summary: ThreadSummary; isNew: boolean; onClick: () => void}) {
  const isAgents = summary.thread === 'agents';
  return (
    <Pressable onClick={onClick} isRow width="100%" style={ROW} label={`${summary.title} 대화 보기${isNew ? ', 새 기록 있음' : ''}`}>
      <HStack gap={3} vAlign="center" padding={3} width="100%">
        <HStack style={SHRINK_0}>
          <SpeakerAvatar from={isAgents ? 'greeni' : (summary.thread as 'minji' | 'seoyeon')} size="md" />
        </HStack>
        <VStack gap={1} width="100%" style={MIN_0}>
          <HStack gap={2} hAlign="between" vAlign="center">
            <Text weight="bold" maxLines={1}>
              {summary.title}
            </Text>
            {summary.lastAt !== undefined && (
              <Text type="supporting" size="xsm" style={SHRINK_0}>
                {clockText(summary.lastAt)}
              </Text>
            )}
          </HStack>
          <HStack gap={2} vAlign="center">
            <Text type="supporting" maxLines={2} style={{flex: 1}}>
              {isAgents && summary.count > 0 ? `${summary.count}번 주고받았어요 · ${summary.preview}` : summary.preview}
            </Text>
            {isNew && <NewDot />}
          </HStack>
        </VStack>
      </HStack>
    </Pressable>
  );
}
