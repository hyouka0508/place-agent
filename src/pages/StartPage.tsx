import {useEffect, useRef} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import {X} from 'lucide-react';
import {motion, useReducedMotion} from 'motion/react';
import illustration from '../assets/onboarding/scenario.webp';
import {logEvent} from '../survey/log';

const Stack = motion.create(VStack);

export function ScenarioStart({onConfirm, survey}: {onConfirm: () => void; survey: boolean}) {
  const close = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const duration = reduced ? 0 : 0.46;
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
      transition={{duration: duration / 2}}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        paddingBlockStart: 'max(5.7dvh, env(safe-area-inset-top))',
        paddingBlockEnd: 'var(--spacing-5)',
        backdropFilter: 'blur(var(--spacing-1))',
        WebkitBackdropFilter: 'blur(var(--spacing-1))',
      }}
    >
      <Stack
        padding={5}
        gap={4}
        initial={{clipPath: 'inset(0% 30% 99% 30% round 2rem)'}}
        animate={{clipPath: 'inset(0% 0% 0% 0% round 1.5rem)'}}
        exit={{clipPath: 'inset(0% 30% 99% 30% round 2rem)'}}
        transition={{duration, ease: [0.18, 0.78, 0.24, 1]}}
        style={{
          background: 'var(--pa-scenario-bg)',
          borderRadius: 'var(--radius-page)',
          color: 'var(--pa-scenario-text)',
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
