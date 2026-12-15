/**
 * 2판 네이버 연동 화면(피그마 907:336)의 서비스 목록입니다. 6개 서비스를 선 있는 카드 안에 한 줄씩 늘어놓고, 줄마다 펼칩니다.
 *
 * - 줄 전체(아이콘, 이름, 설명, 화살표)가 펼치기 버튼입니다(aria-expanded). 오른쪽 동그라미는 따로 떨어진 체크 버튼이라서
 *   동그라미를 눌러도 펼쳐지지 않고, 줄을 눌러도 켜고 꺼지지 않습니다. 버튼 안에 버튼을 넣지 않습니다.
 * - 펼친 내용은 서비스 이름과 같은 자리(아이콘 뒤)에서 시작하고 '가져와요', '이렇게 써요', '보지 않아요' 순서입니다.
 *   피그마는 가져와요와 보지 않아요만 있고, '이렇게 써요'(그린이가 실제로 쓰는 예시 말)는 2026-12-16 팀 요청으로 더했습니다.
 * - 한 번에 한 줄만 펼칩니다. 높이가 부드럽게 바뀌고, '동작 줄이기'가 켜져 있으면 바로 바뀝니다.
 *   펼친 뒤 내용이 화면 아래로 넘치면 가장 가까운 넘기는 영역을 그만큼 내립니다(scrollIntoView는 바깥 창까지 움직여서 쓰지 않습니다).
 *
 * 색과 크기는 팀 테마 토큰입니다. 피그마의 초록 상자(#E6F6EC, #137A43)는 아바타 초록과 같은 값이라 --pa-color-person-green-*를 씁니다.
 */
