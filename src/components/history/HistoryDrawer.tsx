/**
 * 좌상단 햄버거 메뉴를 누르면 열리는 대화 기록 서랍입니다(2026-12-15 사용자 요청, C3).
 *
 * - 서랍은 왼쪽에서 밀려 나오고, 오른쪽의 어두운 바탕을 누르거나 Esc를 누르면 닫힙니다.
 *   화면 틀(최대 600px) 안에서만 열리도록 틀 기준으로 겹쳐 놓습니다(src/App.tsx의 position: relative).
 * - 자리와 순서는 네이버 지도 'AI 플레이스 에이전트'의 대화 기록 목록(캡처 26)을 따랐습니다: 위에 '지금 대화' 줄, 작은 구역 이름, 목록 줄.
 *   색과 모양은 지금 버셀 버전 화면에 맞췄습니다(2판 품질 기준): 흰 바탕, 그림자 없음, '지금 대화'는 회색 정보 상자.
 * - 목록: 모임 방(지금 대화), 친구(민지, 서연), 에이전트끼리 나눈 대화. 새 기록이 있으면 줄 끝에 빨간 점이 붙습니다.
 * - 대화를 누르면 화면 전체에 그 대화가 오른쪽에서 밀려 나옵니다(ThreadView). '대화 목록'으로 돌아옵니다.
 * - 대화 화면(채팅)에는 최종 결정만 나오고, 에이전트끼리 주고받은 말은 여기에서만 봅니다.
 * - 서랍을 왼쪽으로 밀어도 닫힙니다. 서랍과 대화 화면 안에서만 Tab 초점이 돕니다(뒤 채팅으로 새지 않음).
 * - 열고 닫기, 대화 열기는 내부 기록으로 남깁니다: history_thread_opened(from), history_closed(열려 있던 시간 ms, how). 이름과 보낼 곳은 log.ts.
 *
 * 진행자 화면으로 가는 길(메뉴 버튼 0.7초 길게 누르기)은 AppHeader가 그대로 맡습니다.
 */
import {useEffect, useRef, type CSSProperties, type Ref} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {PanelLeftClose} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion, type PanInfo} from 'motion/react';
import {Pressable} from '../Pressable';
import {MEETING} from '../../shared/people';
import type {Room} from '../../shared/room';
import {clockText, FRIEND_THREADS, latestHistoryId, threadSummary, type HistoryThreadId, type ThreadSummary} from './model';
import {NewDot, SpeakerAvatar} from './parts';
import {historyMotion} from './motion';
import ThreadView from './ThreadView';
import type {useHistorySeen} from './useHistorySeen';

const MotionStack = motion.create(VStack);

// 서랍을 화면 틀 위에 겹칩니다. 헤더(zIndex 1)와 입력창보다 위입니다. 시트와 사진 보기는 dialog라 이보다 위에 뜹니다.
const ROOT: CSSProperties = {position: 'absolute', inset: 0, zIndex: 20};
const SCRIM: CSSProperties = {position: 'absolute', inset: 0, backgroundColor: 'var(--color-overlay)'};
const PANEL: CSSProperties = {
  position: 'absolute',
  insetBlock: 0,
  insetInlineStart: 0,
  width: '86%',
  maxWidth: 'calc(var(--pa-frame-width) * 0.6)',
  backgroundColor: 'var(--color-background-body)',
  paddingBlockStart: 'var(--pa-header-top)',
  outline: 'none',
};
const SCROLL: CSSProperties = {overflowY: 'auto', flex: 1, minHeight: 0};
// '지금 대화' 줄: 회색 정보 상자(B01 만남 요약과 같은 바탕, 모서리 16). 네이버 '새 대화' 줄과 같은 자리입니다.
const CURRENT_ROW: CSSProperties = {backgroundColor: 'var(--color-background-muted)', borderRadius: 'var(--radius-container)'};
const ROW: CSSProperties = {borderRadius: 'var(--pa-radius-notice)'};
const SHRINK_0: CSSProperties = {flexShrink: 0};
// 밀어서 닫기: 오른쪽으로는 움직이지 않고, 왼쪽으로만 손을 따라옵니다.
const DRAG_LIMIT = {left: 0, right: 0};
const DRAG_ELASTIC = {left: 0.9, right: 0};
const MIN_0: CSSProperties = {minWidth: 0};
// 에이전트 대화 줄의 겹친 아바타 세 개(그린이, 민지, 서연)
const STACKED: CSSProperties = {marginInlineStart: 'calc(var(--spacing-3) * -1)'};

type Seen = ReturnType<typeof useHistorySeen>;

type HistoryDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  /** 지금 열려 있는 대화입니다. null이면 목록입니다. 헤더의 알림에서 바로 대화를 열 수 있게 바깥에서 정합니다. */
  thread: HistoryThreadId | null;
  onThreadChange: (thread: HistoryThreadId | null) => void;
  room: Room;
  seen: Seen;
  /** 내부 기록(track)을 남깁니다. */
  onTrack: (event: string, data?: Record<string, string | number | boolean | null>) => void;
};

