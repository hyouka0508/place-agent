import {useEffect, useRef} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import {X} from 'lucide-react';
import {motion, useIsPresent, useReducedMotion} from 'motion/react';
import illustration from '../assets/onboarding/scenario.webp';
import {SKY_EDGE} from '../components/ConversationSky';
import {logEvent} from '../survey/log';
import {scenarioPush} from './scenarioMotion';

const Stack = motion.create(VStack);

export function ScenarioStart({onConfirm, survey}: {onConfirm: () => void; survey: boolean}) {
  const close = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const isPresent = useIsPresent();
  const {enter, exit} = scenarioPush(reduced);
  const offscreen = reduced ? {opacity: 0} : {x: '110%'};
  useEffect(() => {
    const start = Date.now();
    logEvent('scenario_start_shown');
    const focus = () => close.current?.focus({preventScroll: true});
    focus();
    // 앞의 시트가 닫히는 중이면 처음 옮긴 초점이 먹지 않으므로, 시트가 다 닫힌 때 한 번 더 옮깁니다.
    document.addEventListener('close', focus, true);
    return () => {
      document.removeEventListener('close', focus, true);
      logEvent('scenario_viewed', {ms: Date.now() - start});
    };
  }, []);
  return (
    <VStack
      role="dialog"
      aria-modal="true"
      aria-labelledby="scenario-title"
      paddingInline={5}
      onClick={event => { if (event.target === event.currentTarget) onConfirm(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onConfirm();
      }}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        paddingBlockStart: 'max(5.7dvh, env(safe-area-inset-top))',
        paddingBlockEnd: 'var(--spacing-5)',
        // 나가는 동안에는 뒤 화면을 바로 누를 수 있게 합니다.
        pointerEvents: isPresent ? 'auto' : 'none',
      }}
    >
      {/* 뒤 화면과 함께 밀려 들어와 오른쪽에 드러나는 자리의 빛을 이어 줍니다. */}
      {!reduced && <Stack aria-hidden initial={{x: 0}} animate={{x: '-100%'}} exit={{x: 0, transition: exit}} transition={enter} style={SKY_EDGE} />}
      {/* 어두움과 흐림만 서서히 나타나고, 카드는 또렷한 채로 들어와 뒤 글자와 겹쳐 보이지 않습니다. */}
      <Stack
        aria-hidden
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0, transition: exit}}
        transition={enter}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundColor: 'rgba(17, 24, 39, 0.26)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      />
      <Stack
        padding={5}
        gap={4}
        initial={offscreen}
        animate={{x: 0, opacity: 1}}
        exit={{...offscreen, transition: exit}}
        transition={enter}
        style={{
          position: 'relative',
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
    </VStack>
  );
}
