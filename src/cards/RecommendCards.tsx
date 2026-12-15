/**
 * 조건 취합, 지역, 추천, 후보 빼기 카드입니다(D01~D05, E01~E03). 2판(C2)에서 다시 다듬었습니다.
 *
 * - AggregateCard (D01 모인 조건): 사람마다 한 줄. 조건은 위계 순서(출발지 → 이동 수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것)로 씁니다.
 * - RegionCard (D02 만날 지역): 처음에는 추천 지역 한 줄만 보이고, '사람별 이동 보기'를 펼치면 사람마다 수단·분·환승이 나옵니다.
 * - RecommendCard (D03 추천, D04 다시 정리): 후보 카드는 지금 모양(EV A) 그대로. 기본 3곳이고 '추가 후보 받기'로 더 받습니다.
 * - PeekCard, RejectReasonCard, AdjustCard, ResearchCard: 1판 방을 그리기 위해 남겨 둡니다.
 * - ReasonsSheet (D05 추천 근거): 고른 후보 한 곳을 줄은 조건, 칸은 사람으로 비교합니다(네이버 '한눈에 비교' 표처럼 선만 있는 표).
 */
import {ActionChip} from '../components/ActionChip';
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Circle, Minus, Triangle, X} from 'lucide-react';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ButtonRow, CardTitle, InfoRow, SectionLabel, StatusBand} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import PersonRow from '../components/PersonRow';
import PlaceSheet from '../components/PlaceSheet';
import {PEOPLE, USER_IDS, josa, type UserId} from '../shared/people';
import {PLACES, walkText, type Evidence, type Fit, type PlaceId, type Ranked} from '../shared/places';
import {
  countWord,
  currentPlaces,
  fillNames,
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
import {useIsLatest} from './cardHelpers';
import {VotingCandidates} from './VoteCards';
import {logEvent} from '../survey/log';
import {useScreenLog} from '../survey/useScreenLog';
import {conditionLine, findRanked, legText, legsFor, originName, useReasonsPlace} from './v2helpers';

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
            <ActionChip variant="secondary" label="기다리기" width="100%" isDisabled={!isActive || isSending} onClick={() => send({type: 'wait'})} />
          )}
          <ActionChip
            variant="primary"
            label={room.regionFirst ? '식당 추천받기' : missing.length > 0 ? '먼저 추천받기' : '추천받기'}
            width="100%"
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
          fallback={
            <VStack gap={3} padding={4} style={{background:'var(--color-background-muted)', borderRadius:'var(--pa-radius-photo)'}}>
              {first.legs.map(leg => (
                <HStack key={leg.who} hAlign="between" gap={2} vAlign="center">
                  <Text weight="medium">{originName(leg.who,room.people[leg.who].conditions)} → {first.station}</Text>
                  <Text size="sm" color="secondary">{leg.mode === 'car' ? '자동차' : leg.route ?? '대중교통'} · 약 {leg.minutes}분</Text>
                </HStack>
              ))}
            </VStack>
          }
        />
        {/* 처음에는 한 줄만 보입니다(2026-12-15 사용자 요청). 자세한 이동은 펼쳐서 봅니다. */}
        <VStack gap={1.5}>
          <HStack gap={2} vAlign="center">
            <Text size="lg" weight="bold">
              {first.station} 근처
            </Text>
            <StatusChip label={hasTransfers ? (maxTransfers ? '환승 최대 ' + maxTransfers + '회' : '환승 없이') : '자동차'} kind="done" />
          </HStack>
          <Text type="supporting">
            {`${countWord(people.length)} 분 모두 ${first.longest}분 안에 와요${first.gap > 0 ? ` · 서로 ${first.gap}분 차이` : ''}`}
          </Text>
        </VStack>
        <Collapsible
          trigger={
            // 누를 곳 높이를 44 이상으로 둡니다(V2 흐름 검수 8).
            <HStack vAlign="center" style={TAP_ROW}>
              <Text weight="medium" color="secondary">
                사람별 이동 보기
              </Text>
            </HStack>
          }
          defaultIsOpen={false}
          onOpenChange={(isOpen) => isOpen && logEvent('travel_detail_opened', {hub: first.hub})}>
          <VStack gap={3} paddingBlockStart={3}>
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
          <ActionChip
            variant="outline"
            label="다른 지역 보기"
            width="100%"
            isDisabled={!isActive || isSending || hubs.length < 2}
            onClick={() => send({type: 'chooseRegion', region: 'other'})}
          />
          <ActionChip
            variant="primary"
            label={`${josa(first.area, '으로', '로')} 정하기`}
            width="100%"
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
function VoteStartButton({count}: {count: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isWaitingWiden = room.rejected !== undefined && room.widened === undefined;
  const isWaitingRequest = !room.regionFirst && room.request?.state === 'shown';
  // 서연 조건을 기다리는 동안에는 버튼을 끄고 안내 한 줄만 둡니다. 눌러서 같은 안내 말이 두 번 쌓이지 않게 합니다(V1 검토 8).
  const isWaitingLast = room.recommend === 'provisional' && room.voting === 'none';
  const isDisabled = person.voteStarted || room.voting === 'revote' || room.voting === 'done' || isWaitingWiden || isWaitingLast || isSending;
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
      <ActionChip
        variant="primary"
        label={`후보 ${count}곳 비교하고 투표하기`}
        width="100%"
        isDisabled={isDisabled || isWaitingRequest}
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
  return person.voteStarted ? <VotingCandidates /> : <VoteStartButton count={currentPlaces(room).length} />;
}

type RecommendFeedCard = Extract<FeedCard, {kind: 'recommend'}>;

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
      {appendedFrom > 0 && (
        <Text size="sm" color="secondary">
          {`앞의 ${appendedFrom}곳은 그대로예요. 새로 찾은 곳만 보여 드릴게요.`}
        </Text>
      )}
      {places.map(
        (item, index) =>
          index >= appendedFrom && (
            <PlaceCandidate key={item.place} item={item} rank={index + 1} hasChange={!(isFirstList && item.change === 'new')} />
          ),
      )}
      {/* 기본 3곳, 더 원하면 2곳씩 더 받습니다(2026-12-15 사용자 요청). */}
      {showMore && (
        <ActionChip
          variant="outline"
          label={hasMore ? '추가 후보 받기' : '더 찾을 후보가 없어요'}
          width="100%"
          isDisabled={!hasMore || isSending}
          onClick={() => send({type: 'moreCandidates'})}
        />
      )}
      {isVoteHost && <VoteStartButton count={places.length} />}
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
          <ActionChip
            variant="secondary"
            label="취소"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'cancelReject', entryId})}
          />
          <ActionChip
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
          <ActionChip
            variant="secondary"
            label="그대로 두기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'adjust', option: 'keep'})}
          />
          <ActionChip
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
      {isVoteHost && room.recommend === 'final' && <VoteStartButton count={places.length} />}
      {isLatest && room.recommend === 'provisional' && (
        <StatusBand title="아직 모든 조건이 모이지 않았어요" description="모든 분의 조건이 모이면 투표를 시작할 수 있어요." />
      )}
    </VStack>
  );
}

