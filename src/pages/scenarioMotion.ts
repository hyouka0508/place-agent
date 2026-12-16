/** 시나리오 창이 오른쪽에서 밀고 들어올 때, 카드와 뒤 화면이 함께 쓰는 시간과 곡선입니다(2026-12-16 사용자 요청). */
import type {Transition} from 'motion/react';

/** 뒤 화면이 왼쪽으로 밀려나는 거리. */
export const SCENARIO_PUSH = '-12%';

/** 천천히 출발해 부드럽게 멈춥니다. '동작 줄이기'에서는 투명도만 150ms로 바꿉니다. */
export function scenarioPush(isReduced: boolean | null): {enter: Transition; exit: Transition} {
  if (isReduced) return {enter: {duration: 0.15}, exit: {duration: 0.15}};
  return {
    enter: {duration: 0.6, ease: [0.4, 0, 0.1, 1]},
    exit: {duration: 0.42, ease: [0.4, 0, 0.2, 1]},
  };
}
