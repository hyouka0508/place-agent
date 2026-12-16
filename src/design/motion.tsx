/**
 * 움직임 공통 부품(정한 것 15, 2026-12-16 재원 님 "전체 인터랙션 매끄럽게 전문가처럼 설계해줘").
 * 시안과 '눌러 보는 흐름' 페이지(#/flow)가 같이 씁니다. 운영 화면은 src/components/chatMotion.tsx 등이 같은 값을 따릅니다.
 *
 * 값의 근거
 * - 시간은 테마의 --pa-duration-2..6(100~300ms)과 Astryx --duration-medium-max(400ms)를 초로 옮긴 것입니다.
 * - 곡선은 --pa-ease-standard / enter / exit / enter-expressive와 같은 숫자입니다. motion/react가 CSS 변수를 못 읽어서 숫자로 둡니다.
 * - 손으로 끄는 것(시트, 서랍)을 놓을 때만 스프링을 씁니다. 손의 속도를 이어받아야 끊기지 않아서입니다(튀지 않게 bounce 0).
 *
 * 모든 부품은 처음 그릴 때는 움직이지 않습니다(AnimatePresence initial={false}). 그래서 시안 한 장을 찍을 때는 다 열린 모습이 바로 보이고,
 * 흐름 페이지에서 열고 닫을 때만 움직입니다.
 *
 * '동작 줄이기'(prefers-reduced-motion)나 흐름 페이지의 '움직임 줄이기'를 켜면 위치·크기 변화는 없애고 투명도만 150ms로 바꿉니다.
 */
import {createContext, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject} from 'react';
import {AnimatePresence, MotionConfig, motion, useReducedMotion, type PanInfo, type Transition} from 'motion/react';
import {AppIcon, LiquidGlass, type AppIconName} from './index';
import {Row, SP, T} from './parts';

/* ---------- 값 ---------- */

/** 시간(초). 이름은 쓰임새입니다. */
export const DUR = {
  /** 누르는 순간(--pa-duration-2 100ms). */
  press: 0.1,
  /** 색·체크·칩 고름, 누름 풀림(--pa-duration-3 150ms). */
  quick: 0.15,
  /** 사라짐, 작은 것의 나타남, 화면 안 단계 바뀜(--pa-duration-4 200ms). */
  small: 0.2,
  /** 토스트 등장, 카드 펼침, 뒤로 가기(--pa-duration-5 250ms). */
  medium: 0.25,
  /** 시트·서랍·화면 전환 등장(--pa-duration-6 300ms). */
  large: 0.3,
  /** 결과 확정처럼 한 번만 눈에 띄게(--duration-medium-max 400ms). */
  emphasis: 0.4,
} as const;

type Bezier = [number, number, number, number];
export const EASE: Record<'standard' | 'enter' | 'exit' | 'expressive', Bezier> = {
  standard: [0.35, 0, 0.35, 1],
  enter: [0, 0, 0.15, 1],
  exit: [0.35, 0, 1, 1],
  expressive: [0.03, 0.4, 0.1, 1],
};

/** 누를 때 줄어드는 비율. 카드·줄은 테마 --pa-press-scale-card(0.985), 버튼은 조금 더, 작은 원형 버튼은 더 잘 보이게. */
export const PRESS = {card: 0.985, button: 0.97, icon: 0.92} as const;

/** 손으로 끄는 것의 기준. */
export const GESTURE = {
  /** 시트 높이의 이 비율 넘게 끌어내리면 닫혀요. */
  sheetCloseRatio: 0.25,
  /** 이 속도(px/s) 넘게 휙 내리면 거리가 짧아도 닫혀요. */
  flickSpeed: 500,
  /** 서랍을 이만큼(px) 넘게 왼쪽으로 밀면 닫혀요. */
  drawerClosePx: 80,
  /** 화면 왼쪽 가장자리 이 폭(px)에서 오른쪽으로 끌면 서랍이 열려요. */
  edge: 20,
} as const;

/* ---------- 움직임 줄이기 ---------- */

type Prefs = {reduce?: boolean; slow?: number};
const PrefsContext = createContext<Prefs>({});

