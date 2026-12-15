/**
 * 설문 진행 위치와 답을 이 브라우저와 서버에 남깁니다.
 * 새로 고침하면 이 브라우저의 값을, 다른 브라우저에서 같은 링크(?s=)를 열면 서버 값을 씁니다.
 */
import {sequence, type Section} from './study';
import {isHubId, type HubId} from '../shared/v2/travel';
import {currentSid} from '../state/room';

export type Phase = 'pre' | 'demo' | 'post' | 'nav' | 'final' | 'done' | 'ended';

export type Progress = {
  version: 3 | 4;
  phase: Phase;
  active?: Section;
  region?: HubId;
  /** 지금 단계(pre/post/final) 안의 쪽 번호입니다. */
  page: number;
  /** 답한 SEQ 문항입니다. */
  seqDone: string[];
  /** 찾기 질문 몇 번째인지(0~2)입니다. */
  nav: number;
  answers: Record<string, string>;
  /** 시연 중 본 것(제안 카드, 찾기 질문 입구를 써 봤는지) */
  seen: Record<string, boolean>;
};

export const START: Progress = {version: 4, phase: 'pre', page: 0, seqDone: [], nav: 0, answers: {}, seen: {}};

const storageKey = (sid: string, attempt: number) => `pa:v2:survey:${sid}:${attempt}`;

export function loadLocal(sid: string, attempt: number): Progress | null {
  try {
    const raw = window.localStorage.getItem(storageKey(sid, attempt));
    return raw ? {...START, version: 3, ...(JSON.parse(raw) as Partial<Progress>)} : null;
  } catch {
    return null;
  }
}

export function saveLocal(sid: string, attempt: number, progress: Progress) {
  try {
    window.localStorage.setItem(storageKey(sid, attempt), JSON.stringify(progress));
  } catch {
    // 저장을 막은 브라우저는 서버 값으로 이어 갑니다.
  }
}

/** 서버에 남길 진행 위치(짧게)입니다. */
export function progressText(progress: Progress): string {
  return JSON.stringify({version: progress.version, phase: progress.phase, page: progress.page, active: progress.active, region: progress.region, seen: Object.keys(progress.seen)}).slice(0, 300);
}

export function fromServer(answers: Record<string, string>, text: string | null): Progress {
  try {
    const p = text ? (JSON.parse(text) as {version?: number; phase?: Phase; active?: Section; region?: HubId; page?: number; seq?: string[]; nav?: number; seen?: string[]}) : {};
    return {
      version: p.version === 3 || Object.keys(answers).some(id => id.startsWith('V3_')) ? 3 : 4,
      phase: p.phase ?? 'pre',
      page: p.page ?? 0,
      active: p.active && sequence.includes(p.active) ? p.active : undefined,
      region: isHubId(p.region) ? p.region : undefined,
      seqDone: p.seq ?? [],
      nav: p.nav ?? 0,
      answers,
      seen: Object.fromEntries((p.seen ?? []).map((key) => [key, true])),
    };
  } catch {
    return {...START, answers};
  }
}

export async function fetchServerProgress(): Promise<{attempt: number; progress: Progress} | null> {
  const sid = currentSid();
  if (!sid) return null;
  try {
    const response = await fetch(`/api/log?sid=${encodeURIComponent(sid)}`, {cache: 'no-store', signal: AbortSignal.timeout(6000)});
    if (!response.ok) return null;
    const body = (await response.json()) as {attempt: number; answers: Record<string, string>; progress: string | null};
    return {attempt: body.attempt, progress: fromServer(body.answers, body.progress)};
  } catch {
    return null;
  }
}

/** 매번 전체 답을 보내므로 다음 페이지에서도 복구됩니다. 최종 제출은 실패 시 재시도합니다. */
export async function sendAnswers(attempt: number, answers: Record<string, string>, progress: Progress, complete = false): Promise<boolean> {
  const sid = currentSid();
  if (!sid) return false;
  const body = JSON.stringify({sid, attempt, sentAt: Date.now(), answers, progress: progressText(progress), complete});
  for (let tryNo = 0; tryNo < (complete ? 3 : 1); tryNo += 1) {
    try {
      const response = await fetch('/api/log', {method: 'POST', headers: {'Content-Type': 'application/json'}, body, keepalive: true, signal: AbortSignal.timeout(8000)});
      const result = await response.json() as {ok?: boolean};
      if (response.ok && result.ok === true) return true;
      if (response.status === 400 || response.status === 409) return false;
    } catch {
      // 다시 보냅니다.
    }
    if (complete && tryNo < 2) await new Promise((resolve) => setTimeout(resolve, 750 * (tryNo + 1)));
  }
  return false;
}
