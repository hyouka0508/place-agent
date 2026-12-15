/**
 * 대화 서버를 미리 데웁니다(2026-12-16 사용자 요청: 첫 채팅 답만 느리고 그 뒤는 빠름).
 *
 * 응답자 화면을 열면 GET /api/chat?warm=1을 한 번 부릅니다. 서버 함수가 깨어나고, 모델 인증 토큰과 연결을 미리 받아 둡니다.
 * 서버 함수는 한동안 쓰지 않으면 다시 잠들므로, 화면을 보고 있는 동안 4분마다 다시 부릅니다.
 * 이 요청은 방, 설문 답, 기록 저장소에 아무것도 쓰지 않습니다(server/chat-service.ts의 warmUp).
 */
import {useEffect} from 'react';

const WARM_URL = '/api/chat?warm=1';
const EVERY_MS = 4 * 60_000;
let lastAt = 0;

function warm() {
  const now = Date.now();
  if (now - lastAt < EVERY_MS - 5_000) return;
  lastAt = now;
  void fetch(WARM_URL, {method: 'GET', cache: 'no-store', keepalive: true}).catch(() => {
    // 실패해도 채팅은 그대로 됩니다. 다음 번에 다시 데웁니다.
    lastAt = 0;
  });
}

/** 화면이 떠 있는 동안 대화 서버를 데워 둡니다. */
export function useChatWarmup() {
  useEffect(() => {
    warm();
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') warm();
    }, EVERY_MS);
    const onVisible = () => {
      if (document.visibilityState === 'visible') warm();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
}
