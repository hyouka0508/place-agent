/**
 * 2판 설문 응답과 내부 기록(로그)을 저장하고, 진행자가 CSV로 내려받게 합니다. api/log.ts와 개발 서버, 검사 스크립트가 씁니다.
 *
 * 저장 키(모두 pa:v2: 로 시작, 30일 뒤 지워짐)
 * - pa:v2:resp:{sid}:{attempt}  설문 답(문항 id → 값). _progress(진행 위치), _completed_at(끝낸 시각)도 함께 둡니다.
 * - pa:v2:ev:{sid}:{attempt}    화면 기록(JSON 줄 목록, 덧붙이기만)
 * - pa:v2:slog:{sid}:{attempt}  설문을 끝낼 때 찍어 둔 서버 기록(room.log). 진행자가 초기화하면 이 시도의 다른 기록과 함께 지웁니다.
 *
 * 내보내기(진행자 비밀번호 필요)
 * - responses: 시도 한 번에 한 줄. rid, attempt_id, completed_at + 문항 열(analysis.py 형식)
 * - events: 서버 기록과 화면 기록을 시간순으로 합친 것. analysis.py가 읽는 이름과 모양(cb, vote, candidates 등)을 덧붙입니다.
 * - stages: 단계(T1~T6)마다 걸린 시간, 기다린 시간, 화면 전환 수, 되돌아감 수, SEQ 답
 * - codebook: 2판 문항으로 만든 CODEBOOK(analysis.py --codebook)
 * - key: N1·N4 정답(analysis.py --key)
 * 이름과 계산 방법은 공유 폴더 place-agent/v2/dev/LOG-SPEC.md에 있습니다.
 */
import {Redis} from '@upstash/redis';
import {z} from 'zod';
import {legacyItems, studyItems} from '../src/survey/study.js';
import {applyAction} from '../src/shared/reducer.js';
import {sidSchema} from '../src/shared/actions.js';
import type {LogEvent, Room} from '../src/shared/room.js';
import {
  ANSWER_COLUMNS,
  ANSWER_KEYS,
  CONDITION_LABELS,
  ITEMS,
  ITEM_BY_ID,
  SERVICE_LABELS,
  analysisCb,
  analysisVote,
  isValidAnswer,
  kanoOrder,
} from '../src/survey/core.js';
import {checkAdmin, SESSION_TTL_SECONDS, type AdminAuth, type ServiceResponse, type SessionBackend, type SessionMeta} from './room-service.js';

/* ---------- 저장소 ---------- */

export const LOG_KEYS = {
  answers: (sid: string, attempt: number) => `pa:v2:resp:${sid}:${attempt}`,
  events: (sid: string, attempt: number) => `pa:v2:ev:${sid}:${attempt}`,
  snapshot: (sid: string, attempt: number) => `pa:v2:slog:${sid}:${attempt}`,
} as const;

/** 한 시도의 화면 기록을 이만큼까지만 둡니다. */
export const MAX_EVENTS_PER_ATTEMPT = 3000;

export type LogStore = {
  saveAnswers(sid: string, attempt: number, fields: Record<string, string>): Promise<void>;
  readAnswers(sid: string, attempt: number): Promise<Record<string, string>>;
  /** 줄을 덧붙이고 전체 줄 수를 돌려줍니다. */
  pushEvents(sid: string, attempt: number, lines: string[]): Promise<number>;
  readEvents(sid: string, attempt: number): Promise<string[]>;
  saveSnapshot(sid: string, attempt: number, json: string): Promise<void>;
  readSnapshot(sid: string, attempt: number): Promise<string | null>;
  /** 이 시도의 설문 답, 화면 기록, 서버 기록을 모두 지웁니다(전체 초기화, 개별 초기화). */
  clearAttempt(sid: string, attempt: number): Promise<void>;
};

/** 개발 서버와 검사용입니다. 서버를 다시 켜면 비워집니다. */
export function createMemoryLogStore(): LogStore & {keys(): string[]} {
  const hashes = new Map<string, Record<string, string>>();
  const lists = new Map<string, string[]>();
  const texts = new Map<string, string>();
  return {
    async saveAnswers(sid, attempt, fields) {
      const key = LOG_KEYS.answers(sid, attempt);
      hashes.set(key, {...hashes.get(key), ...fields});
    },
    async readAnswers(sid, attempt) {
      return {...hashes.get(LOG_KEYS.answers(sid, attempt))};
    },
    async pushEvents(sid, attempt, lines) {
      const key = LOG_KEYS.events(sid, attempt);
      const list = lists.get(key) ?? [];
      list.push(...lines);
      lists.set(key, list);
      return list.length;
    },
    async readEvents(sid, attempt) {
      return [...(lists.get(LOG_KEYS.events(sid, attempt)) ?? [])];
    },
    async saveSnapshot(sid, attempt, json) {
      texts.set(LOG_KEYS.snapshot(sid, attempt), json);
    },
    async readSnapshot(sid, attempt) {
      return texts.get(LOG_KEYS.snapshot(sid, attempt)) ?? null;
    },
    async clearAttempt(sid, attempt) {
      hashes.delete(LOG_KEYS.answers(sid, attempt));
      lists.delete(LOG_KEYS.events(sid, attempt));
      texts.delete(LOG_KEYS.snapshot(sid, attempt));
    },
    keys() {
      return [...hashes.keys(), ...lists.keys(), ...texts.keys()];
    },
  };
}

