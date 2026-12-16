import {useEffect, useRef} from 'react';

/**
 * 휴대폰과 브라우저의 '뒤로 가기'로 열린 화면을 닫습니다(2026-12-16 검수: 상세 화면, 시트, 설문에서 뒤로 가기를 누르면 앱이 닫혔습니다).
 *
 * 화면이 열리면 브라우저 기록에 한 칸을 넣고(`paBack`에 몇 번째 칸인지 적음), 뒤로 가기가 그 칸을 빼면 가장 위 화면의 `onBack`을 부릅니다.
 * - `onBack`이 `true`를 돌려주면 그 화면은 닫힌 것으로 봅니다.
 * - `false`를 돌려주면(이전 문항으로 돌아가기, 닫을 수 없는 설문 등) 칸을 다시 넣어 다음 뒤로 가기도 받습니다.
 * 버튼으로 닫으면 넣어 둔 칸을 `history.back()`으로 뺍니다. 그때 오는 popstate는 닫을 화면이 없으므로 아무것도 하지 않습니다.
 */
type Entry = {onBack: () => boolean; popped: boolean};

const stack: Entry[] = [];

let nativeSwipeAt = -Infinity;
/** 방금 휴대폰이 스스로 화면을 밀어 뒤로 갔는지 봅니다. 그러면 앱의 뒤로 가기 움직임을 한 번 더 보여 주지 않습니다. */
export const wasNativeSwipe = () => performance.now() - nativeSwipeAt < 500;

function depthOf(state: unknown): number {
  const depth = (state as {paBack?: unknown} | null)?.paBack;
  return typeof depth === 'number' ? depth : 0;
}

function push(entry: Entry) {
  stack.push(entry);
  const state = window.history.state && typeof window.history.state === 'object' ? window.history.state : {};
  window.history.pushState({...state, paBack: stack.length}, '');
}

if (typeof window !== 'undefined') {
  // 화면이 열린 채 새로고침하면 지금 칸에 예전 번호(paBack)가 남아, 다시 연 화면의 첫 뒤로 가기가 무시됐습니다.
  // 처음 불러올 때 지금 칸을 0으로 돌려 둡니다(2026-12-16 검수).
  if (depthOf(window.history.state) > 0) window.history.replaceState({...window.history.state, paBack: 0}, '');
  window.addEventListener('popstate', (event) => {
    if (event.hasUAVisualTransition) nativeSwipeAt = performance.now();
    const depth = depthOf(event.state);
    while (stack.length > depth) {
      const top = stack.pop()!;
      if (top.onBack()) {
        top.popped = true;
        continue;
      }
      // 닫지 않은 화면은 다시 칸을 넣어 다음 뒤로 가기도 받습니다.
      push(top);
      break;
    }
  });
}

export function useBackClose(isOpen: boolean, onBack: () => boolean | void) {
  const ref = useRef(onBack);
  useEffect(() => {
    ref.current = onBack;
  });
  useEffect(() => {
    if (!isOpen) return;
    const entry: Entry = {
      onBack: () => ref.current() !== false,
      popped: false,
    };
    push(entry);
    return () => {
      const index = stack.indexOf(entry);
      if (index === -1) return;
      stack.splice(index, 1);
      if (!entry.popped) window.history.back();
    };
  }, [isOpen]);
}
