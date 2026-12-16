/**
 * 대화 기록 서랍의 움직임 값입니다. 새 값을 만들지 않고 테마의 움직임 토큰을 읽어 씁니다(V3 토큰 검토, S7·C10).
 * - 서랍·대화 화면: 열 때 --pa-drawer-open(560ms), 닫을 때 --pa-drawer-close(480ms), 곡선 --pa-drawer-ease. 밀리는 본 화면(ConversationFrame)과 같은 값입니다.
 * - 친구 답 알림: --duration-medium-min(225ms), 곡선 --ease-entrance
 * motion/react는 초와 숫자 배열을 받으므로, 테마가 붙은 요소에서 계산된 값을 읽어 바꿉니다. 읽지 못하면 테마와 같은 값을 씁니다.
 */
type Ease = [number, number, number, number];
type HistoryMotion = {open: number; close: number; drawerEase: Ease; toastDuration: number; ease: Ease};

const FALLBACK: HistoryMotion = {open: 0.56, close: 0.48, drawerEase: [0.32, 0.72, 0, 1], toastDuration: 0.225, ease: [0.24, 1, 0.4, 1]};
let cached: HistoryMotion | null = null;

function seconds(value: string, fallback: number) {
  const match = value.trim().match(/^([\d.]+)(ms|s)$/);
  if (!match) return fallback;
  return match[2] === 'ms' ? Number(match[1]) / 1000 : Number(match[1]);
}

function bezier(value: string, fallback: Ease): Ease {
  // 토큰 값은 곡선 함수 하나입니다. 괄호 안 숫자 네 개만 꺼냅니다.
  const inside = value.slice(value.indexOf('(') + 1, value.lastIndexOf(')'));
  const parts = inside.split(',').map(Number);
  return parts.length === 4 && parts.every(Number.isFinite) ? (parts as Ease) : fallback;
}

export function historyMotion(): HistoryMotion {
  if (cached) return cached;
  if (typeof document === 'undefined') return FALLBACK;
  const themed = document.querySelector('[data-astryx-theme="place"]');
  if (!themed) return FALLBACK;
  const style = getComputedStyle(themed);
  cached = {
    open: seconds(style.getPropertyValue('--pa-drawer-open'), FALLBACK.open),
    close: seconds(style.getPropertyValue('--pa-drawer-close'), FALLBACK.close),
    drawerEase: bezier(style.getPropertyValue('--pa-drawer-ease'), FALLBACK.drawerEase),
    toastDuration: seconds(style.getPropertyValue('--duration-medium-min'), FALLBACK.toastDuration),
    ease: bezier(style.getPropertyValue('--ease-entrance'), FALLBACK.ease),
  };
  return cached;
}
