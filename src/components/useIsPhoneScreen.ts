import {useSyncExternalStore} from 'react';

/**
 * 휴대폰 화면인지 알려 줍니다.
 * 팀 테마의 휴대폰 규칙(src/themes/place/placeTheme.ts의 adaptations)과 같은 조건입니다.
 *
 * Astryx의 useMediaQuery는 서버 렌더링을 위해 첫 화면에서 항상 false를 돌려줍니다.
 * 이 앱은 브라우저에서만 그리므로, 첫 화면부터 바로 맞는 값을 읽어서 화면이 한 번 바뀌어 보이는 일을 막습니다.
 */
const PHONE_QUERY = '(width < 1024px) and (pointer: coarse)';

function subscribe(onChange: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getSnapshot() {
  return window.matchMedia(PHONE_QUERY).matches;
}

export function useIsPhoneScreen(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot);
}