// 서랍을 왼쪽으로 이만큼 밀거나 빠르게 밀면 닫습니다.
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

  // 열 때: 메뉴 버튼의 점을 지우고, 닫기 버튼(대화가 바로 열리면 그 대화의 뒤로 버튼)에 초점을 둡니다.
  useEffect(() => {
    if (!isOpen) return;
    openedAt.current = Date.now();
    const timer = window.setTimeout(() => closeRef.current?.focus(), 0);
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
    // 초점 가두기: 서랍(또는 위에 열린 대화) 안에서만 Tab이 돕니다. 뒤의 채팅으로 새지 않게 합니다.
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
  // 키는 창 전체에서 받습니다. 대화 화면이 닫히며 초점이 잠깐 사라져도 Esc와 Tab이 서랍에서 동작하게 합니다.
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
  // 대화 화면에서 목록으로 돌아오면 닫기 버튼에 초점을 둡니다.
  useEffect(() => {
    if (isOpen && thread === null) closeRef.current?.focus();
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
            initial={{x: '-100%'}}
            animate={{x: 0}}
            exit={{x: '-100%'}}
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

type ThreadListProps = {
  room: Room;
  seen: Seen['seen'];
  onOpenThread: (thread: HistoryThreadId) => void;
  onClose: () => void;
  closeRef?: Ref<HTMLButtonElement>;
};

function ThreadList({room, seen, onOpenThread, onClose, closeRef}: ThreadListProps) {
  const friends = FRIEND_THREADS.map((id) => threadSummary(room, id));
  const agents = threadSummary(room, 'agents');
  const isNew = (summary: ThreadSummary) => summary.lastId > (seen[summary.thread] ?? 0);
  return (
    <VStack height="100%">
      <HStack height="var(--pa-header-button-size)" paddingInline={4} hAlign="between" vAlign="center" style={SHRINK_0}>
        <Text size="lg" weight="bold">
          대화 기록
        </Text>
        <Button ref={closeRef} variant="ghost" isIconOnly label="대화 기록 닫기" icon={<Icon icon={PanelLeftClose} size="lg" />} onClick={onClose} />
      </HStack>
      <VStack gap={6} paddingInline={3} paddingBlockStart={4} paddingBlockEnd={8} style={SCROLL}>
        <Pressable label="모임 방으로 돌아가기" onClick={onClose} isRow width="100%" style={CURRENT_ROW}>
          <HStack gap={3} vAlign="center" padding={4} width="100%">
            <SpeakerAvatar from="greeni" size="md" />
            <VStack gap={0.5} width="100%" style={MIN_0}>
              <Text weight="bold">그린이와 모임 정하기</Text>
              <Text type="supporting" maxLines={1}>
                {room.meeting ? `${MEETING.dateTime} · ${MEETING.size}명` : '지금 보고 있는 대화예요'}
              </Text>
            </VStack>
          </HStack>
        </Pressable>

        <VStack gap={1}>
          <SectionLabel>친구</SectionLabel>
          {room.meeting ? (
            friends.map((summary) => (
              <ThreadRow key={summary.thread} summary={summary} isNew={isNew(summary)} onClick={() => onOpenThread(summary.thread)} />
            ))
          ) : (
            <EmptyNote>모임을 만들면 민지 님, 서연 님과 나눈 말이 여기에 쌓여요.</EmptyNote>
          )}
        </VStack>

        <VStack gap={1}>
          <SectionLabel>에이전트끼리 나눈 대화</SectionLabel>
          {room.meeting ? (
            <ThreadRow summary={agents} isNew={isNew(agents)} onClick={() => onOpenThread('agents')} />
          ) : (
            <EmptyNote>그린이가 친구 에이전트와 주고받은 말이 여기에 쌓여요.</EmptyNote>
          )}
        </VStack>
      </VStack>
    </VStack>
  );
}

function SectionLabel({children}: {children: string}) {
  return (
    <HStack paddingInline={3} paddingBlockEnd={1}>
      <Text type="supporting" size="xsm" weight="medium">
        {children}
      </Text>
    </HStack>
  );
}

function EmptyNote({children}: {children: string}) {
  return (
    <HStack paddingInline={3} paddingBlock={2}>
      <Text type="supporting">{children}</Text>
    </HStack>
  );
}

function ThreadRow({summary, isNew, onClick}: {summary: ThreadSummary; isNew: boolean; onClick: () => void}) {
  const isAgents = summary.thread === 'agents';
  return (
    <Pressable onClick={onClick} isRow width="100%" style={ROW} label={`${summary.title} 대화 보기${isNew ? ', 새 기록 있음' : ''}`}>
      <HStack gap={3} vAlign="center" padding={3} width="100%">
        {isAgents ? (
          <HStack style={SHRINK_0} paddingInlineEnd={0}>
            <SpeakerAvatar from="greeni" size="sm" />
            <HStack style={STACKED}>
              <SpeakerAvatar from="minjiAgent" size="sm" hasAgentMark={false} />
            </HStack>
            <HStack style={STACKED}>
              <SpeakerAvatar from="seoyeonAgent" size="sm" hasAgentMark={false} />
            </HStack>
          </HStack>
        ) : (
          <HStack style={SHRINK_0}>
            <SpeakerAvatar from={summary.thread as 'minji' | 'seoyeon'} size="md" />
          </HStack>
        )}
        <VStack gap={0.5} width="100%" style={MIN_0}>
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
            <Text type="supporting" maxLines={1}>
              {isAgents && summary.count > 0 ? `${summary.count}번 주고받았어요 · ${summary.preview}` : summary.preview}
            </Text>
            {isNew && <NewDot />}
          </HStack>
        </VStack>
      </HStack>
    </Pressable>
  );
}
