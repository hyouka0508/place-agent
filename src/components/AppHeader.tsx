// 헤더를 대화와 다른 행에 두고 배경 빛만 목록 아래로 연장합니다.
// 메뉴를 짧게 누르면 대화 기록, 3초 동안 누르면 진행자 인증 화면을 엽니다.
import {createPortal} from 'react-dom';
import {DrawerHost} from './conversationLayout';
import {ConversationSky, HeaderFade} from './ConversationSky';
import {LiquidGlass} from '../design/LiquidGlass';
import {glassSurfaceStyle} from '../design/glassStyle';
import {useReducedTransparency} from '../design/useReducedTransparency';
import {
  use,
  useMemo,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Menu} from 'lucide-react';
import type {MascotState} from '../assets';
import {ChatContext, type ChatContextValue} from '../state/room';
import type {FriendId} from '../shared/people';
import FriendReplyToast from './history/FriendReplyToast';
import HistoryDrawer from './history/HistoryDrawer';
import {makeHistoryLog} from './history/log';
import {latestFriendReply, latestHistoryId, revealedRoom, type HistoryThreadId} from './history/model';
import {setChatCovered} from './chatCover';
import {NewDot} from './history/parts';
import {useHistorySeen} from './history/useHistorySeen';
import Mascot from './Mascot';
import {useBackClose} from './useBackClose';

const HEADER: CSSProperties = {
  position: 'relative', zIndex: 2, flexShrink: 0, pointerEvents: 'none',
  marginBlockEnd: 'calc(-1 * var(--pa-scroll-overlap))',
  padding: 'calc(var(--pa-header-top) + 4px) var(--pa-page-inset) calc(var(--pa-mascot-size) - 6px)',
};

const BUTTON: CSSProperties = {pointerEvents: 'auto', height: 44, paddingInline: 14, fontSize: 14};

export function ScenarioButton({onClick}: {onClick: () => void}) {
  const opaque = useReducedTransparency();
  return (
    <HStack data-scenario-button style={{pointerEvents: 'auto', flexShrink: 0}}>
      <Button label="시나리오" variant="ghost" onClick={onClick}
        style={{...glassSurfaceStyle({}, opaque), ...BUTTON}} />
    </HStack>
  );
}

// 길게 누르는 동안 휴대폰이 글자 선택이나 미리보기 메뉴를 띄우지 않게 합니다.
const MENU_HOLD: CSSProperties = {
  pointerEvents: 'auto',
  position: 'relative',
  WebkitTouchCallout: 'none',
  WebkitUserSelect: 'none',
  userSelect: 'none',
};
// 메뉴 버튼 오른쪽 위의 '새 기록' 점 자리입니다.
// 아이콘과 겹치지 않게 둥근 버튼의 오른쪽 위 가장자리에 걸쳐 둡니다(네이버 앱 알림 점 자리).
const MENU_DOT: CSSProperties = {position: 'absolute', insetBlockStart: 0, insetInlineEnd: 0, pointerEvents: 'none'};

// 진행자만 쓰는 길이라 참여자가 우연히 들어가지 않도록 3초로 늘렸습니다(2026-12-16 검수, 전에는 0.7초).
// 진행자는 ?user=admin 링크로 바로 열 수도 있습니다.
const HOLD_MS = 3000;
// 친구 답 알림이 떠 있는 시간입니다.
const TOAST_MS = 4000;
const MOVE_CANCEL_PX = 10;
const openAdmin = () => window.location.assign('?user=admin');

