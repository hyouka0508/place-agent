/**
 * 화면에서 남기는 내부 기록입니다(설문 사이 시간, 화면 전환, 찾기 질문, 열어 본 시트 등).
 * 방 상태를 바꾸는 일(조건 저장, 투표, 예약)은 서버 reducer가 room.log에 남기므로 여기서 다시 남기지 않습니다.
 *
 * - logEvent(type, payload): 기록 하나를 줄에 넣습니다. 2초마다, 또는 20개가 모이면 /api/log로 보냅니다.
 *   창을 닫거나 다른 앱으로 넘어가면 sendBeacon으로 남은 것을 보냅니다.
 * - logScreen(screen): 앱 화면이 바뀔 때 부릅니다. 바로 전 화면으로 돌아가면 back: true를 붙입니다.
 * - onLogEvent(listener): 같은 화면 안의 다른 코드가 기록을 듣습니다(찾기 질문의 정답 확인).
 *
 * 이름은 소문자·숫자·밑줄(2~48자), payload는 글·수·참거짓·글 목록만 받습니다. 개인 정보(자유 입력 글)는 넣지 않습니다.
 * 자세한 이름과 뜻은 공유 폴더 place-agent/v2/dev/LOG-SPEC.md에 있습니다.
 */
import {currentSid} from '../state/room';

export type LogValue = string | number | boolean | null | string[];
export type LogPayload = Record<string, LogValue>;
export type ClientEvent = {ts: number; type: string; payload?: LogPayload};

const URL_LOG = '/api/log';
const NAME = /^[a-z][a-z0-9_]{1,47}$/;
const FLUSH_MS = 2000;
const BATCH = 20;
const MAX_QUEUE = 500;

let queue: ClientEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let attempt: number | null = null;
const listeners = new Set<(event: ClientEvent) => void>();

/** 지금 시도 번호입니다. 진행자가 초기화하면 바뀝니다. 서버가 다른 시도의 기록은 받지 않습니다. */
export function setLogAttempt(next: number | null) {
  if (attempt !== null && next !== attempt) queue = [];
  attempt = next;
}

function clean(payload: LogPayload | undefined): LogPayload | undefined {
  if (!payload) return undefined;
  const out: LogPayload = {};
  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined) continue;
    if (Array.isArray(value)) out[key] = value.map(String).slice(0, 30);
    else if (typeof value === 'string') out[key] = value.slice(0, 200);
    else out[key] = value;
  }
  return out;
}

export function logEvent(type: string, payload?: LogPayload) {
  if (!NAME.test(type)) {
    if (import.meta.env.DEV) console.warn(`[log] 이름 규칙에 맞지 않아 버림: ${type}`);
    return;
  }
  const event: ClientEvent = {ts: Date.now(), type, payload: clean(payload)};
  for (const listener of listeners) listener(event);
  queue.push(event);
  if (queue.length > MAX_QUEUE) queue.splice(0, queue.length - MAX_QUEUE);
  if (queue.length >= BATCH) void flushLog();
  else timer ??= setTimeout(() => void flushLog(), FLUSH_MS);
}

export function onLogEvent(listener: (event: ClientEvent) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function body(events: ClientEvent[]) {
  return JSON.stringify({sid: currentSid(), attempt, sentAt: Date.now(), events});
}

/** 모인 기록을 보냅니다. 실패하면 줄 앞에 다시 넣고 다음에 보냅니다. */
export async function flushLog(): Promise<void> {
  if (timer) clearTimeout(timer);
  timer = null;
  if (queue.length === 0 || attempt === null || !currentSid()) {
    if (queue.length) timer = setTimeout(() => void flushLog(), FLUSH_MS);
    return;
  }
  const events = queue.splice(0, 50);
  try {
    const response = await fetch(URL_LOG, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: body(events),
      keepalive: true,
      signal: AbortSignal.timeout(8000),
    });
    await response.text();
    // 409(다른 시도), 400(잘못된 기록), 413(시도당 기록 상한 넘음)은 다시 보내도 같으므로 버립니다.
    if (!response.ok && ![409, 400, 413].includes(response.status)) throw new Error(String(response.status));
  } catch {
    queue.unshift(...events);
    timer ??= setTimeout(() => void flushLog(), FLUSH_MS * 3);
    return;
  }
  if (queue.length) void flushLog();
}

function flushBeacon() {
  if (queue.length === 0 || attempt === null || !currentSid() || typeof navigator.sendBeacon !== 'function') return;
  const events = queue.splice(0, 50);
  const sent = navigator.sendBeacon(URL_LOG, new Blob([body(events)], {type: 'application/json'}));
  if (!sent) queue.unshift(...events);
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flushBeacon);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushBeacon();
  });
}

/* ---------- 화면 전환 ---------- */

const stack: string[] = [];
let lastScreen: string | null = null;
let lastScreenAt = 0;

/**
 * 앱 화면이 바뀌었다고 남깁니다. 같은 화면을 다시 부르면 무시합니다.
 * back을 주지 않으면 바로 전 화면으로 돌아간 것인지 쌓아 둔 목록으로 판단합니다.
 */
export function logScreen(screen: string, options: {back?: boolean; from?: string} = {}) {
  if (screen === lastScreen) return;
  const previous = stack.at(-2);
  const back = options.back ?? previous === screen;
  if (back && previous === screen) stack.pop();
  else stack.push(screen);
  if (stack.length > 30) stack.shift();
  const now = Date.now();
  logEvent('screen_enter', {screen, back, prev: lastScreen, prev_ms: lastScreen ? now - lastScreenAt : null, from: options.from ?? null});
  lastScreen = screen;
  lastScreenAt = now;
}

/** 지금 보이는 앱 화면 이름입니다(찾기 질문의 경로 기록). */
export function currentScreen(): string | null {
  return lastScreen;
}
