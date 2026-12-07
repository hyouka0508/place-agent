/**
 * 캐릭터입니다. 흰 원 안에 상태별 반복 영상을 소리 없이 보여 줍니다.
 * 상태 이름은 피그마 Mascot 컴포넌트(681:1201)와 같습니다.
 *
 * - 영상을 불러오는 동안에는 같은 상태의 정지 그림을 보여 주고, 영상이 재생되기 시작하면 서서히 바꿉니다.
 *   (영상의 첫 장면과 정지 그림은 크기가 조금 달라서, 바로 바꾸면 그림이 튀어 보입니다.)
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 영상을 불러오지 않고 정지 그림만 보여 줍니다.
 * - 저전력 모드처럼 자동 재생이 막힌 경우에도 정지 그림이 그대로 남습니다.
 *
 * 그림과 영상을 겹쳐 놓기 위해 위치 값을 인라인 스타일로 넣었습니다.
 * Astryx에는 두 미디어를 한자리에 겹치는 부품이 없어서, 값은 모두 토큰을 씁니다.
 */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {motion, useReducedMotion} from 'motion/react';
import {mascotMedia, type MascotState} from '../assets';

// 원의 그림자와 테두리 빛은 헤더의 유리 버튼과 같습니다(팀 테마의 --pa-glass-*, 2026-12-07 팀 요청).
// 영상이 원을 꽉 채우므로, 테두리 빛은 영상 위에 겹친 층(RIM)에 그립니다.
const FRAME: CSSProperties = {
  position: 'relative',
  flexShrink: 0,
  overflow: 'hidden',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-background-surface)',
  boxShadow: 'var(--pa-glass-shadow)',
};

const RIM: CSSProperties = {
  position: 'absolute',
  inset: 0,
  borderRadius: 'inherit',
  boxShadow: 'var(--pa-glass-rim)',
  pointerEvents: 'none',
};

const LAYER: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'contain',
};

type MascotProps = {
  /** 캐릭터 상태입니다. 기본값은 Default입니다. */
  state?: MascotState;
};

export default function Mascot({state = 'Default'}: MascotProps) {
  const media = mascotMedia[state];
  const isReducedMotion = useReducedMotion();

  return (
    <VStack width="var(--pa-mascot-size)" height="var(--pa-mascot-size)" style={FRAME}>
      <img src={media.image} alt="" style={LAYER} />
      {/* 상태가 바뀌면 영상을 새로 불러오고, 그동안 새 상태의 정지 그림이 보입니다. */}
      {!isReducedMotion && <MascotVideo key={state} src={media.video} />}
      <VStack style={RIM} aria-hidden />
    </VStack>
  );
}

function MascotVideo({src}: {src: string}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // iOS Safari는 소리를 끈 영상만 자동 재생합니다. React의 muted 속성만으로는 부족할 때가 있어 한 번 더 끕니다.
    video.muted = true;
    video.play().catch(() => {
      // 자동 재생이 막히면 정지 그림을 그대로 둡니다.
    });
  }, []);

  return (
    <motion.video
      ref={videoRef}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      onPlaying={() => setIsPlaying(true)}
      initial={{opacity: 0}}
      animate={{opacity: isPlaying ? 1 : 0}}
      transition={{duration: 0.25}}
      style={LAYER}
    />
  );
}