/**
 * Upstash HGETALL 결과를 {필드: 글}로 바꿉니다.
 * automaticDeserialization: false로 만든 클라이언트는 명령별 변환까지 꺼서 HGETALL이 [필드, 값, 필드, 값, …] 배열 그대로 옵니다
 * (@upstash/redis 1.41의 Command 생성자). 예전에는 이 배열을 객체로 여겨 _completed_at과 문항 답을 하나도 읽지 못했고,
 * 진행자 현황이 '제출 완료' 대신 '예약 완료 · 0/20'으로, 응답 CSV와 미리보기가 빈 채로 나왔습니다(2026-12-16 고침).
 * 자동 변환을 켜면 "5"가 숫자 5로 바뀌므로 끄는 쪽을 그대로 두고 여기서 글로 맞춥니다.
 */
export function hashFields(raw: unknown): Record<string, string> {
  const text = (value: unknown) => (typeof value === 'string' ? value : value === null || value === undefined ? '' : typeof value === 'object' ? JSON.stringify(value) : String(value));
  const out: Record<string, string> = {};
  if (Array.isArray(raw)) {
    for (let i = 0; i + 1 < raw.length; i += 2) out[text(raw[i])] = text(raw[i + 1]);
    return out;
  }
  if (raw && typeof raw === 'object') for (const [key, value] of Object.entries(raw)) out[key] = text(value);
  return out;
}

/**
 * 이 시도의 설문을 끝까지 냈는지 봅니다. 완료 요청(complete: true)만 쓰는 _completed_at 하나로 판단합니다.
 * 사후 설문을 2쪽으로 나눈 뒤로는 쪽을 넘길 때(이전 포함) 고른 답이 모두 중간 저장되므로,
 * '20문항이 다 있음'이나 phase 'done'을 완료로 보면 내지 않은 응답이 '제출 완료'로 잡힙니다. CSV·분석도 _completed_at만 봅니다.
 */
export function isCompleted(answers: Record<string, string>): boolean {
  return Boolean(answers._completed_at);
}

/** Vercel 서버 함수용입니다(Upstash Redis, KV_REST_API_URL·KV_REST_API_TOKEN). */
export function createRedisLogStore(): LogStore {
  const redis = Redis.fromEnv({automaticDeserialization: false});
  return {
    async saveAnswers(sid, attempt, fields) {
      if (Object.keys(fields).length === 0) return;
      const key = LOG_KEYS.answers(sid, attempt);
      await redis.hset(key, fields);
      await redis.expire(key, SESSION_TTL_SECONDS);
    },
    async readAnswers(sid, attempt) {
      return hashFields(await redis.hgetall(LOG_KEYS.answers(sid, attempt)));
    },
    async pushEvents(sid, attempt, lines) {
      if (lines.length === 0) return 0;
      const key = LOG_KEYS.events(sid, attempt);
      const length = Number(await redis.rpush(key, ...lines));
      await redis.expire(key, SESSION_TTL_SECONDS);
      return length;
    },
    async readEvents(sid, attempt) {
      return ((await redis.lrange(LOG_KEYS.events(sid, attempt), 0, -1)) as string[]) ?? [];
    },
    async saveSnapshot(sid, attempt, json) {
      await redis.set(LOG_KEYS.snapshot(sid, attempt), json, {ex: SESSION_TTL_SECONDS});
    },
    async readSnapshot(sid, attempt) {
      return (await redis.get<string>(LOG_KEYS.snapshot(sid, attempt))) ?? null;
    },
    async clearAttempt(sid, attempt) {
      await redis.del(LOG_KEYS.answers(sid, attempt), LOG_KEYS.events(sid, attempt), LOG_KEYS.snapshot(sid, attempt));
    },
  };
}

/* ---------- 받기 ---------- */