import {useId, type CSSProperties, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {usePressFeedback} from '@astryxdesign/core/hooks';
import {interactionOverlayStyles} from '@astryxdesign/core/utils';
import {Check, ChevronDown, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {mascotMedia} from '../../assets';
import type {NaverService, ServiceId} from '../../assets/services/naverServices';
import {AGENT_NAME} from '../../shared/people';
import SelectionMark from '../SelectionMark';
import {ServiceIcon} from '../onboarding';

const MotionVStack = motion.create(VStack);

/** 아이콘 받침 36(피그마 그대로)입니다. */
const ICON_SIZE = 36;
/** 펼친 내용과 줄 사이 선은 서비스 이름과 같은 자리에서 시작합니다: 줄 왼쪽 16 + 아이콘 36 + 간격 12. */
const TEXT_START = 'calc(var(--spacing-4) + var(--spacing-9) + var(--spacing-3))';
/** 한국어가 낱말 가운데서 줄이 바뀌지 않게 하고, 그래도 넘치면 어디서든 줄을 바꿉니다. */
const WRAP: CSSProperties = {wordBreak: 'keep-all', overflowWrap: 'anywhere'};
/** 작은 글(13/18) 한 줄 높이입니다. 상자 안 체크·엑스 아이콘을 첫 줄 가운데에 맞출 때 씁니다. */
const SUPPORTING_LINE = 'calc(var(--text-supporting-size) * var(--text-supporting-leading))';

const BUTTON_RESET: CSSProperties = {
  appearance: 'none',
  margin: 0,
  border: 'none',
  backgroundColor: 'transparent',
  color: 'inherit',
  font: 'inherit',
  textAlign: 'start',
  cursor: 'pointer',
  WebkitTapHighlightColor: 'transparent',
  // 누르면 팀 테마 규칙(data-astryx-pressable)으로 살짝 작아집니다. Pressable과 같은 움직임입니다.
  transition: 'transform var(--duration-fast) var(--ease-standard)',
};
const ROW_BUTTON: CSSProperties = {
  ...BUTTON_RESET,
  flex: '1 1 0',
  minWidth: 0,
  paddingBlock: 'var(--spacing-3)',
  paddingInlineStart: 'var(--spacing-4)',
  paddingInlineEnd: 0,
};
// 체크 버튼은 보이는 동그라미(22)보다 넓게 누를 수 있도록 줄 높이 전체와 화살표 뒤 12, 카드 오른쪽 16까지 차지합니다.
const CHECK_BUTTON: CSSProperties = {
  ...BUTTON_RESET,
  alignSelf: 'stretch',
  paddingBlock: 0,
  paddingInlineStart: 'var(--spacing-3)',
  paddingInlineEnd: 'var(--spacing-4)',
};
const CHEVRON: CSSProperties = {flexShrink: 0, transition: 'transform var(--duration-medium) var(--ease-standard)'};
const BOX: CSSProperties = {borderRadius: 'var(--pa-radius-notice)'};
const TAKE_BOX: CSSProperties = {...BOX, backgroundColor: 'var(--pa-color-person-green-bg)'};
const USE_BOX: CSSProperties = {...BOX, backgroundColor: 'var(--color-accent-muted)'};
const SKIP_BOX: CSSProperties = {...BOX, backgroundColor: 'var(--color-background-muted)'};
const BUBBLE: CSSProperties = {
  backgroundColor: 'var(--color-background-body)',
  borderRadius: 'var(--radius-inner) var(--pa-radius-notice) var(--pa-radius-notice) var(--pa-radius-notice)',
};
const MASCOT: CSSProperties = {width: 'var(--spacing-5)', height: 'var(--spacing-5)', borderRadius: 'var(--pa-radius-full)', objectFit: 'cover', flexShrink: 0};
const ITEM_TEXT: CSSProperties = {...WRAP, flex: '1 1 0', minWidth: 0, color: 'var(--pa-color-text-mid)'};

/** 펼치고 접는 움직임입니다. 팀 테마의 --ease-standard와 같은 곡선입니다. */
const EASE = [0.24, 1, 0.4, 1] as const;
const OPEN = {height: 'auto', opacity: 1};
const CLOSED = {height: 0, opacity: 0};

type ServiceAccordionProps = {
  services: readonly NaverService[];
  on: Record<ServiceId, boolean>;
  openId: ServiceId | null;
  onToggle: (id: ServiceId, isOn: boolean) => void;
  onOpenChange: (id: ServiceId, isOpen: boolean) => void;
  /** 연결을 마친 뒤처럼 켜고 끄지 못하게 할 때 씁니다. 펼치기는 그대로 됩니다. */
  isLocked?: boolean;
};

export function ServiceAccordion({services, on, openId, onToggle, onOpenChange, isLocked = false}: ServiceAccordionProps) {
  return (
    // 누름 표시가 카드의 둥근 모서리 밖으로 나가지 않게 자릅니다.
    <Card width="100%" padding={0} style={{overflow: 'hidden'}}>
      <VStack paddingBlock={1}>
        {services.map((service, index) => (
          <VStack key={service.id}>
            {index > 0 && (
              <VStack style={{paddingInlineStart: TEXT_START, paddingInlineEnd: 'var(--spacing-4)'}}>
                <Divider />
              </VStack>
            )}
            <ServiceRow
              service={service}
              isOn={on[service.id]}
              isOpen={openId === service.id}
              isLocked={isLocked}
              onToggle={(isOn) => onToggle(service.id, isOn)}
              onOpenChange={(isOpen) => onOpenChange(service.id, isOpen)}
            />
          </VStack>
        ))}
      </VStack>
    </Card>
  );
}

type ServiceRowProps = {
  service: NaverService;
  isOn: boolean;
  isOpen: boolean;
  isLocked: boolean;
  onToggle: (isOn: boolean) => void;
  onOpenChange: (isOpen: boolean) => void;
};

function ServiceRow({service, isOn, isOpen, isLocked, onToggle, onOpenChange}: ServiceRowProps) {
  const detailId = useId();
  const isReducedMotion = useReducedMotion() ?? false;
  const rowPress = usePressFeedback();
  const checkPress = usePressFeedback();
  const transition = isReducedMotion ? {duration: 0} : {duration: 0.26, ease: EASE};
  // Stack의 속성 목록에 없는 button 속성(type, aria-*, role)은 Pressable처럼 객체로 묶어 넘깁니다.
  const rowButton = {
    as: 'button' as const,
    type: 'button',
    gap: 3 as const,
    vAlign: 'center' as const,
    'aria-expanded': isOpen,
    'aria-controls': isOpen ? detailId : undefined,
    onClick: () => onOpenChange(!isOpen),
    xstyle: interactionOverlayStyles.backgroundImage,
    style: ROW_BUTTON,
    ...rowPress,
  };
  const checkButton = {
    as: 'button' as const,
    type: 'button',
    role: 'checkbox',
    'aria-checked': isOn,
    'aria-label': `${service.name} 기록 가져오기`,
    disabled: isLocked,
    hAlign: 'center' as const,
    vAlign: 'center' as const,
    onClick: () => onToggle(!isOn),
    xstyle: interactionOverlayStyles.backgroundImage,
    style: {...CHECK_BUTTON, cursor: isLocked ? 'default' : 'pointer'},
    ...checkPress,
  };

  return (
    <VStack id={`connect-row-${service.id}`}>
      <HStack vAlign="center">
        <HStack {...rowButton}>
          <ServiceIcon id={service.id} size={ICON_SIZE} isOff={!isOn} />
          <VStack gap={0.5} style={{flex: '1 1 0', minWidth: 0}}>
            <Text size="lg" weight="bold" color={isOn ? 'primary' : 'secondary'} style={WRAP}>
              {service.name}
            </Text>
            <Text type="supporting" style={WRAP}>
              {service.line}
            </Text>
          </VStack>
          <Icon icon={ChevronDown} size="sm" color="secondary" style={{...CHEVRON, transform: isOpen ? 'rotate(180deg)' : 'none'}} />
        </HStack>
        <HStack {...checkButton}>
          <SelectionMark isSelected={isOn} />
        </HStack>
      </HStack>
      <AnimatePresence initial={false}>
        {isOpen && (
          <MotionVStack
            key="detail"
            id={detailId}
            initial={CLOSED}
            animate={OPEN}
            exit={CLOSED}
            transition={transition}
            onAnimationComplete={(definition: unknown) => {
              // 펼칠 때만(높이 auto로 끝날 때) 넘기는 영역을 맞춥니다.
              if ((definition as {height?: unknown} | undefined)?.height === 'auto') revealInScroller(document.getElementById(`connect-row-${service.id}`), isReducedMotion);
            }}
            style={{overflow: 'hidden'}}>
            <VStack gap={2} paddingBlockEnd={4} style={{flexShrink: 0, paddingInlineStart: TEXT_START, paddingInlineEnd: 'var(--spacing-4)'}}>
              <ListBox title="가져와요" items={service.takes} tone="take" />
              <UsageBox service={service} />
              <ListBox title="보지 않아요" items={service.skips} tone="skip" />
            </VStack>
          </MotionVStack>
        )}
      </AnimatePresence>
    </VStack>
  );
}

function ListBox({title, items, tone}: {title: string; items: readonly string[]; tone: 'take' | 'skip'}) {
  const isTake = tone === 'take';
  return (
    <VStack gap={1.5} padding={3} style={isTake ? TAKE_BOX : SKIP_BOX}>
      <Text size="sm" weight="bold" style={{color: isTake ? 'var(--pa-color-person-green-text)' : 'var(--color-text-secondary)'}}>
        {title}
      </Text>
      <VStack as="ul" gap={1} style={{margin: 0, padding: 0, listStyle: 'none'}}>
        {items.map((item) => (
          <HStack as="li" key={item} gap={1.5} vAlign="start">
            <HStack vAlign="center" style={{height: SUPPORTING_LINE, flexShrink: 0}}>
              <Icon
                icon={isTake ? Check : X}
                size="xsm"
                style={{color: isTake ? 'var(--pa-color-person-green-text)' : 'var(--color-icon-secondary)', strokeWidth: 3}}
              />
            </HStack>
            <Text type="supporting" style={ITEM_TEXT}>
              {item}
            </Text>
          </HStack>
        ))}
      </VStack>
    </VStack>
  );
}

/** '이렇게 써요': 그린이가 이 기록으로 하는 말을 말풍선 하나로 보여 줍니다(토스의 '이렇게 써요' 예시 카드처럼 한 문장). */
function UsageBox({service}: {service: NaverService}) {
  return (
    <VStack gap={2} padding={3} style={USE_BOX}>
      <HStack gap={1.5} vAlign="center" wrap="wrap">
        <img src={mascotMedia.Default.image} alt={AGENT_NAME} style={MASCOT} />
        <Text size="sm" weight="bold" color="accent">
          이렇게 써요
        </Text>
        <Text size="sm" color="secondary" style={WRAP}>
          {service.usage.when}
        </Text>
      </HStack>
      <VStack paddingBlock={2} paddingInline={3} style={BUBBLE}>
        <Text style={WRAP}>
          {service.usage.parts.map((part, index) => (part.strong ? <Strong key={index}>{part.text}</Strong> : part.text))}
        </Text>
      </VStack>
    </VStack>
  );
}

function Strong({children}: {children: ReactNode}) {
  return (
    <Text as="span" weight="bold" color="inherit">
      {children}
    </Text>
  );
}

/** 가장 가까운 위아래로 넘기는 조상입니다. */
function scrollerOf(element: HTMLElement): HTMLElement | null {
  for (let node = element.parentElement; node; node = node.parentElement) {
    const {overflowY} = getComputedStyle(node);
    if ((overflowY === 'auto' || overflowY === 'scroll') && node.scrollHeight > node.clientHeight) return node;
  }
  return null;
}

/** 펼친 줄이 넘기는 영역 아래로 넘치면 그만큼만 내립니다. 줄 머리가 위로 가려질 만큼은 내리지 않습니다. */
function revealInScroller(element: HTMLElement | null, isReducedMotion: boolean) {
  if (!element) return;
  const scroller = scrollerOf(element);
  if (!scroller) return;
  const box = element.getBoundingClientRect();
  const view = scroller.getBoundingClientRect();
  const margin = 16;
  const overflowBelow = box.bottom + margin - view.bottom;
  if (overflowBelow <= 0) return;
  const roomAbove = box.top - view.top - margin;
  const delta = Math.min(overflowBelow, Math.max(0, roomAbove));
  if (delta <= 0) return;
  scroller.scrollTo({top: scroller.scrollTop + delta, behavior: isReducedMotion ? 'auto' : 'smooth'});
}
