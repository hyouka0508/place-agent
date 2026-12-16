/**
 * 네이버 연결 화면의 서비스 목록입니다(G2 A, 2026-12-16). 바깥 상자 없이 한 줄씩 늘어놓고, 줄마다 펼칩니다.
 *
 * - 줄(로고, 이름, 설명, 꺾쇠)이 펼치기 버튼입니다(aria-expanded). 오른쪽 단추(switch)는 따로 떨어져 있어
 *   단추를 눌러도 펼쳐지지 않고, 줄을 눌러도 켜고 꺼지지 않습니다. 버튼 안에 버튼을 넣지 않습니다.
 * - 펼친 내용은 회색 면 하나에 '가져와요', '보지 않아요', '이렇게 써요' 순서입니다. 색은 켠 단추에만 씁니다.
 * - 한 번에 한 줄만 펼칩니다. 펼친 뒤 내용이 화면 아래로 넘치면 가장 가까운 넘기는 영역을 그만큼 내립니다.
 */
import {useEffect, useRef} from 'react';
import {useReducedMotion} from 'motion/react';
import {naverServiceIcons} from '../../assets';
import type {NaverService, ServiceId} from '../../assets/services/naverServices';
import {AppIcon} from '../../design';
import {Chevron, Expand} from '../../design/motion';
import {B, Col, Hairline, Row, SP, Switch, T} from '../../design/parts';
import {Pressable} from '../Pressable';
import {glideTo} from '../smoothScroll';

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
    <Col>
      <Hairline />
      {services.map((service) => (
        <Col key={service.id}>
          <ServiceRow
            service={service}
            isOn={on[service.id]}
            isOpen={openId === service.id}
            isLocked={isLocked}
            onToggle={(isOn) => onToggle(service.id, isOn)}
            onOpenChange={(isOpen) => onOpenChange(service.id, isOpen)}
          />
          <Hairline />
        </Col>
      ))}
    </Col>
  );
}

/** 서비스 로고입니다. 회색 받침 없이 그림만 둡니다. */
export function ServiceLogo({id, size = 32, isOff = false}: {id: ServiceId; size?: number; isOff?: boolean}) {
  return <img src={naverServiceIcons[id]} alt="" width={size} height={size} style={{display: 'block', flexShrink: 0, objectFit: 'contain', borderRadius: size / 4, opacity: isOff ? 0.4 : 1}} />;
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
  const row = useRef<HTMLElement>(null);
  const wasOpen = useRef(isOpen);
  const isReduced = useReducedMotion() ?? false;
  useEffect(() => {
    if (isOpen && !wasOpen.current) revealInScroller(row.current, isReduced);
    wasOpen.current = isOpen;
  }, [isOpen, isReduced]);
  return (
    <Col ref={row}>
      <Row gap="component">
        <Pressable isRow vAlign="center" isExpanded={isOpen} onClick={() => onOpenChange(!isOpen)} style={{flex: 1, minWidth: 0, gap: SP.component, minHeight: 64, paddingBlock: SP.chips}}>
          <ServiceLogo id={service.id} isOff={!isOn} />
          <Col gap="tight" style={{flex: 1}}>
            <T role="label" weight="bold" tone={isOn ? 'primary' : 'secondary'}>{service.name}</T>
            <T role="caption" tone="secondary">{service.line}</T>
          </Col>
          <Chevron open={isOpen} size="md" />
        </Pressable>
        <Switch isOn={isOn} label={`${service.name} 기록 가져오기`} isDisabled={isLocked} onChange={onToggle} />
      </Row>
      <Expand open={isOpen}>
        <Col gap="component" style={{padding: SP.gutter, marginBlockEnd: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
          <Facts title="가져와요" items={service.takes} isTake />
          <Facts title="보지 않아요" items={service.skips} />
          <Hairline />
          <Col gap="chips">
            <T role="caption" weight="bold" tone="secondary">{`이렇게 써요 · ${service.usage.when}`}</T>
            <T isMultiline as="p">
              {service.usage.parts.map((part, index) => (part.strong ? <B key={index}>{part.text}</B> : part.text))}
            </T>
          </Col>
        </Col>
      </Expand>
    </Col>
  );
}

function Facts({title, items, isTake = false}: {title: string; items: readonly string[]; isTake?: boolean}) {
  return (
    <Col gap="chips">
      <T role="caption" weight="bold" tone={isTake ? 'primary' : 'secondary'}>{title}</T>
      <Col as="ul" gap="chips" style={{margin: 0, padding: 0, listStyle: 'none'}}>
        {items.map((item) => (
          <Row as="li" key={item} gap="chips" align="flex-start">
            <AppIcon name={isTake ? 'check' : 'close'} size="sm" tone="secondary" style={{marginBlockStart: 3, flexShrink: 0, ...(isTake ? {color: 'var(--pa-color-check)'} : {})}} />
            <T tone={isTake ? 'primary' : 'secondary'} isMultiline>{item}</T>
          </Row>
        ))}
      </Col>
    </Col>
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

/** 펼치는 줄이 넘기는 영역 아래로 넘치면 그만큼만 내립니다. 펼쳐지는 동안 함께 움직이고, 줄 머리가 위로 가려질 만큼은 내리지 않습니다. */
function revealInScroller(element: HTMLElement | null, isReduced: boolean) {
  const scroller = element && scrollerOf(element);
  if (!element || !scroller) return;
  const margin = 16;
  glideTo(scroller, () => {
    const box = element.getBoundingClientRect();
    const view = scroller.getBoundingClientRect();
    const below = box.bottom + margin - view.bottom;
    const above = box.top - view.top - margin;
    return scroller.scrollTop + Math.max(0, Math.min(below, Math.max(0, above)));
  }, isReduced);
}
