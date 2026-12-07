/**
 * 새로 온 대화를 하나씩 보여 주는 순서를 정합니다(2026-12-07 팀 요청). 움직임 모양은 chatMotion.tsx에 있습니다.
 *
 * - shownId까지의 말을 그립니다. 다음 말이 점 세 개가 필요한 말(hasTyping)이면 isTyping을 TYPING_MS 동안 켠 뒤 보여 주고,
 *   아니면(내 말, GPT 답) 바로 보여 줍니다.
 * - firstNewId보다 큰 번호의 말이 '새로 온 말'이라 움직입니다. 화면을 처음 열 때 있던 말은 그대로 보입니다.
 * - 방을 되돌리면(roomKey가 바뀌면) 처음부터 다시 셉니다.
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 모두 바로 보여 줍니다.
 */
import {useEffect, useState} from 'react';
import {useReducedMotion} from 'motion/react';

/** 에이전트 말 앞에 점 세 개를 보여 주는 시간(밀리초)입니다. */
export const TYPING_MS = 550;

export type RevealItem = {id: number; hasTyping: boolean};

export function useReveal(items: RevealItem[], roomKey: number) {
  const isReducedMotion = useReducedMotion() ?? false;
  const lastId = items[items.length - 1]?.id ?? 0;
  const [state, setState] = useState({roomKey, shownId: lastId, firstNewId: lastId});

  // 바로 정할 수 있는 것은 그리는 동안 정합니다.
  // - 방을 되돌렸거나 대화가 줄었으면, 지금 있는 말을 모두 그대로 보여 주고 거기서부터 다시 셉니다.
  // - 다음 말이 점 세 개가 필요 없는 말이면(또는 동작 줄이기) 바로 보여 줍니다.
  let current = state;
  if (state.roomKey !== roomKey || lastId < state.shownId) {
    current = {roomKey, shownId: lastId, firstNewId: lastId};
  }
  let next = items.find((item) => item.id > current.shownId);
  while (next && (isReducedMotion || !next.hasTyping)) {
    current = {...current, shownId: next.id};
    next = items.find((item) => item.id > current.shownId);
  }
  if (current !== state) setState(current);

  // 다음 말이 에이전트의 정해진 말이면 점 세 개를 TYPING_MS 동안 보여 준 뒤 보여 줍니다.
  const nextId = next?.id;
  useEffect(() => {
    if (nextId === undefined) return;
    const timer = window.setTimeout(() => setState((prev) => ({...prev, shownId: Math.max(prev.shownId, nextId)})), TYPING_MS);
    return () => window.clearTimeout(timer);
  }, [nextId]);

  return {shownId: current.shownId, firstNewId: current.firstNewId, isTyping: nextId !== undefined};
}
