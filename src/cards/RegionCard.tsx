/**
 * 만날 지역 카드입니다(G5 C, 2026-12-16).
 * 지도 한 장에 후보 지역을 모두 놓고, 아래 칸을 옆으로 넘기며 지역을 비교합니다. 넘기면 지도의 초록 점과 점선, 버튼 글이 따라 바뀝니다.
 * 넘기기를 모르는 사람도 볼 수 있도록 '다른 지역 보기' 글 버튼을 함께 둡니다. 정하는 행동은 버튼 하나입니다.
 * 시간은 모두 방이 계산한 값(hubs)이고 화면에서 새로 만들지 않습니다.
 */
import {useRef, useState, type CSSProperties} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {useReducedMotion} from 'motion/react';
import {CardButton} from '../components/ActionChip';
import NaverMapView, {type LabelAt} from '../components/NaverMapView';
import {Pressable} from '../components/Pressable';
import {AppIcon} from '../design';
import {Bar, Chevron, Expand, PageDots} from '../design/motion';
import {Avatar, Col, Hairline, Row, SP, T, Tag} from '../design/parts';
import {HUB_LOCATIONS, START_LOCATIONS, type LatLng} from '../shared/locations';
import {josa, type UserId} from '../shared/people';
import {countWord, nameOf, type HubView, type Room} from '../shared/room';
import {ORIGINS, isOriginId} from '../shared/v2/travel';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {useIsLatest} from './cardHelpers';
import {TextButton} from './pieces';
import {originName} from './v2helpers';

/** 출발 좌표입니다. 응답자는 고른 출발지, 친구는 대본 출발지입니다. */
function startPoint(room: Room, id: UserId): LatLng {
  const start = room.people[id].conditions?.start;
  return start && isOriginId(start) ? {lat: ORIGINS[start].lat, lng: ORIGINS[start].lng} : START_LOCATIONS[id];
}

/** 교대와 강남, 사당과 이수가 가까워서 이름표 자리를 나눕니다. */
const LABEL_AT: Record<string, LabelAt> = {gyodae: 'below', sadang: 'left', gangnam: 'above', isu: 'above'};
/** 강북에서 출발하면 이름표를 점 옆에 둡니다. 아래에 두면 강남 쪽 이름표와 겹칩니다. */
const startLabelAt = (point: LatLng): LabelAt => (point.lat > 37.53 ? 'right' : 'below');

const TRACK: CSSProperties = {
  display: 'flex', gap: SP.chips, overflowX: 'auto', overscrollBehaviorX: 'contain', scrollSnapType: 'x mandatory', scrollbarWidth: 'none',
  marginInline: `calc(-1 * ${SP.gutter})`, paddingInline: SP.gutter, scrollPaddingInline: SP.gutter,
};

export function RegionCard({entryId, hubs = [], people: shown}: {entryId: number; hubs?: HubView[]; people?: UserId[]}) {
  const {room, send, isSending} = useChat();
  const isActive = useIsLatest(entryId, 'region') && room.recommend === 'region';
  const [at, setAt] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const track = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  if (!hubs.length) return null;
  const hub = hubs[Math.min(at, hubs.length - 1)];
  const people = shown ?? hubs[0].legs.map((leg) => leg.who);
  const waiting = room.people.seoyeon.cond !== 'submitted' && !people.includes('seoyeon');

  const panelOf = (index: number) => track.current?.children[index] as HTMLElement | undefined;
  const goTo = (index: number) => {
    const first = panelOf(0);
    const next = panelOf(index);
    if (first && next) track.current?.scrollTo({left: next.offsetLeft - first.offsetLeft, behavior: reduced ? 'instant' : 'smooth'});
  };
  const onScroll = (element: HTMLElement) => {
    const first = panelOf(0);
    const second = panelOf(1);
    if (!first || !second) return;
    const next = Math.max(0, Math.min(hubs.length - 1, Math.round(element.scrollLeft / (second.offsetLeft - first.offsetLeft))));
    if (next === at) return;
    setAt(next);
    logEvent('region_change_request', {source: 'swipe', hub: hubs[next].hub});
  };

  return (
    <Card width="100%" padding={0} style={{overflow: 'hidden'}}>
      <NaverMapView
        isBleed
        hasSketch
        label={`출발지와 후보 지역 ${hubs.length}곳 지도. ${hubs.map((item) => `${item.area} ${item.longest}분`).join(', ')}`}
        markers={[
          ...people.map((id) => ({key: id, position: startPoint(room, id), label: originName(id, room.people[id].conditions), hasDot: true, labelAt: startLabelAt(startPoint(room, id))})),
          ...hubs.map((item) => ({
            key: item.hub,
            position: HUB_LOCATIONS[item.hub],
            label: `${item.area} ${item.longest}분`,
            hasDot: true,
            isCenter: item === hub,
            isMuted: item !== hub,
            labelAt: LABEL_AT[item.hub] ?? 'below',
          })),
        ]}
        routes={people.map((id) => ({key: `${id}-${hub.hub}`, from: startPoint(room, id), to: HUB_LOCATIONS[hub.hub]}))}
      />
      <Col gap="component" style={{padding: SP.gutter}}>
        <HStack ref={track} role="group" aria-label="만날 지역 비교" onScroll={(event) => onScroll(event.currentTarget)} style={TRACK}>
          {hubs.map((item, index) => (
            <RegionPanel key={item.hub} room={room} hub={item} isOn={index === at} isWaiting={waiting} isOpen={isOpen} hasNext={hubs.length > 1}
              onSelect={() => goTo(index)}
              onToggle={() => {
                if (!isOpen) logEvent('travel_detail_opened', {hub: item.hub});
                setIsOpen(!isOpen);
              }} />
          ))}
        </HStack>
        {hubs.length > 1 && <PageDots count={hubs.length} at={at} />}
        <Col gap="tight">
          <CardButton
            variant="primary"
            label={`${josa(hub.area, '으로', '로')} 정하기`}
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'chooseRegion', region: hub.hub})}
          />
          {isActive && hubs.length > 1 && <TextButton label="다른 지역 보기" onClick={() => goTo((at + 1) % hubs.length)} />}
        </Col>
      </Col>
    </Card>
  );
}