/** 흐름 페이지의 '움직임 줄이기'와 '느리게 보기'를 아래 부품에 전합니다. reduce가 없으면 기기 설정을 따릅니다. */
export function MotionPrefs({reduce, slow = 1, children}: Prefs & {children: ReactNode}) {
  return (
    <PrefsContext.Provider value={{reduce, slow}}>
      <MotionConfig reducedMotion={reduce === undefined ? 'user' : reduce ? 'always' : 'never'}>{children}</MotionConfig>
    </PrefsContext.Provider>
  );
}

/** 지금 움직임을 줄여야 하는지와 시간 배율. t(초)로 감싸면 느리게 보기가 반영돼요. */
export function useMotion() {
  const system = useReducedMotion() ?? false;
  const {reduce, slow = 1} = useContext(PrefsContext);
  const isReduced = reduce ?? system;
  const t = (seconds: number) => seconds * slow;
  /** 들어올 때/나갈 때/자리 안에서의 기본 전환. 줄이기면 투명도만 150ms. */
  const tr = {
    enter: (d: number = DUR.large, ease: Bezier = EASE.enter): Transition => (isReduced ? {duration: t(DUR.quick)} : {duration: t(d), ease}),
    exit: (d: number = DUR.small): Transition => (isReduced ? {duration: t(DUR.quick)} : {duration: t(d), ease: EASE.exit}),
    standard: (d: number = DUR.medium): Transition => (isReduced ? {duration: t(DUR.quick)} : {duration: t(d), ease: EASE.standard}),
    /** 손을 놓은 뒤 제자리로 가는 움직임. 손의 속도를 이어받아요. */
    settle: (): Transition => (isReduced ? {duration: 0} : {type: 'spring', bounce: 0, visualDuration: t(DUR.large)}),
    /** 핀·내 말풍선처럼 '톡' 튀어나오는 것(살짝만 튐). */
    pop: (): Transition => (isReduced ? {duration: t(DUR.quick)} : {type: 'spring', bounce: 0.2, visualDuration: t(DUR.medium)}),
  };
  return {isReduced, t, tr};
}

/* ---------- 누름 ---------- */

/**
 * 누를 수 있는 것 하나. 누르는 동안 살짝 작아지고(PRESS) 아주 옅게 어두워져요. 손을 떼면 150ms로 돌아와요.
 * kind: card(카드·줄), button(큰 버튼·칩), icon(원형 아이콘 버튼).
 */
