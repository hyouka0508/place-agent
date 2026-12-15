/**
 * 휴대폰이나 브라우저에서 '투명도 줄이기'를 켰는지 알려 줍니다(design/foundation).
 * Chrome과 Edge만 알려 주고, Safari(iPhone)는 알려 주지 않습니다. 그래서 유리의 기본값도 그 자체로 읽혀야 합니다.
 */
import {useSyncExternalStore} from 'react';

const QUERY = '(prefers-reduced-transparency: reduce)';

function subscribe(onChange: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const list = window.matchMedia(QUERY);
  list.addEventListener('change', onChange);
  return () => list.removeEventListener('change', onChange);
}

const read = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(QUERY).matches : false);

export function useReducedTransparency(): boolean {
  return useSyncExternalStore(subscribe, read, () => false);
}

/** 이 브라우저가 뒤를 흐리는 효과(backdrop-filter)를 그릴 수 있는지입니다. */
export const supportsBackdrop =
  typeof CSS !== 'undefined' &&
  (CSS.supports('backdrop-filter', 'blur(1px)') || CSS.supports('-webkit-backdrop-filter', 'blur(1px)'));
