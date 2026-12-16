/**
 * 화면이 바뀔 때의 움직임입니다(정한 것 15 '화면 전환', 18).
 * - 앞으로(push): 새 화면이 오른쪽에서 들어오고, 옛 화면은 왼쪽으로 30% 비켜나며 조금 옅어집니다.
 * - 뒤로(back): 반대로, 옛 화면이 오른쪽으로 나가고 앞 화면이 제자리로 옵니다.
 * - 겹쳐 바꿈(fade): 새 화면이 옛 화면 위에 서서히 나타납니다. 옛 화면은 다 덮일 때까지 그대로 둬서 중간에 하얘지지 않습니다.
 * - 머리 아래만 겹쳐 바꿈(body): 조건 화면에서 대화로 갈 때입니다. 머리와 그린이는 바로 바뀌고 그 아래만 서서히 바뀝니다.
 * - 없음(none): 휴대폰이 옆으로 밀어 뒤로 가기를 이미 보여 줬을 때입니다.
 * 나가는 화면은 누를 수 없습니다(inert). '동작 줄이기'에서는 모두 겹쳐 바꿈 150ms입니다.
 */
import {useState, type CSSProperties, type ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {AnimatePresence, motion, useIsPresent, useReducedMotion, type TargetAndTransition, type Variants} from 'motion/react';
import {wasNativeSwipe} from './useBackClose';

export type ScreenId = 'intro' | 'connect' | 'entry' | 'survey' | 'feedback' | 'condition' | 'chat' | 'detail' | 'reserved' | 'privacy';
type Kind = 'push' | 'back' | 'fade' | 'body' | 'reduced' | 'none';

const MotionStack = motion.create(VStack);
// 시나리오 창과 같은 곡선입니다. 천천히 출발해 부드럽게 멈춥니다.
const GLIDE = [0.4, 0, 0.1, 1] as const;
const SECONDS: Record<Kind, number> = {push: 0.4, back: 0.34, fade: 0.24, body: 0.24, reduced: 0.15, none: 0};

// 다 덮인 화면은 조금 더 두었다가 지웁니다. 그 화면에 있던 시트가 내려가는 도중에 잘리지 않게 합니다.
const COVERED_SECONDS = 0.6;

const LAYER: CSSProperties = {position: 'absolute', inset: 0, backgroundColor: 'var(--color-background-body)'};

// 'body'에서 새 화면의 머리 아래만 서서히 보이게 하는 가림입니다. --pa-swap이 0에서 1로 갑니다.
const BODY_MASK = 'linear-gradient(#000 calc(var(--pa-chat-top) - 16px), rgb(0 0 0 / var(--pa-swap)) var(--pa-chat-top))';

const ENTER: Record<Kind, TargetAndTransition> = {
  push: {x: '100%', opacity: 1, zIndex: 2},
  back: {x: '-30%', opacity: 0.8, zIndex: 0},
  fade: {x: 0, opacity: 0, zIndex: 2},
  reduced: {x: 0, opacity: 0, zIndex: 2},
  body: {x: 0, opacity: 1, zIndex: 2, '--pa-swap': 0, maskImage: BODY_MASK},
  none: {x: 0, opacity: 1, zIndex: 2},
};

const SCREEN: Variants = {
  enter: (kind: Kind) => ENTER[kind],
  center: (kind: Kind) => ({x: 0, opacity: 1, '--pa-swap': 1, transition: {duration: SECONDS[kind], ease: GLIDE}, transitionEnd: {zIndex: 1, maskImage: 'none'}}),
  leave: (kind: Kind) =>
    kind === 'push'
      ? {x: '-30%', opacity: 0.8, zIndex: 0, transition: {duration: SECONDS.push, ease: GLIDE, zIndex: {duration: 0}}}
      : kind === 'back'
        ? {x: '100%', zIndex: 2, transition: {duration: SECONDS.back, ease: GLIDE, zIndex: {duration: 0}}}
        : {opacity: 0, zIndex: 0, transition: {duration: 0.01, delay: kind === 'none' ? 0 : COVERED_SECONDS, zIndex: {duration: 0}}},
};

/** 들어갔다가 같은 길로 돌아오는 화면 짝입니다. 그 밖에는 겹쳐 바꿉니다. */
const FORWARD: [ScreenId, ScreenId][] = [['intro', 'connect'], ['chat', 'detail'], ['chat', 'reserved'], ['chat', 'privacy']];
function kindOf(from: ScreenId, to: ScreenId): Kind {
  if (FORWARD.some(([a, b]) => a === from && b === to)) return 'push';
  if (FORWARD.some(([a, b]) => a === to && b === from)) return wasNativeSwipe() ? 'none' : 'back';
  // 두 화면 모두 같은 자리에 그린이가 있어, 머리까지 겹치면 두 마리로 보입니다.
  if (from === 'condition' && to === 'chat') return 'body';
  return 'fade';
}

function Layer({id, kind, children}: {id: ScreenId; kind: Kind; children: ReactNode}) {
  const isPresent = useIsPresent();
  return (
    <MotionStack
      data-screen={id}
      data-leaving={isPresent ? undefined : ''}
      inert={!isPresent}
      custom={kind}
      variants={SCREEN}
      initial="enter"
      animate="center"
      exit="leave"
      style={LAYER}>
      {children}
    </MotionStack>
  );
}

export default function ScreenSwap({id, children}: {id: ScreenId; children: ReactNode}) {
  const isReduced = useReducedMotion();
  const [shown, setShown] = useState<{id: ScreenId; kind: Kind}>({id, kind: 'fade'});
  if (shown.id !== id) setShown({id, kind: kindOf(shown.id, id)});
  const kind = isReduced && shown.kind !== 'body' ? 'reduced' : shown.kind;
  return (
    <AnimatePresence initial={false} custom={kind}>
      <Layer key={id} id={id} kind={kind}>
        {children}
      </Layer>
    </AnimatePresence>
  );
}
