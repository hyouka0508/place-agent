import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {useReducedMotion} from 'motion/react';
import sky from '../assets/ui/meeting-sky.svg';
import {supportsBackdrop, useReducedTransparency} from '../design/useReducedTransparency';

// Figma 917:2610. 390px 화면의 위쪽에 884×732 그림을 (-250.5, -419.5)에 놓은 비율.
// 대기 시에는 맑고 가볍게, 작업 중에는 초록+파랑 빛이 살아나며, 완료 직후에는 초록빛이 잠깐 번졌다 가라앉습니다(decisions 16).
const BACKDROP: CSSProperties = {
  position: 'absolute',
  insetInline: 0,
  top: 0,
  pointerEvents: 'none',
  height: 'clamp(260px, 80.13vw, 356px)',
  overflow: 'hidden',
};

const BASE_SKY: CSSProperties = {
  position: 'absolute',
  inset: 0,
  backgroundImage: 'url("' + sky + '")',
  backgroundSize: '226.67% 234.24%',
  backgroundPosition: '50.71% 100%',
  backgroundRepeat: 'no-repeat',
};

const DONE_GLOW =
  'radial-gradient(ellipse 84% 78% at 50% 0%, rgba(52, 211, 153, 0.34), rgba(110, 231, 183, 0.14) 55%, transparent 92%)';

export function ConversationSky({working = false}: {working?: boolean}) {
  const reduced = useReducedMotion();
  const prevWorking = useRef(working);
  const [justDone, setJustDone] = useState(false);

  useEffect(() => {
    const wasWorking = prevWorking.current;
    prevWorking.current = working;
    if (wasWorking && !working) {
      setJustDone(true);
      const timer = window.setTimeout(() => setJustDone(false), 1600);
      return () => window.clearTimeout(timer);
    }
    if (working) setJustDone(false);
  }, [working]);

  const fadeTransition = reduced ? 'none' : 'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1)';
  return (
    <VStack aria-hidden style={BACKDROP}>
      <VStack
        style={{
          ...BASE_SKY,
          opacity: working ? 0.92 : 0.72,
          transition: fadeTransition,
        }}
      />
      <VStack
        style={{
          position: 'absolute',
          inset: 0,
          opacity: working ? 0.56 : 0,
          backgroundImage: 'var(--pa-sky-active)',
          transition: fadeTransition,
        }}
      />
      <VStack
        style={{
          position: 'absolute',
          inset: 0,
          opacity: justDone ? 1 : 0,
          backgroundImage: DONE_GLOW,
          transition: fadeTransition,
        }}
      />
    </VStack>
  );
}

// 헤더 뒤로 지나가는 대화를 위로 갈수록 더 흐리게 합니다(네이버 버드 대화 화면 참고). 한 겹으로 흐리면 경계가 줄처럼 보여 세 겹을 겹칩니다.
const BLURS = [
  {blur: 'blur(3px)', mask: 'linear-gradient(to top, transparent, #000 12%)'},
  {blur: 'blur(6px)', mask: 'linear-gradient(to top, transparent 6%, #000 36%)'},
  {blur: 'blur(12px)', mask: 'linear-gradient(to top, transparent 34%, #000 78%)'},
];
const FADE: CSSProperties = {position: 'absolute', inset: 0, pointerEvents: 'none'};

export function HeaderFade() {
  const opaque = useReducedTransparency() || !supportsBackdrop;
  // '투명도 줄이기'에서는 흐리지 않고 덮습니다. 아래 끝만 서서히 옅어져 줄이 생기지 않습니다.
  const cover = 'linear-gradient(to top, transparent, #000 40%)';
  if (opaque) return <VStack aria-hidden style={{...FADE, background: 'var(--pa-lg-opaque)', maskImage: cover, WebkitMaskImage: cover}} />;
  return BLURS.map(({blur, mask}) => (
    <VStack
      key={blur}
      aria-hidden
      style={{...FADE, backdropFilter: blur, WebkitBackdropFilter: blur, maskImage: mask, WebkitMaskImage: mask}}
    />
  ));
}
