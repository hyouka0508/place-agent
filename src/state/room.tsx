/**
 * 화면에서 방(응답자 한 명의 상태)을 불러오고 바꾸는 코드입니다(2판).
 *
 * - 응답자마다 세션(sid)이 있습니다. 주소의 ?s= 값이나 이 브라우저에 저장한 값을 쓰고, 없으면 서버에 새로 만들어 달라고 합니다.
 *   새로 고침해도 같은 sid라서 같은 시도를 이어 갑니다.
 * - 친구 일은 서버가 정해진 시각에 적용합니다. 화면은 다음 일 시각(nextDueAt)에 맞춰, 없으면 4초마다 다시 불러옵니다.
 * - 버튼을 누르면 서버에 행동을 보내고, 서버가 돌려준 새 방으로 바로 바꿉니다.
 * - 늦게 도착한 옛날 응답이 새 방을 덮어쓰지 않도록 방 번호(version)를 비교합니다.
 */
import {createContext, use, useEffect, useState} from 'react';
import {useMutation, useQuery, useQueryClient, type QueryClient} from '@tanstack/react-query';
import type {Action} from '../shared/actions';
import type {UserId} from '../shared/people';
import {pendingReply, type Room} from '../shared/room';
import type {PlaceDetailKey} from '../pages/placeDetail';

const ROOM_URL = '/api/room';
const SESSION_URL = '/api/session';
const SID_STORAGE = 'pa:v2:sid';
const SID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/;
/** 다음 일 시각을 모를 때 다시 불러오는 간격입니다. */
const FALLBACK_REFETCH_MS = 1000;

function roomKey(sid: string | null) {
  return ['room', sid] as const;
}

/* ---------- 세션 ---------- */

function sidFromUrl(): string | null {
  const value = new URLSearchParams(window.location.search).get('s');
  return value && SID_PATTERN.test(value) ? value : null;
}

function storedSid(): string | null {
  try {
    const value = window.localStorage.getItem(SID_STORAGE);
    return value && SID_PATTERN.test(value) ? value : null;
  } catch {
    return null;
  }
}

/** sid를 브라우저와 주소에 남깁니다. 주소를 다시 열어도 같은 응답을 이어 갑니다. */
function rememberSid(sid: string) {
  try {
    window.localStorage.setItem(SID_STORAGE, sid);
  } catch {
    // 저장을 막은 브라우저도 주소의 ?s= 로 이어 갈 수 있습니다.
  }
  const url = new URL(window.location.href);
  if (url.searchParams.get('s') !== sid) {
    url.searchParams.set('s', sid);
    window.history.replaceState(window.history.state, '', url);
  }
}

let creating: Promise<string> | null = null;

/** 새 응답자를 만듭니다. 같은 화면에서 두 번 불러도 한 번만 만듭니다. */
function createSid(): Promise<string> {
  creating ??= (async () => {
    try {
      const response = await fetch(SESSION_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: '{}',
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) throw await readError(response);
      const {sid} = (await response.json()) as {sid: string};
      rememberSid(sid);
      return sid;
    } finally {
      creating = null;
    }
  })();
  return creating;
}

/** 지금 화면의 sid입니다. 없으면 null이고, useRoomQuery가 새로 만듭니다. */
export function currentSid(): string | null {
  return sidFromUrl() ?? storedSid();
}

/* ---------- 서버와 주고받기 ---------- */

function keepNewer(client: QueryClient, key: readonly unknown[], next: Room): Room {
  const old = client.getQueryData<Room>(key);
  if (!old) return next;
  if (old.createdAt !== next.createdAt) return old.createdAt > next.createdAt ? old : next;
  return old.version > next.version ? old : next;
}

async function readError(response: Response): Promise<Error & {status?: number}> {
  let message = `서버 응답 ${response.status}`;
  try {
    const body = (await response.json()) as {error?: string};
    message = body.error ?? message;
  } catch {
    // 글이 아닌 응답은 상태 번호만 알립니다.
  }
  return Object.assign(new Error(message), {status: response.status});
}

