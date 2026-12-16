/**
 * 버튼(알약)이 카드로 커지고, 닫으면 다시 버튼으로 줄어드는 움직임입니다(2026-12-17 사용자 요청, 참고 영상은 토스의 질문 카드).
 * 모양만 이어서 바뀌고 글은 따로 나타났다 사라집니다. 그래서 글이 눌리거나 휘지 않습니다.
 * - 커질 때: 버튼 자리의 어두운 알약이 카드 크기로 커지고, 거의 다 커졌을 때 글이 나타납니다.
 * - 줄어들 때: 글이 먼저 사라지고, 알약이 된 뒤 옅어지면서 원래 버튼이 보입니다.
 */
export const MORPH_MS = {in: 560, out: 480} as const;

// 빠르게 출발해 길게 멈춥니다. 튕기지 않습니다. 참고 영상에서 프레임마다 남은 거리가 약 0.7배로 줄던 것과 맞춘 값입니다.
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

type Box = {left: number; top: number; width: number; height: number};

/** card를 button에서 꺼내거나 넣습니다. 끝나면 onDone을 부릅니다. 돌려준 함수는 중간에 멈추고 치웁니다. */
export function playMorph(card: HTMLElement, button: HTMLElement | null, direction: 'in' | 'out', onDone: () => void): () => void {
  const host = card.parentElement;
  const box = card.getBoundingClientRect();
  if (!host || !box.width || !box.height) {
    onDone();
    return () => {};
  }
  const frame = host.getBoundingClientRect();
  const from = (rect: DOMRect): Box => ({left: rect.left - frame.left, top: rect.top - frame.top, width: rect.width, height: rect.height});
  const full = from(box);
  // 버튼이 없는 화면이면 버튼이 늘 있는 오른쪽 위에서 나옵니다.
  const spot = button?.getBoundingClientRect();
  const pill: Box = spot?.width ? from(spot) : {left: frame.width - 92, top: 12, width: 76, height: 44};

  const look = getComputedStyle(card);
  const radius = look.borderRadius;
  const shape = (b: Box, round: string, shadow: string) => ({left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px`, borderRadius: round, boxShadow: shadow});
  const clip = (b: Box, round: string) => ({
    clipPath: `inset(${b.top - full.top}px ${full.left + full.width - b.left - b.width}px ${full.top + full.height - b.top - b.height}px ${b.left - full.left}px round ${round})`,
  });
  const closed = `${pill.height / 2}px`;
  const order = <T,>(small: T, large: T): T[] => (direction === 'in' ? [small, large] : [large, small]);

  // 움직이는 동안 카드의 바탕은 이 판이 대신 그리고, 카드는 글만 보여 줍니다.
  const plate = document.createElement('div');
  plate.setAttribute('aria-hidden', 'true');
  plate.style.cssText = `position:absolute;pointer-events:none;background:${look.background};`;
  host.insertBefore(plate, card);
  const shadow = look.boxShadow;
  const inline = {background: card.style.background, boxShadow: card.style.boxShadow};
  card.style.background = 'transparent';
  card.style.boxShadow = 'none';
  // 버튼이 카드로 바뀐 것처럼 보이도록, 카드가 나와 있는 동안 버튼은 비워 둡니다.
  if (button) button.style.opacity = '0';

  const duration = MORPH_MS[direction];
  const timing: KeyframeAnimationOptions = {duration, easing: EASE, fill: 'both'};
  const motions = [
    plate.animate(order(shape(pill, closed, '0 0 0 transparent'), shape(full, radius, shadow)), timing),
    card.animate(order(clip(pill, closed), clip(full, radius)), timing),
    direction === 'in'
      ? card.animate({opacity: [0, 1]}, {duration: 240, delay: 130, easing: 'ease-out', fill: 'both'})
      : card.animate({opacity: [1, 0]}, {duration: 90, easing: 'ease-out', fill: 'both'}),
    direction === 'in'
      ? plate.animate({opacity: [0, 1]}, {duration: 90, fill: 'both'})
      : plate.animate({opacity: [1, 0]}, {duration: 160, delay: duration - 160, easing: 'ease-in-out', fill: 'both'}),
  ];
  // 판이 나타나는 동안 버튼이 함께 옅어지므로, 버튼 자리가 비어 보이는 순간이 없습니다.
  const buttonFade = button?.animate(
    {opacity: direction === 'in' ? [1, 0] : [0, 1]},
    direction === 'in' ? {duration: 90, fill: 'both'} : {duration: 160, delay: duration - 160, easing: 'ease-in-out', fill: 'both'},
  );

  const clear = () => {
    motions.forEach((motion) => motion.cancel());
    buttonFade?.cancel();
    plate.remove();
    Object.assign(card.style, inline);
  };
  let isOver = false;
  motions[0].onfinish = () => {
    if (isOver) return;
    isOver = true;
    if (direction === 'out') {
      // 카드가 화면에서 빠질 때까지 다시 보이지 않게 합니다.
      card.style.visibility = 'hidden';
      plate.remove();
      buttonFade?.cancel();
      if (button) button.style.opacity = '';
    } else {
      clear();
    }
    onDone();
  };
  return () => {
    if (!isOver) clear();
    isOver = true;
    if (button) button.style.opacity = '';
  };
}
