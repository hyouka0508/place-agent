/**
 * 추천 후보 목록입니다(G7 B, 2026-12-16).
 * 1순위는 큰 사진(3:2)과 이유, 조건 충족 줄로 크게 보여 주고, 2순위부터는 사진 64의 줄로 한 카드에 묶습니다.
 * 사진과 이름을 누르면 상세보기, 1순위의 조건 줄을 누르면 추천 근거가 열립니다. 다른 순위의 근거는 상세 화면의 조건 줄에서 봅니다.
 */
import type {ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {VStack} from '@astryxdesign/core/Stack';
import {Pressable} from '../components/Pressable';
import {AppIcon} from '../design';
import {Col, Hairline, Photo, RankDot, Row, SP, T, Tag} from '../design/parts';
import {PLACES, type Evidence, type PlaceId, type Ranked} from '../shared/places';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {placePhoto} from './cardHelpers';
import {CLAMP_2, FitLine, Meta, ReasonLine, Thumb, metaParts} from './pieces';
import {setReasonsPlace} from './v2helpers';

/** 추천 근거 시트를 여는 회색 줄입니다(후보 카드, 상세 화면). */
export function FitStrip({place, evidence, from, rank}: {place: PlaceId; evidence?: Evidence[]; from: string; rank?: number}) {
  const {openReasons} = useChat();
  if (!evidence?.length) return null;
  return (
    <Pressable
      isRow
      hAlign="between"
      vAlign="center"
      width="100%"
      label={`${PLACES[place].name} 제외된 조건 보기`}
      onClick={() => {
        setReasonsPlace(place);
        openReasons();
        logEvent('evidence_opened', {place, from, rank: rank ?? null});
      }}
      style={{flexWrap: 'wrap', rowGap: SP.tight, columnGap: SP.chips, minHeight: 'var(--pa-touch-target)', paddingInline: SP.component, paddingBlock: SP.chips, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
      <VStack style={{flex: '1 1 160px', minWidth: 0}}>
        <FitLine evidence={evidence} />
      </VStack>
      <Row style={{flexShrink: 0, marginInlineStart: 'auto', gap: 'var(--pa-icon-gap-sm)'}}>
        <T tone="secondary">제외된 조건</T>
        <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
      </Row>
    </Pressable>
  );
}

function FirstCandidate({item, rank}: {item: Ranked; rank: number}) {
  const {room, openDetail} = useChat();
  const name = PLACES[item.place].name;
  return (
    <Col gap="component">
      <Pressable label={`${rank}순위 ${name} 상세보기`} width="100%" hAlign="stretch" onClick={() => openDetail(item.place)} style={{gap: SP.component}}>
        <Photo src={placePhoto(item.place)} alt={`${name} 사진`} ratio="3 / 2">
          <RankDot n={rank} style={{position: 'absolute', left: 12, top: 12}} />
        </Photo>
        <Col gap="tight">
          <ReasonLine room={room} item={item} />
          <T role="subtitle" weight="bold" as="h3" style={CLAMP_2}>{name}</T>
          <Meta parts={metaParts(item.place, {hasCategory: true})} role="body" />
        </Col>
      </Pressable>
      <FitStrip place={item.place} evidence={item.evidence} from="candidate_card" rank={rank} />
    </Col>
  );
}

export function CandidateRow({item, rank, isNew = false}: {item: Ranked; rank: number; isNew?: boolean}) {
  const {room, openDetail} = useChat();
  const name = PLACES[item.place].name;
  return (
    <Pressable isRow width="100%" vAlign="center" label={`${rank}순위 ${name} 상세보기`} onClick={() => openDetail(item.place)}
      style={{gap: SP.component, minHeight: 80, paddingBlock: SP.chips, flexWrap: 'nowrap'}}>
      <Thumb place={item.place} rank={rank} />
      <Col gap="tight" style={{flex: 1}}>
        {isNew && <Row><Tag label="새로 찾은 곳" /></Row>}
        <ReasonLine room={room} item={item} />
        <T role="label" weight="bold" style={CLAMP_2}>{name}</T>
        {/* 카드 폭이 말풍선만큼 좁아서 한 줄에 들어가는 짧은 글을 씁니다. 몇 번 출구인지는 상세에서 봅니다. */}
        <Meta parts={metaParts(item.place, {isShort: true})} />
      </Col>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </Pressable>
  );
}

/** from: 이 순서부터만 그립니다('추가 후보 받기'로 뒤에 붙은 목록). isNew: '새로 찾은 곳' 이름표를 붙일 후보를 고릅니다. */
export function CandidateList({places, from = 0, isNew, footer}: {places: Ranked[]; from?: number; isNew?: (item: Ranked) => boolean; footer?: ReactNode}) {
  const hasFirst = from === 0 && places.length > 0;
  const rows = places.map((item, index) => ({item, rank: index + 1})).slice(hasFirst ? 1 : from);
  return (
    <Card width="100%">
      {hasFirst && <FirstCandidate item={places[0]} rank={1} />}
      {hasFirst && rows.length > 0 && <Hairline style={{marginBlock: `${SP.component} ${SP.tight}`}} />}
      <Col gap="tight">
        {rows.map(({item, rank}, index) => (
          <Col key={item.place} gap="tight">
            {index > 0 && <Hairline />}
            <CandidateRow item={item} rank={rank} isNew={isNew?.(item)} />
          </Col>
        ))}
      </Col>
      {footer && <VStack style={{marginBlockStart: SP.component}}>{footer}</VStack>}
    </Card>
  );
}

/** 후보 한 곳만 보여 주는 카드입니다(그린이가 답에 붙이는 가게). */
export function PlaceCandidate({item, rank}: {item: Ranked; rank: number}) {
  return (
    <Card width="100%">
      <Col gap="chips">
        <CandidateRow item={item} rank={rank} />
        <FitStrip place={item.place} evidence={item.evidence} from="place_card" rank={rank} />
      </Col>
    </Card>
  );
}
