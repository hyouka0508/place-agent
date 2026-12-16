/**
 * 조건 취합, 지역, 추천, 후보 빼기 카드입니다(D01~D05, E01~E03). 2판(C2)에서 다시 다듬었습니다.
 *
 * - AggregateCard (D01 모인 조건): 사람마다 한 줄. 조건은 위계 순서(출발지 → 이동 수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것)로 씁니다.
 * - RegionCard (D02 만날 지역): 처음에는 추천 지역 한 줄만 보이고, '사람별 이동 보기'를 펼치면 사람마다 수단·분·환승이 나옵니다.
 * - RecommendCard (D03 추천, D04 다시 정리): 후보 카드는 지금 모양(EV A) 그대로. 기본 3곳이고 '추가 후보 받기'로 더 받습니다.
 * - PeekCard, RejectReasonCard, AdjustCard, ResearchCard: 1판 방을 그리기 위해 남겨 둡니다.
 * - ReasonsSheet (D05 추천 근거): 후보별로 맞지 않는 조건만 묶습니다.
 */
import {ActionChip, CardButton, SuggestionRow} from '../components/ActionChip';
import {Fragment, useState, type CSSProperties} from 'react';
import {Avatar} from '@astryxdesign/core/Avatar';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {AlertTriangle, CheckCircle2, ChevronRight} from 'lucide-react';
import {ConditionWarnings} from './ConditionWarnings';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Pressable} from '../components/Pressable';
import {ButtonRow, CardTitle, InfoRow, SectionLabel, StatusBand} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import PersonRow from '../components/PersonRow';
import PlaceSheet from '../components/PlaceSheet';
import {PEOPLE, josa, type UserId} from '../shared/people';
import {PLACES, type PlaceId, type Ranked} from '../shared/places';
import type {PlaceDetailKey} from '../pages/placeDetail';
import {
  countWord,
  currentPlaces,
  fullNameOf,
  hasMoreCandidates,
  invitedPeople,
  members,
  nameOf,
  notSubmitted,
  submitted,
  voteHostId,
  type Card as FeedCard,
  type HubView,
  type Room,
  type Widen,
} from '../shared/room';
import {useChat} from '../state/room';
import NaverMapView from '../components/NaverMapView';
import {HUB_LOCATIONS, START_LOCATIONS, type LatLng} from '../shared/locations';
import {ORIGINS, isOriginId} from '../shared/v2/travel';
import {CandidateMap, CompactCandidate, OptionCard, PlaceCandidate, RankRow} from './common';
import {placePhoto, useIsLatest} from './cardHelpers';
import {VotingCandidates} from './VoteCards';
import {logEvent} from '../survey/log';
import {useScreenLog} from '../survey/useScreenLog';
import {conditionLine, conditionSummary, findRanked, legText, originName, placeMetaLine, setReasonsPlace, useReasonsPlace} from './v2helpers';

/* ---------- D01 모인 조건 ---------- */

