/**
 * 대화 화면을 무엇이 덮고 있는지 알립니다(2판 C2). 덮인 동안에는 새로 온 말을 꺼내 보이지 않고 기다렸다가,
 * 덮개가 닫히면 그때부터 하나씩 보여 줍니다(useReveal의 isPaused). 그래서 서랍을 연 동안 온 말을 놓치지 않습니다.
 *
 * 쓰는 법: 대화 기록 서랍(C3)이 열릴 때 setChatCovered('history', true), 닫힐 때 setChatCovered('history', false).
 * 음식점 상세처럼 다른 화면으로 넘어가는 경우는 대화 화면이 빠지므로 부를 필요가 없습니다.
 */
import {useSyncExternalStore} from 'react';

const covers = new Set<string>();
const listeners = new Set<() => void>();

export function setChatCovered(reason: string, isCovered: boolean) {
  const had = covers.has(reason);
  if (isCovered === had) return;
  if (isCovered) covers.add(reason);
  else covers.delete(reason);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** 대화 화면이 지금 덮여 있으면 true입니다. */
export function useChatCovered(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => covers.size > 0,
    () => false,
  );
}
