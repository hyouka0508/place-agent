/**
 * 대화의 움직임입니다(2026-12-07 팀 요청).
 *
 * - 새로 온 말은 한 번에 하나씩 나타납니다. 에이전트 말 앞에는 점 세 개(입력 중 표시)가 잠깐 보입니다.
 * - 나타나는 말은 아래에서 살짝 올라오며 서서히 보입니다. 에이전트 말 안에서는 알림 띠 → 글 → 카드 → 회색 글이 차례로 나타납니다.
 * - 에이전트의 정해진 말은 한 글자씩 써지고, 마지막 몇 글자는 옅게 시작해 진해집니다(TypedText).
 * - 카드는 말과 함께 스켈레톤(회색 막대가 깜빡이는 빈 카드)으로 먼저 보이고, 글이 다 써지면 실제 카드로 바뀝니다(CardReveal). 회색 글은 그 뒤 나타납니다.
 * - 내 말풍선은 오른쪽 아래에서 살짝 커지며 나타납니다.
 * - 화면을 처음 열 때 이미 있던 말은 움직이지 않고 그대로 보입니다.
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 움직이지 않고 모두 바로 보여 줍니다.
 *
 * 언제 어떤 말을 보여 줄지는 useReveal.ts가 정합니다. motion 라이브러리의 motion.create로 Astryx VStack을 움직입니다.
 */