const eventName = z.string().regex(/^[a-z][a-z0-9_]{1,47}$/);
const logValue = z.union([z.string().max(200), z.number().finite(), z.boolean(), z.null(), z.array(z.string().max(100)).max(30)]);
const clientEvent = z.object({
  ts: z.number().finite(),
  type: eventName,
  payload: z.record(z.string().max(40), logValue).optional(),
});
export const logRequestSchema = z.object({
  sid: sidSchema,
  attempt: z.number().int().min(1).max(1000),
  /** 화면이 보낸 시각(화면 시계). 서버 시계와의 차이를 고칩니다. */
  sentAt: z.number().finite().optional(),
  events: z.array(clientEvent).max(50).optional(),
  answers: z.record(z.string().max(20), z.string().max(1000)).optional(),
  /** 설문 진행 위치(쪽 id 등). 새로 고침이나 다른 브라우저에서 이어 가기에 씁니다. */
  progress: z.string().max(300).optional(),
  /** 마지막 화면(END)에 왔을 때 true입니다. */
  complete: z.boolean().optional(),
});

/** 한 응답자가 1분에 /api/log를 이만큼까지 부를 수 있습니다. */
export const LOG_CALLS_PER_MINUTE = 240;

async function readRoom(backend: SessionBackend, sid: string): Promise<Room | null> {
  const raw = await backend.room(sid).read();
  return raw ? (JSON.parse(raw) as Room) : null;
}

/** POST /api/log: 설문 답과 화면 기록을 저장합니다. */
export async function postLog(
  backend: SessionBackend,
  store: LogStore,
  input: unknown,
  now: () => number = Date.now,
): Promise<ServiceResponse> {
  const parsed = logRequestSchema.safeParse(input);
  if (!parsed.success) return {status: 400, body: {error: '기록 형식이 맞지 않아요.', issues: parsed.error.issues.slice(0, 5).map((i) => i.path.join('.'))}};
  const {sid, attempt, sentAt, events = [], answers = {}, progress, complete} = parsed.data;
  const room = await readRoom(backend, sid);
  if (!room?.session) return {status: 404, body: {error: '응답자를 찾지 못했어요.'}};
  if (room.session.attempt !== attempt) return {status: 409, body: {error: '진행자가 처음부터 다시 시작했어요.', attempt: room.session.attempt}};
  if (!(await backend.hit(`log:${sid}`, LOG_CALLS_PER_MINUTE))) return {status: 429, body: {error: '잠시 뒤 다시 보내 주세요.'}};

  const bad = Object.entries(answers).filter(([id, value]) => {
    const item = ITEM_BY_ID.get(id);
    return !item || !isValidAnswer(item, value);
  });
  if (bad.length) return {status: 400, body: {error: '답 형식이 맞지 않아요.', items: bad.map(([id]) => id)}};

  const t = now();
  // 화면 시계와 서버 시계의 차이를 고칩니다. 보낸 시각이 없으면 받은 시각 그대로입니다.
  const offset = sentAt === undefined ? 0 : t - sentAt;
  const floor = room.session.startedAt - 60_000;
  const lines = events.map((event) => {
    const ts = Math.round(Math.min(t + 1000, Math.max(floor, event.ts + offset)));
    return JSON.stringify({ts, type: event.type, payload: event.payload ?? {}});
  });

  const fields: Record<string, string> = {...answers};
  if (progress !== undefined) fields._progress = progress;
  const saved = await store.readAnswers(sid, attempt);
  const present = ({id}: {id: string}) => id in answers || id in saved;
  const current = studyItems.some(present);
  const legacy = legacyItems.some(present);
  if (current && legacy) return {status: 400, body: {error: '서로 다른 설문 버전이에요.'}};
  // 완료 응답을 재전송하거나 늦은 중간 저장이 도착해도 최초 제출을 유지한다.
  if (current && saved._completed_at && (progress !== undefined || complete || Object.keys(answers).length)) {
    return {status: 200, body: {ok: true, completed: true}};
  }
  // 답이 하나도 없는 완료 요청은 거절합니다. 전에는 0문항이 제출 완료로 잡혔습니다(2026-12-16 검수).
  const answeredAny = [...Object.keys(answers), ...Object.keys(saved)].some((key) => !key.startsWith('_'));
  if (complete && !answeredAny) return {status: 400, body: {error: '아직 답하지 않은 문항이 있어요.', items: studyItems.map(({id}) => id)}};
  if (complete && (current || legacy)) {
    const missing = (legacy ? legacyItems : studyItems).filter(({id}) => !(answers[id] ?? saved[id])?.trim());
    if (missing.length) return {status: 400, body: {error: '아직 답하지 않은 문항이 있어요.', items: missing.map(({id}) => id)}};
  }
  if (complete && !saved._completed_at) fields._completed_at = new Date(t).toISOString();
  await store.saveAnswers(sid, attempt, fields);
  const count = lines.length ? await store.pushEvents(sid, attempt, lines) : 0;
  if (count > MAX_EVENTS_PER_ATTEMPT) return {status: 413, body: {error: '기록이 너무 많아요.'}};
  if (complete) await store.saveSnapshot(sid, attempt, JSON.stringify(room.log ?? []));
  return {status: 200, body: {ok: true, answers: Object.keys(answers).length, events: lines.length}};
}