async function post(sid: string, user: UserId | 'admin', action: Action, password?: string, createdAt?: number): Promise<Room> {
  const response = await fetch(ROOM_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({sid, user, action, password, createdAt}),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw await readError(response);
  return response.json();
}

/**
 * 진행자 화면에 자세한 기기 이름을 보이려고 함께 보내는 값입니다(server/device.ts가 이름을 만듭니다).
 * 화면 크기와 배율로 아이폰 모델 후보를 좁히고, 크롬 계열은 사용자 에이전트 힌트로 모델 번호와 운영체제 버전을 알려 줍니다.
 * 힌트는 늦게 오므로 처음 몇 번은 화면 크기만 보내고, 받은 뒤부터 함께 보냅니다.
 */
const deviceHints: Record<string, string> = {};
if (typeof window !== 'undefined') {
  deviceHints['x-screen'] = `${window.screen.width}x${window.screen.height}@${window.devicePixelRatio}`;
  type HighEntropy = {model?: string; platformVersion?: string};
  const agent = (navigator as Navigator & {userAgentData?: {getHighEntropyValues(hints: string[]): Promise<HighEntropy>}}).userAgentData;
  void agent?.getHighEntropyValues(['model', 'platformVersion']).then(({model, platformVersion}) => {
    if (model) deviceHints['x-model'] = encodeURIComponent(model);
    if (platformVersion) deviceHints['x-platform-version'] = platformVersion;
  }, () => {});
}

async function getRoom(sid: string, password?: string): Promise<Room> {
  const response = await fetch(`${ROOM_URL}?sid=${encodeURIComponent(sid)}`, {
    cache: 'no-store',
    headers: password ? {'x-admin-password': password} : {'x-touch': navigator.maxTouchPoints > 1 ? '1' : '0', ...deviceHints},
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw await readError(response);
  return response.json();
}

/** 다음에 다시 불러올 때까지의 시간입니다. 친구 일이 곧 일어나면 그때 맞춰 부릅니다. */
function refetchDelay(room: Room | undefined): number {
  if (!room?.nextDueAt || !room.serverNow) return FALLBACK_REFETCH_MS;
  const wait = room.nextDueAt - room.serverNow + 150;
  return Math.min(FALLBACK_REFETCH_MS, Math.max(300, wait));
}

/**
 * 방을 불러옵니다.
 * - 응답자('me'): sid가 없거나 서버에 없으면(만료) 새 응답자를 만듭니다.
 * - 진행자({password}): 주소의 ?s= 응답자 방을 내부 기록까지 봅니다.
 */
export function useRoomQuery(viewer: UserId | {password: string}) {
  const client = useQueryClient();
  const isAdmin = typeof viewer !== 'string';
  const [sid, setSid] = useState<string | null>(() => currentSid());
  const key = roomKey(sid);

  useEffect(() => {
    if (sid) {
      if (!isAdmin) rememberSid(sid);
      return;
    }
    if (isAdmin) return;
    let alive = true;
    createSid().then((next) => alive && setSid(next), () => undefined);
    return () => {
      alive = false;
    };
  }, [sid, isAdmin]);

  return useQuery({
    queryKey: key,
    enabled: sid !== null,
    queryFn: async () => {
      if (!sid) throw new Error('세션을 준비하고 있어요.');
      if (isAdmin) return keepNewer(client, key, await getRoom(sid, viewer.password));
      try {
        return keepNewer(client, key, await getRoom(sid));
      } catch (error) {
        // 기록이 없으면(30일 지남, 잘못된 주소) 새 응답자로 시작합니다.
        if ((error as {status?: number}).status === 404 || (error as {status?: number}).status === 400) {
          const next = await createSid();
          setSid(next);
          return getRoom(next);
        }
        throw error;
      }
    },
    refetchInterval: (query) => refetchDelay(query.state.data),
    refetchIntervalInBackground: false,
    retry: false,
    staleTime: 0,
  });
}

export function useRoomAction(user: UserId | 'admin', createdAt?: number) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: Action | {action: Action; password: string}) => {
      const sid = currentSid();
      if (!sid) throw new Error('세션을 준비하고 있어요.');
      const {action, password} = 'action' in input ? input : {action: input, password: undefined};
      return {sid, room: await post(sid, user, action, password, createdAt)};
    },
    onSuccess: ({sid, room}) => {
      const key = roomKey(sid);
      client.setQueryData(key, keepNewer(client, key, room));
    },
    onError: () => void client.invalidateQueries({queryKey: ['room']}),
  });
}

