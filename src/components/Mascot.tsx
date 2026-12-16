/**
 * 캐릭터(그린이)입니다. 배경 없이 그린이만 떠 있고, 상태별 반복 움직임을 소리 없이 보여 줍니다.
 * 상태 이름은 피그마 Mascot 컴포넌트(681:1201)와 같습니다.
 *
 * - 2026-12-16 재원 님 요청으로 흰 원을 빼고 배경을 지운 그림·움직임으로 바꿨습니다(피그마 917:2519처럼).
 *   바닥 그림자는 그림에서 지웠고, 여기서 옅은 그림자를 따로 깝니다.
 * - 움직임 파일은 두 가지입니다. 투명 영상(webm VP9)을 제대로 그리는 브라우저(크롬·안드로이드·파이어폭스)는
 *   가벼운 영상을, 사파리와 아이폰의 모든 브라우저는 투명 애니메이션 WebP를 씁니다.
 *   사파리는 VP9 영상의 투명을 그리지 못합니다.
 * - 움직임을 불러오는 동안에는 같은 상태의 정지 그림(움직임의 첫 장면과 같은 그림)을 보여 주고,
 *   움직임이 재생되는 순간 정지 그림을 숨깁니다. 배경이 투명이라 정지 그림을 남겨 두면 움직임 뒤로 비쳐 두 마리처럼 보입니다.
 * - 상태가 바뀌면 이전 상태는 그 자리에서 바로 빠지고, 새 상태가 살짝 커지며 나타납니다(200ms, 등장 곡선).
 *   두 상태를 겹쳐 흐리게 바꾸면 투명 배경에서 두 마리가 겹쳐 보여서, 겹치지 않게 바꿉니다.
 *   새 상태의 정지 그림은 미리 받아 두어 빈자리가 생기지 않습니다.
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 움직임을 불러오지 않고 정지 그림만 바로 바꿉니다.
 * - 저전력 모드처럼 영상 자동 재생이 막힌 경우에도 정지 그림이 그대로 남습니다.
 *
 * 그림을 겹쳐 놓기 위해 위치 값을 인라인 스타일로 넣었습니다.
 * Astryx에는 두 미디어를 한자리에 겹치는 부품이 없어서, 크기 값은 토큰을 씁니다.
 */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {motion, useReducedMotion} from 'motion/react';
import {mascotMedia, mascotStates, type MascotState} from '../assets';

const FRAME: CSSProperties = {
  position: 'relative',
  flexShrink: 0,
};

const LAYER: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'contain',
};

// 그린이 발밑의 옅은 그림자입니다. 그림의 발끝(세로 86% 자리)에 맞춰 깔고, 가장자리는 부드럽게 흐립니다.
const SHADOW: CSSProperties = {
  position: 'absolute',
  left: '24%',
  right: '24%',
  top: '83%',
  height: '10%',
  borderRadius: 'var(--pa-radius-full)',
  background: 'radial-gradient(closest-side, rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0))',
  pointerEvents: 'none',
};

// 등장 곡선은 테마의 --pa-ease-enter와 같습니다(motion/react는 CSS 변수를 못 읽습니다).
const EASE_ENTER = [0, 0, 0.15, 1] as const;

/** 투명 영상(VP9 알파)을 제대로 그리는 브라우저인지 봅니다. 사파리 계열(아이폰의 모든 브라우저 포함)은 아닙니다. */
function canPlayAlphaVideo(): boolean {
  if (typeof navigator === 'undefined' || typeof document === 'undefined') return false;
  const ua = navigator.userAgent;
  const isAppleTouch = /iPhone|iPad|iPod/.test(ua) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(ua));
  const isSafari = /AppleWebKit/.test(ua) && !/Chrome|Chromium|CriOS|Edg|Android/.test(ua);
  if (isAppleTouch || isSafari) return false;
  return document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== '';
}

let isPreloaded = false;
/** 정지 그림 9장(한 장에 10KB 안팎)을 미리 받아, 상태가 바뀔 때 빈자리 없이 바로 보이게 합니다. */
function preloadStills() {
  if (isPreloaded || typeof Image === 'undefined') return;
  isPreloaded = true;
  for (const state of mascotStates) {
    const image = new Image();
    image.src = mascotMedia[state].image;
  }
}

type MascotProps = {
  /** 캐릭터 상태입니다. 기본값은 Default입니다. */
  state?: MascotState;
};

export default function Mascot({state = 'Default'}: MascotProps) {
  const isReducedMotion = useReducedMotion() ?? false;
  const [useVideo] = useState(canPlayAlphaVideo);

  useEffect(preloadStills, []);

  return (
    <VStack width="var(--pa-mascot-size)" height="var(--pa-mascot-size)" style={FRAME}>
      <span style={SHADOW} aria-hidden />
      {/* key가 바뀌면 이전 상태는 바로 빠지고 새 상태만 그려집니다(겹침 없음). */}
      <motion.div
        key={state}
        style={LAYER}
        initial={isReducedMotion ? false : {scale: 0.94}}
        animate={{scale: 1, transition: {duration: isReducedMotion ? 0 : 0.2, ease: EASE_ENTER}}}>
        <MascotLayer state={state} useVideo={useVideo} isReducedMotion={isReducedMotion} />
      </motion.div>
    </VStack>
  );
}

/**
 * 한 상태의 그림입니다. 정지 그림을 먼저 보여 주고, 움직임이 재생되면 정지 그림을 숨기고 움직임만 남깁니다.
 * 움직임의 첫 장면이 정지 그림과 같아서 바로 바꿔도 티가 나지 않습니다.
 * 동작 줄이기가 켜져 있거나 자동 재생이 막히면 정지 그림이 그대로 남습니다.
 */
function MascotLayer({state, useVideo, isReducedMotion}: {state: MascotState; useVideo: boolean; isReducedMotion: boolean}) {
  const media = mascotMedia[state];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isReady, setIsReady] = useState(false);
  const isMotionShown = !isReducedMotion && isReady;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // 소리를 끈 영상만 자동 재생됩니다. React의 muted 속성만으로는 부족할 때가 있어 한 번 더 끕니다.
    video.muted = true;
    video.play().catch(() => {
      // 자동 재생이 막히면 정지 그림을 그대로 둡니다.
    });
  }, []);

  const still = <img src={media.image} alt="" style={{...LAYER, opacity: isMotionShown ? 0 : 1}} />;
  if (isReducedMotion) return still;

  const motionStyle: CSSProperties = {...LAYER, opacity: isMotionShown ? 1 : 0};
  return (
    <>
      {still}
      {useVideo ? (
        <video
          ref={videoRef}
          src={media.video}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onPlaying={() => setIsReady(true)}
          style={motionStyle}
        />
      ) : (
        <img src={media.animated} alt="" aria-hidden onLoad={() => setIsReady(true)} style={motionStyle} />
      )}
    </>
  );
}
