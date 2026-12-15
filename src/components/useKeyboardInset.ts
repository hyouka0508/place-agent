import {useEffect, useState} from 'react';

/**
 * 휴대폰 화면 키보드가 가린 화면 아래쪽 높이(px)입니다. 키보드가 없으면 0입니다.
 *
 * iOS Safari와 Android Chrome은 키보드가 떠도 앱 틀(position: fixed, inset: 0)의 크기를 줄이지 않아서,
 * 설문의 '다음' 버튼처럼 아래에 붙은 버튼이 키보드 뒤로 숨습니다(2026-12-16 검수).
 * 보이는 영역(visualViewport)의 아래 끝과 창의 아래 끝 차이를 재서, 그만큼 버튼을 올리는 데 씁니다.
 * 주소창이 줄었다 늘었다 하는 정도(80px 미만)는 키보드로 보지 않습니다.
 */
const MIN_KEYBOARD = 80;

function measure(): number {
  const viewport = window.visualViewport;
  if (!viewport) return 0;
  const covered = Math.round(window.innerHeight - viewport.height - viewport.offsetTop);
  return covered >= MIN_KEYBOARD ? covered : 0;
}

export function useKeyboardInset(): number {
  const [inset, setInset] = useState(0);
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () => setInset(measure());
    update();
    viewport.addEventListener('resize', update);
    viewport.addEventListener('scroll', update);
    return () => {
      viewport.removeEventListener('resize', update);
      viewport.removeEventListener('scroll', update);
    };
  }, []);
  // 키보드가 뜨면 입력 중인 칸이 보이도록 가장 가까운 넘기는 영역 안에서만 맞춥니다.
  useEffect(() => {
    if (!inset) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && active.closest('[data-pa-keyboard-scroll]')) {
      active.scrollIntoView({block: 'nearest'});
    }
  }, [inset]);
  return inset;
}
