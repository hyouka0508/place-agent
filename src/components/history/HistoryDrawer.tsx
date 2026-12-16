// 사이드바(햄버거 메뉴): '토요일 저녁 약속'이 정해지는 전체 흐름과, 친구·에이전트와 나눈 대화로 가는 길입니다(2026-12-17).
// 본 화면 뒤에 깔려 있고, 열면 ConversationFrame이 본 화면을 오른쪽으로 밀어 드러냅니다. 닫으면 메뉴 버튼으로 초점을 돌립니다.
import {use, useEffect, useRef, type CSSProperties, type MouseEvent, type Ref} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion, type PanInfo} from 'motion/react';
import {placePhoto} from '../../cards/cardHelpers';
import {glassSurfaceStyle} from '../../design/glassStyle';
import {Col, Photo, T} from '../../design/parts';
import {useReducedTransparency} from '../../design/useReducedTransparency';
import {Pressable} from '../Pressable';
import {DrawerHost} from '../conversationLayout';
import {MEETING} from '../../shared/people';
import {PLACES} from '../../shared/places';
import type {Room} from '../../shared/room';
import type {TalkFrom} from '../../shared/v2/script';
import {flowSteps, type FlowState, type FlowStep} from './flow';
import {latestHistoryId, threadSummary, type HistoryThreadId} from './model';
import {NewDot, SpeakerAvatar} from './parts';
import {historyMotion} from './motion';
import ThreadView from './ThreadView';
import type {useHistorySeen} from './useHistorySeen';

const MotionStack = motion.create(VStack);