/* ---------- D05 추천 근거 (사람 열 비교) ---------- */

type RowKey = 'budget' | 'foods' | 'avoid' | 'parking' | 'hidden';
const ROWS: {key: RowKey; label: string}[] = [
  {key: 'budget', label: '예산'},
  {key: 'foods', label: '먹고 싶은 것'},
  {key: 'avoid', label: '빼고 싶은 것'},
  {key: 'parking', label: '주차'},
  {key: 'hidden', label: '비공개 조건'},
];

// 네이버 비교표처럼 모양으로 먼저 읽히고 색은 거듭니다(색만으로 구분하지 않음).
const FIT_MARK: Record<Fit, {icon: typeof Circle; color: 'accent' | 'warning' | 'error'; word: string}> = {
  ok: {icon: Circle, color: 'accent', word: '맞음'},
  partial: {icon: Triangle, color: 'warning', word: '일부 맞음'},
  no: {icon: X, color: 'error', word: '안 맞음'},
};

function worst(items: Evidence[]): Fit {
  if (items.some((e) => e.fit === 'no')) return 'no';
  if (items.some((e) => e.fit === 'partial')) return 'partial';
  return 'ok';
}

/** 칸 이름입니다. 빼기 조건은 '빼기'를 떼고 짧게 씁니다. */
function cellLabel(key: RowKey, items: Evidence[]): string {
  if (key === 'hidden') return '비공개';
  if (key === 'parking') return '차로 와요';
  return items.map((e) => e.label.replace(/ 빼기$/, '').replace(/^1인 /, '')).join('·');
}