/** GET /api/log?sid= (응답자): 지금 시도에서 저장한 답과 진행 위치입니다. 다른 브라우저에서 이어 갈 때 씁니다. */
export async function getOwnProgress(backend: SessionBackend, store: LogStore, sid: string | null): Promise<ServiceResponse> {
  const parsed = sidSchema.safeParse(sid);
  if (!parsed.success) return {status: 400, body: {error: '세션 형식이 맞지 않아요.'}};
  const room = await readRoom(backend, parsed.data);
  if (!room?.session) return {status: 404, body: {error: '응답자를 찾지 못했어요.'}};
  const all = await store.readAnswers(parsed.data, room.session.attempt);
  const answers = Object.fromEntries(Object.entries(all).filter(([key]) => !key.startsWith('_')));
  return {status: 200, body: {attempt: room.session.attempt, answers, progress: all._progress ?? null, completed: isCompleted(all)}};
}

/* ---------- 기록을 분석 모양으로 ---------- */

export type MergedEvent = {ts: number; type: string; payload: Record<string, unknown>; src: 'server' | 'client' | 'derived'};

const FRIEND_EVENTS = new Set(['friend_cond_arrived', 'friend_change_request_shown', 'friend_vote', 'vote_result', 'booking_approved', 'llm_ok', 'llm_timeout', 'llm_error', 'fallback_used', 'session_start']);

function splitList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(String);
  return typeof value === 'string' && value ? value.split(',') : [];
}

/** 단계 정의입니다. LOG-SPEC.md §3과 같습니다. */
export const STAGES = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'] as const;
export type StageId = (typeof STAGES)[number];
/** 단계 끝에 묻는 SEQ 문항입니다. T4는 따로 묻지 않고 SEQ4가 T4~T5를 함께 묻습니다. */
export const STAGE_SEQ: Record<StageId, string | null> = {T1: 'SEQ1', T2: 'SEQ2', T3: 'SEQ3', T4: null, T5: 'SEQ4', T6: 'SEQ5'};

export type StageRow = {
  stage: StageId;
  start: number | null;
  end: number | null;
  ms: number | null;
  /** T2: 서연 조건이 오기 직전 아무것도 하지 않고 기다린 시간 */
  waitMs: number | null;
  activeMs: number | null;
  transitions: number | null;
  backs: number | null;
  startEvent: string | null;
  endEvent: string | null;
};

const isSeoyeonArrival = (e: MergedEvent) => e.type === 'friend_cond_arrived' && e.payload.friend === 'seoyeon';

/** 단계마다 시작·끝 시각과 그 사이 화면 전환을 셉니다. 기록은 시간순이어야 합니다. */
export function computeStages(events: MergedEvent[]): StageRow[] {
  const first = (test: (e: MergedEvent) => boolean, after = -Infinity) => events.find((e) => e.ts >= after && test(e));
  const of = (...types: string[]) => (e: MergedEvent) => types.includes(e.type);
  const bounds: Record<StageId, [MergedEvent | undefined, MergedEvent | undefined]> = {} as never;

  const t1s = first(of('demo_start', 'onboarding_step'));
  bounds.T1 = [t1s, t1s && first(of('conditions_set'), t1s.ts)];
  const t2s = first(of('meeting_created')) ?? bounds.T1[1];
  bounds.T2 = [t2s, t2s && first(isSeoyeonArrival, t2s.ts)];
  const t3s = first(of('region_shown'));
  bounds.T3 = [t3s, t3s && first(of('region_chosen'), t3s.ts)];
  const t4s = bounds.T3[1] && first(of('candidates_shown'), bounds.T3[1].ts);
  bounds.T4 = [t4s, t4s && first(of('vote_started'), t4s.ts)];
  const t5s = first(of('vote_started'));
  bounds.T5 = [t5s, t5s && first(of('final_place'), t5s.ts)];
  const t6s = first(of('booking_start'));
  bounds.T6 = [t6s, t6s && first(of('booking_agree'), t6s.ts)];

  return STAGES.map((stage) => {
    const [start, end] = bounds[stage];
    if (!start || !end) {
      return {stage, start: start?.ts ?? null, end: null, ms: null, waitMs: null, activeMs: null, transitions: null, backs: null, startEvent: start?.type ?? null, endEvent: null};
    }
    const inside = events.filter((e) => e.ts >= start.ts && e.ts <= end.ts);
    const screens = inside.filter((e) => e.type === 'screen_enter' && e.src === 'client');
    const ms = end.ts - start.ts;
    let waitMs: number | null = null;
    if (stage === 'T2') {
      // 서연 조건 도착 직전, 응답자가 마지막으로 무언가 한 때부터 도착까지.
      // 도착과 같은 시각의 기록(도착 때문에 서버가 다시 낸 후보 등)은 응답자가 한 일이 아니라서 뺍니다.
      const lastAction = [...inside].reverse().find((e) => e.ts < end.ts && !FRIEND_EVENTS.has(e.type) && e.src !== 'derived');
      waitMs = end.ts - (lastAction?.ts ?? start.ts);
    }
    return {
      stage,
      start: start.ts,
      end: end.ts,
      ms,
      waitMs,
      activeMs: waitMs === null ? ms : ms - waitMs,
      transitions: screens.length,
      backs: screens.filter((e) => e.payload.back === true).length,
      startEvent: start.type,
      endEvent: end.type,
    };
  });
}

