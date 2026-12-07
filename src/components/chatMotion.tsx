/**
 * 대화의 움직임입니다(2026-12-07 팀 요청).
 *
 * - 새로 온 말은 한 번에 하나씩 나타납니다. 에이전트 말 앞에는 점 세 개(입력 중 표시)가 잠깐 보입니다.
 * - 나타나는 말은 아래에서 살짝 올라오며 서서히 보입니다. 에이전트 말 안에서는 알림 띠 → 글 → 카드 → 회색 글이 차례로 나타납니다.
 * - 내 말풍선은 오른쪽 아래에서 살짝 커지며 나타납니다.
 * - 화면을 처음 열 때 이미 있던 말은 움직이지 않고 그대로 보입니다.
 * - 휴대폰의 '동작 줄이기'가 켜져 있으면 움직이지 않고 모두 바로 보여 줍니다.
 *
 * 언제 어떤 말을 보여 줄지는 useReveal.ts가 정합니다. motion 라이브러리의 motion.create로 Astryx VStack을 움직입니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {ChatMessage} from '@astryxdesign/core/Chat';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {motion, type Variants} from 'motion/react';

/** 에이전트 말 안의 부분이 차례로 나타나는 간격(초)입니다. */
const PART_STAGGER = 0.12;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const MotionStack = motion.create(VStack);

const ENTRY: Variants = {
  hidden: {opacity: 0, y: 10},
  shown: {opacity: 1, y: 0, transition: {duration: 0.32, ease: EASE_OUT, staggerChildren: PART_STAGGER}},
};
const PART: Variants = {
  hidden: {opacity: 0, y: 8},
  shown: {opacity: 1, y: 0, transition: {duration: 0.3, ease: EASE_OUT}},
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

/** 에이전트 말 안의 한 부분(알림 띠, 글, 카드, 회색 글)입니다. MotionEntry 안에서 차례로 나타납니다. */
export function MotionPart({children}: {children: ReactNode}) {
  return (
    <MotionStack width="100%" variants={PART}>
      {children}
    </MotionStack>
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
