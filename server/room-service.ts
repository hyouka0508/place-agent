/**
 * 2판 방(응답자 한 명의 상태)을 읽고 바꾸는 서버 쪽 코드입니다.
 * Vercel 서버 함수(api/room.ts, api/session.ts, api/chat.ts)와 개발 서버(vite.config.ts), 검사(scripts/check-v2.mjs)가 함께 씁니다.
 *
 * - 응답자마다 방이 따로 있습니다. 방은 세션 id(sid)로 고르고, 저장 키는 pa:v2:sess:{sid}입니다.
 * - 친구(민지, 서연)는 대본대로 움직이는 가상 인물입니다. 정해진 시각이 지난 일(queue)은 읽거나 쓸 때 적용합니다(settle).
 * - 저장할 때는 '내가 읽은 뒤 아무도 바꾸지 않았을 때만 저장'합니다. 같은 응답자가 창을 두 개 열어도 덮어쓰지 않습니다.
 * - 응답자 화면에는 내부 기록(log), 대기열(queue), 친구가 숨긴 조건 값, 설문 답을 보내지 않습니다.
 */
import {createHash, randomBytes, timingSafeEqual} from 'node:crypto';
import {z} from 'zod';
import {requestSchema, sidSchema} from '../src/shared/actions.js';
import {applyAction, nextDueAt, settle} from '../src/shared/reducer.js';
import {FRIEND_IDS, USER_IDS, type Conditions} from '../src/shared/people.js';
import {currentPlaces, hasMoreCandidates, initialRoom, type Room} from '../src/shared/room.js';
import {cellFor, cellFromOverride, type Cell} from '../src/shared/v2/script.js';

/* ---------- 저장소 ---------- */

/** 저장 키입니다. 모두 pa:v2: 로 시작합니다. */
export const KEYS = {
  session: (sid: string) => `pa:v2:sess:${sid}`,
  meta: (sid: string) => `pa:v2:meta:${sid}`,
  seq: 'pa:v2:seq',
  index: 'pa:v2:index',
  rateLimit: (bucket: string, minute: number) => `pa:v2:rl:${bucket}:${minute}`,
} as const;

/** 응답자 방을 30일 동안 둡니다. */
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

/** 한 응답자 방의 저장소입니다. */
export type RoomStore = {
  /** 저장된 JSON 글을 읽습니다. 없으면 null입니다. */
  read(): Promise<string | null>;
  /** 저장된 글이 expected와 같을 때만 next로 바꾸고 true를 돌려줍니다. expected가 null이면 '아직 없을 때만'입니다. */
  writeIfUnchanged(expected: string | null, next: string): Promise<boolean>;
};

/** 응답자 요약입니다(진행자 목록용). */
export type SessionMeta = {sid: string; rid: number; cell: Cell; startedAt: number; override?: boolean};

/** 2판 저장소 전체입니다. Redis(server/redis-store.ts)와 메모리(createMemoryBackend)가 있습니다. */
export type SessionBackend = {
  room(sid: string): RoomStore;
  /** 응답자 번호를 1부터 하나씩 올려 돌려줍니다. */
  nextSeq(): Promise<number>;
  saveMeta(meta: SessionMeta): Promise<void>;
  /** 최근 응답자부터 돌려줍니다. */
  listMeta(limit?: number): Promise<SessionMeta[]>;
  /** 이번 분에 bucket이 limit 번 넘게 불렀으면 false입니다. */
  hit(bucket: string, limit: number): Promise<boolean>;
};

/** 개발 서버와 검사용 저장소입니다. 서버를 다시 켜면 비워집니다. */
export function createMemoryBackend(): SessionBackend & {dump(): Map<string, string>} {
  const data = new Map<string, string>();
  const metas = new Map<string, SessionMeta>();
  const hits = new Map<string, number>();
  let seq = 0;
  return {
    room(sid) {
      const key = KEYS.session(sid);
      return {
        async read() {
          return data.get(key) ?? null;
        },
        async writeIfUnchanged(expected, next) {
          if ((data.get(key) ?? null) !== expected) return false;
          data.set(key, next);
          return true;
        },
      };
    },
    async nextSeq() {
      seq += 1;
      return seq;
    },
    async saveMeta(meta) {
      metas.set(meta.sid, meta);
      data.set(KEYS.meta(meta.sid), JSON.stringify(meta));
    },
    async listMeta(limit) {
      return [...metas.values()].sort((a, b) => b.startedAt - a.startedAt).slice(0, limit);
    },
    async hit(bucket, limit) {
      const key = KEYS.rateLimit(bucket, Math.floor(Date.now() / 60_000));
      const count = (hits.get(key) ?? 0) + 1;
      hits.set(key, count);
      return count <= limit;
    },
    dump() {
      return data;
    },
  };
}