export function Press({kind = 'card', label, onPress, isSelected, children, style}: {kind?: keyof typeof PRESS; label?: string; onPress?: () => void; isSelected?: boolean; children: ReactNode; style?: CSSProperties}) {
  const {isReduced, t} = useMotion();
  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-pressed={isSelected}
      onClick={onPress}
            whileTap={isReduced ? undefined : {scale: PRESS[kind], transition: {duration: t(DUR.press), ease: EASE.standard}}}
      transition={{duration: t(DUR.quick), ease: EASE.standard}}
      style={{appearance: 'none', border: 0, padding: 0, margin: 0, background: 'none', font: 'inherit', color: 'inherit', textAlign: 'start', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', display: 'block', ...style}}>
      {children}
    </motion.button>
  );
}

/* ---------- 바뀌는 글·숫자 ---------- */

/** 글이나 숫자가 바뀔 때 옛 것은 위로 빠지고 새 것은 아래에서 올라와요(200ms). k가 바뀔 때만 움직여요. */
export function Swap({k, children, dir = 'up', style}: {k: string | number; children: ReactNode; dir?: 'up' | 'down'; style?: CSSProperties}) {
  const {isReduced, tr} = useMotion();
  const d = isReduced ? 0 : dir === 'up' ? 6 : -6;
  return (
    <span style={{display: 'inline-grid', overflow: 'hidden', verticalAlign: 'bottom', ...style}}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={k} style={{gridArea: '1 / 1'}} initial={{opacity: 0, y: d}} animate={{opacity: 1, y: 0, transition: tr.enter(DUR.small)}} exit={{opacity: 0, y: -d, transition: tr.exit(DUR.quick)}}>
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** 막대 길이(투표 비율 등). 값이 바뀌면 250ms로 늘어나요. */
export function Bar({value, tone = 'var(--color-accent)', height = 8}: {value: number; tone?: string; height?: number}) {
  const {tr} = useMotion();
  return (
    <div style={{height, borderRadius: height, background: 'var(--color-background-muted)', overflow: 'hidden'}}>
      <motion.div initial={false} animate={{width: `${Math.max(0, Math.min(1, value)) * 100}%`}} transition={tr.standard()} style={{height: '100%', borderRadius: height, background: tone}} />
    </div>
  );
}

/** 고른 것에 붙는 체크. 켜질 때 0.6배에서 커지며 나타나요(150ms). */
export function CheckPop({on, size = 'sm', tone = 'accent'}: {on: boolean; size?: 'xs' | 'sm' | 'md'; tone?: 'accent' | 'positive'}) {
  const {isReduced, tr} = useMotion();
  return (
    <AnimatePresence initial={false}>
      {on && (
        <motion.span key="check" style={{display: 'inline-flex'}} initial={{opacity: 0, scale: isReduced ? 1 : 0.6}} animate={{opacity: 1, scale: 1, transition: tr.pop()}} exit={{opacity: 0, transition: tr.exit(DUR.quick)}}>
          <AppIcon name="checkCircle" size={size} tone={tone} />
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/** 고른 핀처럼 '톡' 커지는 것. selected면 1.15배, 아니면 1배. */
export function PopScale({selected, children, scale = 1.15, origin = '50% 100%'}: {selected: boolean; children: ReactNode; scale?: number; origin?: string}) {
  const {isReduced, tr} = useMotion();
  return (
    <motion.div initial={false} animate={{scale: selected && !isReduced ? scale : 1}} transition={selected ? tr.pop() : tr.standard(DUR.quick)} style={{transformOrigin: origin, zIndex: selected ? 2 : 1, position: 'relative'}}>
      {children}
    </motion.div>
  );
}

/* ---------- 펼침 ---------- */

/**
 * 카드 안 더 보기. 높이가 250ms로 늘고, 안의 글은 50ms 늦게 나타나요. 닫을 때는 200ms.
 * height를 'auto'에서 0으로 움직이면 motion이 높이를 잠깐 0으로 두고 재서, 맨 아래를 보던 대화가 한 번에 당겨져요(46px, 2026-12-16).
 * 그래서 격자 줄 크기(0fr ↔ 1fr)를 움직여요.
 */
export function Expand({open, children}: {open: boolean; children: ReactNode}) {
  const {isReduced, t, tr} = useMotion();
  const closed = isReduced ? '1fr' : '0fr';
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="body"
          style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)'}}
          initial={{gridTemplateRows: closed, opacity: 0}}
          animate={{gridTemplateRows: '1fr', opacity: 1, transition: {gridTemplateRows: tr.standard(DUR.medium), opacity: {...tr.enter(DUR.small), delay: isReduced ? 0 : t(0.05)}}}}
          exit={{gridTemplateRows: closed, opacity: 0, transition: {gridTemplateRows: tr.exit(DUR.small), opacity: tr.exit(DUR.quick)}}}>
          <div style={{overflow: 'hidden', minHeight: 0}}>{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** 펼침 꺾쇠. 열리면 180도 돌아요(200ms). */
export function Chevron({open, size = 'sm'}: {open: boolean; size?: 'xs' | 'sm' | 'md'}) {
  const {tr} = useMotion();
  return (
    <motion.span style={{display: 'inline-flex'}} initial={false} animate={{rotate: open ? 180 : 0}} transition={tr.standard(DUR.small)}>
      <AppIcon name="chevronDown" size={size} tone="secondary" />
    </motion.span>
  );
}

/* ---------- 시트 ---------- */

/**
 * 끌어서 닫는 바텀 시트. 열릴 때 300ms(강조 곡선)로 올라오고 뒤 막이 0→32% 어두워져요. 닫힐 때 200ms.
 * 손잡이나 시트를 아래로 끌면 손을 따라오고, 높이의 25%를 넘거나 휙 내리면 닫혀요. 덜 끌면 제자리로 돌아가요.
 * 위로는 거의 안 끌려요(5%만 따라옴). 뒤 막을 누르거나 Esc를 눌러도 닫혀요.
 * 겉모습은 SheetFrame과 같아요(위 모서리 24, 손잡이 36×5, 제목 20, shadow-2).
 */
export function MotionSheet({open, onClose, title, children, height = '62%', footer, closeLabel = '닫기'}: {open: boolean; onClose: () => void; title: string; children: ReactNode; height?: string; footer?: ReactNode; closeLabel?: string}) {
  const {isReduced, tr} = useMotion();
  const panel = useRef<HTMLDivElement>(null);
  useEsc(open, onClose);
  const onDragEnd = (_: unknown, info: PanInfo) => {
    const h = panel.current?.offsetHeight ?? 500;
    if (info.offset.y > h * GESTURE.sheetCloseRatio || info.velocity.y > GESTURE.flickSpeed) onClose();
  };
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div key="scrim" aria-hidden onClick={onClose} style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} initial={{opacity: 0}} animate={{opacity: 1, transition: tr.enter(DUR.large, EASE.standard)}} exit={{opacity: 0, transition: tr.exit()}} />
      )}
      {open && (
        <motion.div
          key="sheet"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          drag={isReduced ? false : 'y'}
          dragConstraints={{top: 0, bottom: 0}}
          dragElastic={{top: 0.05, bottom: 1}}
          dragTransition={{bounceStiffness: 500, bounceDamping: 40}}
          onDragEnd={onDragEnd}
          initial={{y: isReduced ? 0 : '100%', opacity: isReduced ? 0 : 1}}
          animate={{y: 0, opacity: 1, transition: tr.enter(DUR.large, EASE.expressive)}}
          exit={{y: isReduced ? 0 : '100%', opacity: isReduced ? 0 : 1, transition: tr.exit()}}
          style={{position: 'absolute', insetInline: 0, bottom: 0, height, zIndex: 5, borderRadius: '24px 24px 0 0', boxShadow: 'var(--pa-shadow-2)', display: 'flex', flexDirection: 'column', background: 'var(--color-background-body, #fff)', touchAction: 'none'}}>
          <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0', cursor: 'grab'}} />
          <Row style={{justifyContent: 'space-between', paddingInline: SP.gutter, paddingTop: SP.chips}}>
            <T role="title" weight="bold" as="h2">{title}</T>
            <button type="button" onClick={onClose} style={{appearance: 'none', border: 0, background: 'none', padding: 0, minWidth: 44, minHeight: 44, cursor: 'pointer'}}>
              <T role="body" weight="bold" tone="secondary">{closeLabel}</T>
            </button>
          </Row>
          <div style={{flex: 1, overflow: 'auto', padding: SP.gutter, paddingTop: SP.block, display: 'flex', flexDirection: 'column', gap: SP.component}}>{children}</div>
          {footer && <div style={{padding: SP.gutter, paddingTop: SP.component, display: 'flex', flexDirection: 'column', gap: SP.chips}}>{footer}</div>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function useEsc(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const on = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [active, onClose]);
}

/* ---------- 서랍(버드처럼 뒤에서 드러남) ---------- */

/**
 * 대화 기록 서랍. 메뉴는 화면 뒤에 깔려 있고, 열면 대화 화면이 오른쪽으로 밀리며 메뉴가 드러나요(네이버 버드 18 참고, 재원 님 2026-12-16).
 * - 열림: 대화 화면이 오른쪽으로 (폭 - 남김)만큼 밀리고(남김 = 폭의 20%, 44~72: 402면 72, 320이면 64), 0.94배로 줄며, 모서리가 24로 둥글어지고, 24% 어두워져요. 300ms 등장 곡선.
 * - 메뉴: 왼쪽에서 24px 덜 와 있다가 화면과 함께 제자리로 오고 옅은 데서 또렷해져요(뒤에서 따라오는 느낌, 겹쳐 움직이는 깊이).
 * - 닫힘: 밀린 화면을 누르거나, 왼쪽으로 끌거나(80px 또는 휙), Esc. 250ms 퇴장 곡선. 손을 놓으면 스프링으로 제자리.
 * - 열기: 메뉴 버튼, 또는 화면 왼쪽 가장자리 20px에서 오른쪽으로 끌기.
 * - 열려 있는 동안 밀린 화면 안은 누를 수 없어요(누르면 닫힘). 초점은 메뉴로 가고, 닫히면 메뉴 버튼으로 돌아가요.
 */
export function PushDrawer({open, onOpen, onClose, menu, children, peek = 72, menuBg = 'var(--color-background-muted, #F2F4F6)'}: {open: boolean; onOpen?: () => void; onClose: () => void; menu: ReactNode; children: ReactNode; peek?: number; menuBg?: string}) {
  const {isReduced, t} = useMotion();
  const box = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(402);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.offsetWidth));
    ro.observe(el);
    setW(el.offsetWidth);
    return () => ro.disconnect();
  }, []);
  useEsc(open, onClose);
  useEffect(() => {
    if (open) menuRef.current?.focus();
  }, [open]);
  // 남기는 폭은 화면 폭의 20%(44~72). 좁은 폭·큰 글자에서 메뉴 칸이 너무 좁아지지 않게 하고, 남은 부분은 누르는 영역 44를 지켜요.
  const keep = Math.max(44, Math.min(peek, Math.round(w * 0.2)));
  const shift = w - keep;
  const go: Transition = isReduced ? {duration: t(DUR.quick)} : {duration: t(open ? DUR.large : DUR.medium), ease: open ? EASE.enter : EASE.exit};
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (open && (info.offset.x < -GESTURE.drawerClosePx || info.velocity.x < -GESTURE.flickSpeed)) onClose();
    if (!open && (info.offset.x > GESTURE.drawerClosePx || info.velocity.x > GESTURE.flickSpeed)) onOpen?.();
  };
  return (
    <div ref={box} style={{position: 'relative', height: '100%', overflow: 'hidden', background: menuBg}}>
      <motion.div
        ref={menuRef}
        tabIndex={-1}
        aria-hidden={!open}
        inert={!open}
        initial={false}
        animate={{x: open || isReduced ? 0 : -24, opacity: open ? 1 : isReduced ? 0 : 0.5}}
        transition={go}
        style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: shift, outline: 'none'}}>
        {menu}
      </motion.div>
      <motion.div
        initial={false}
        animate={{x: open ? (isReduced ? shift : shift) : 0, scale: open && !isReduced ? 0.94 : 1, borderRadius: open ? 24 : 0}}
        transition={go}
        drag={isReduced ? false : 'x'}
        dragListener={open}
        dragConstraints={{left: 0, right: 0}}
        dragElastic={{left: 0.6, right: 0.05}}
        onDragEnd={onDragEnd}
        data-parked={open ? 'true' : undefined}
        style={{position: 'absolute', inset: 0, overflow: 'hidden', transformOrigin: '0% 50%', boxShadow: open ? 'var(--pa-shadow-2)' : 'none', background: 'var(--color-background-body, #fff)'}}>
        <div inert={open} style={{height: '100%'}}>{children}</div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div key="dim" data-flow-ignore aria-label="대화 화면으로 돌아가기" role="button" onClick={onClose} style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.24)', cursor: 'pointer'}} initial={{opacity: 0}} animate={{opacity: 1, transition: go}} exit={{opacity: 0, transition: go}} />
          )}
        </AnimatePresence>
        {!open && onOpen && !isReduced && (
          <motion.div aria-hidden drag="x" dragConstraints={{left: 0, right: 0}} dragElastic={0} onDragEnd={onDragEnd} style={{position: 'absolute', top: 72, bottom: 0, left: 0, width: GESTURE.edge, touchAction: 'pan-y'}} />
        )}
      </motion.div>
    </div>
  );
}

