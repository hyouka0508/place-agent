import {useEffect, useLayoutEffect, useRef} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Icon} from '@astryxdesign/core/Icon';
import {X} from 'lucide-react';
import {motion, usePresence, useReducedMotion} from 'motion/react';
import illustration from '../assets/onboarding/scenario.webp';
import {MORPH_MS, playMorph} from '../components/pillMorph';
import {logEvent} from '../survey/log';

const Stack = motion.create(VStack);

/** 지금 화면에 보이는 '시나리오' 버튼입니다. 이 버튼이 창으로 커졌다가 다시 버튼으로 줄어듭니다. */
function scenarioButton(): HTMLElement | null {
  return [...document.querySelectorAll<HTMLElement>('[data-scenario-button]')].findLast((node) => node.getBoundingClientRect().width > 0) ?? null;
}

export function ScenarioStart({onConfirm, survey}: {onConfirm: () => void; survey: boolean}) {
  const close = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  const [isPresent, remove] = usePresence();
  // 나오는 도중에 닫으면 반쯤 나온 카드가 튀므로, 다 나온 뒤부터 닫힙니다(0.56초).
  const isSettled = useRef(false);
  const confirm = () => {
    if (isSettled.current) onConfirm();
  };
  // 부모가 다시 그려질 때마다 remove가 새 함수로 바뀝니다. 아래 움직임이 그때마다 처음부터 다시 시작하지 않도록 따로 담아 둡니다.
  const removeNow = useRef(remove);
  useLayoutEffect(() => {
    removeNow.current = remove;
  }, [remove]);
  useLayoutEffect(() => {
    const node = card.current;
    if (!node) return;
    const done = () => {
      if (isPresent) isSettled.current = true;
      else removeNow.current?.();
    };
    if (!reduced) return playMorph(node, scenarioButton(), isPresent ? 'in' : 'out', done);
    // '동작 줄이기'에서는 투명도만 150ms로 바꿉니다.
    const fade = node.animate({opacity: isPresent ? [0, 1] : [1, 0]}, {duration: 150, fill: 'forwards'});
    fade.onfinish = done;
    return () => fade.cancel();
  }, [isPresent, reduced]);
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
      onClick={event => { if (event.target === event.currentTarget) confirm(); }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') confirm();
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
      {/* 어두움과 흐림만 서서히 나타나고, 카드는 또렷한 채로 나와 뒤 글자와 겹쳐 보이지 않습니다. */}
      <Stack
        aria-hidden
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0, transition: {duration: reduced ? 0.15 : MORPH_MS.out / 1000, ease: 'easeOut'}}}
        transition={{duration: reduced ? 0.15 : MORPH_MS.in / 1000, ease: 'easeOut'}}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundColor: 'rgba(17, 24, 39, 0.26)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
        }}
      />
      <VStack
        ref={card}
        padding={5}
        gap={4}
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
            onClick={confirm}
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
      </VStack>
    </VStack>
  );
}
