/**
 * 화면 위쪽 헤더입니다. 피그마 Header 컴포넌트(681:1106)와 같은 모양입니다.
 *
 * - 왼쪽에 원형 메뉴 버튼이 있고, 가운데에 캐릭터와 이름표가 있습니다.
 *   세 가지 모두 Liquid Glass UI를 참고한 유리 모양입니다(팀 테마의 --pa-glass-*, 2026-12-07 팀 요청).
 * - 화면 맨 위에서 --pa-header-top(8과 휴대폰 안전 영역)만큼 띄웁니다. 붙어 있으면 버튼과 캐릭터 위쪽이 잘려 보입니다.
 * - 캐릭터와 이름표는 헤더 아래로 넘쳐 있습니다. 그래서 대화는 위에서 --pa-chat-top(113px + 위 여백)부터 시작합니다.
 * - 헤더는 대화 위에 겹쳐 놓습니다. 대화를 위로 올리면 헤더의 흰 그러데이션과 흐림 층 아래로 지나갑니다.
 *   흐림 층은 입력창 뒤의 층(Astryx ChatLayout)과 같은 모양을 위아래로 뒤집은 것입니다(2026-12-07 팀 요청).
 *   버튼만 누를 수 있고, 나머지 부분은 아래 대화를 누를 수 있게 비워 둡니다.
 * - 피그마의 상태 표시줄(9:41, 신호, 와이파이, 배터리)은 그리지 않습니다. 휴대폰에는 휴대폰의 상태 표시줄이 있고,
 *   데스크톱에서는 화면 틀이 브라우저에 꽉 차서 휴대폰 모양이 아니기 때문입니다(2026-12-05 팀 요청).
 *
 * - 메뉴 버튼을 짧게 누르면 왼쪽에서 대화 기록 서랍이 열립니다(2026-12-15 사용자 요청, C3, src/components/history/).
 *   친구(민지, 서연)와 나눈 말과 그린이가 친구 에이전트와 주고받은 말을 봅니다. 대화 화면에는 최종 결정만 나옵니다.
 *   새 기록이 있으면 메뉴 버튼에 작은 빨간 점이 붙습니다. 서랍을 닫으면 메뉴 버튼으로 초점이 돌아옵니다.
 *   친구가 답하면 입력창 위에 4초 동안 알림이 뜨고, '보기'를 누르면 그 친구 대화가 바로 열립니다(채팅 기록에는 넣지 않음).
 *   서랍은 대화 화면(ChatContext) 안에서만 엽니다. 바깥에서 쓰거나 onMenuClick을 넘기면 예전처럼 그 함수만 부릅니다.
 * - 메뉴 버튼을 3초 동안 길게 누르면 진행자 화면(?user=admin)으로 갑니다(2026-12-07 팀 요청, 2026-12-16 검수로 0.7초에서 늘림). 진행자 화면은 비밀번호를 묻습니다.
 *   마우스와 손가락 모두 됩니다. 누른 채로 손가락을 움직이거나(화면 넘기기) 떼면 취소합니다.
 *   길게 누른 뒤 손을 뗄 때 생기는 클릭은 버려서 서랍이 같이 열리지 않게 합니다.
 *
 * 겹쳐 놓기 위한 위치 값은 인라인 스타일로 넣었습니다. Astryx에는 겹치는 헤더를 만드는 부품이 없습니다.
 * 이 부품을 쓰는 화면의 바깥 틀은 position: relative여야 합니다(src/App.tsx).
 */
import {
  use,
  useMemo,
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
import {Token} from '@astryxdesign/core/Token';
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
  position: 'absolute',
  insetBlockStart: 0,
  insetInline: 0,
  zIndex: 1,
  paddingBlockStart: 'var(--pa-header-top)',
  backgroundImage: 'var(--pa-header-gradient)',
  pointerEvents: 'none',
};

// 헤더 뒤 흐림 층: 뒤의 대화를 흐리게 하고, 아래쪽 36px에서 서서히 사라집니다. 값은 팀 테마의 --pa-header-fog-*에 있습니다.
const FOG: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 0,
  insetInline: 0,
  height: 'var(--pa-header-fog-height)',
  backdropFilter: 'var(--pa-header-fog-blur)',
  WebkitBackdropFilter: 'var(--pa-header-fog-blur)',
  maskImage: 'var(--pa-header-fog-mask)',
  WebkitMaskImage: 'var(--pa-header-fog-mask)',
};

const TITLE_BAR: CSSProperties = {position: 'relative'};

const CLICKABLE: CSSProperties = {pointerEvents: 'auto'};
// 길게 누르는 동안 휴대폰이 글자 선택이나 미리보기 메뉴를 띄우지 않게 합니다.
const MENU_HOLD: CSSProperties = {
  ...CLICKABLE,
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

// 캐릭터와 이름표 묶음입니다. 그림자는 캐릭터와 이름표가 각각 유리 그림자로 갖습니다.
// 묶음에 filter(drop-shadow)를 걸면 안쪽 유리의 흐림(backdrop-filter)이 뒤의 대화를 보지 못하므로 걸지 않습니다.
const CENTER: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 0,
  insetInlineStart: '50%',
  transform: 'translateX(-50%)',
};

type AppHeaderProps = {
  /** 캐릭터 상태입니다. */
  mascotState?: MascotState;
  /** 캐릭터 이름표에 쓰는 글입니다. */
  name?: string;
  /** 왼쪽 메뉴 버튼을 보여 줄지 정합니다. */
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
    menuRef.current?.focus();
  };
  // 뒤로 가기: 친구 대화를 보고 있으면 목록으로, 목록이면 서랍을 닫습니다.
  useBackClose(isOpen, () => {
    if (thread !== null) {
      setThread(null);
      return false;
    }
    close();
  });
  return (
    <>
      <HeaderBar {...props} onMenuClick={open} hasNew={hasNew} isMenuExpanded={isOpen} menuRef={menuRef} />
      <FriendReplyToast reply={toast} onOpen={openFromToast} />
      <HistoryDrawer
        isOpen={isOpen}
        onClose={close}
        thread={thread}
        onThreadChange={setThread}
        room={room}
        seen={seen}
        onTrack={track}
      />
    </>
  );
}

type HeaderBarProps = AppHeaderProps & {
  hasNew?: boolean;
  isMenuExpanded?: boolean;
  menuRef?: Ref<HTMLButtonElement>;
};

function HeaderBar({
  mascotState = 'Default',
  name = '그린이',
  hasMenuButton = true,
  onMenuClick,
  endButton,
  hasNew = false,
  isMenuExpanded,
  menuRef,
}: HeaderBarProps) {
  const hold = useHold(openAdmin);
  return (
    <VStack as="header" style={HEADER}>
      <VStack style={FOG} aria-hidden />
      <HStack
        height="var(--pa-header-button-size)"
        paddingInline={4}
        hAlign="between"
        vAlign="start"
        style={TITLE_BAR}>
        <HStack style={MENU_HOLD} {...hold}>
          {hasMenuButton && (
            <Button
              ref={menuRef}
              variant="float"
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
        <HStack style={CLICKABLE}>{endButton}</HStack>
        <VStack hAlign="center" gap={2} style={CENTER}>
          <Mascot state={mascotState} />
          <Token label={name} color="tag" size="lg" />
        </VStack>
      </HStack>
    </VStack>
  );
}