/* ---------- 토스트 ---------- */

/**
 * 완료 알약 토스트(어두운 유리). 입력창 위에 아래에서 12px 올라오며 250ms로 나타나고, 3초(되돌리기가 있으면 5초) 뒤 200ms로 사라져요.
 * 새 토스트가 오면 옛 것은 바로 빠지고 새 것이 나타나요(한 번에 하나). 위로 휙 밀어도 사라져요.
 */
export function MotionToast({id, text, icon = 'voted', onDone, ms, action, bottom = 132}: {id: string | number | null; text: string; icon?: AppIconName; onDone: () => void; ms?: number; action?: {label: string; onPress: () => void}; bottom?: number}) {
  const {isReduced, tr} = useMotion();
  const life = ms ?? (action ? 5000 : 3000);
  useEffect(() => {
    if (id === null) return;
    const timer = window.setTimeout(onDone, life);
    return () => window.clearTimeout(timer);
  }, [id, life, onDone]);
  return (
    <div role="status" aria-live="polite" style={{position: 'absolute', left: 0, right: 0, bottom, display: 'flex', justifyContent: 'center', zIndex: 6, pointerEvents: 'none'}}>
      <AnimatePresence initial={false} mode="popLayout">
        {id !== null && (
          <motion.div
            key={id}
            drag={isReduced ? false : 'y'}
            dragConstraints={{top: 0, bottom: 0}}
            dragElastic={{top: 0.6, bottom: 0.1}}
            onDragEnd={(_, info) => (info.offset.y < -24 || info.velocity.y < -GESTURE.flickSpeed) && onDone()}
            initial={{opacity: 0, y: isReduced ? 0 : 12, scale: isReduced ? 1 : 0.96}}
            animate={{opacity: 1, y: 0, scale: 1, transition: tr.enter(DUR.medium)}}
            exit={{opacity: 0, y: isReduced ? 0 : -6, transition: tr.exit()}}
            style={{pointerEvents: 'auto'}}>
            <LiquidGlass tone="clear" shape="pill" elevation="floating" isRow vAlign="center" gap={1.5} paddingInline={4} height={44}>
              <AppIcon name={icon} size="sm" tone="onAccent" />
              <T role="body" weight="bold" tone="onAccent" style={{whiteSpace: 'nowrap'}}>{text}</T>
              {action && (
                <button type="button" onClick={action.onPress} style={{appearance: 'none', border: 0, background: 'none', padding: '0 0 0 8px', cursor: 'pointer'}}>
                  <T role="body" weight="bold" tone="onAccent" style={{textDecoration: 'underline', textUnderlineOffset: 3}}>{action.label}</T>
                </button>
              )}
            </LiquidGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- 화면 전환 ---------- */

export type Transit = 'push' | 'back' | 'up' | 'down' | 'fade' | 'none';

/**
 * 화면이 바뀔 때. 앞으로 가면(push) 새 화면이 오른쪽에서 들어오고 옛 화면은 왼쪽으로 30% 비켜나며 살짝 어두워져요(300ms).
 * 뒤로(back)는 반대로 250ms. 따로 떠 있는 흐름(설문, 네이버 연결)은 아래에서 올라오고(up) 끝나면 내려가요(down).
 * 같은 화면 안 상태만 바뀌면(fade) 200ms로 겹쳐 바뀌어요.
 */
export function ScreenTransition({id, kind, children}: {id: string; kind: Transit; children: ReactNode}) {
  const {isReduced, t} = useMotion();
  const k: Transit = isReduced && kind !== 'none' ? 'fade' : kind;
  const forward = k === 'push' || k === 'up';
  const d = t(k === 'push' || k === 'up' ? DUR.large : k === 'fade' ? DUR.small : DUR.medium);
  const ease = forward ? EASE.enter : k === 'fade' ? EASE.standard : EASE.exit;
  const enterFrom: Record<Transit, object> = {push: {x: '100%'}, back: {x: '-30%', opacity: 0.9}, up: {y: '100%'}, down: {opacity: 1}, fade: {opacity: 0}, none: {}};
  const exitTo: Record<Transit, object> = {push: {x: '-30%', opacity: 0.9}, back: {x: '100%'}, up: {opacity: 1, scale: 0.96}, down: {y: '100%'}, fade: {opacity: 0}, none: {}};
  const onTop = k === 'push' || k === 'up' || k === 'fade';
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', background: '#000'}}>
      <AnimatePresence initial={false} custom={k}>
        <motion.div
          key={id}
          custom={k}
          initial={{x: 0, y: 0, opacity: 1, scale: 1, ...enterFrom[k]}}
          animate={{x: 0, y: 0, opacity: 1, scale: 1, transition: k === 'none' ? {duration: 0} : {duration: d, ease}}}
          exit={{...exitTo[k], zIndex: onTop ? 0 : 2, transition: k === 'none' ? {duration: 0} : {duration: d, ease}}}
          style={{position: 'absolute', inset: 0, zIndex: onTop ? 1 : 0, background: 'var(--color-background-body, #fff)', boxShadow: k === 'push' || k === 'up' ? 'var(--pa-shadow-2)' : 'none'}}>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- 스크롤 헤더 ---------- */

/** 스크롤에 따라 헤더 유리가 짙어지는 정도(0~1). 맨 위에서는 0, 24px 내리면 1. 경계선은 1일 때만 보여요. */
export function useScrollGlass(ref: RefObject<HTMLElement | null>, distance = 24) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const on = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setV(Math.min(1, Math.max(0, el.scrollTop / distance))));
    };
    el.addEventListener('scroll', on, {passive: true});
    return () => {
      el.removeEventListener('scroll', on);
      cancelAnimationFrame(frame);
    };
  }, [ref, distance]);
  return v;
}

