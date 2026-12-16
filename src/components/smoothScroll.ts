/**
 * 대화를 부드럽게 넘깁니다(2026-12-16 사용자 요청: "갑자기 이동하는 느낌").
 *
 * 전에는 브라우저의 smooth, 즉시 이동(instant), 대화 틀(Astryx)의 자동 스크롤이 저마다 움직여서 내려가다 되돌아오거나 한 번에 뛰었습니다.
 * 이제 넘기는 영역마다 스프링 하나만 씁니다. 도중에 목표가 바뀌면 속도를 이어받아 방향만 틉니다.
 * 목표는 프레임마다 다시 재므로, 움직이는 동안 카드 높이가 바뀌어도 맞는 자리에 멈춥니다. 손으로 넘기면 바로 멈춥니다.
 */
import {useEffect} from 'react';
import {useChatLayoutContext} from '@astryxdesign/core/Chat';

/** 튀지 않는 스프링의 빠르기입니다. 500px을 옮기는 데 0.5초쯤 걸립니다. */
const OMEGA = 10;
/** 아무리 멀어도 초당 이만큼까지만 움직입니다(60Hz에서 한 프레임 53px). */
const MAX_SPEED = 3200;
/** 멈춘 뒤에도 이 시간 동안은 늦게 커지는 내용(사진, 카드)을 따라갑니다. */
const HOLD_MS = 900;

type Glide = {getTop: () => number; position: number; velocity: number; last: number; until: number; frame: number; stop: () => void};
const running = new WeakMap<HTMLElement, Glide>();

function clampTop(node: HTMLElement, top: number): number {
  return Math.max(0, Math.min(node.scrollHeight - node.clientHeight, top));
}

/** 넘기는 영역을 getTop이 주는 자리로 옮깁니다. 이미 움직이는 중이면 목표만 바꿉니다. isInstant면 바로 놓습니다. */
export function glideTo(node: HTMLElement, getTop: () => number, isInstant = false) {
  const current = running.get(node);
  if (isInstant) {
    current?.stop();
    node.scrollTop = clampTop(node, getTop());
    return;
  }
  const now = performance.now();
  if (current) {
    current.getTop = getTop;
    current.until = now + HOLD_MS;
    return;
  }
  const stop = () => {
    cancelAnimationFrame(glide.frame);
    running.delete(node);
    node.removeEventListener('wheel', stop);
    node.removeEventListener('touchmove', stop);
  };
  const step = (time: number) => {
    if (!node.isConnected) return stop();
    if (Math.abs(node.scrollTop - glide.position) > 2) {
      // 내용이 짧아져 브라우저가 끝으로 당긴 것이면 그 자리에서 이어 갑니다. 키보드처럼 다른 것이 옮겼으면 그쪽을 따릅니다.
      if (Math.abs(node.scrollTop - endOf(node)()) > 2) return stop();
      glide.position = node.scrollTop;
    }
    const dt = Math.min(0.034, Math.max(0, (time - glide.last) / 1000));
    glide.last = time;
    const target = clampTop(node, glide.getTop());
    const offset = glide.position - target;
    const pull = glide.velocity + OMEGA * offset;
    const decay = Math.exp(-OMEGA * dt);
    let next = target + (offset + pull * dt) * decay;
    glide.velocity = (glide.velocity - OMEGA * pull * dt) * decay;
    const limit = MAX_SPEED * dt;
    if (Math.abs(next - glide.position) > limit) {
      const direction = Math.sign(next - glide.position);
      next = glide.position + direction * limit;
      glide.velocity = direction * MAX_SPEED;
    }
    const isSettled = Math.abs(next - target) < 0.5 && Math.abs(glide.velocity) < 8;
    if (isSettled) {
      next = target;
      glide.velocity = 0;
      if (time > glide.until) {
        node.scrollTop = next;
        return stop();
      }
    } else glide.until = Math.max(glide.until, time + HOLD_MS);
    node.scrollTop = next;
    // 브라우저가 소수점을 잘라 낸 값과 크게 다르지 않으면 계산한 값을 이어 씁니다.
    glide.position = Math.abs(node.scrollTop - next) <= 1 ? next : node.scrollTop;
    glide.frame = requestAnimationFrame(step);
  };
  const glide: Glide = {getTop, position: node.scrollTop, velocity: 0, last: now, until: now + HOLD_MS, frame: 0, stop};
  running.set(node, glide);
  node.addEventListener('wheel', stop, {passive: true});
  node.addEventListener('touchmove', stop, {passive: true});
  glide.frame = requestAnimationFrame(step);
}

/** 가장 가까운 넘기는 영역입니다. scrollIntoView는 바깥 창까지 움직이므로 쓰지 않습니다. */
export function scrollerOf(element: HTMLElement | null): HTMLElement | null {
  let node = element?.parentElement ?? null;
  while (node && !['auto', 'scroll'].includes(getComputedStyle(node).overflowY)) node = node.parentElement;
  return node;
}

export const endOf = (node: HTMLElement) => () => node.scrollHeight - node.clientHeight;

/** 떠 있는 헤더가 이 넘기는 영역의 위쪽을 얼마나 가리는지 봅니다. 화면이 바뀌는 동안에는 헤더가 둘이라 같은 화면 안에서 찾습니다. */
export function headerOverlap(node: HTMLElement): number {
  const header = (node.closest('[data-screen]') ?? document).querySelector('header');
  return header ? Math.max(0, header.getBoundingClientRect().bottom - node.getBoundingClientRect().top) : 0;
}

/**
 * 대화 틀이 새 내용에 맞춰 스스로 맨 아래로 내리는 기능을 끕니다. ChatMessageList 바로 뒤에 둡니다.
 * 켜 두면 우리 스크롤과 같은 때에 다른 자리로 움직여 화면이 튑니다.
 */
export function ManualScroll() {
  const layout = useChatLayoutContext();
  useEffect(() => {
    layout?.contentRef(null);
  }, [layout]);
  return null;
}