// 왼쪽 조건 이름 칸은 사람 칸보다 조금 넓습니다. 사람이 늘면 사람 칸이 함께 좁아집니다.
const LABEL_CELL: CSSProperties = {flex: '1.3 1 0', minWidth: 0};
const PERSON_CELL: CSSProperties = {flex: '1 1 0', minWidth: 0};

function FitCell({items, rowKey}: {items: Evidence[]; rowKey: RowKey}) {
  if (items.length === 0) {
    return (
      <VStack style={PERSON_CELL} hAlign="center" gap={0.5}>
        <Icon icon={Minus} size="sm" color="disabled" aria-label="조건 없음" />
      </VStack>
    );
  }
  const fit = FIT_MARK[worst(items)];
  const label = cellLabel(rowKey, items);
  return (
    <VStack style={PERSON_CELL} hAlign="center" gap={0.5}>
      <Icon icon={fit.icon} size="sm" color={fit.color} aria-label={`${label} ${fit.word}`} />
      <Text size="xsm" weight="medium" color="secondary" justify="center" style={{wordBreak: 'keep-all', overflowWrap: 'anywhere'}}>
        {label}
      </Text>
    </VStack>
  );
}

function PersonHead({id}: {id: UserId}) {
  const {room} = useChat();
  const color = PEOPLE[id].avatarColor;
  return (
    <VStack style={PERSON_CELL} hAlign="center">
      <Text size="sm" weight="bold" color="inherit" maxLines={1} style={{color: `var(--pa-color-person-${color}-text)`}}>
        {nameOf(room, id)}
      </Text>
    </VStack>
  );
}

/** 근거 표 줄 사이 선입니다. 네이버 비교표처럼 1px 회색 선(머리 줄 아래만 기본 구분선). */
const TAP_ROW: CSSProperties = {minHeight: '44px', width: '100%'};
const HAIRLINE: CSSProperties = {height: '1px', backgroundColor: 'var(--color-border)'};