/** @deprecated 1판 주최자 고르기입니다. 2판은 응답자가 늘 주최자라서 아무것도 하지 않습니다. */
export function useHostPick(room: Room) {
  void room;
}

// 대기 요청이 유실되면 다시 전송합니다. 이미 서버가 처리 중이면 1분 뒤부터 다시 확인합니다.
function retryPending(run: () => Promise<void>, processing: boolean) {
  let timer: ReturnType<typeof setTimeout>;
  let stopped = false;
  const attempt = async () => {
    try {
      await run();
    } catch {
      // 통신이 끊어져도 대기 상태인 동안 다시 시도합니다.
    } finally {
      if (!stopped) timer = setTimeout(attempt, 5000);
    }
  };
  timer = setTimeout(attempt, processing ? 60000 : 0);
  return () => {
    stopped = true;
    clearTimeout(timer);
  };
}

/** GPT가 지금 쓰고 있는 답입니다. 답이 끝나 방에 저장되면 방의 글을 씁니다. */
export type StreamingReply = {entryId: number; text: string};
type StreamingState = StreamingReply & {roomCreatedAt: number};

/** 진행 중인 답은 방과 메시지 번호가 모두 일치할 때만 보여 줍니다. */
export function useAgentReply(user: UserId, room: Room | undefined): StreamingReply | null {
  const client = useQueryClient();
  const [streaming, setStreaming] = useState<StreamingState | null>(null);
  const pending = room && !room.feedbackOpen ? pendingReply(room.people[user]) : undefined;
  const pendingId = pending?.id;
  const processing = pending?.gpt?.state === 'streaming';
  const roomCreatedAt = room?.createdAt ?? 0;

  useEffect(() => {
    if (pendingId === undefined) return;
    const entryId = pendingId;
    return retryPending(async () => {
      const sid = currentSid();
      if (!sid) return;
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({sid, entryId, createdAt: roomCreatedAt}),
          signal: AbortSignal.timeout(45000),
        });
        if (!response.ok || !response.body) return;
        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        let text = '';
        for (;;) {
          const {done, value} = await reader.read();
          if (done) break;
          text += value;
          setStreaming({entryId, text, roomCreatedAt});
        }
      } finally {
        await client.invalidateQueries({queryKey: ['room']});
      }
    }, processing);
  }, [pendingId, processing, roomCreatedAt, user, client]);

  if (!streaming || streaming.roomCreatedAt !== roomCreatedAt || streaming.entryId !== pendingId) return null;
  return {entryId: streaming.entryId, text: streaming.text};
}

/** 대화 화면 안의 카드들이 함께 쓰는 값입니다. */
export type ChatContextValue = {
  room: Room;
  me: UserId;
  /** 이 방의 주최자입니다. 2판에서는 늘 응답자(me)입니다. */
  host: UserId;
  /** 서버에 행동을 보냅니다. */
  send: (action: Action) => void;
  /** 입력창의 말을 보냅니다. 서버가 받아 대화에 넣었으면 true입니다. */
  say: (text: string) => Promise<boolean>;
  /** 서버에 보내는 중이면 true입니다. 버튼을 잠깐 막습니다. */
  isSending: boolean;
  /** 음식점 상세 화면을 엽니다. */
  openDetail: (place: PlaceDetailKey) => void;
  /** 추천 근거 시트를 엽니다. */
  openReasons: () => void;
  /** 예약 확인 화면을 엽니다. */
  openReserved: () => void;
  /** 예약 확인 카드에서 개인정보 동의 내용 화면을 엽니다. */
  openPrivacy: () => void;
  /** 개인정보 제공에 동의했는지입니다. 동의 내용 화면에 다녀와도 남도록 화면 바깥에 둡니다. */
  isConsented: boolean;
  setConsented: (isConsented: boolean) => void;
  /** GPT가 지금 쓰고 있는 답입니다. */
  streaming: StreamingReply | null;
};

export const ChatContext = createContext<ChatContextValue | null>(null);

export function useChat(): ChatContextValue {
  const value = use(ChatContext);
  if (!value) throw new Error('useChat은 ChatContext 안에서만 씁니다.');
  return value;
}