import {useEffect, useState, type CSSProperties, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {ChatMessage} from '@astryxdesign/core/Chat';
import {HStack} from '@astryxdesign/core/HStack';
import {Skeleton} from '@astryxdesign/core/Skeleton';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {AnimatePresence, motion, useReducedMotion, type Variants} from 'motion/react';
import {typingMs} from './useReveal';

/** 에이전트 말 안의 부분이 차례로 나타나는 간격(초)입니다. */
const PART_STAGGER = 0.12;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const MotionStack = motion.create(VStack);

const ENTRY: Variants = {
  hidden: {opacity: 0, y: 10},
  shown: {opacity: 1, y: 0, transition: {duration: 0.32, ease: EASE_OUT, staggerChildren: PART_STAGGER}},
};
// custom으로 받은 delay(초)만큼 늦게 나타납니다. 글이 써지는 동안 카드가 기다릴 때 씁니다.
const PART: Variants = {
  hidden: {opacity: 0, y: 8},
  shown: (delay: number = 0) => ({opacity: 1, y: 0, transition: {duration: 0.3, ease: EASE_OUT, delay}}),
};
const BUBBLE: Variants = {
  hidden: {opacity: 0, scale: 0.92, y: 6},
  shown: {opacity: 1, scale: 1, y: 0, transition: {type: 'spring', bounce: 0.25, visualDuration: 0.3}},
};

const BUBBLE_ORIGIN: CSSProperties = {transformOrigin: 'bottom right'};

/** 대화 한 줄을 감쌉니다. isNew가 아니면 움직이지 않습니다. 에이전트 말이면 안의 MotionPart가 차례로 나타납니다. */
export function MotionEntry({isNew, isUser = false, children}: {isNew: boolean; isUser?: boolean; children: ReactNode}) {
  return (
    <MotionStack
      width="100%"
      variants={isUser ? BUBBLE : ENTRY}
      initial={isNew ? 'hidden' : false}
      animate="shown"
      style={isUser ? BUBBLE_ORIGIN : undefined}>
      {children}
    </MotionStack>
  );
}

/** 에이전트 말 안의 한 부분(알림 띠, 글, 카드, 회색 글)입니다. MotionEntry 안에서 차례로 나타납니다. delay는 초 단위입니다. */
export function MotionPart({delay = 0, children}: {delay?: number; children: ReactNode}) {
  return (
    <MotionStack width="100%" variants={PART} custom={delay}>
      {children}
    </MotionStack>
  );
}

/** 옅게 시작하는 마지막 글자 수입니다. */
const FADE_CHARS = 4;
// 아직 써지지 않은 글자도 자리를 차지하게 두어, 글이 써지는 동안 아래 줄이 움직이지 않게 합니다. 화면 읽기 프로그램은 글 전체를 읽습니다.
const NOT_YET: CSSProperties = {opacity: 0};

/**
 * 에이전트 말을 한 글자씩 씁니다. isAnimated가 아니면 바로 다 보여 줍니다.
 * 걸리는 시간은 useReveal.ts의 typingMs와 같아서, 다음 말은 글이 다 써진 뒤에 나타납니다.
 */
export function TypedText({text, isAnimated}: {text: string; isAnimated: boolean}) {
  const isReducedMotion = useReducedMotion() ?? false;
  const shouldType = isAnimated && !isReducedMotion;
  const [count, setCount] = useState(shouldType ? 0 : text.length);

  useEffect(() => {
    if (!shouldType) return;
    const duration = typingMs(text);
    const start = performance.now();
    let frame = 0;
    const step = (now: number) => {
      const next = Math.min(text.length, Math.ceil(((now - start) / duration) * text.length));
      setCount(next);
      if (next < text.length) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [text, shouldType]);

  if (count >= text.length) return <Text>{text}</Text>;
  const fadeStart = Math.max(0, count - FADE_CHARS);
  const fading = [...text.slice(fadeStart, count)];
  return (
    <Text>
      {text.slice(0, fadeStart)}
      {fading.map((char, index) => (
        <Text key={fadeStart + index} as="span" color="inherit" style={{opacity: (index + 1) / (fading.length + 1)}}>
          {char}
        </Text>
      ))}
      <Text as="span" color="inherit" style={NOT_YET}>
        {text.slice(count)}
      </Text>
    </Text>
  );
}

// 스켈레톤은 실제 카드 위에 같은 크기로 겹쳐 그립니다. 그래서 카드로 바뀔 때 아래 내용이 움직이지 않습니다.
const CARD_SLOT: CSSProperties = {position: 'relative'};
const SKELETON_LAYER: CSSProperties = {position: 'absolute', inset: 0};
const SKELETON_CARD: CSSProperties = {overflow: 'hidden'};
const CARD_FADE = {duration: 0.3, ease: EASE_OUT};

/** 카드 모양의 스켈레톤입니다. 제목, 글 두 줄, 아래 버튼 자리를 회색 막대로 보여 줍니다. */
function CardSkeleton() {
  return (
    <Card width="100%" height="100%" style={SKELETON_CARD}>
      <VStack height="100%" vAlign="between" gap={4}>
        <VStack gap={2}>
          <Skeleton width="45%" height="var(--spacing-5)" radius={2} index={0} />
          <Skeleton width="85%" height="var(--spacing-3)" radius={2} index={1} />
          <Skeleton width="60%" height="var(--spacing-3)" radius={2} index={2} />
        </VStack>
        <Skeleton width="100%" height="var(--pa-button-md-height)" radius={2} index={3} />
      </VStack>
    </Card>
  );
}

/**
 * 새로 온 말의 카드를 먼저 스켈레톤으로 보여 주고, revealMs(밀리초)가 지나면 실제 카드로 바꿉니다.
 * 실제 카드는 처음부터 투명하게 자리를 차지하고, 바뀌기 전에는 누를 수 없습니다(inert).
 * isNew가 아니거나 '동작 줄이기'가 켜져 있으면 바로 카드를 보여 줍니다.
 */
export function CardReveal({isNew, revealMs, children}: {isNew: boolean; revealMs: number; children: ReactNode}) {
  const isReducedMotion = useReducedMotion() ?? false;
  const [isWaiting, setIsWaiting] = useState(isNew && !isReducedMotion);
  const isReady = !isWaiting || isReducedMotion;

  useEffect(() => {
    if (isReady) return;
    const timer = window.setTimeout(() => setIsWaiting(false), revealMs);
    return () => window.clearTimeout(timer);
  }, [isReady, revealMs]);

  return (
    <VStack width="100%" style={CARD_SLOT}>
      <MotionStack
        width="100%"
        initial={isReady ? false : {opacity: 0}}
        animate={{opacity: isReady ? 1 : 0}}
        transition={CARD_FADE}
        inert={!isReady}>
        {children}
      </MotionStack>
      <AnimatePresence initial={false}>
        {!isReady && (
          <MotionStack
            key="skeleton"
            style={SKELETON_LAYER}
            exit={{opacity: 0}}
            transition={CARD_FADE}
            role="status"
            aria-label="카드를 준비하고 있어요">
            <CardSkeleton />
          </MotionStack>
        )}
      </AnimatePresence>
    </VStack>
  );
}

const MotionRow = motion.create(HStack);

// 점은 지름 8, 회색입니다. 점 줄의 높이는 대화 글자 한 줄(24)과 같습니다.
const DOT: CSSProperties = {
  width: 'var(--spacing-2)',
  height: 'var(--spacing-2)',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-text-secondary)',
};
const DOTS: CSSProperties = {height: 'calc(var(--pa-chat-text-size) * var(--pa-chat-text-leading))'};

/** 에이전트가 다음 말을 준비하는 동안 보이는 점 세 개입니다. */
export function TypingDots() {
  return (
    <ChatMessage sender="assistant">
      <MotionRow
        gap={1.5}
        vAlign="center"
        style={DOTS}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 0.2}}
        role="status"
        aria-label="답을 준비하고 있어요">
        {[0, 1, 2].map((index) => (
          <MotionStack
            key={index}
            style={DOT}
            animate={{y: [0, -4, 0], opacity: [0.4, 1, 0.4]}}
            transition={{duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: index * 0.15}}
          />
        ))}
      </MotionRow>
    </ChatMessage>
  );
}
