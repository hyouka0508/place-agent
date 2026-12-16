/**
 * 새로 온 대화를 하나씩 보여 주는 순서를 정합니다(2026-12-07 팀 요청). 움직임 모양은 chatMotion.tsx에 있습니다.
 *
 * - shownId까지의 말을 그립니다. 다음 말이 점 세 개가 필요한 말(hasTyping)이면, 앞의 새 말이 다 나타나기를(holdMs) 기다린 뒤
 *   isTyping을 TYPING_MS 동안 켜고 보여 줍니다. 아니면(내 말, GPT 답) 바로 보여 줍니다.
 * - firstNewId보다 큰 번호의 말이 '새로 온 말'이라 움직입니다. 화면을 처음 열 때 있던 말은 그대로 보입니다.
 *   다만 이 창에서 이미 본 말의 번호(markChatSeen)가 있으면 그 뒤의 말은 새로 온 말로 봅니다.
 *   그래서 온보딩을 마친 직후의 첫 말도 한 글자씩 써지고, 음식점 상세 화면에서 돌아올 때 본 말이 다시 움직이지 않습니다.
 * - 방을 되돌리면(roomKey가 바뀌면) 처음부터 다시 셉니다.
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 모두 바로 보여 줍니다.
 * - isPaused가 true이면(대화 기록 서랍이 덮고 있을 때, chatCover.ts) 새 말을 꺼내지 않고 기다립니다. 닫히면 이어서 보여 줍니다.
 */
import {useEffect, useState} from 'react';
import {useReducedMotion} from 'motion/react';

/** 에이전트 말 앞에서 쉬는 시간(밀리초)입니다. 짧아서 점 세 개는 그리지 않습니다(2026-12-16, 정한 것 18). */
export const TYPING_MS = 55;

/** 한 글자를 쓰는 시간(밀리초)과, 긴 말도 이 시간 안에 다 쓰는 상한입니다. */
const CHAR_MS = 4;
const MAX_TYPE_MS = 115;

/** 에이전트 말을 한 글자씩 다 쓰는 데 걸리는 시간(밀리초)입니다. chatMotion.tsx의 TypedText가 씁니다. */
export function typingMs(text: string): number {
  return Math.min(text.length * CHAR_MS, MAX_TYPE_MS);
}

/** 카드가 스켈레톤으로 보이는 가장 짧은 시간(밀리초)입니다. */
const SKELETON_MIN_MS = 120;

/**
 * 새로 온 말의 카드가 스켈레톤에서 실제 카드로 바뀌는 때(말이 나타난 때부터, 밀리초)입니다.
 * 글이 다 써진 뒤이고, 스켈레톤이 SKELETON_MIN_MS보다 짧게 보이지 않게 합니다. chatMotion.tsx의 CardReveal이 씁니다.
 */
export function cardRevealMs(typeMs: number): number {
  return Math.max(typeMs, SKELETON_MIN_MS);
}

/**
 * hasTyping: 앞에 점 세 개를 보여 줄 말인지(에이전트의 정해진 말).
 * holdMs: 이 말이 다 나타나는 데 걸리는 시간(밀리초). 다음 말은 이 시간이 지난 뒤 점 세 개부터 시작합니다.
 */
export type RevealItem = {id: number; hasTyping: boolean; holdMs: number};

/** 이 창에서 본 마지막 말의 번호입니다. 열쇠는 '사람:방 만든 시각'입니다. 새로 불러오면 비워집니다. */
const seenUpTo = new Map<string, number>();

/** 이 창에서 id번까지의 말을 보았다고 적습니다. 온보딩 화면과 대화 화면이 부릅니다. */
export function markChatSeen(key: string, id: number) {
  seenUpTo.set(key, id);
}

type RevealState = {roomKey: number; shownId: number; firstNewId: number; dotsFor?: number};

export function useReveal(items: RevealItem[], roomKey: number, seenKey: string, isPaused = false) {
  const isReducedMotion = useReducedMotion() ?? false;
  const lastId = items[items.length - 1]?.id ?? 0;
  const [state, setState] = useState<RevealState>(() => {
    const seen = Math.min(seenUpTo.get(seenKey) ?? lastId, lastId);
    return {roomKey, shownId: seen, firstNewId: seen};
  });

  // 바로 정할 수 있는 것은 그리는 동안 정합니다.
  // - 방을 되돌렸거나 대화가 줄었으면, 지금 있는 말을 모두 그대로 보여 주고 거기서부터 다시 셉니다.
  // - 다음 말이 점 세 개가 필요 없는 말이면(내 말, GPT 답, 또는 동작 줄이기) 바로 보여 줍니다.
  let current = state;
  if (state.roomKey !== roomKey || lastId < state.shownId) {
    current = {roomKey, shownId: lastId, firstNewId: lastId};
  }
  let next = items.find((item) => item.id > current.shownId);
  while (next && !isPaused && (isReducedMotion || !next.hasTyping)) {
    current = {...current, shownId: next.id, dotsFor: undefined};
    next = items.find((item) => item.id > current.shownId);
  }
  if (current !== state) setState(current);

  // 다음 말이 에이전트의 정해진 말이면, 앞의 새 말이 다 나타나기를 기다린 뒤 점 세 개를 TYPING_MS 동안 보여 주고 보여 줍니다.
  // 보여 준 말까지를 본 것으로 적어 둡니다.
  const shownId = current.shownId;
  useEffect(() => {
    markChatSeen(seenKey, shownId);
  }, [seenKey, shownId]);

  const nextId = next?.id;
  const isDots = nextId !== undefined && current.dotsFor === nextId;
  const lastShown = items.filter((item) => item.id <= current.shownId).at(-1);
  const waitMs = lastShown && lastShown.id > current.firstNewId ? lastShown.holdMs : 0;
  useEffect(() => {
    if (nextId === undefined || isPaused) return;
    const timer = isDots
      ? window.setTimeout(() => setState((prev) => ({...prev, shownId: Math.max(prev.shownId, nextId), dotsFor: undefined})), TYPING_MS)
      : window.setTimeout(() => setState((prev) => ({...prev, dotsFor: nextId})), waitMs);
    return () => window.clearTimeout(timer);
  }, [nextId, isDots, waitMs, isPaused]);

  return {shownId: current.shownId, firstNewId: current.firstNewId, isTyping: isDots && !isPaused};
}
