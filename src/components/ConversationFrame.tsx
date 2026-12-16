import {DrawerHost} from './conversationLayout';
import {useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {useReducedMotion} from 'motion/react';

// 겹치는 순서: 사이드바(0) < 본 화면(1) < 밀린 화면을 누르는 자리(2) < 사이드바에서 연 대화(3). 사이드바는 본 화면 뒤에 깔려 있습니다.
const FRAME: CSSProperties = {
  position: 'relative', isolation: 'isolate', overflow: 'clip', flex: '1 1 0', minHeight: 0, backgroundColor: 'var(--pa-drawer-bg)',
};
// 본 화면의 그림자입니다. 본 화면 왼쪽에 붙어 함께 움직이며, 다 밀리면 사이드바 전체를 덮습니다.
// 둥근 모서리 뒤까지 어둡도록 모서리만큼 본 화면 밑으로 들어가 있습니다.
const SHADE: CSSProperties = {
  position: 'absolute', insetBlock: 0, insetInlineEnd: 'calc(100% - var(--pa-drawer-page-radius))',
  width: 'calc(var(--pa-drawer-width) + var(--pa-drawer-page-radius))', pointerEvents: 'none',
  backgroundImage: 'var(--pa-drawer-shade)',
};
const VEIL: CSSProperties = {position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none', backgroundColor: 'var(--color-background-body)'};

export default function ConversationFrame({children}: {children: ReactNode}) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const page = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const host = useMemo(() => ({
    target,
    setOpen,
    drag: (px: number | null) => {
      const style = page.current?.style;
      if (px !== null) {
        style?.setProperty('--pa-drawer-drag', `${Math.min(0, px)}px`);
        style?.setProperty('--pa-drawer-time', '0ms');
      } else {
        style?.removeProperty('--pa-drawer-time');
        style?.setProperty('--pa-drawer-drag', '0px');
      }
    },
  }), [target]);
  useLayoutEffect(() => {
    if (open) page.current?.style.removeProperty('--pa-drawer-drag');
  }, [open]);
  const timing = `var(--pa-drawer-time, var(${open ? '--pa-drawer-open' : '--pa-drawer-close'})) var(--pa-drawer-ease)`;
  return (
    <DrawerHost value={host}>
      <VStack width="100%" style={FRAME}>
        <VStack ref={page} width="100%" inert={open} style={{
          flex: '1 1 0', minHeight: 0, position: 'relative', zIndex: 1,
          transform: open ? 'translateX(calc(var(--pa-drawer-width) + var(--pa-drawer-drag, 0px)))' : 'none',
          transition: reduce ? 'none' : `transform ${timing}`,
        }}>
          <VStack aria-hidden style={SHADE} />
          <VStack width="100%" style={{
            flex: '1 1 0', minHeight: 0, position: 'relative', overflow: 'clip',
            backgroundColor: 'var(--color-background-body)',
            borderRadius: open ? 'var(--pa-drawer-page-radius)' : 0,
            boxShadow: open ? '0 0 0 0.5px rgba(17, 34, 58, 0.06), -2px 0 18px rgba(17, 34, 58, 0.1)' : 'none',
            transition: reduce ? 'none' : `border-radius ${timing}`,
          }}>
            {children}
            {/* 밀린 화면은 희게 옅어져 지금은 메뉴를 보는 중임을 알립니다. */}
            <VStack aria-hidden style={{...VEIL, opacity: open ? 0.5 : 0, transition: reduce ? 'none' : `opacity ${timing}`}} />
          </VStack>
        </VStack>
        <VStack ref={setTarget} style={{position: 'static', height: 0}} />
      </VStack>
    </DrawerHost>
  );
}
