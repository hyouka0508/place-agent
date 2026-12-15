import {useEffect} from 'react';
import {logScreen} from './log';

/**
 * 이 화면이 보일 때 screen_enter를 남깁니다. 앱 화면(상세, 근거 시트, 대화 기록 등)을 만드는 쪽에서 부릅니다.
 * 예: useScreenLog(isOpen ? 'evidence_sheet' : null)
 */
export function useScreenLog(screen: string | null | undefined, from?: string) {
  useEffect(() => {
    if (screen) logScreen(screen, {from});
  }, [screen, from]);
}