/**
 * 서버 기록(room.log)과 화면 기록을 합치고, analysis.py가 읽는 이름·모양을 덧붙입니다.
 * 원래 값은 그대로 두고 칸을 더하거나, src: 'derived' 줄을 더합니다.
 */
export function mergeEvents(serverLog: LogEvent[], clientLines: string[], room: Room, sid: string, attemptId: string): MergedEvent[] {
  const merged: MergedEvent[] = [
    ...serverLog.map((e) => ({ts: e.ts, type: e.type, payload: {...(e.payload ?? {})}, src: 'server' as const})),
    ...clientLines.flatMap((line) => {
      try {
        const e = JSON.parse(line) as {ts: number; type: string; payload?: Record<string, unknown>};
        return [{ts: e.ts, type: e.type, payload: {...(e.payload ?? {})}, src: 'client' as const}];
      } catch {
        return [];
      }
    }),
  ].sort((a, b) => a.ts - b.ts);

  const out: MergedEvent[] = [];
  const derive = (ts: number, type: string, payload: Record<string, unknown>) => out.push({ts, type, payload: {...payload, derived: true}, src: 'derived'});
  const matchOf = new Map<string, number | null>();
  const cell = room.session?.cell;
  for (const e of merged) {
    const p = e.payload;
    out.push(e);
    switch (e.type) {
      case 'session_start':
        if (cell) {
          Object.assign(p, {
            cell_cb: cell.cb,
            cell_index: cell.index,
            cb: analysisCb(cell),
            vote: analysisVote(cell.vote),
            vote_c1: cell.vote,
            rg_first: cell.rgFirst,
            fl_left: cell.flLeft,
            ev_first: cell.evFirst,
            cn_first: cell.cnFirst,
          });
        }
        p.kano_order = kanoOrder(sid);
        p.attempt_id = attemptId;
        break;
      case 'services_saved': {
        const on = new Set(splitList(p.services));
        for (const [key, label] of Object.entries(SERVICE_LABELS)) derive(e.ts, 'service_toggle', {service: label, on: on.has(key), via: 'services_saved'});
        derive(e.ts, 'services_connected', {services: [...on].map((key) => SERVICE_LABELS[key] ?? key), count: on.size});
        break;
      }
      case 'conditions_set': {
        const hidden = new Set(splitList(p.hidden));
        p.visible = Object.entries(CONDITION_LABELS).filter(([key]) => !hidden.has(key)).map(([, label]) => label);
        break;
      }
      case 'condition_visibility_change':
        if (typeof p.item === 'string' && CONDITION_LABELS[p.item]) {
          p.item_key = p.item;
          p.item = CONDITION_LABELS[p.item];
        }
        break;
      case 'candidates_shown': {
        const places = splitList(p.places);
        const matches = splitList(p.match);
        p.candidates = places.map((id, i) => {
          const value = matches[i] === undefined || matches[i] === '' ? null : Number(matches[i]);
          matchOf.set(id, value);
          return {id, match: value};
        });
        break;
      }
      case 'vote_cast':
        p.voter = 'me';
        p.place = splitList(p.places)[0] ?? null;
        break;
      case 'friend_vote':
        p.voter = p.friend;
        break;
      case 'final_place':
        if (typeof p.place === 'string' && p.match === undefined) p.match = matchOf.get(p.place) ?? null;
        break;
      case 'friend_cond_arrived':
        if (isSeoyeonArrival(e)) derive(e.ts, 'friends_ready', {friends: ['minji', 'seoyeon']});
        break;
      case 'region_chosen':
        derive(e.ts, 'region_confirmed', {hub: p.hub ?? null});
        break;
      case 'booking_agree':
        derive(e.ts, 'reservation_submitted', {});
        break;
    }
  }
  for (const row of computeStages(out)) {
    if (row.start !== null) derive(row.start, 'stage_start', {stage: row.stage});
    if (row.end !== null) derive(row.end, 'stage_end', {stage: row.stage, ms: row.ms, wait_ms: row.waitMs, transitions: row.transitions, backs: row.backs});
  }
  return out.sort((a, b) => a.ts - b.ts);
}

/* ---------- 내보내기 ---------- */

const BOM = '﻿';