/* ---------- 응답 ---------- */

export type ServiceResponse = {status: number; body: unknown};

const NOT_FOUND: ServiceResponse = {status: 404, body: {error: '응답 기록을 찾지 못했어요. 처음 주소로 다시 들어와 주세요.'}};

/**
 * 응답자 화면에 보낼 방입니다. 저장한 원본은 바꾸지 않습니다.
 * - 내부 기록(log)과 대기열(queue)은 빼고, 다음 일 시각(nextDueAt)과 서버 시각(serverNow)만 붙입니다.
 * - 친구 화면은 없으므로 친구의 대화 기록(feed)은 비웁니다.
 * - 친구가 숨긴 조건의 값은 지웁니다. hidden 목록(무엇을 숨겼는지)만 남깁니다.
 * - 설문·소감 답은 제출 여부만 남깁니다.
 */
export function viewFor(room: Room, viewer: 'me' | 'admin', now = Date.now()): Room {
  const due = nextDueAt(room);
  if (viewer === 'admin') return {...room, serverNow: now, ...(due !== undefined ? {nextDueAt: due} : {})};
  const view = structuredClone(room);
  // 순위는 숨긴 값까지 있는 원본으로 계산해 붙입니다(화면은 다시 계산하지 않음).
  view.places = currentPlaces(room);
  view.hasMore = hasMoreCandidates(room);
  delete view.log;
  delete view.queue;
  for (const id of USER_IDS) {
    const person = view.people[id];
    person.surveySubmitted = Boolean(person.survey);
    person.feedbackSubmitted = Boolean(person.feedback);
    delete person.survey;
    delete person.feedback;
  }
  for (const id of FRIEND_IDS) {
    const person = view.people[id];
    person.feed = [];
    delete person.pendingText;
    // 1판 기본 정보(profile)와 연결 서비스는 친구 화면이 없으므로 보내지 않습니다.
    person.profile = {transport: '', budget: '', avoid: [], cantEat: [], areas: []};
    person.services = [];
    const c = person.conditions as Partial<Conditions> | undefined;
    if (c?.hidden) for (const key of c.hidden) delete c[key];
  }
  view.serverNow = now;
  if (due !== undefined) view.nextDueAt = due;
  return view;
}

/* ---------- 진행자 확인 ---------- */

/**
 * 진행자 비밀번호 설정입니다.
 * - password: 환경 변수 ADMIN_PASSWORD의 값입니다.
 * - isRequired: Vercel에서는 true라서, ADMIN_PASSWORD가 없으면 진행자 요청을 모두 막습니다.
 *   내 컴퓨터의 개발 서버에서는 ADMIN_PASSWORD가 없으면 비밀번호 없이 쓸 수 있습니다.
 */
export type AdminAuth = {password?: string; isRequired: boolean};

function sameText(a: string, b: string): boolean {
  const hash = (text: string) => createHash('sha256').update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
}

export function checkAdmin(auth: AdminAuth, given: string | undefined | null): ServiceResponse | null {
  if (!auth.password) {
    return auth.isRequired ? {status: 503, body: {error: '진행자 비밀번호(ADMIN_PASSWORD)가 설정되지 않았어요.'}} : null;
  }
  if (!given || !sameText(given, auth.password)) return {status: 401, body: {error: '비밀번호가 맞지 않아요.'}};
  return null;
}

/* ---------- 읽고 쓰기 ---------- */

/**
 * 방을 읽고 change로 바꿔 저장합니다. change가 같은 방을 돌려주면 저장하지 않습니다.
 * 먼저 시각이 지난 친구 일을 적용합니다(settle). 저장하지 못하면(누가 먼저 바꿈) 다시 읽어서 다시 합니다.
 */
