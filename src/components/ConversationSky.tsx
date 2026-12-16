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

/**
 * 위쪽 빛의 오른쪽 바깥 12%입니다. 시나리오 창이 뒤 화면을 왼쪽으로 12% 밀 때(scenarioMotion.ts의 SCENARIO_PUSH)
 * 드러나는 자리에 놓으면, BASE_SKY와 같은 그림이 이어져 세로로 끊겨 보이지 않습니다.
 */
export const SKY_EDGE: CSSProperties = {
  ...BASE_SKY,
  inset: undefined,
  top: 0,
  left: '100%',
  width: '12%',
  height: BACKDROP.height,
  opacity: 0.72,
  pointerEvents: 'none',
  backgroundSize: '1888.9% 234.24%',
  backgroundPosition: '76.5% 100%',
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

// 버드형 상단 광학 블러 안개층: 스크롤로 헤더 뒤로 넘어가는 글과 카드가 자연스럽게 흐려집니다.
export function HeaderFade() {
  const opaque = useReducedTransparency() || !supportsBackdrop;
  const blurMask = 'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.42) 18px, rgba(0,0,0,0.88) 34px, #000 52px)';
  const tintMask = 'linear-gradient(to top, transparent 0%, rgba(255,255,255,0.48) 26px, rgba(255,255,255,0.78) 100%)';
  return (
    <>
      <VStack
        aria-hidden
        style={{
          position: 'absolute',
          inset: '0 0 -18px',
          pointerEvents: 'none',
          maskImage: blurMask,
          WebkitMaskImage: blurMask,
          backdropFilter: opaque ? undefined : 'blur(18px) saturate(145%)',
          WebkitBackdropFilter: opaque ? undefined : 'blur(18px) saturate(145%)',
          background: opaque ? 'var(--pa-lg-opaque)' : 'transparent',
        }}
      />
      {!opaque && (
        <VStack
          aria-hidden
          style={{
            position: 'absolute',
            inset: '0 0 -18px',
            pointerEvents: 'none',
            background: tintMask,
          }}
        />
      )}
    </>
  );
}
