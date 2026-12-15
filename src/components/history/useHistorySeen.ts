/**
 * 대화 기록 중 어디까지 봤는지 기억합니다. 새 기록이 오면 헤더의 메뉴 버튼과 목록 줄에 작은 점을 보여 줍니다.
 *
 * - drawer: 서랍을 마지막으로 열었을 때의 가장 큰 기록 번호입니다. 이보다 큰 기록이 있으면 메뉴 버튼에 점이 붙습니다.
 * - 대화별(minji, seoyeon, agents): 그 대화를 마지막으로 열었을 때의 번호입니다. 목록 줄의 점에 씁니다.
 *
 * 이 창(localStorage)에만 둡니다. 서버 방에는 쓰지 않습니다. 같은 세션이라도 진행자가 처음으로 되돌리면(시도 번호, 만든 시각이 바뀜) 따로 셉니다.
 */
import {useCallback, useState} from 'react';
import {currentSid} from '../../state/room';
import type {Room} from '../../shared/room';
import type {HistoryThreadId} from './model';

type Seen = Partial<Record<HistoryThreadId | 'drawer', number>>;

function storageKey(room: Room): string {
  return `pa:v2:history-seen:${currentSid() ?? 'local'}:${room.session?.attempt ?? 1}:${room.createdAt}`;
}

function read(key: string): Seen {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(key) ?? '{}');
    return value && typeof value === 'object' ? (value as Seen) : {};
  } catch {
    return {};
  }
}

export function useHistorySeen(room: Room) {
  const key = storageKey(room);
  const [state, setState] = useState(() => ({key, seen: read(key)}));
  // 방이 바뀌면(처음으로 되돌리기) 그 방의 기록을 다시 읽습니다.
  const seen = state.key === key ? state.seen : read(key);
  if (state.key !== key) setState({key, seen});

  const markSeen = useCallback(
    (what: HistoryThreadId | 'drawer', id: number) => {
      setState((prev) => {
        const current = prev.key === key ? prev.seen : read(key);
        if ((current[what] ?? 0) >= id) return prev;
        const next = {...current, [what]: id};
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // 저장이 막힌 창(사생활 보호 모드 등)에서는 이 창을 여는 동안만 기억합니다.
        }
        return {key, seen: next};
      });
    },
    [key],
  );

  return {seen, markSeen};
}
