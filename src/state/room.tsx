/**
 * 화면에서 방(공유 상태)을 불러오고 바꾸는 코드입니다.
 *
 * - 방은 1초마다 다시 불러옵니다(TanStack Query). 전송 및 응답 시간은 연결 상태에 따라 달라집니다.
 * - 버튼을 누르면 서버에 행동을 보내고, 서버가 돌려준 새 방으로 바로 바꿉니다.
 * - 늦게 도착한 옛날 응답이 새 방을 덮어쓰지 않도록 방 번호(version)를 비교합니다.
 */
import {createContext, use, useEffect, useState} from 'react';
import {useMutation, useQuery, useQueryClient, type QueryClient} from '@tanstack/react-query';
import type {Action} from '../shared/actions';
import type {UserId} from '../shared/people';
import {pendingReply, type Room} from '../shared/room';
import type {PlaceDetailKey} from '../pages/placeDetail';

const ROOM_KEY = ['room'] as const;
const ROOM_URL = '/api/room';

function keepNewer(client: QueryClient, next: Room): Room {
  const old = client.getQueryData<Room>(ROOM_KEY);
  if (!old) return next;
  if (old.createdAt !== next.createdAt) return old.createdAt > next.createdAt ? old : next;
  return old.version > next.version ? old : next;
}

async function readError(response: Response): Promise<Error> {
  try {
    const body = (await response.json()) as {error?: string};
    return new Error(body.error ?? `서버 응답 ${response.status}`);
  } catch {
    return new Error(`서버 응답 ${response.status}`);
  }
}

async function post(user: UserId | 'admin', action: Action, password?: string, createdAt?: number): Promise<Room> {
  const response = await fetch(ROOM_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({user, action, password, createdAt}),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw await readError(response);
  return response.json();
}

export function useRoomQuery(viewer: UserId | {password: string}) {
  const client = useQueryClient();
  return useQuery({
    queryKey: ROOM_KEY,
    queryFn: async () => {
      if (typeof viewer !== 'string') return keepNewer(client, await post('admin', {type: 'checkAdmin'}, viewer.password));
      const response = await fetch(`${ROOM_URL}?viewer=${viewer}`, {cache: 'no-store', signal: AbortSignal.timeout(8000)});
      if (!response.ok) throw await readError(response);
      return keepNewer(client, (await response.json()) as Room);
    },
    refetchInterval: 1000,
    refetchIntervalInBackground: false,
    retry: false,
    staleTime: 0,
  });
}

export function useRoomAction(user: UserId | 'admin', createdAt?: number) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: Action | {action: Action; password: string}) => {
      const {action, password} = 'action' in input ? input : {action: input, password: undefined};
      return post(user, action, password, createdAt);
    },
    onSuccess: (next) => {
      client.setQueryData(ROOM_KEY, keepNewer(client, next));
    },
    onError: () => void client.invalidateQueries({queryKey: ROOM_KEY}),
  });
}

// 대기 요청이 유실되면 다시 전송합니다. 이미 서버가 처리 중이면 1분 뒤부터 다시 확인합니다.
// stale 판단과 중복 방지는 서버가 담당합니다. 기기의 시계가 달라도 재시도합니다.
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

export function useHostPick(room: Room) {
  const client = useQueryClient();
  const state = room.hostPick?.state;
  useEffect(() => {
    if (state !== 'waiting' && state !== 'picking') return;
    return retryPending(async () => {
      await fetch('/api/host', {method: 'POST', signal: AbortSignal.timeout(25000)});
      await client.invalidateQueries({queryKey: ROOM_KEY});
    }, state === 'picking');
  }, [state, room.createdAt, client]);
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
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({user, entryId, createdAt: roomCreatedAt}),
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
        await client.invalidateQueries({queryKey: ROOM_KEY});
      }
    }, processing);
  }, [pendingId, processing, roomCreatedAt, user, client]);

  // 되돌리기 전 방의 글이거나, 기다리던 말에 답이 저장됐으면 모은 글을 쓰지 않습니다.
  if (!streaming || streaming.roomCreatedAt !== roomCreatedAt || streaming.entryId !== pendingId) return null;
  return {entryId: streaming.entryId, text: streaming.text};
}

/** 대화 화면 안의 카드들이 함께 쓰는 값입니다. */
export type ChatContextValue = {
  room: Room;
  me: UserId;
  /** 이 방의 주최자입니다(room.ts의 hostOf). 사전설문으로 정합니다. */
  host: UserId;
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

export const ChatContext = createContext<ChatContextValue | null>(null);

export function useChat(): ChatContextValue {
  const value = use(ChatContext);
  if (!value) throw new Error('useChat은 ChatContext 안에서만 씁니다.');
  return value;
}