export function ReasonsSheet({isOpen, onOpenChange}: {isOpen: boolean; onOpenChange: (isOpen: boolean) => void}) {
  useScreenLog(isOpen ? 'evidence_sheet' : null);
  const {room, me, send, isSending} = useChat();
  const placeId = useReasonsPlace();
  const [showAll, setShowAll] = useState(false);
  const found = placeId ? findRanked(room, me, placeId) : undefined;
  if (!found || !placeId) return null;
  const {item, rank} = found;
  const info = PLACES[placeId];
  const evidence = item.evidence ?? [];
  // 사람 칸: 조건을 낸 사람을 정해진 순서(나 → 민지 → 서연)로 놓습니다.
  const participants = USER_IDS.filter((id) => room.people[id].cond === 'submitted' || evidence.some((e) => e.owner === id));
  const people = showAll ? participants : participants.slice(0, 3);
  const travel = legsFor(room, me, info.hub);
  const rows = ROWS.filter((row) => evidence.some((e) => e.key === row.key));
  const isCurrent = currentPlaces(room).some((p) => p.place === placeId);
  const canExclude = isCurrent && room.voting === 'none' && (room.recommend === 'final' || room.recommend === 'provisional');

  return (
    <PlaceSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title={info.name}
      description={`${rank}순위 · ${info.category} · ${walkText(info.record)}`}
      footer={
        <HStack gap={2}>
          {canExclude && (
            <Button
              size="lg"
              variant="secondary"
              label="이 후보 빼기"
              width="100%"
              isDisabled={isSending}
              onClick={() => {
                send({type: 'excludePlace', place: placeId});
                onOpenChange(false);
              }}
            />
          )}
          <Button size="lg" variant="secondary" label="닫기" width="100%" onClick={() => onOpenChange(false)} />
        </HStack>
      }>
      <VStack gap={4} paddingInline={4}>
        <HStack gap={2} vAlign="center">
          <Text weight="bold" style={{flex: '1 1 0'}}>
            {fillNames(room, item.reason)}
          </Text>
          <StatusChip label={item.short} kind="condition" />
        </HStack>
        {/* 한눈에 비교: 줄은 조건, 칸은 사람입니다. 선만 있는 표로 단순하게 그립니다. */}
        <HStack hAlign="between" vAlign="center">
          <Text weight="bold">참여자 {participants.length}명 조건 비교</Text>
          {participants.length > 3 && <ActionChip variant="soft" label={showAll ? '접기' : '전체 보기'} onClick={() => setShowAll(!showAll)} />}
        </HStack>
        <VStack style={{overflowX: 'auto', maxWidth: '100%'}}>
        <VStack gap={0} style={{minWidth: (5 + people.length * 4.8) + 'rem'}}>
          <HStack gap={2} vAlign="center" paddingBlock={2} style={{background: 'var(--color-background-muted)'}}>
            <Text size="sm" weight="bold" color="secondary" style={LABEL_CELL}>
              조건
            </Text>
            {people.map((id) => (
              <PersonHead key={id} id={id} />
            ))}
          </HStack>
          <Divider />
          {travel && (
            <>
              <HStack gap={2} vAlign="center" paddingBlock={3}>
                <Text size="sm" weight="medium" style={LABEL_CELL}>
                  이동 시간
                </Text>
                {people.map((id) => {
                  const leg = travel.legs.find((l) => l.who === id);
                  return (
                    <VStack key={id} style={PERSON_CELL} hAlign="center" gap={0.5}>
                      <Text size="sm" weight="bold">
                        {leg ? `${leg.estimated ? '약 ' : ''}${leg.minutes}분` : '–'}
                      </Text>
                      {leg && (
                        <Text size="xsm" weight="medium" color="secondary" maxLines={1}>
                          {leg.mode === 'car' ? '자동차' : leg.transfers > 0 ? `환승 ${leg.transfers}번` : '바로 와요'}
                        </Text>
                      )}
                    </VStack>
                  );
                })}
              </HStack>
              <VStack style={HAIRLINE} />
            </>
          )}
          {rows.map((row) => (
            <VStack key={row.key} gap={0}>
              <HStack gap={2} vAlign="center" paddingBlock={3}>
                <Text size="sm" weight="medium" style={LABEL_CELL}>
                  {row.label}
                </Text>
                {people.map((id) => (
                  <FitCell key={id} rowKey={row.key} items={evidence.filter((e) => e.owner === id && e.key === row.key)} />
                ))}
              </HStack>
              <VStack style={HAIRLINE} />
            </VStack>
          ))}
        </VStack>
        </VStack>
        <HStack gap={3} vAlign="center" wrap="wrap">
          {(Object.keys(FIT_MARK) as Fit[]).map((key) => (
            <HStack key={key} gap={1} vAlign="center">
              <Icon icon={FIT_MARK[key].icon} size="sm" color={FIT_MARK[key].color} />
              <Text size="xsm" color="secondary">
                {FIT_MARK[key].word}
              </Text>
            </HStack>
          ))}
          <HStack gap={1} vAlign="center">
            <Icon icon={Minus} size="sm" color="disabled" />
            <Text size="xsm" color="secondary">
              조건 없음
            </Text>
          </HStack>
        </HStack>
        <Text size="xsm" color="secondary">
          친구가 숨긴 조건은 맞는지만 보여요.
        </Text>
      </VStack>
    </PlaceSheet>
  );
}