function cell(value: unknown, guard = false): string {
  let text = value === null || value === undefined ? '' : String(value);
  // 자유 입력은 표 프로그램이 수식으로 읽지 않게 앞에 따옴표를 붙입니다.
  if (guard && /^[\s﻿]*[=+@\-＝＋＠－]/u.test(text)) text = "'" + text;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

function csv(rows: unknown[][], guardColumns: ReadonlySet<number> = new Set()): string {
  return BOM + rows.map((row) => row.map((value, i) => cell(value, guardColumns.has(i))).join(',')).join('\r\n') + '\r\n';
}

export const ridLabel = (rid: number) => `R${String(rid).padStart(3, '0')}`;

const resetSchema = z.union([
  z.object({scope: z.literal('one'), rid: z.string().regex(/^R[0-9]{3,}$/), attempt: z.number().int().positive()}).strict(),
  z.object({scope: z.literal('all')}).strict(),
]);

export async function resetParticipants(
  backend: SessionBackend, store: LogStore, input: unknown, password: string | null | undefined, auth: AdminAuth,
): Promise<ServiceResponse> {
  const denied = checkAdmin(auth, password);
  if (denied) return denied;
  const parsed = resetSchema.safeParse(input);
  if (!parsed.success) return {status: 400, body: {error: '초기화 대상을 확인해 주세요.'}};
  const target = parsed.data;
  const metas = (await backend.listMeta()).filter(meta => target.scope === 'all' || ridLabel(meta.rid) === target.rid);
  let reset = 0;
  let failed = 0;
  let cleared = 0;
  for (let i = 0; i < metas.length; i += 10) {
    const results = await Promise.allSettled(metas.slice(i, i + 10).map(async ({sid}) => {
      const sessionStore = backend.room(sid);
      const raw = await sessionStore.read();
      if (!raw) return;
      const room = JSON.parse(raw) as Room;
      if (!room.session || (target.scope === 'one' && room.session.attempt !== target.attempt)) return;
      if (target.scope === 'all') {
        // 전체 초기화는 설문 결과도 지웁니다(2026-12-16 팀 요청). 예전 시도까지 모두 지우므로 CSV와 미리보기에 남지 않습니다.
        // 이미 초기화를 기다리는 방도 지난 기록은 지웁니다. 화면을 먼저 되돌린 뒤 지워야, 그사이 들어온 답이 남지 않습니다.
        const waiting = room.session.awaitingRestart;
        if (!waiting) {
          const next = applyAction(room, {sid, user: 'admin', action: {type: 'reset'}});
          if (next.session) next.session.awaitingRestart = true;
          if (!(await sessionStore.writeIfUnchanged(raw, JSON.stringify(next)))) return false;
        }
        for (let attempt = 1; attempt <= room.session.attempt; attempt += 1) await store.clearAttempt(sid, attempt);
        cleared++;
        return waiting ? undefined : true;
      }
      // 개별 초기화도 그 참여자의 설문 결과를 지웁니다(2026-12-16 팀 요청). 예전 시도까지 모두 지우고, 다른 참여자는 건드리지 않습니다.
      // 화면을 먼저 새 시도로 넘긴 뒤 지워야, 그사이 들어온 답이 지난 시도에 남지 않습니다(서버는 지난 시도의 답을 받지 않습니다).
      const next = applyAction(room, {sid, user: 'admin', action: {type: 'reset'}});
      if (!(await sessionStore.writeIfUnchanged(raw, JSON.stringify(next)))) return false;
      for (let attempt = 1; attempt <= room.session.attempt; attempt += 1) await store.clearAttempt(sid, attempt);
      cleared++;
      return true;
    }));
    for (const result of results) {
      if (result.status === 'rejected' || result.value === false) failed++;
      else if (result.value) reset++;
    }
  }
  if (target.scope === 'one' && !reset) return {status: 409, body: {error: '진행 상태가 바뀌었거나 초기화하지 못했어요. 현황을 다시 확인해 주세요.'}};
  return {status: 200, body: {reset, failed, cleared}};
}

const deleteSchema = z.object({rid: z.string().regex(/^R[0-9]{3,}$/)}).strict();

/**
 * 참여자 한 명을 아예 지웁니다(2026-12-16 재원 님 요청, 초기화 옆 '삭제').
 * 모든 시도의 설문 답·화면 기록·서버 기록을 지운 뒤 방과 요약, 참여 현황 목록 자리까지 지웁니다.
 * 지운 참여자는 현황·미리보기·CSV에 남지 않고, 같은 주소로 들어오면 처음 주소로 다시 들어오라는 안내를 봅니다.
 */
export async function deleteParticipant(
  backend: SessionBackend, store: LogStore, input: unknown, password: string | null | undefined, auth: AdminAuth,
): Promise<ServiceResponse> {
  const denied = checkAdmin(auth, password);
  if (denied) return denied;
  const parsed = deleteSchema.safeParse(input);
  if (!parsed.success) return {status: 400, body: {error: '삭제할 참여자를 확인해 주세요.'}};
  const metas = (await backend.listMeta()).filter(meta => ridLabel(meta.rid) === parsed.data.rid);
  if (!metas.length) return {status: 404, body: {error: '이미 지워졌거나 찾을 수 없는 참여자예요. 현황을 다시 확인해 주세요.'}};
  for (const {sid} of metas) {
    const raw = await backend.room(sid).read();
    const last = raw ? ((JSON.parse(raw) as Room).session?.attempt ?? 1) : 1;
    for (let attempt = 1; attempt <= last; attempt += 1) await store.clearAttempt(sid, attempt);
    await backend.remove(sid);
  }
  return {status: 200, body: {deleted: metas.length}};
}

type Attempt = {meta: SessionMeta; room: Room; attempt: number; answers: Record<string, string>; events: MergedEvent[]; rid: string; attemptId: string};

async function collect(backend: SessionBackend, store: LogStore, only?: string): Promise<Attempt[]> {
  const metas = (await backend.listMeta(1000)).filter((meta) => !only || meta.sid === only).sort((a, b) => a.rid - b.rid);
  const out: Attempt[] = [];
  for (const meta of metas) {
    const room = await readRoom(backend, meta.sid);
    if (!room?.session) continue;
    for (let attempt = 1; attempt <= room.session.attempt; attempt += 1) {
      const [answers, lines, snapshot] = await Promise.all([
        store.readAnswers(meta.sid, attempt),
        store.readEvents(meta.sid, attempt),
        store.readSnapshot(meta.sid, attempt),
      ]);
      const serverLog: LogEvent[] = attempt === room.session.attempt ? (room.log ?? []) : snapshot ? (JSON.parse(snapshot) as LogEvent[]) : [];
      if (Object.keys(answers).length === 0 && lines.length === 0 && attempt !== room.session.attempt) continue;
      const rid = ridLabel(meta.rid);
      const attemptId = `${rid}-${attempt}`;
      out.push({meta, room, attempt, answers, events: mergeEvents(serverLog, lines, room, meta.sid, attemptId), rid, attemptId});
    }
  }
  return out;
}

type ResponseRow = Pick<Attempt, 'rid' | 'attemptId' | 'answers'> & {override: boolean};

// 응답 미리보기와 CSV는 같은 범위를 사용하고 행동 로그는 읽지 않는다.
async function responseRows(backend: SessionBackend, store: LogStore, only?: string) {
  const metas = (await backend.listMeta()).filter(meta => !only || meta.sid === only).sort((a, b) => b.rid - a.rid);
  const rows: ResponseRow[] = [];
  for (let i = 0; i < metas.length; i += 10) {
    const batch = await Promise.all(metas.slice(i, i + 10).map(async meta => {
      const room = await readRoom(backend, meta.sid);
      const rid = ridLabel(meta.rid);
      const attempts: ResponseRow[] = [];
      for (let n = room?.session?.attempt ?? 0; n > 0; n--) {
        const answers = await store.readAnswers(meta.sid, n);
        if (ANSWER_COLUMNS.some(id => id !== 'S3' && answers[id])) attempts.push({rid, attemptId: `${rid}-${n}`, answers, override: !!meta.override});
      }
      return attempts;
    }));
    rows.push(...batch.flat());
  }
  return rows;
}

export function responsesCsv(attempts: ResponseRow[]): string {
  const extra = ['override', 'progress'];
  const header = ['rid', 'attempt_id', 'completed_at', ...ANSWER_COLUMNS, ...extra];
  const openColumns = new Set(ANSWER_COLUMNS.map((id, i) => (ITEM_BY_ID.get(id)?.type === 'open' ? i + 3 : -1)).filter((i) => i >= 0));
  const rows = attempts.map((a) => [a.rid, a.attemptId, a.answers._completed_at ?? '', ...ANSWER_COLUMNS.map((id) => a.answers[id] ?? ''), a.override ? 1 : 0, a.answers._progress ?? '']);
  return csv([header, ...rows], openColumns);
}

export function eventsCsv(attempts: Attempt[]): string {
  const rows = attempts.flatMap((a) => a.events.map((e) => [a.rid, a.attemptId, e.ts, e.type, JSON.stringify(e.payload), e.src]));
  return csv([['rid', 'attempt_id', 'ts', 'type', 'payload', 'src'], ...rows]);
}

export function stagesCsv(attempts: Attempt[]): string {
  const header = ['rid', 'attempt_id', 'stage', 'start_ts', 'end_ts', 'ms', 'wait_ms', 'active_ms', 'transitions', 'backs', 'start_event', 'end_event', 'seq_item', 'seq_value'];
  const rows = attempts.flatMap((a) =>
    computeStages(a.events).map((s) => {
      const seq = ITEM_BY_ID.has(STAGE_SEQ[s.stage] ?? '') ? STAGE_SEQ[s.stage] : null; // 짧은 판은 SEQ가 없어 빈칸
      return [a.rid, a.attemptId, s.stage, s.start, s.end, s.ms, s.waitMs, s.activeMs, s.transitions, s.backs, s.startEvent, s.endEvent, seq ?? '', seq ? (a.answers[seq] ?? '') : ''];
    }),
  );
  return csv([header, ...rows]);
}

/** analysis.py --codebook 에 넣는 2판 코드북입니다(1판 CODEBOOK.csv와 같은 열). */
export function codebookCsv(): string {
  const header = ['id', 'block', 'type', 'core', 'role', 'scope', 'src', 'ko', 'en', 'adapted', 'options', 'short', 'note'];
  const rows = ITEMS.map((item) => [item.id, item.block, item.type, '', item.role ?? '', '', '', item.ko, '', '', (item.options ?? []).join(' | '), item.short ?? '', '']);
  return csv([header, ...rows]);
}

export type ExportKind = 'responses' | 'events' | 'stages' | 'codebook' | 'key';
export const EXPORT_KINDS: ExportKind[] = ['responses', 'events', 'stages', 'codebook', 'key'];

export type ExportResult = {status: number; body: string; contentType: string; filename?: string};

/** GET /api/log?export=... (진행자) */
export async function exportLog(
  backend: SessionBackend,
  store: LogStore,
  query: {kind: string | null; sid?: string | null; password: string | null},
  auth: AdminAuth,
): Promise<ExportResult> {
  const denied = checkAdmin(auth, query.password);
  if (denied) return {status: denied.status, body: JSON.stringify(denied.body), contentType: 'application/json; charset=utf-8'};
  if (query.kind === 'summary') {
    // 최근 참여자의 현재 시도만 집계한다. 세션 주소와 원본 답변은 전달하지 않는다.
    const metas = await backend.listMeta();
    const rows = [];
    for (let i = 0; i < metas.length && rows.length < 100; i += 10) {
      const batch = await Promise.all(metas.slice(i, i + 10).map(async meta => {
        const room = await readRoom(backend, meta.sid);
        if (!room?.session || room.session.awaitingRestart) return null;
        const {attempt} = room.session;
        const answers = await store.readAnswers(meta.sid, attempt);
        const count = [...studyItems, ...legacyItems].filter(item => answers[item.id]).length;
        const completed = isCompleted(answers);
        const stage = completed ? '제출 완료' : count > 15 ? '사후 설문' :
          room.reservation?.status === 'confirmed' ? '예약 완료' : room.finalPlace ? '장소 확정' :
          room.voting !== 'none' ? '투표' : room.meeting ? '조건·장소 조율' : '시작 안내';
        return {rid: ridLabel(meta.rid), attempt, device: room.session.device, startedAt: room.session.startedAt, count, stage, completed};
      }));
      rows.push(...batch.filter(Boolean).slice(0, 100 - rows.length));
    }
    return {status: 200, contentType: 'application/json; charset=utf-8', body: JSON.stringify({rows})};
  }
  const only = query.sid && sidSchema.safeParse(query.sid).success ? query.sid : undefined;
  if (query.kind === 'preview' || query.kind === 'responses') {
    const attempts = await responseRows(backend, store, only);
    if (query.kind === 'responses') return {status: 200, body: responsesCsv(attempts), contentType: 'text/csv; charset=utf-8', filename: 'place-agent-responses.csv'};
    const rows = attempts.map(({attemptId, answers}) => ({
      attemptId, completed: isCompleted(answers),
      answers: Object.fromEntries(ANSWER_COLUMNS.filter(id => answers[id]).map(id => [id, answers[id]])),
    }));
    return {status: 200, contentType: 'application/json; charset=utf-8', body: JSON.stringify({rows})};
  }
  const kind = query.kind as ExportKind;
  if (!EXPORT_KINDS.includes(kind)) return {status: 400, body: JSON.stringify({error: '내보낼 종류를 고르세요.', kinds: EXPORT_KINDS}), contentType: 'application/json; charset=utf-8'};
  if (kind === 'codebook') return {status: 200, body: codebookCsv(), contentType: 'text/csv; charset=utf-8', filename: 'CODEBOOK-V2.csv'};
  if (kind === 'key') return {status: 200, body: JSON.stringify({N1: ANSWER_KEYS.N1, N4: ANSWER_KEYS.N4}, null, 2), contentType: 'application/json; charset=utf-8', filename: 'key.json'};
  const attempts = await collect(backend, store, only);
  const body = kind === 'events' ? eventsCsv(attempts) : stagesCsv(attempts);
  return {status: 200, body, contentType: 'text/csv; charset=utf-8', filename: `place-agent-${kind}.csv`};
}