/* ---------- 기다림 ---------- */

/**
 * 기다리는 동안의 한 줄. 300ms 안에 끝나면 아무것도 안 보이고(깜빡임 방지), 그 뒤로 점 세 개 → 6초 넘으면 "조금 오래 걸리고 있어요"로 바뀌어요.
 * 한번 보이면 적어도 500ms는 보여 줘요(바로 사라지는 깜빡임 방지).
 */
export function useWaitStage(busy: boolean) {
  const [stage, setStage] = useState<'idle' | 'dots' | 'long'>('idle');
  const shownAt = useRef(0);
  useEffect(() => {
    if (!busy) {
      const left = Math.max(0, 500 - (performance.now() - shownAt.current));
      const timer = window.setTimeout(() => setStage('idle'), stage === 'idle' ? 0 : left);
      return () => window.clearTimeout(timer);
    }
    const a = window.setTimeout(() => {
      shownAt.current = performance.now();
      setStage('dots');
    }, 300);
    const b = window.setTimeout(() => setStage('long'), 6000);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
    // stage는 일부러 빼요: busy가 바뀔 때만 다시 잽니다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [busy]);
  return stage;
}

/** 점 세 개(에이전트가 쓰는 중). 점마다 150ms 늦게 커졌다 작아져요. 움직임 줄이기면 멈춘 점 세 개. */
export function Dots({tone = 'var(--color-text-secondary)'}: {tone?: string}) {
  const {isReduced} = useMotion();
  return (
    <span role="img" aria-label="쓰는 중" style={{display: 'inline-flex', gap: 4, alignItems: 'center', height: 22}}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{width: 6, height: 6, borderRadius: 6, background: tone, display: 'block'}}
          animate={isReduced ? {opacity: 0.6} : {opacity: [0.35, 1, 0.35], scale: [0.85, 1, 0.85]}}
          transition={isReduced ? {duration: 0} : {duration: 0.9, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15}}
        />
      ))}
    </span>
  );
}

/* ---------- 넘기기 위치 ---------- */

/** 옆으로 넘기는 묶음의 위치 점입니다. 지금 자리만 길게 보입니다. */
export function PageDots({count, at}: {count: number; at: number}) {
  const {tr} = useMotion();
  return (
    <Row aria-hidden style={{justifyContent: 'center', gap: 'var(--pa-icon-gap-sm)'}}>
      {Array.from({length: count}, (_, index) => (
        <motion.span key={index} initial={false} animate={{width: index === at ? 16 : 6}} transition={tr.standard(DUR.large)} style={{height: 6, borderRadius: 6, backgroundColor: index === at ? 'var(--color-text-primary)' : 'var(--pa-color-radio-border)'}} />
      ))}
    </Row>
  );
}