export async function update(
  store: RoomStore,
  change: (room: Room) => Room,
): Promise<{room: Room; changed: boolean} | null> {
  for (let attempt = 0; attempt < 6; attempt += 1) {
    const raw = await store.read();
    if (!raw) return null;
    const saved = JSON.parse(raw) as Room;
    const next = change(saved);
    if (next === saved) return {room: saved, changed: false};
    if (await store.writeIfUnchanged(raw, JSON.stringify(next))) return {room: next, changed: true};
  }
  throw new ConflictError();
}

class ConflictError extends Error {
  constructor() {
    super('동시에 바뀌고 있어요. 다시 눌러 주세요.');
  }
}

function parseSid(sid: unknown): string | null {
  const parsed = sidSchema.safeParse(sid);
  return parsed.success ? parsed.data : null;
}

// 원본 사용자 에이전트나 기기 식별자는 저장하지 않는다.
export function deviceLabel(ua = '', touch = false) {
  if (/iPad/i.test(ua) || (touch && /Macintosh/i.test(ua))) return 'iPad · iPadOS';
  if (/iPhone|iPod/i.test(ua)) return 'iPhone · iOS';
  if (/Android/i.test(ua)) return /Mobile/i.test(ua) ? '스마트폰 · Android' : '태블릿 · Android';
  if (/Windows/i.test(ua)) return 'PC · Windows';
  if (/Macintosh/i.test(ua)) return 'Mac · macOS';
  if (/CrOS/i.test(ua)) return 'PC · ChromeOS';
  if (/Linux/i.test(ua)) return 'PC · Linux';
  return undefined;
}

/** GET /api/room?sid=… 응답자 방을 돌려줍니다. 진행자는 password를 함께 주면 원본 전체(log 포함)를 봅니다. */
export async function getRoom(
  backend: SessionBackend,
  input: {sid?: string | null; password?: string | null; userAgent?: string; touch?: boolean},
  auth: AdminAuth,
  now: () => number = Date.now,
): Promise<ServiceResponse> {
  const sid = parseSid(input.sid);
  if (!sid) return {status: 400, body: {error: '세션 정보가 없어요.'}};
  const admin = input.password !== undefined && input.password !== null;
  if (admin) {
    const denied = checkAdmin(auth, input.password);
    if (denied) return denied;
  }
  try {
    const device = admin ? undefined : deviceLabel(input.userAgent, input.touch);
    const result = await update(backend.room(sid), (room) => {
      const next = settle(room, now());
      if (!device || !next.session || next.session.device === device) return next;
      return {...next, session: {...next.session, device}};
    });
    if (!result) return NOT_FOUND;
    return {status: 200, body: viewFor(result.room, admin ? 'admin' : 'me', now())};
  } catch (error) {
    if (error instanceof ConflictError) return {status: 409, body: {error: error.message}};
    throw error;
  }
}

/** POST /api/room {sid, user, action, createdAt?, password?} 행동을 적용한 방을 돌려줍니다. */
export async function postAction(backend: SessionBackend, input: unknown, auth: AdminAuth, now: () => number = Date.now): Promise<ServiceResponse> {
  const request = requestSchema.safeParse(input);
  if (!request.success) return {status: 400, body: {error: '요청 형식이 맞지 않습니다.'}};
  const {sid, user, action, createdAt, password} = request.data;
  if (!sid) return {status: 400, body: {error: '세션 정보가 없어요.'}};
  if (user === 'admin') {
    const denied = checkAdmin(auth, password);
    if (denied) return denied;
  } else if (user !== 'me') {
    // 2판에서 화면을 쓰는 사람은 주최자 한 명입니다. 친구는 서버가 대본대로 움직입니다.
    return {status: 403, body: {error: '친구 화면은 없어요.'}};
  }

  let stale = false;
  let versionMismatch = false;
  try {
    const result = await update(
      backend.room(sid),
      (room) => {
        stale = action.type !== 'checkAdmin' && createdAt !== undefined && createdAt !== room.createdAt;
        versionMismatch = user === 'admin' && action.type === 'reset' && action.expectedVersion !== undefined && action.expectedVersion !== room.version;
        if (stale || versionMismatch) return settle(room, now());
        return applyAction(room, request.data, now());
      },
    );
    if (!result) return NOT_FOUND;
    if (stale) return {status: 409, body: {error: '처음부터 다시 시작한 기록이 있어요. 새 화면을 확인해 주세요.'}};
    if (versionMismatch) return {status: 409, body: {error: '확인하는 동안 새 기록이 생겼어요. 다시 확인한 뒤 초기화해 주세요.'}};
    return {status: 200, body: viewFor(result.room, user === 'admin' ? 'admin' : 'me', now())};
  } catch (error) {
    if (error instanceof ConflictError) return {status: 409, body: {error: error.message}};
    throw error;
  }
}

