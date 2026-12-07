/**
 * 화면에서 방(공유 상태)을 불러오고 바꾸는 코드입니다.
 *
 * - 방은 1초마다 다시 불러옵니다(TanStack Query). 다른 사람이 누른 결과가 1초 안에 보입니다.
 * - 버튼을 누르면 서버에 행동을 보내고, 서버가 돌려준 새 방으로 바로 바꿉니다.
 * - 늦게 도착한 옛날 응답이 새 방을 덮어쓰지 않도록 방 번호(version)를 비교합니다.
 */
import {createContext, use, useEffect, useRef, useState, type ReactNode} from 'react';
import {useMutation, useQuery, useQueryClient, type QueryClient} from '@tanstack/react-query';
import type {Action} from '../shared/actions';
import type {UserId} from '../shared/people';
import {pendingReply, type Room} from '../shared/room';
import type {PlaceDetailKey} from '../pages/placeDetail';

const ROOM_KEY = ['room'] as const;
const ROOM_URL = '/api/room';

function keepNewer(client: QueryClient, next: Room): Room {
  const old = client.getQueryData<Room>(ROOM_KEY);
  return old && old.version > next.version ? old : next;
}

async function readError(response: Response): Promise<Error> {
  try {
    const body = (await response.json()) as {error?: string};
    return new Error(body.error ?? `서버 응답 ${response.status}`);
  } catch {
    return new Error(`서버 응답 ${response.status}`);
  }
}

export function useRoomQuery() {
  const client = useQueryClient();
  return useQuery({
    queryKey: ROOM_KEY,
    queryFn: async () => {
      const response = await fetch(ROOM_URL, {cache: 'no-store'});
      if (!response.ok) throw await readError(response);
      return keepNewer(client, (await response.json()) as Room);
    },
    refetchInterval: 1000,
    refetchIntervalInBackground: false,
    staleTime: 0,
  });
}

/** 진행자 비밀번호입니다. 탭을 닫으면 지워지도록 sessionStorage에 둡니다. */
const ADMIN_PASSWORD_KEY = 'place-agent:admin-password';
export function readAdminPassword(): string {
  return sessionStorage.getItem(ADMIN_PASSWORD_KEY) ?? '';
}
export function saveAdminPassword(password: string) {
  if (password) sessionStorage.setItem(ADMIN_PASSWORD_KEY, password);
  else sessionStorage.removeItem(ADMIN_PASSWORD_KEY);
}

export function useRoomAction(user: UserId | 'admin') {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: Action | {action: Action; password: string}) => {
      const {action, password} = 'action' in input ? input : {action: input, password: undefined};
      const response = await fetch(ROOM_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({user, action, password}),
      });
      if (!response.ok) throw await readError(response);
      return (await response.json()) as Room;
    },
    onSuccess: (next) => {
      client.setQueryData(ROOM_KEY, keepNewer(client, next));
    },
  });
}

/** GPT가 지금 쓰고 있는 답입니다. 답이 끝나 방에 저장되면 방의 글을 씁니다. */
export type StreamingReply = {entryId: number; text: string};
type StreamingState = StreamingReply & {roomCreatedAt: number};

/**
 * 내 대화에 'GPT 답을 기다리는 말'이 생기면 /api/chat에 답을 요청하고, 오는 글자를 차례로 모읍니다.
 * - 같은 말은 이 창에서 한 번만 요청합니다. 서버가 409를 돌려주면 다른 창이 만들고 있는 것이므로 방을 불러와 기다립니다.
 * - 진행자가 방을 되돌리면 대화 번호가 1부터 다시 시작합니다. 그래서 요청 기록과 모은 글을 방을 만든 시각(createdAt)과 함께 기억합니다.
 * - 답이 끝나면 방을 다시 불러옵니다. 방에 저장된 글이 보이면 모은 글은 지웁니다.
 */
export function useAgentReply(user: UserId, room: Room | undefined): StreamingReply | null {
  const client = useQueryClient();
  const [streaming, setStreaming] = useState<StreamingState | null>(null);
  const startedRef = useRef(new Set<string>());
  const pending = room ? pendingReply(room.people[user]) : undefined;
  const pendingId = pending?.id;
  const roomCreatedAt = room?.createdAt ?? 0;

  useEffect(() => {
    if (pendingId === undefined) return;
    const key = `${roomCreatedAt}:${pendingId}`;
    if (startedRef.current.has(key)) return;
    startedRef.current.add(key);
    const entryId = pendingId;
    void (async () => {
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({user, entryId}),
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
        await client.invalidateQueries({queryKey: ROOM_KEY});
      }
    })();
  }, [pendingId, roomCreatedAt, user, client]);

  // 되돌리기 전 방의 글이거나, 기다리던 말에 답이 저장됐으면 모은 글을 쓰지 않습니다.
  if (!streaming || streaming.roomCreatedAt !== roomCreatedAt || streaming.entryId !== pendingId) return null;
  return {entryId: streaming.entryId, text: streaming.text};
}

/** 대화 화면 안의 카드들이 함께 쓰는 값입니다. */
export type ChatContextValue = {
  room: Room;
  me: UserId;
  /** 서버에 행동을 보냅니다. */
  send: (action: Action) => void;
  /** 서버에 보내는 중이면 true입니다. 버튼을 잠깐 막습니다. */
  isSending: boolean;
  /** 음식점 상세 화면(F01-2)을 엽니다. */
  openDetail: (place: PlaceDetailKey) => void;
  /** 추천 근거 시트(D05)를 엽니다. */
  openReasons: () => void;
  /** 수락자의 예약 확인 화면을 엽니다. */
  openReserved: () => void;
  /** GPT가 지금 쓰고 있는 답입니다. */
  streaming: StreamingReply | null;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({value, children}: {value: ChatContextValue; children: ReactNode}) {
  return <ChatContext value={value}>{children}</ChatContext>;
}

export function useChat(): ChatContextValue {
  const value = use(ChatContext);
  if (!value) throw new Error('useChat은 ChatProvider 안에서만 씁니다.');
  return value;
}