const ROOT: CSSProperties = {position: 'absolute', inset: 0};
// 사이드바는 본 화면(ConversationFrame, 1) 뒤에 깔리고, 밀린 본 화면을 누르는 자리만 그 위에 둡니다.
const PANEL: CSSProperties = {
  position: 'absolute',
  insetBlock: 0,
  insetInlineStart: 0,
  zIndex: 0,
  width: 'var(--pa-drawer-width)',
  backgroundColor: 'var(--pa-drawer-bg)',
  paddingBlockStart: 'var(--pa-header-top)',
  outline: 'none',
  touchAction: 'pan-y',
};
const PAGE: CSSProperties = {position: 'absolute', insetBlock: 0, insetInlineEnd: 0, insetInlineStart: 'var(--pa-drawer-width)', zIndex: 2, touchAction: 'pan-y'};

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

  // 왼쪽으로 끌면 본 화면이 손가락을 따라 제자리로 돌아옵니다. 끈 뒤에 이어지는 누르기는 무시합니다.
  const frame = use(DrawerHost);
  const isPanned = useRef(false);
  const pan = {
    onPointerDownCapture: () => {
      isPanned.current = false;
    },
    onClickCapture: (event: MouseEvent) => {
      if (!isPanned.current) return;
      event.preventDefault();
      event.stopPropagation();
    },
    onPan: (_: unknown, info: PanInfo) => {
      if (Math.abs(info.offset.x) < Math.abs(info.offset.y) && !isPanned.current) return;
      isPanned.current = true;
      frame?.drag(info.offset.x);
    },
    onPanEnd: (_: unknown, info: PanInfo) => {
      if (!isPanned.current) return;
      if (info.offset.x < -DRAG_CLOSE_PX || info.velocity.x < -DRAG_CLOSE_SPEED) close('swipe');
      frame?.drag(null);
    },
  };

  const {open: openTime, close: closeTime, drawerEase} = historyMotion();
  const enter = {duration: reduce ? 0 : openTime, ease: drawerEase};
  const leave = {duration: reduce ? 0 : closeTime, ease: drawerEase};
  return (
    <AnimatePresence>
      {isOpen && (
        <VStack key="history" ref={rootRef} style={ROOT}>
          <MotionStack style={PAGE} aria-hidden onClick={() => close('scrim')} {...pan} />
          <MotionStack
            role="dialog"
            aria-modal="true"
            aria-label="대화 기록"
            inert={thread !== null}
            style={PANEL}
            {...pan}
            // 본 화면보다 조금 덜 움직여 뒤에 깔린 것처럼 보입니다. 옅어지지 않고, 본 화면이 비켜난 만큼만 드러납니다.
            initial={{x: '-12%'}}
            animate={{x: 0, transition: enter}}
            exit={{x: '-12%', transition: leave}}>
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
                enter={enter}
                leave={leave}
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

const THREADS: {id: HistoryThreadId; from: TalkFrom; label: string}[] = [
  {id: 'minji', from: 'minji', label: '민지와 대화'},
  {id: 'seoyeon', from: 'seoyeon', label: '서연과 대화'},
  {id: 'agents', from: 'greeni', label: '에이전트 대화'},
];
const SCROLL: CSSProperties = {overflowY: 'auto', flex: 1, minHeight: 0, touchAction: 'pan-y', paddingInline: 'var(--spacing-5)'};
const THREAD: CSSProperties = {width: 'auto', padding: 'var(--spacing-2)', borderRadius: 'var(--pa-radius-notice)'};

function ThreadList({room, seen, onOpenThread, onClose, closeRef}: ThreadListProps) {
  const opaque = useReducedTransparency();
  const threads = THREADS.map((item) => ({...item, summary: threadSummary(room, item.id)})).filter((item) => item.summary.count > 0);
  const steps = flowSteps(room);
  return (
    <VStack height="100%">
      <HStack hAlign="between" vAlign="start" style={{flexShrink: 0, paddingInline: 'var(--spacing-5) var(--pa-page-inset)', paddingBlockStart: 'var(--spacing-1)'}}>
        <Col gap="tight" style={{paddingBlockStart: 'var(--spacing-2)'}}>
          <T role="display" weight="bold" as="h2">토요일 저녁 약속</T>
          <T tone="secondary">{`${MEETING.dateTime}, ${MEETING.size}명`}</T>
        </Col>
        <Button
          ref={closeRef}
          variant="ghost"
          isIconOnly
          label="대화 기록 닫기"
          style={{...glassSurfaceStyle({shape: 'circle'}, opaque), width: 44, height: 44, flexShrink: 0}}
          icon={<Icon icon={X} size="lg" />}
          onClick={onClose}
        />
      </HStack>
      <VStack style={SCROLL}>
        {threads.length > 0 && (
          <HStack hAlign="between" style={{flexShrink: 0, paddingBlockStart: 'var(--spacing-5)', marginInline: 'calc(-1 * var(--spacing-2))'}}>
            {threads.map(({id, from, label, summary}) => {
              const isNew = summary.lastId > (seen[id] ?? 0);
              return (
                <Pressable key={id} label={`${label} 보기${isNew ? ', 새 기록 있음' : ''}`} onClick={() => onOpenThread(id)} hAlign="center" gap={1.5} style={THREAD}>
                  <HStack style={{position: 'relative'}}>
                    <SpeakerAvatar from={from} size="md" />
                    {isNew && <HStack style={{position: 'absolute', insetBlockStart: 0, insetInlineEnd: 0}}><NewDot isOnButton /></HStack>}
                  </HStack>
                  <T role="caption" weight="medium" style={{whiteSpace: 'nowrap'}}>{label}</T>
                </Pressable>
              );
            })}
          </HStack>
        )}
        <VStack as="ol" style={FLOW}>
          {steps.map((step, index) => <FlowRow key={step.key} step={step} next={steps[index + 1]?.state} />)}
        </VStack>
      </VStack>
    </VStack>
  );
}

// 다섯 단계가 남은 높이를 고르게 나눠 써서 화면을 채웁니다. 낮은 화면에서는 넘겨 봅니다.
const FLOW: CSSProperties = {
  flex: '1 0 auto', margin: 0, padding: 0, listStyle: 'none',
  paddingBlock: 'var(--spacing-7) calc(var(--spacing-8) + env(safe-area-inset-bottom, 0px))',
};
const RAIL: CSSProperties = {position: 'relative', width: 12, flexShrink: 0};
const DOT: CSSProperties = {position: 'absolute', insetInlineStart: '50%', insetBlockStart: 9, translate: '-50% -50%', borderRadius: 'var(--pa-radius-full)'};
const DOT_OF: Record<FlowState, CSSProperties> = {
  done: {...DOT, width: 8, height: 8, backgroundColor: 'var(--color-text-primary)'},
  now: {...DOT, width: 10, height: 10, backgroundColor: 'var(--color-accent)', boxShadow: '0 0 0 4px rgba(51, 139, 255, 0.18)'},
  next: {...DOT, width: 8, height: 8, backgroundColor: 'var(--color-border-emphasized)'},
};
const LINE: CSSProperties = {position: 'absolute', insetInlineStart: '50%', insetBlock: '20px -2px', width: 0, translate: '-50% 0'};

function FlowRow({step, next}: {step: FlowStep; next?: FlowState}) {
  const isNext = step.state === 'next';
  return (
    <HStack as="li" aria-current={step.state === 'now' ? 'step' : undefined} gap={4} vAlign="stretch" style={{flex: next ? '1 0 auto' : '0 0 auto'}}>
      <VStack aria-hidden style={RAIL}>
        <VStack style={DOT_OF[step.state]} />
        {/* 지나온 길은 실선, 남은 길은 점선입니다. */}
        {next && <VStack style={{...LINE, borderInlineStart: next === 'next' ? '2px dotted var(--color-border-emphasized)' : '1.5px solid var(--color-text-primary)'}} />}
      </VStack>
      <Col style={{flex: 1, paddingBlockEnd: next ? 'var(--spacing-6)' : 0}}>
        <T role="caption" weight={isNext ? 'normal' : 'medium'} tone={step.state === 'now' ? 'accent' : 'secondary'}>{step.label}</T>
        <T role={isNext ? 'article' : 'subtitle'} weight={isNext ? 'normal' : 'bold'} tone={isNext ? 'secondary' : 'primary'} style={{marginBlockStart: 2}}>{step.title}</T>
        {step.detail && <T tone="secondary" isMultiline style={{marginBlockStart: 2}}>{step.detail}</T>}
        {step.legs && (
          <HStack gap={4} style={{marginBlockStart: 'var(--spacing-2)'}}>
            {step.legs.map(({who, minutes}) => (
              <HStack key={who} gap={1.5} vAlign="center">
                <SpeakerAvatar from={who} size={24} />
                <T weight="medium">{`${minutes}분`}</T>
              </HStack>
            ))}
          </HStack>
        )}
        {step.places && (
          <HStack gap={1.5} style={{marginBlockStart: 'var(--spacing-3)'}}>
            {step.places.map((place) => (
              <VStack key={place} style={{flex: '1 1 0', minWidth: 0, maxWidth: step.places?.length === 1 ? undefined : 104}}>
                <Photo src={placePhoto(place)} alt={PLACES[place].name} ratio={step.places?.length === 1 ? '21 / 9' : '4 / 3'} radius="var(--pa-radius-notice)" />
              </VStack>
            ))}
          </HStack>
        )}
      </Col>
    </HStack>
  );
}
