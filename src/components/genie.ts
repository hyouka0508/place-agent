/**
 * 요술 램프 움직임입니다(2026-12-16 사용자 요청: "요술 램프처럼 시나리오 버튼에서 나왔다가 들어가게").
 * 카드를 가로로 얇게 나눈 사본을 만들고, 조각마다 버튼 쪽으로 좁아지는 사다리꼴로 바꿉니다.
 * 나올 때는 버튼에서 좁게 흘러내린 뒤 넓어지고, 들어갈 때는 버튼 쪽이 먼저 좁아진 뒤 빨려 올라갑니다.
 * 사본은 움직이는 동안에만 있고, 다 나오면 진짜 카드가 그 자리에 보입니다.
 */
const STRIP_PX = 22;

export const GENIE_MS = {in: 700, out: 560} as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);

/** 너비 w, 높이 h인 조각을 윗변(l0~r0, t0)과 아랫변(l1~r1, t1)이 나란한 사다리꼴로 옮기는 matrix3d입니다. */
function trapezoid(w: number, h: number, l0: number, r0: number, t0: number, l1: number, r1: number, t1: number): string {
  const k = (r0 - l0) / (r1 - l1);
  const m = [(r0 - l0) / w, 0, 0, 0, (l1 * k - l0) / h, (t1 * k - t0) / h, 0, (k - 1) / h, 0, 0, 1, 0, l0, t0, 0, 1];
  return `matrix3d(${m.map((v) => v.toFixed(6)).join(',')})`;
}

/** card를 target(버튼)에서 꺼내거나 넣습니다. 끝나면 onDone을 부릅니다. 돌려준 함수는 중간에 멈추고 치웁니다. */
export function playGenie(card: HTMLElement, target: HTMLElement | null, direction: 'in' | 'out', onDone: () => void): () => void {
  const host = card.parentElement;
  const box = card.getBoundingClientRect();
  if (!host || !box.width || !box.height) {
    onDone();
    return () => {};
  }
  const frame = host.getBoundingClientRect();
  const left = box.left - frame.left;
  const right = box.right - frame.left;
  const top = box.top - frame.top;
  const bottom = box.bottom - frame.top;
  // 버튼을 찾지 못하면(설문 화면 등) 버튼이 늘 있는 오른쪽 위를 씁니다.
  const spot = target?.getBoundingClientRect();
  const mouth = spot?.width
    ? {left: spot.left - frame.left + spot.width * 0.2, right: spot.right - frame.left - spot.width * 0.2, y: spot.bottom - frame.top - 4}
    : {left: frame.width - 78, right: frame.width - 34, y: 52};

  const count = Math.max(8, Math.round(box.height / STRIP_PX));
  const h = box.height / count;
  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.inert = true;
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
  const strips = Array.from({length: count}, (_, i) => {
    const strip = document.createElement('div');
    // 1px씩 겹쳐서 조각 사이가 실금처럼 보이지 않게 합니다.
    strip.style.cssText = `position:absolute;left:0;top:0;width:${box.width}px;height:${h + 1}px;overflow:hidden;transform-origin:0 0;will-change:transform;visibility:hidden;`;
    const copy = card.cloneNode(true) as HTMLElement;
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    copy.querySelectorAll('img').forEach((img) => (img.decoding = 'sync'));
    Object.assign(copy.style, {position: 'absolute', left: '0', top: `${-i * h}px`, width: `${box.width}px`, height: `${box.height}px`, maxHeight: 'none', margin: '0', opacity: '1', boxShadow: 'none', transition: 'none'});
    strip.append(copy);
    layer.append(strip);
    return strip;
  });
  host.append(layer);
  // 움직이는 동안에는 사본이 대신 보입니다. 초점은 진짜 카드에 남도록 숨기지 않고 투명하게만 둡니다.
  card.style.opacity = '0';
  // 작은 화면에서 카드를 내려 읽던 자리를 그대로 이어 갑니다.
  if (card.scrollTop) for (const strip of strips) (strip.firstElementChild as HTMLElement).scrollTop = card.scrollTop;

  // slide: 0이면 제자리, 1이면 모두 버튼 안. bend: 0이면 네모, 1이면 버튼 쪽으로 완전히 좁아짐.
  const draw = (slide: number, bend: number) => {
    const ceiling = mix(Math.min(top, mouth.y), mouth.y, bend);
    const shift = slide * (bottom - mouth.y);
    const edge = (y: number) => {
      const t = smooth(clamp((y - mouth.y) / (bottom - mouth.y)));
      return [mix(left, mix(mouth.left, left, t), bend), mix(right, mix(mouth.right, right, t), bend)] as const;
    };
    strips.forEach((strip, i) => {
      const y0 = Math.max(ceiling, top + i * h - shift);
      const y1 = Math.max(ceiling, top + (i + 1) * h - shift);
      if (y1 - y0 < 0.2) {
        strip.style.visibility = 'hidden';
        return;
      }
      const [l0, r0] = edge(y0);
      const [l1, r1] = edge(y1);
      strip.style.visibility = 'visible';
      strip.style.transform = trapezoid(box.width, h, l0, r0, y0, l1, r1, y1);
    });
  };

  let raf = 0;
  let start: number | undefined;
  const stop = () => {
    cancelAnimationFrame(raf);
    layer.remove();
  };
  const tick = (now: number) => {
    start ??= now;
    const t = clamp((now - start) / GENIE_MS[direction]);
    if (direction === 'in') draw(1 - smooth(clamp(t / 0.72)) ** 0.8, 1 - smooth(clamp((t - 0.3) / 0.7)));
    else draw(clamp((t - 0.22) / 0.78) ** 2, smooth(clamp(t / 0.55)));
    if (t < 1) {
      raf = requestAnimationFrame(tick);
      return;
    }
    if (direction === 'in') {
      card.style.opacity = '';
      card.animate({boxShadow: ['0 0 0 transparent', getComputedStyle(card).boxShadow]}, 200);
    }
    layer.remove();
    onDone();
  };
  draw(direction === 'in' ? 1 : 0, direction === 'in' ? 1 : 0);
  raf = requestAnimationFrame(tick);
  return stop;
}