/** 길게 누르기를 알아챕니다. 누른 자리에서 10px 넘게 움직이거나 손을 떼면 취소합니다. */
function useHold(onHold: () => void) {
  const timer = useRef<number | undefined>(undefined);
  const start = useRef({x: 0, y: 0});
  const held = useRef(false);
  const cancel = () => window.clearTimeout(timer.current);
  useEffect(() => cancel, []);
  return {
    onPointerDown: (event: PointerEvent) => {
      if (event.button !== 0) return;
      start.current = {x: event.clientX, y: event.clientY};
      held.current = false;
      cancel();
      timer.current = window.setTimeout(() => {
        held.current = true;
        onHold();
      }, HOLD_MS);
    },
    // 길게 누른 뒤의 클릭은 짧게 누르기(서랍 열기)로 치지 않습니다.
    onClickCapture: (event: MouseEvent) => {
      if (!held.current) return;
      held.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onPointerMove: (event: PointerEvent) => {
      const dx = Math.abs(event.clientX - start.current.x);
      const dy = Math.abs(event.clientY - start.current.y);
      if (dx > MOVE_CANCEL_PX || dy > MOVE_CANCEL_PX) cancel();
    },
    onPointerUp: cancel,
    onPointerLeave: cancel,
    onPointerCancel: cancel,
    onContextMenu: (event: MouseEvent) => event.preventDefault(),
  };
}

type AppHeaderProps = {
  /** 캐릭터 상태입니다. */
  mascotState?: MascotState;
  isWorking?: boolean;
  /** 작업 중·상태 변화 시 그린이 이름표에 표시할 동적 상태 한 줄입니다. */
  statusText?: string;
  /** 캐릭터 이름표에 쓰는 글입니다. */
  name?: string;
  /** 대화 기록 버튼을 보여 줄지 정합니다. */
  hasMenuButton?: boolean;
  onMenuClick?: () => void;
  /** 오른쪽에 둘 버튼입니다. 피그마에서는 기본으로 숨겨져 있습니다. */
  endButton?: ReactNode;
  /**
   * 대화 기록에 보여 줄 마지막 기록 번호입니다. 대화 화면이 지금까지 꺼내 보인 말 번호를 넘깁니다(모두 보였으면 Infinity).
   * 넘기지 않으면 모두 보여 줍니다. 조건을 넣는 중이거나 온보딩 중이면 넘긴 값과 상관없이 아무 기록도 보여 주지 않습니다.
   */
  historyUntil?: number;
};

export default function AppHeader(props: AppHeaderProps) {
  const chat = use(ChatContext);
  if (chat && !props.onMenuClick && props.hasMenuButton !== false) return <HeaderWithHistory {...props} chat={chat} />;
  return <HeaderBar {...props} />;
}

/** 대화 화면 안의 헤더입니다. 메뉴 버튼을 짧게 누르면 대화 기록 서랍을 엽니다. 친구가 답하면 잠깐 알림을 띄웁니다. */
function HeaderWithHistory({chat, historyUntil = Infinity, ...props}: AppHeaderProps & {chat: ChatContextValue}) {
  const {send, me} = chat;
  const person = chat.room.people[me];
  // 이야기가 닿은 기록만 씁니다. 내 조건을 넣기 전(온보딩, 조건 대화)에는 친구·에이전트 기록이 하나도 없는 것으로 봅니다.
  const isBeforeStory = !person || person.onboarding !== 'done' || person.cond === 'input';
  const room = useMemo(() => revealedRoom(chat.room, isBeforeStory ? 0 : historyUntil), [chat.room, isBeforeStory, historyUntil]);
  const [isOpen, setIsOpen] = useState(false);
  const frame = use(DrawerHost);
  useLayoutEffect(() => {
    if (!isOpen || !frame?.target) return;
    frame.setOpen(true);
    return () => frame.setOpen(false);
  }, [frame, isOpen]);
  // 서랍이 열린 동안에는 대화 화면이 새 말을 꺼내지 않고 기다립니다(chatCover.ts에 적힌 쓰는 법). 서랍이 스스로 열리는 일은 없습니다.
  useEffect(() => {
    setChatCovered('history', isOpen);
    return () => setChatCovered('history', false);
  }, [isOpen]);
  const [thread, setThread] = useState<HistoryThreadId | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const seen = useHistorySeen(room);
  const hasNew = latestHistoryId(room) > (seen.seen.drawer ?? 0);
  // 기록 이름·보낼 곳은 history/log.ts가 정합니다(C6 기록 규칙).
  const log = useMemo(() => makeHistoryLog(send), [send]);
  const track = log.event;

  // 친구 답 알림: 화면을 열 때 이미 있던 답은 띄우지 않고, 새로 온 답만 4초 동안 띄웁니다.
  const reply = latestFriendReply(room);
  const replyId = reply?.message.id ?? 0;
  const [dismissedId, setDismissedId] = useState(replyId);
  const toast =
    !room.regionFirst && !isOpen && reply && replyId > dismissedId && replyId > (seen.seen[reply.thread] ?? 0) ? reply : null;
  const toastThread = toast?.thread;
  // track은 방이 바뀔 때마다 새로 만들어지므로 효과의 의존값에 넣지 않습니다(넣으면 기록 → 방 갱신 → 다시 기록으로 끝없이 돕니다).
  const trackRef = useRef(track);
  useEffect(() => {
    trackRef.current = track;
  });
  useEffect(() => {
    if (!toastThread) return;
    trackRef.current('history_toast_shown', {thread: toastThread});
    const timer = window.setTimeout(() => setDismissedId(replyId), TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toastThread, replyId]);

  // 화면 전환 기록: 목록 'history', 대화 'history:{대화}', 닫으면 'chat'.
  const screen = isOpen ? (thread ? `history:${thread}` : 'history') : null;
  const screenRef = useRef(log.screen);
  useEffect(() => {
    screenRef.current = log.screen;
  });
  const wasOpen = useRef(false);
  useEffect(() => {
    if (screen) screenRef.current(screen, 'menu');
    else if (wasOpen.current) screenRef.current('chat', 'history');
    wasOpen.current = screen !== null;
  }, [screen]);

  const open = () => {
    track('history_opened', {unread: hasNew, from: 'menu'});
    setDismissedId(replyId);
    setIsOpen(true);
  };
  const openFromToast = (friend: FriendId) => {
    track('history_opened', {unread: true, from: 'toast'});
    track('history_thread_opened', {thread: friend, from: 'toast'});
    setDismissedId(replyId);
    setThread(friend);
    setIsOpen(true);
  };
  const close = () => {
    setIsOpen(false);
    requestAnimationFrame(() => menuRef.current?.focus({preventScroll: true}));
  };
  // 뒤로 가기: 친구 대화를 보고 있으면 목록으로, 목록이면 서랍을 닫습니다.
  useBackClose(isOpen, () => {
    if (thread !== null) {
      setThread(null);
      return false;
    }
    close();
  });
  const drawer = (
    <HistoryDrawer
      isOpen={isOpen}
      onClose={close}
      thread={thread}
      onThreadChange={setThread}
      room={room}
      seen={seen}
      onTrack={track}
    />
  );
  return (
    <>
      <HeaderBar {...props} onMenuClick={open} hasNew={hasNew} isMenuExpanded={isOpen} menuRef={menuRef} />
      <FriendReplyToast reply={toast} onOpen={openFromToast} />
      {frame?.target ? createPortal(drawer, frame.target) : drawer}
    </>
  );
}

type HeaderBarProps = AppHeaderProps & {
  hasNew?: boolean;
  isMenuExpanded?: boolean;
  menuRef?: Ref<HTMLButtonElement>;
};

const WAIT_MS = 300;
/** 0.3초 안에 끝나는 기다림은 보여 주지 않습니다(정한 것 15 '기다림'). 이름표 글이 깜빡이지 않게 합니다. */
function useLasting(isOn: boolean): boolean {
  const [isLong, setIsLong] = useState(false);
  useEffect(() => {
    if (!isOn) return;
    const timer = window.setTimeout(() => setIsLong(true), WAIT_MS);
    return () => {
      window.clearTimeout(timer);
      setIsLong(false);
    };
  }, [isOn]);
  return isOn && isLong;
}

function HeaderBar({
  mascotState = 'Default',
  name = '그린이',
  isWorking = false,
  statusText,
  hasMenuButton = true,
  onMenuClick,
  endButton,
  hasNew = false,
  isMenuExpanded,
  menuRef,
}: HeaderBarProps) {
  const hold = useHold(openAdmin);
  const opaque = useReducedTransparency();
  const isBusy = useLasting(isWorking);
  const pillText = isBusy ? statusText || '생각 중이에요' : name;
  return (
    <>
      <ConversationSky working={isWorking} />
      <VStack as="header" style={HEADER}>
        <HeaderFade />
        <HStack hAlign="between" vAlign="start" style={{position: 'relative'}}>
          <HStack style={MENU_HOLD} {...hold}>
            {hasMenuButton && (
              <Button
                ref={menuRef}
                variant="float"
                style={glassSurfaceStyle({shape: 'circle'}, opaque)}
                isIconOnly
                label={isMenuExpanded === undefined ? '메뉴' : hasNew ? '대화 기록 열기, 새 기록 있음' : '대화 기록 열기'}
                aria-expanded={isMenuExpanded}
                icon={<Icon icon={Menu} size="lg" />}
                onClick={onMenuClick}
              />
            )}
            {hasMenuButton && hasNew && (
              <HStack style={MENU_DOT} aria-hidden>
                <NewDot isOnButton />
              </HStack>
            )}
          </HStack>
          <VStack gap={1} hAlign="center" style={{position: 'absolute', left: '50%', transform: 'translateX(-50%)', maxWidth: 'calc(100% - 148px)'}}>
            <Mascot state={mascotState} />
            <LiquidGlass paddingInline={3} height={26} isRow gap={1.5} vAlign="center">
              {isBusy && (
                <HStack
                  aria-hidden
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: 999,
                    backgroundColor: 'var(--color-accent)',
                    flexShrink: 0,
                  }}
                />
              )}
              <Text size="sm" weight="bold" maxLines={1} color={isBusy ? 'accent' : 'primary'}>
                {pillText}
              </Text>
            </LiquidGlass>
          </VStack>
          {endButton}
        </HStack>
      </VStack>
    </>
  );
}
