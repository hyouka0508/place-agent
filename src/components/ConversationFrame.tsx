import {DrawerHost} from './conversationLayout';
import {useMemo, useState, type ReactNode} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {useReducedMotion} from 'motion/react';

export default function ConversationFrame({children}: {children: ReactNode}) {
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const host = useMemo(() => ({target, setOpen}), [target]);
  return (
    <DrawerHost value={host}>
      <VStack width="100%" style={{position: 'relative', overflow: 'clip', flex: '1 1 0', minHeight: 0, backgroundColor: 'var(--pa-drawer-bg)'}}>
        <VStack width="100%" inert={open} style={{
          flex: '1 1 0', minHeight: 0, position: 'relative', overflow: 'clip',
          backgroundColor: 'var(--color-background-body)', transformOrigin: 'left center',
          opacity: open ? .78 : 1, transform: open ? 'translateX(var(--pa-drawer-width)) scale(.935)' : 'none',
          borderRadius: open ? 28 : 0, boxShadow: open ? '-12px 0 36px rgba(17, 34, 58, 0.14), 0 0 0 0.5px rgba(17, 34, 58, 0.08)' : 'none',
          transition: reduce ? 'none' : 'opacity var(--duration-medium), transform var(--duration-medium) var(--ease-entrance), border-radius var(--duration-medium) var(--ease-entrance)',
        }}>
          {children}
        </VStack>
        <VStack ref={setTarget} style={{position: 'static', height: 0}} />
      </VStack>
    </DrawerHost>
  );
}