/* ---------- 세션 만들기 ---------- */

const sessionRequest = z.object({
  /** 진행자 시험용: 칸을 직접 고릅니다. password가 맞아야 합니다. */
  cb: z.number().int().min(0).max(3).optional(),
  vote: z.enum(['split', 'herd']).optional(),
  password: z.string().max(200).optional(),
});

/** 1분에 한 주소에서 만들 수 있는 세션 수입니다. */
const SESSIONS_PER_MINUTE = 20;

/** 세션 id: 128비트 무작위 값을 base64url로 씁니다(22자). */
export function newSid(): string {
  return randomBytes(16).toString('base64url');
}

/** 주소를 그대로 저장하지 않으려고 해시의 앞부분만 씁니다. */
export function ipBucket(ip: string | null | undefined): string {
  return createHash('sha256').update(`pa:v2:${ip ?? 'unknown'}`).digest('base64url').slice(0, 16);
}

/**
 * POST /api/session 새 응답자를 만듭니다.
 * 응답자 번호(rid)는 1부터 올라가고, 칸은 (rid - 1) mod 8입니다(cellFor). 지역 카드 순서와 비교 카드 좌우는 동전 던지기입니다.
 */
export async function createSession(
  backend: SessionBackend,
  input: unknown,
  auth: AdminAuth,
  ip: string | null | undefined,
  now: () => number = Date.now,
  random: () => number = Math.random,
): Promise<ServiceResponse> {
  const parsed = sessionRequest.safeParse(input ?? {});
  if (!parsed.success) return {status: 400, body: {error: '요청 형식이 맞지 않습니다.'}};
  const {cb, vote, password} = parsed.data;
  const override = cb !== undefined || vote !== undefined;
  if (override) {
    const denied = checkAdmin(auth, password);
    if (denied) return denied;
  } else if (!(await backend.hit(ipBucket(ip), SESSIONS_PER_MINUTE))) {
    return {status: 429, body: {error: '잠시 뒤에 다시 시도해 주세요.'}};
  }

  const rid = await backend.nextSeq();
  const coins = {rg: random() < 0.5, fl: random() < 0.5};
  const cell = override ? cellFromOverride(cb ?? 0, vote ?? 'split', coins) : cellFor(rid - 1, coins);
  const startedAt = now();
  const sid = newSid();
  const room = initialRoom(startedAt);
  room.session = {rid, attempt: 1, cell, startedAt};
  room.log = [{ts: startedAt, type: 'session_start', payload: {rid, attempt: 1, override, ...cell}}];
  if (!(await backend.room(sid).writeIfUnchanged(null, JSON.stringify(room)))) {
    return {status: 409, body: {error: '세션을 만들지 못했어요. 다시 시도해 주세요.'}};
  }
  await backend.saveMeta({sid, rid, cell, startedAt, ...(override ? {override: true} : {})});
  return {status: 200, body: {sid, room: viewFor(room, 'me', startedAt)}};
}

/** GET /api/session (진행자) 최근 응답자 목록입니다. */
export async function listSessions(backend: SessionBackend, password: string | null | undefined, auth: AdminAuth, limit = 200): Promise<ServiceResponse> {
  const denied = checkAdmin(auth, password);
  if (denied) return denied;
  return {status: 200, body: {sessions: await backend.listMeta(Math.min(Math.max(limit, 1), 1000))}};
}