export function AggregateCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending, host} = useChat();
  const people = invitedPeople(room);
  const done = submitted(room).filter((id) => people.includes(id));
  const missing = notSubmitted(room);
  const isActive = useIsLatest(entryId, 'aggregate') && room.recommend === 'none' && room.voting === 'none';

  // 2026-12-15 사용자 요청: 조건 모임 카드는 지금처럼 쉽게. 사람마다 한 줄로, 조건은 위계 순서로 씁니다.
  const description = (id: UserId) => {
    const person = room.people[id];
    if (person.cond === 'submitted') return conditionLine(person, id, me) || '조건 없음';
    return '조건을 고르고 있어요 · 보통 1분 안에 와요';
  };

  return (
    <Card width="100%">
      <VStack gap={5}>
        <VStack gap={3}>
          <Text as="h3" size="xl" weight="bold">
            모인 조건
          </Text>
          <Text color="secondary">{`${people.length}명 중 ${done.length}명이 조건을 보냈어요.`}</Text>
        </VStack>
        <VStack gap={3}>
          {people.map((id) => (
            <PersonRow
              key={id}
              name={fullNameOf(room, id)}
              description={description(id)}
              color={PEOPLE[id].avatarColor}
              end={room.people[id].cond === 'submitted' ? <StatusChip label="완료" kind="done" /> : <StatusChip label="대기" kind="waiting" />}
            />
          ))}
        </VStack>
        <ButtonRow>
          {missing.length > 0 && (
            <CardButton variant="secondary" label="기다리기" isDisabled={!isActive || isSending} onClick={() => send({type: 'wait'})} />
          )}
          <CardButton
            variant="primary"
            label={room.regionFirst ? '식당 추천받기' : missing.length > 0 ? '먼저 추천받기' : '추천받기'}
            isDisabled={!isActive || isSending || done.length < 2 || !done.includes(host)}
            onClick={() => send({type: 'requestRecommend'})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

/* ---------- D02 만날 지역 ---------- */

/** 출발 좌표입니다. 응답자는 고른 출발지, 친구는 대본 출발지입니다. */
function startPoint(room: Room, id: UserId): LatLng {
  const start = room.people[id].conditions?.start;
  return start && isOriginId(start) ? {lat: ORIGINS[start].lat, lng: ORIGINS[start].lng} : START_LOCATIONS[id];
}

/** 지도 타일이 없을 때도 G5 C 시안처럼 출발지·점선 경로·만날 지역 초록 알약을 그리는 경량 SVG 지도입니다. */
function RegionRouteMap({hub, room}: {hub: HubView; room: Room}) {
  const anchors = [
    {x: 310, y: 82, dx: 0, dy: -22},
    {x: 68, y: 128, dx: 0, dy: 24},
    {x: 204, y: 36, dx: 52, dy: 4},
  ];
  const center = {x: 186, y: 92};
  return (
    <VStack
      role="img"
      aria-label={`${hub.station} 중심 경로 지도`}
      style={{
        position: 'relative',
        width: '100%',
        height: 'var(--pa-map-height)',
        borderRadius: 'var(--pa-radius-photo)',
        overflow: 'hidden',
        backgroundColor: 'var(--pa-color-map-bg)',
        border: '1px solid var(--color-border)',
      }}>
      <svg viewBox="0 0 360 170" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style={{display: 'block'}}>
        <rect width="360" height="170" fill="#EDF2F7" />
        {/* 부드러운 간선 도로망 */}
        <path d="M-10 46 L370 28 M-10 112 L370 124 M120 -10 L166 180 M248 -10 L214 180" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
        <path d="M20 -10 L86 180 M292 -10 L338 180 M-10 78 L370 84" stroke="#E2EAF2" strokeWidth="2.5" />
        {/* 출발지 → 만날 지역 점선 경로 */}
        {hub.legs.slice(0, 3).map((legItem, idx) => {
          const pt = anchors[idx] ?? anchors[0];
          return (
            <line
              key={legItem.who}
              x1={pt.x}
              y1={pt.y}
              x2={center.x}
              y2={center.y}
              stroke="#2B7BF7"
              strokeWidth="2.2"
              strokeDasharray="5 4"
              strokeLinecap="round"
            />
          );
        })}
        {/* 출발지 점 + 역 이름표 */}
        {hub.legs.slice(0, 3).map((legItem, idx) => {
          const pt = anchors[idx] ?? anchors[0];
          const label = originName(legItem.who, room.people[legItem.who].conditions);
          const boxW = Math.max(54, label.length * 11 + 18);
          const lx = Math.max(8, Math.min(352 - boxW, pt.x + pt.dx - boxW / 2));
          const ly = Math.max(8, Math.min(138, pt.y + pt.dy - 11));
          return (
            <g key={legItem.who}>
              <circle cx={pt.x} cy={pt.y} r="6.5" fill="#2B7BF7" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x={lx} y={ly} width={boxW} height="22" rx="11" fill="#FFFFFF" stroke="#D7E0EA" strokeWidth="1" />
              <text x={lx + boxW / 2} y={ly + 15} textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E293B">
                {label}
              </text>
            </g>
          );
        })}
        {/* 만날 지역 초록 중심점 + 초록 알약 */}
        <circle cx={center.x} cy={center.y} r="10" fill="#00873A" stroke="#FFFFFF" strokeWidth="3" />
        <rect x={center.x - 48} y={center.y + 14} width="96" height="24" rx="12" fill="#00873A" />
        <text x={center.x} y={center.y + 30} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
          {hub.area} {hub.longest}분
        </text>
      </svg>
    </VStack>
  );
}

export function RegionCard({entryId, hubs = [], people: shown}: {entryId: number; hubs?: HubView[]; people?: UserId[]}) {
  const {room, send, isSending} = useChat();
  const isActive = useIsLatest(entryId, 'region') && room.recommend === 'region';
  const first = hubs[0];
  if (!first) return null;
  const people = shown ?? first.legs.map((leg) => leg.who);
  const legsOf = (id: UserId) => first.legs.find((leg) => leg.who === id);
  const maxTransfers = Math.max(...first.legs.map(leg => leg.transfers));
  const hasTransfers = first.legs.some(leg => leg.mode === 'transit');

  return (
    <Card width="100%">
      <VStack gap={4}>
        <NaverMapView
          label="출발 장소와 만날 지역 지도"
          markers={[
            ...people.map((id) => ({key: id, position: startPoint(room, id), label: nameOf(room, id), hasDot: true})),
            {key: 'center', position: HUB_LOCATIONS[first.hub], label: first.area, isCenter: true, hasDot: true, isLabelBelow: true},
          ]}
          routes={people.map((id) => ({key: id, from: startPoint(room, id), to: HUB_LOCATIONS[first.hub]}))}
          fallback={<RegionRouteMap hub={first} room={room} />}
        />
        {/* G5 C: 지역명·환승 칩 + 굵은 핵심 요약 + 사람별 이동 시간 한 줄 스트립 */}
        <VStack gap={2}>
          <HStack gap={2} vAlign="center">
            <Text size="base" weight="bold">
              {first.station} 근처
            </Text>
            <StatusChip label={hasTransfers ? (maxTransfers ? '환승 최대 ' + maxTransfers + '회' : '환승 없이') : '자동차'} kind="done" />
          </HStack>
          <VStack gap={0.5}>
            <Text size="lg" weight="bold" style={{wordBreak: 'keep-all'}}>
              {`${countWord(people.length)} 분 모두 ${first.longest}분 안에 와요`}
            </Text>
            {first.gap > 0 && (
              <Text type="supporting">
                {`서로 ${first.gap}분 차이`}
              </Text>
            )}
          </VStack>
          <HStack gap={3} vAlign="center" wrap="wrap" paddingBlockStart={1}>
            {people.map((id) => {
              const legItem = legsOf(id);
              const color = PEOPLE[id].avatarColor;
              const label = id === 'me' ? '나' : nameOf(room, id).slice(0, 1);
              return (
                <HStack key={id} gap={1.5} vAlign="center">
                  <HStack
                    style={{
                      '--pa-avatar-bg': `var(--pa-color-person-${color}-bg)`,
                      '--pa-avatar-text': `var(--pa-color-person-${color}-text)`,
                      flexShrink: 0,
                    } as CSSProperties}>
                    <Avatar name={label} size={24} tooltip={false} />
                  </HStack>
                  <Text size="base" weight="bold" hasTabularNumbers>
                    {legItem ? `${legItem.minutes}분` : '계산 중'}
                  </Text>
                </HStack>
              );
            })}
          </HStack>
        </VStack>
        <Divider />
        <Collapsible
          trigger={
            <HStack vAlign="center" style={TAP_ROW}>
              <Text weight="medium" color="secondary">
                사람별 이동 보기
              </Text>
            </HStack>
          }
          defaultIsOpen={false}
          onOpenChange={(isOpen) => isOpen && logEvent('travel_detail_opened', {hub: first.hub})}>
          <VStack gap={3} paddingBlockStart={2}>
            {people.map((id) => {
              const leg = legsOf(id);
              return (
                <InfoRow
                  key={id}
                  size="sm"
                  label={`${nameOf(room, id)} · ${originName(id, room.people[id].conditions)}`}
                  value={leg ? legText(leg) : '계산 중'}
                  isValueMuted={!leg}
                />
              );
            })}
            {first.legs.some((leg) => leg.estimated) && (
              <Text size="xsm" color="secondary">
                '약'이 붙은 시간은 거리로 어림한 값이에요.
              </Text>
            )}
          </VStack>
        </Collapsible>
        <ButtonRow>
          <CardButton
            variant="outline"
            label="다른 지역 보기"
            isDisabled={!isActive || isSending || hubs.length < 2}
            onClick={() => send({type: 'chooseRegion', region: 'other'})}
          />
          <CardButton
            variant="primary"
            label={`${josa(first.area, '으로', '로')} 정하기`}
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'chooseRegion', region: first.hub})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

/* ---------- D03, D04 추천 ---------- */

/** '후보 N곳 비교하고 투표하기' 버튼입니다. 세 사람 조건이 모두 모인 뒤에만 보입니다. */
/**
 * 대화 안에서는 카드 버튼과 같은 md(40, 14 Bold)로, 입력창 자리에 고정해 둘 때만 lg(52)로 그립니다(2026-12-16 검수: 대화 안의 lg가 너무 커 보였음).
 */
export function VoteStartButton({count, isFixed = false}: {count: number; isFixed?: boolean}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isWaitingWiden = room.rejected !== undefined && room.widened === undefined;
  const isWaitingRequest = !room.regionFirst && room.request?.state === 'shown';
  // 서연 조건을 기다리는 동안에는 버튼을 끄고 안내 한 줄만 둡니다. 눌러서 같은 안내 말이 두 번 쌓이지 않게 합니다(V1 검토 8).
  const isWaitingLast = room.recommend === 'provisional' && room.voting === 'none';
  const isDisabled = count === 0 || person.voteStarted || room.voting === 'revote' || room.voting === 'done' || isWaitingWiden || isWaitingLast;
  return (
    <VStack gap={2}>
      {room.voting === 'open' && !person.voteStarted && (
        <StatusBand title="투표가 시작됐어요" description="원하는 곳을 고른 뒤 투표를 완료해 주세요." />
      )}
      {isWaitingLast && !person.voteStarted && (
        <Text type="supporting" color="secondary">
          서연 님 조건이 오면 투표를 열 수 있어요.
        </Text>
      )}
      {isWaitingRequest && !person.voteStarted && (
        <Text type="supporting" color="secondary">
          서연 님 요청에 먼저 답하면 투표를 시작할 수 있어요.
        </Text>
      )}
      <Button
        size={isFixed ? 'lg' : 'md'}
        variant="primary"
        label={`후보 ${count}곳 비교하고 투표하기`}
        width="100%"
        isDisabled={isDisabled || isWaitingRequest}
        isLoading={isSending && !isDisabled && !isWaitingRequest}
        onClick={() => send({type: 'startVote'})}
      />
    </VStack>
  );
}

// 친구 요청에 답한 자리에서 투표를 이어갑니다. 후보를 더 받으면 최신 목록으로 버튼을 옮깁니다.
export function ResumeVoteCard({entryId}: {entryId: number}) {
  const {room, me} = useChat();
  const person = room.people[me];
  if (voteHostId(person) !== entryId) return null;
  return person.voteStarted ? <VotingCandidates /> : room.regionFirst ? null : <VoteStartButton count={currentPlaces(room).length} />;
}

type RecommendFeedCard = Extract<FeedCard, {kind: 'recommend'}>;

const HERO_PHOTO_WRAP: CSSProperties = {
  position: 'relative',
  width: '100%',
  aspectRatio: '3 / 2',
  borderRadius: 'var(--pa-radius-photo)',
  overflow: 'hidden',
  backgroundColor: 'var(--color-background-muted)',
};
const RANK_BADGE_HERO: CSSProperties = {
  position: 'absolute',
  insetBlockStart: '10px',
  insetInlineStart: '10px',
  width: '28px',
  height: '28px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent)',
  color: 'var(--color-on-accent)',
  boxShadow: '0 2px 8px rgba(0, 108, 255, 0.32)',
};
const RANK_BADGE_SM: CSSProperties = {
  position: 'absolute',
  insetBlockStart: '6px',
  insetInlineStart: '6px',
  width: '22px',
  height: '22px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'rgba(17, 17, 17, 0.84)',
  color: '#FFFFFF',
};
const SUMMARY_BAR: CSSProperties = {
  borderRadius: 'var(--pa-radius-notice)',
  backgroundColor: 'var(--color-background-muted)',
  paddingBlock: '10px',
  paddingInline: '12px',
};
const THUMB_WRAP: CSSProperties = {
  position: 'relative',
  width: '68px',
  height: '68px',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-photo)',
  overflow: 'hidden',
  backgroundColor: 'var(--color-background-muted)',
};

/** G7 B 진화형: 1순위 대형 대표 사진 + 조건 요약 띠 + 2·3순위 컴팩트 리스트를 한 카드 안에 위계 있게 묶습니다. */
function CandidateSpotlightCard({places, isFirstList}: {places: Ranked[]; isFirstList: boolean}) {
  const {room, openDetail, openReasons} = useChat();
  const [hero, ...rest] = places;
  if (!hero) return null;
  const heroPlace = PLACES[hero.place];
  const heroPhoto = placePhoto(hero.place);
  const heroCond = conditionSummary(room, hero);

  const showReasons = (place: PlaceId, rank: number) => {
    setReasonsPlace(place);
    openReasons();
    logEvent('evidence_opened', {place, from: 'candidate_card', rank});
  };

  return (
    <Card variant="candidate" width="100%">
      <VStack gap={4} data-vote-start>
        {/* 1순위 히어로 스포트라이트 */}
        <VStack gap={3}>
          {heroPhoto && (
            <Pressable
              label={`${heroPlace.name} 상세보기`}
              onClick={() => openDetail(hero.place as PlaceDetailKey)}
              style={HERO_PHOTO_WRAP}>
              <img src={heroPhoto} alt={`${heroPlace.name} 대표 사진`} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
              <HStack hAlign="center" vAlign="center" style={RANK_BADGE_HERO} aria-hidden>
                <Text size="sm" weight="bold" color="inherit">1</Text>
              </HStack>
            </Pressable>
          )}
          <VStack gap={1}>
            <HStack gap={1.5} vAlign="center">
              {heroCond.isCaution ? (
                <Icon icon={AlertTriangle} size="sm" style={{color: 'var(--color-text-warning)', flexShrink: 0}} />
              ) : (
                <Icon icon={CheckCircle2} size="sm" style={{color: 'var(--pa-color-positive)', flexShrink: 0}} />
              )}
              <Text
                size="sm"
                weight="bold"
                maxLines={1}
                style={{color: heroCond.isCaution ? 'var(--color-text-warning)' : 'var(--pa-color-positive)'}}>
                {heroCond.highlight}
              </Text>
            </HStack>
            <HStack hAlign="between" vAlign="center" gap={2}>
              <Text size="xl" weight="bold" style={{wordBreak: 'keep-all', flex: 1, minWidth: 0}}>
                {heroPlace.name}
              </Text>
              <Button
                size="sm"
                variant="outline"
                label="상세보기"
                onClick={() => openDetail(hero.place as PlaceDetailKey)}
              />
            </HStack>
            <Text type="supporting" maxLines={1}>
              {placeMetaLine(hero.place)}
            </Text>
          </VStack>

          {/* 조건 N/M · 미리 알아둘 점 K개 · 제외된 조건 › 요약 띠 */}
          <Pressable
            isRow
            hAlign="between"
            vAlign="center"
            gap={2}
            width="100%"
            label={`${heroPlace.name} 제외된 조건 보기`}
            onClick={() => showReasons(hero.place, 1)}
            style={SUMMARY_BAR}>
            <HStack gap={2} vAlign="center" wrap="wrap" style={{flex: 1, minWidth: 0}}>
              <HStack gap={1} vAlign="center">
                <Text size="sm" weight="bold" style={heroCond.allMet ? {color: 'var(--pa-color-positive)'} : undefined}>
                  {heroCond.fraction}
                </Text>
                {heroCond.allMet && <Icon icon={CheckCircle2} size="sm" style={{color: 'var(--pa-color-positive)'}} />}
              </HStack>
              {heroCond.warnings > 0 && (
                <HStack gap={1} vAlign="center">
                  <Icon icon={AlertTriangle} size="sm" style={{color: 'var(--color-text-warning)'}} />
                  <Text size="sm" weight="bold" style={{color: 'var(--color-text-warning)'}}>
                    미리 알아둘 점 {heroCond.warnings}개
                  </Text>
                </HStack>
              )}
            </HStack>
            <HStack gap={0.5} vAlign="center" style={{flexShrink: 0}}>
              <Text size="sm" weight="medium" color="secondary">
                제외된 조건
              </Text>
              <Icon icon={ChevronRight} size="sm" color="secondary" />
            </HStack>
          </Pressable>
        </VStack>

        {/* 2·3순위 컴팩트 리스트 */}
        {rest.length > 0 && (
          <VStack gap={0}>
            {rest.map((item, idx) => {
              const rank = idx + 2;
              const place = PLACES[item.place];
              const photo = placePhoto(item.place);
              const cond = conditionSummary(room, item);
              const showNew = !(isFirstList && item.change === 'new') && item.change === 'new';
              return (
                <Fragment key={item.place}>
                  <Divider />
                  <HStack gap={3} vAlign="center" paddingBlock={3}>
                    <Pressable
                      isRow
                      gap={3}
                      vAlign="center"
                      label={`${place.name} 상세보기`}
                      onClick={() => openDetail(item.place as PlaceDetailKey)}
                      style={{flex: 1, minWidth: 0}}>
                      {photo && (
                        <VStack style={THUMB_WRAP}>
                          <img src={photo} alt={`${place.name} 사진`} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
                          <HStack hAlign="center" vAlign="center" style={RANK_BADGE_SM} aria-hidden>
                            <Text size="xsm" weight="bold" color="inherit">{rank}</Text>
                          </HStack>
                        </VStack>
                      )}
                      <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
                        <HStack gap={1} vAlign="center">
                          {cond.isCaution && <Icon icon={AlertTriangle} size="sm" style={{color: 'var(--color-text-warning)', flexShrink: 0}} />}
                          <Text
                            size="sm"
                            weight="medium"
                            maxLines={1}
                            style={{color: cond.isCaution ? 'var(--color-text-warning)' : 'var(--pa-color-positive)'}}>
                            {cond.highlight}
                          </Text>
                        </HStack>
                        <HStack gap={1.5} vAlign="center">
                          <Text size="lg" weight="bold" maxLines={1}>
                            {place.name}
                          </Text>
                          {showNew && <StatusChip label="새 후보" kind="rankSoft" />}
                        </HStack>
                        <Text type="supporting" maxLines={1}>
                          {cond.fraction} · {placeMetaLine(item.place)}
                        </Text>
                      </VStack>
                    </Pressable>
                    <HStack gap={1} vAlign="center" style={{flexShrink: 0}}>
                      <Button
                        size="sm"
                        variant="soft"
                        label="제외된 조건"
                        onClick={() => showReasons(item.place, rank)}
                      />
                    </HStack>
                  </HStack>
                </Fragment>
              );
            })}
          </VStack>
        )}
      </VStack>
    </Card>
  );
}

export function RecommendCard({entryId, card}: {entryId: number; card: RecommendFeedCard}) {
  const {me, room, send, isSending} = useChat();
  const person = room.people[me];
  const {places, hasVoteButton} = card;
  const isLatest = useIsLatest(entryId, 'recommend');
  // 투표를 진행하는 카드이면, 투표를 시작한 뒤에는 이 자리에서 투표합니다.
  const isVoteHost = hasVoteButton && voteHostId(person) === entryId;
  if (isVoteHost && person.voteStarted) return <VotingCandidates />;
  // 더 받을 후보가 없으면 버튼을 끄고 '더 찾을 후보가 없어요'로 바꿉니다(막다른 길 대신 이유를 보여 줌).
  const showMore = isLatest && card.hasMore !== undefined && room.voting === 'none';
  const hasMore = hasMoreCandidates(room);
  // '새 후보'는 추가로 받거나 다시 찾아 들어온 곳에만 붙입니다. 첫 추천이나 모두 새로 나온 목록에서는 정보가 없어 뺍니다.
  const isFirstList = person.feed.find((entry) => entry.from === 'agent' && entry.card?.kind === 'recommend')?.id === entryId || places.every((item) => item.change === 'new');

  // '추가 후보 받기'로 뒤에 붙은 목록이면 앞 후보를 다시 그리지 않고 새로 붙은 곳만 보여 줍니다(V2 흐름 검수 5).
  const firstNew = places.findIndex((item) => item.change === 'new');
  const appendedFrom =
    !isFirstList && firstNew > 0 && places.slice(0, firstNew).every((item) => !item.change) && places.slice(firstNew).every((item) => item.change === 'new')
      ? firstNew
      : 0;

  return (
    <VStack gap={3}>
      <CandidateMap places={places} />
      {/* 2026-12-15 V1 검토: 칩은 2개까지만. '순위 내려감'은 카드 칩 대신 목록 위 안내 한 줄로 알려 줍니다. */}
      {!isFirstList && places.some((item) => item.change === 'down') && (
        <Text size="sm" color="secondary">
          {`${places.filter((item) => item.change === 'down').map((item) => PLACES[item.place].name).join(', ')} 순위가 내려갔어요.`}
        </Text>
      )}
      {appendedFrom > 0 ? (
        <>
          <Text size="sm" color="secondary">
            {`앞의 ${appendedFrom}곳은 그대로예요. 새로 찾은 곳만 보여 드릴게요.`}
          </Text>
          {places.map(
            (item, index) =>
              index >= appendedFrom && (
                <PlaceCandidate key={item.place} item={item} rank={index + 1} hasChange={!(isFirstList && item.change === 'new')} />
              ),
          )}
        </>
      ) : (
        <CandidateSpotlightCard places={places} isFirstList={isFirstList} />
      )}
      {!room.regionFirst && isVoteHost && <VoteStartButton count={places.length} />}
      {/* 기본 3곳, 더 원하면 2곳씩 더 받습니다(2026-12-15 사용자 요청). */}
      {/* '후보를 더 받을래요'는 카드 안 내용을 다루는 버튼이 아니라 대화를 이어 가는 말이라, 후보 카드 밖의 칩으로 둡니다(2026-12-16 설문 전 정리 4). 주 행동인 투표 버튼 아래에 둡니다. */}
      {showMore && (
        <SuggestionRow label="이어서 할 수 있는 일">
          <ActionChip
            label={hasMore ? '추가 후보 받기' : '더 찾을 후보가 없어요'}
            isDisabled={!hasMore || isSending}
            onClick={() => send({type: 'moreCandidates'})}
          />
        </SuggestionRow>
      )}
    </VStack>
  );
}

/* ---------- E01 후보 빼기 ---------- */

export function PeekCard({item, rank}: {item: Ranked; rank: number}) {
  return <CompactCandidate item={item} rank={rank} />;
}

const REASONS = ['최근에 다녀왔어요', '거리가 멀어요', '메뉴가 안 맞아요', '가격이 부담돼요'];

export function RejectReasonCard({entryId, place, reason}: {entryId: number; place: PlaceId; reason: string}) {
  const {room, me, send, isSending} = useChat();
  const [reasons, setReasons] = useState<string[]>([reason]);
  const isActive = !room.people[me].closed.includes(entryId) && room.rejected === undefined && room.voting === 'none';

  return (
    <Card width="100%">
      <VStack gap={5}>
        <CardTitle title="빼는 이유" />
        <ChoiceChips
          label="빼는 이유"
          type="multiple"
          options={REASONS.map((value) => ({value, label: value}))}
          value={reasons}
          onChange={(value) => isActive && setReasons(value)}
        />
        <ButtonRow>
          <CardButton
            variant="secondary"
            label="취소"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'cancelReject', entryId})}
          />
          <CardButton
            variant="primary"
            label="이 후보 빼기"
            width="100%"
            isDisabled={!isActive || isSending || reasons.length === 0}
            onClick={() => send({type: 'reject', place, reasons})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

const WIDEN_OPTIONS: {value: Exclude<Widen, 'keep'>; title: string; description: string; end?: string}[] = [
  {value: 'area', title: '지역 넓히기', description: '강남역에서 걸어서 15분까지', end: '추천'},
  {value: 'budget', title: '예산 넓히기', description: '1인 3만 원에서 4만 원까지'},
  {value: 'waiting', title: '웨이팅 허용하기', description: '10분까지 기다릴 수 있어요'},
];

export function AdjustCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const [option, setOption] = useState<Exclude<Widen, 'keep'>>('area');
  const isActive = useIsLatest(entryId, 'adjust') && room.rejected?.by === me && room.widened === undefined;
  const audienceCount = members(room).filter((id) => room.people[id].cond === 'submitted').length;

  return (
    <Card width="100%">
      <VStack gap={5}>
        <CardTitle title="조건 조정" description={`조건을 바꾸면 ${countWord(audienceCount)} 분 모두에게 알려요.`} />
        <VStack gap={2}>
          {WIDEN_OPTIONS.map((item) => (
            <OptionCard
              key={item.value}
              label={item.title}
              title={item.title}
              description={item.description}
              end={item.end}
              isSelected={option === item.value}
              isDisabled={!isActive}
              onSelect={() => setOption(item.value)}
            />
          ))}
        </VStack>
        <ButtonRow>
          <CardButton
            variant="secondary"
            label="그대로 두기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'adjust', option: 'keep'})}
          />
          <CardButton
            variant="primary"
            label="다시 찾기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'adjust', option})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

/* ---------- E03 재탐색 결과 ---------- */

export function ResearchCard({entryId, widened, places}: {entryId: number; widened: Widen; places: Ranked[]}) {
  const {room, me} = useChat();
  const isLatest = useIsLatest(entryId, 'research');
  const isVoteHost = voteHostId(room.people[me]) === entryId;
  if (isVoteHost && room.people[me].voteStarted) return <VotingCandidates />;
  const newIndex = places.findIndex((item) => item.change === 'new');
  const kept = places.map((item, index) => ({item, rank: index + 1})).filter(({item}) => item.change !== 'new');

  return (
    <VStack gap={3}>
      {widened !== 'keep' && newIndex >= 0 && (
        <PlaceCandidate item={places[newIndex]} rank={newIndex + 1} />
      )}
      <Card width="100%">
        <VStack gap={3}>
          <SectionLabel>{widened === 'keep' ? '남은 후보' : '그대로인 후보'}</SectionLabel>
          {kept.map(({item, rank}) => (
            <RankRow key={item.place} item={item} rank={rank} />
          ))}
        </VStack>
      </Card>
      {!room.regionFirst && isVoteHost && room.recommend === 'final' && <VoteStartButton count={places.length} />}
      {isLatest && room.recommend === 'provisional' && (
        <StatusBand title="아직 모든 조건이 모이지 않았어요" description="모든 분의 조건이 모이면 투표를 시작할 수 있어요." />
      )}
    </VStack>
  );
}


const TAP_ROW: CSSProperties = {minHeight: 'var(--size-element-md)', width: '100%'};

export function ReasonsSheet({isOpen, onOpenChange}: {isOpen: boolean; onOpenChange: (isOpen: boolean) => void}) {
  useScreenLog(isOpen ? 'evidence_sheet' : null);
  const {room, me, send, isSending} = useChat();
  const place = useReasonsPlace();
  const found = place ? findRanked(room, me, place) : undefined;
  if (!place || !found) return null;
  const canExclude = room.voting === 'none' && ['final', 'provisional'].includes(room.recommend)
    && currentPlaces(room).some(item => item.place === place);
  return (
    <PlaceSheet isOpen={isOpen} onOpenChange={onOpenChange} title={PLACES[place].name + ' · 조건 비교'}
      footer={
        <VStack gap={2}>
          <Button size="lg" variant="primary" label="확인했어요" width="100%" onClick={() => onOpenChange(false)} />
          {canExclude && (
            <Button variant="ghost" label="이 후보 빼기" width="100%" isDisabled={isSending}
              onClick={() => {
                send({type: 'excludePlace', place});
                onOpenChange(false);
              }} />
          )}
        </VStack>
      }>
      <VStack paddingInline={4}>
        <ConditionWarnings evidence={found.item.evidence ?? []} />
      </VStack>
    </PlaceSheet>
  );
}
