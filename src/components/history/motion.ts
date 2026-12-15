// 대화 기록 서랍의 움직임 값입니다. 바텀 시트·대화 카드와 같은 0.3초, 같은 곡선(chatMotion의 EASE_OUT)을 씁니다.
// 합칠 때 chatMotion에서 곡선을 내보내면 이 파일은 그 값을 가져다 쓰면 됩니다.
export const HISTORY_EASE = [0.22, 1, 0.36, 1] as const;
export const HISTORY_DURATION = 0.3;
export const TOAST_DURATION = 0.2;