type PanelProps = {room: Room; hub: HubView; isOn: boolean; isWaiting: boolean; isOpen: boolean; hasNext: boolean; onSelect: () => void; onToggle: () => void};

function RegionPanel({room, hub, isOn, isWaiting, isOpen, hasNext, onSelect, onToggle}: PanelProps) {
  const legs = [...hub.legs].sort((a, b) => b.minutes - a.minutes);
  const hasTransit = legs.some((leg) => leg.mode === 'transit');
  return (
    <Col
      as="section"
      aria-label={`${hub.station} 근처`}
      onClick={isOn ? undefined : onSelect}
      style={{flex: hasNext ? '0 0 calc(100% - 28px)' : '1 0 100%', boxSizing: 'border-box', scrollSnapAlign: 'start', scrollSnapStop: 'always', paddingInline: SP.component, paddingBlockStart: SP.component,
        borderRadius: 'var(--pa-radius-photo)', border: `1.5px solid ${isOn ? 'var(--color-accent)' : 'var(--color-border)'}`, backgroundColor: 'var(--color-background-surface)', transition: 'border-color var(--pa-duration-3) var(--pa-ease-standard)'}}>
      <Row gap="chips" style={{flexWrap: 'wrap', rowGap: SP.tight}}>
        <T role="label" weight="bold">{`${hub.station} 근처`}</T>
        <Tag label={!hasTransit ? '자동차' : hub.transfers ? `환승 최대 ${hub.transfers}회` : '환승 없이'} />
      </Row>
      <T role="subtitle" weight="bold" as="h3" style={{marginBlockStart: SP.text}}>{`${countWord(legs.length)} 분 모두 ${hub.longest}분 안에 와요`}</T>
      <T tone="secondary" isMultiline style={{marginBlockStart: SP.tight}}>{hub.gap > 0 ? `서로 ${hub.gap}분 차이` : '걸리는 시간이 같아요'}</T>
      <Row role="list" style={{flexWrap: 'wrap', columnGap: SP.gutter, rowGap: SP.chips, marginBlockStart: SP.component}}>
        {legs.map((leg) => (
          <Row key={leg.who} role="listitem" aria-label={`${nameOf(room, leg.who)} ${leg.minutes}분`} style={{gap: 'var(--pa-icon-gap-md)'}}>
            <Avatar who={leg.who} letter={nameOf(room, leg.who).slice(0, 1)} size={24} />
            <T role="label" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${leg.minutes}분`}</T>
          </Row>
        ))}
        {isWaiting && (
          <Row role="listitem" style={{gap: 'var(--pa-icon-gap-md)'}}>
            <Avatar who="seoyeon" letter={nameOf(room, 'seoyeon').slice(0, 1)} size={24} isWaiting />
            <T role="caption" tone="secondary">고르는 중</T>
          </Row>
        )}
      </Row>
      <Hairline style={{marginBlockStart: SP.component}} />
      <Pressable isRow hAlign="between" vAlign="center" width="100%" isDisabled={!isOn} isExpanded={isOpen} onClick={onToggle} style={{minHeight: 'var(--pa-touch-target)'}}>
        <T weight="medium" tone="secondary">사람별 이동 보기</T>
        <Chevron open={isOpen} />
      </Pressable>
      <Expand open={isOpen}>
        <Col gap="component" style={{paddingBlock: `${SP.text} ${SP.component}`}}>
          {legs.map((leg) => (
            <Col key={leg.who} gap="text">
              <Row gap="component" align="flex-start">
                <Col gap="tight" style={{flex: 1}}>
                  <T role="label" weight="bold">{nameOf(room, leg.who)}</T>
                  <Row gap="text">
                    <AppIcon name={leg.mode === 'car' ? 'car' : 'subway'} size="sm" tone="secondary" />
                    <T role="caption" tone="secondary">
                      {[originName(leg.who, room.people[leg.who].conditions), leg.mode === 'car' ? '자동차' : leg.transfers ? `환승 ${leg.transfers}회` : '환승 없음'].join(' · ')}
                    </T>
                  </Row>
                </Col>
                <T role="label" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${leg.estimated ? '약 ' : ''}${leg.minutes}분`}</T>
              </Row>
              <VStack aria-hidden><Bar value={leg.minutes / hub.longest} tone="var(--pa-color-map-route)" height={4} /></VStack>
            </Col>
          ))}
          {legs.some((leg) => leg.estimated) && <T role="caption" tone="secondary">'약'이 붙은 시간은 거리로 어림한 값이에요.</T>}
        </Col>
      </Expand>
    </Col>
  );
}
