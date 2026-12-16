import {useEffect, useRef, useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import {X} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import illustration from '../assets/onboarding/scenario.webp';
import {logEvent} from '../survey/log';

const Stack = motion.create(VStack);

/** 시나리오 버튼 위치를 읽어 모달이 오른쪽 위 '시나리오' 버튼에서 자연스럽게 펼쳐지고 빨려 들어가도록 기준점을 계산합니다. */
function measureScenarioOrigin(): {originX: string; originY: string; dx: number; dy: number} {
  if (typeof document === 'undefined') return {originX: '88%', originY: '28px', dx: 120, dy: -24};
  const frame = document.querySelector<HTMLElement>('[data-pa-frame]');
  const btn = document.querySelector<HTMLElement>('[data-scenario-btn]');
  if (!frame || !btn) return {originX: '88%', originY: '28px', dx: 110, dy: -20};
  const f = frame.getBoundingClientRect();
  const b = btn.getBoundingClientRect();
  if (!b.width || !f.width) return {originX: '88%', originY: '28px', dx: 110, dy: -20};
  const cx = b.left + b.width / 2 - f.left;
  const cy = b.top + b.height / 2 - f.top;
  return {
    originX: `${Math.round(cx)}px`,
    originY: `${Math.round(cy)}px`,
    dx: Math.round(cx - f.width / 2),
    dy: Math.round(cy - Math.min(f.height * 0.24, 160)),
  };
}

export function ScenarioStart({onConfirm, survey}: {onConfirm: () => void; survey: boolean}) {
  const close = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [origin] = useState(measureScenarioOrigin);
  const enterDuration = reduced ? 0 : 0.42;
  const exitDuration = reduced ? 0 : 0.32;
  useEffect(() => {
    const start = Date.now();
    logEvent('scenario_start_shown');
    close.current?.focus({preventScroll: true});
    return () => logEvent('scenario_viewed', {ms: Date.now() - start});
  }, []);
  return (
    <Stack
      role="dialog"
      aria-modal="true"
      aria-labelledby="scenario-title"
      paddingInline={5}
      onClick={event => { if (event.target === event.currentTarget) onConfirm(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onConfirm();
      }}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: reduced ? 0 : 0.24}}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        paddingBlockStart: 'max(5.7dvh, env(safe-area-inset-top))',
        paddingBlockEnd: 'var(--spacing-5)',
        backgroundColor: 'rgba(17, 24, 39, 0.26)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
    >
      <Stack
        padding={5}
        gap={4}
        initial={reduced ? {opacity: 1} : {opacity: 0, scale: 0.14, x: origin.dx, y: origin.dy, borderRadius: '999px'}}
        animate={{opacity: 1, scale: 1, x: 0, y: 0, borderRadius: '24px'}}
        exit={
          reduced
            ? {opacity: 0}
            : {
                opacity: 0,
                scale: 0.12,
                x: origin.dx,
                y: origin.dy,
                borderRadius: '999px',
                transition: {duration: exitDuration, ease: [0.32, 0, 0.2, 1]},
              }
        }
        transition={{duration: enterDuration, ease: [0.22, 1, 0.36, 1]}}
        style={{
          transformOrigin: `${origin.originX} ${origin.originY}`,
          background: 'var(--pa-scenario-bg)',
          borderRadius: 'var(--radius-page)',
          color: 'var(--pa-scenario-text)',
          boxShadow: '0 20px 48px rgba(0, 0, 0, 0.28)',
          maxHeight: '100%',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          flexShrink: 1,
          wordBreak: 'keep-all',
        }}
      >
        <HStack hAlign="between" vAlign="center" style={{flexShrink: 0}}>
          <Text id="scenario-title" as="h2" color="inherit" size="xl" weight="bold">
            시나리오
          </Text>
          <HStack
            as="button"
            ref={close}
            aria-label="시나리오 닫기"
            onClick={onConfirm}
            hAlign="center"
            vAlign="center"
            width="var(--size-element-md)"
            height="var(--size-element-md)"
            style={{cursor: 'pointer', background: 'transparent', border: 0, color: 'inherit', margin: 'calc(-1 * var(--spacing-2))'}}
          >
            <Icon icon={X} size="lg" color="inherit" />
          </HStack>
        </HStack>
        <img
          src={illustration}
          alt="저녁에 식당 앞에서 만난 세 친구"
          style={{width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 'var(--radius-page)', flexShrink: 0}}
        />
        <VStack gap={3} style={{flexShrink: 0}}>
          <Text size="lg" weight="medium" color="inherit">
            이번 주 토요일 저녁 7시, 민지와 서연을 만나요. 채팅에서 내 조건을 알려 주고 세 사람이 만날 지역과 식당을 골라 예약해 주세요.
          </Text>
          <Text color="inherit">
            {survey ? '도중에 짧은 설문이 열려요. 접으면 방금 본 화면을 다시 볼 수 있어요.' : '친구 두 명과 각자의 에이전트가 자동으로 답해요.'}
          </Text>
        </VStack>
      </Stack>
    </Stack>
  );
}
