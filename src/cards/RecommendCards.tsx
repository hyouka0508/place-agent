/**
 * 조건 모음, 추천, 후보 빼기 카드와 추천 근거 시트입니다(G6 B, G7 B, 2026-12-16).
 *
 * - AggregateCard (모인 조건): 사람별 줄 대신 조건별 표입니다. 같은 값은 한 번만 쓰고 고른 사람의 작은 얼굴을 앞에 붙입니다.
 * - RecommendCard (추천): 1순위는 큰 사진, 2순위부터는 줄입니다(CandidateList). 투표를 시작하면 같은 자리에서 투표합니다.
 * - PeekCard, RejectReasonCard, AdjustCard, ResearchCard: 1판 방을 그리기 위해 남겨 둡니다.
 * - ReasonsSheet (추천 근거): 몇 개가 맞는지 먼저, 다른 점은 문장으로, 맞는 조건은 펼쳐서 봅니다. '내 조건만'으로 좁힐 수 있습니다.
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {ActionChip, CardButton, SuggestionRow} from '../components/ActionChip';
import {ButtonRow, CardTitle, StatusBand} from '../components/cards';
import {ChoiceChips} from '../components/chips';
import PlaceSheet from '../components/PlaceSheet';
import {Pressable} from '../components/Pressable';
import {AppIcon, type AppIconName} from '../design';
import {Chevron, Expand} from '../design/motion';
import {Avatar, Col, ConditionCount, Hairline, Row, SP, T} from '../design/parts';
import {CONDITION_KEYS, CONDITION_LABEL, TRANSPORT_LABEL, budgetText, type ConditionKey, type UserId} from '../shared/people';
import type {PlaceId, Ranked} from '../shared/places';
import {
  countWord,
  currentPlaces,
  hasMoreCandidates,
  invitedPeople,
  members,
  nameOf,
  notSubmitted,
  submitted,
  voteHostId,
  type Card as FeedCard,
  type Room,
  type Widen,
} from '../shared/room';
import {useChat} from '../state/room';
import {useScreenLog} from '../survey/useScreenLog';
import {OptionCard} from './common';
import {CandidateList, PlaceCandidate} from './CandidateList';
import {ConditionItems} from './ConditionItems';
import {useIsLatest} from './cardHelpers';
import {fitsOf, shortPlaceName} from './pieces';
import {VotingCandidates} from './VoteCards';
import {findRanked, legsFor, originName, useReasonsPlace} from './v2helpers';

/* ---------- 모인 조건 ---------- */

const CONDITION_ICON: Record<ConditionKey, AppIconName> = {start: 'pin', transport: 'subway', budget: 'won', foods: 'restaurant', avoid: 'close'};

type Cell = {value: string; who: UserId[]};

/** 조건 한 가지를 값별로 묶습니다. 친구가 공개하지 않은 조건은 값이 없으므로 넣지 않습니다. */
function cellsOf(room: Room, people: UserId[], viewer: UserId, key: ConditionKey): Cell[] {
  const cells = new Map<string, Cell>();
  for (const id of people) {
    const c = room.people[id].conditions;
    if (!c || (id !== viewer && c.hidden?.includes(key))) continue;
    const values =
      key === 'start' ? [originName(id, c)]
      : key === 'transport' ? [TRANSPORT_LABEL[c.transport]]
      : key === 'budget' ? [c.budget === '상관없어요' ? c.budget : budgetText(c.budget)]
      : key === 'foods' ? (c.foods?.length ? c.foods : ['상관없어요'])
      : c.avoid?.length ? c.avoid : ['없어요'];
    for (const value of values) {
      const cell = cells.get(value) ?? {value, who: []};
      cell.who.push(id);
      cells.set(value, cell);
    }
  }
  // 같은 사람이 고른 값은 한 번에 씁니다(시안 G6 B의 '회·해산물').
  const grouped = new Map<string, Cell>();
  for (const cell of cells.values()) {
    const key = cell.who.join();
    const same = grouped.get(key);
    grouped.set(key, same ? {...same, value: `${same.value}·${cell.value}`} : cell);
  }
  // 여러 사람이 함께 고른 값을 앞에 둡니다.
  return [...grouped.values()].sort((a, b) => b.who.length - a.who.length);
}

/** 먹고 싶은 것을 고른 사람이 둘 이상인데 겹치는 음식이 하나도 없으면 서로 다릅니다. */
function isFoodSplit(cells: Cell[]): boolean {
  const picked = cells.filter((cell) => cell.value !== '상관없어요');
  return new Set(picked.flatMap((cell) => cell.who)).size > 1 && picked.every((cell) => cell.who.length === 1);
}

function ConditionTable({room, people, me}: {room: Room; people: UserId[]; me: UserId}) {
  return (
    <Col gap="component">
      {CONDITION_KEYS.map((key) => {
        const cells = cellsOf(room, people, me, key);
        if (!cells.length) return null;
        // 서로 다른 항목만 이름을 주황으로 씁니다. 느낌표는 쓰지 않습니다(2026-12-16 사용자 요청).
        const isSplit = key === 'foods' && isFoodSplit(cells);
        return (
          // 좁거나 글자가 크면 값 줄이 이름 아래로 내려갑니다.
          <Row key={key} gap="component" align="flex-start" style={{flexWrap: 'wrap', rowGap: SP.text}}>
            <Row gap="text" style={{width: 100, flexShrink: 0, minHeight: 24}}>
              <AppIcon name={CONDITION_ICON[key]} size="sm" tone="secondary" isFilled={false} />
              <T role="caption" weight={isSplit ? 'medium' : undefined} tone={isSplit ? 'caution' : 'secondary'}>{CONDITION_LABEL[key]}</T>
            </Row>
            <Row gap="chips" style={{flex: '1 1 168px', flexWrap: 'wrap', rowGap: SP.text}}>
              {cells.map((cell) => (
                <Row key={cell.value} gap="text" style={{minHeight: 24}}>
                  <Row role="img" aria-label={cell.who.map((id) => nameOf(room, id)).join(', ')} style={{flexShrink: 0}}>
                    {cell.who.map((id, index) => (
                      <HStack key={id} style={{marginInlineStart: index ? -4 : 0, borderRadius: 'var(--pa-radius-full)', boxShadow: index ? '0 0 0 2px var(--color-background-surface)' : undefined}}>
                        <Avatar who={id} letter={nameOf(room, id).slice(0, 1)} size={20} />
                      </HStack>
                    ))}
                  </Row>
                  <T role="label" weight="bold">{cell.value}</T>
                </Row>
              ))}
            </Row>
          </Row>
        );
      })}
    </Col>
  );
}

export function AggregateCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending, host} = useChat();
  const people = invitedPeople(room);
  const done = submitted(room).filter((id) => people.includes(id));
  const missing = notSubmitted(room);
  const isActive = useIsLatest(entryId, 'aggregate') && room.recommend === 'none' && room.voting === 'none';
  const isSplit = isFoodSplit(cellsOf(room, done, me, 'foods'));
  const hidden = done.reduce((sum, id) => sum + (id === me ? 0 : (room.people[id].conditions?.hidden?.length ?? 0)), 0);
  const area = room.regionFirst ? legsFor(room, me, room.hub)?.area : undefined;
  const isAllIn = missing.length === 0;
  const title = !isAllIn ? `${people.length}명 중 ${done.length}명이 조건을 보냈어요` : isSplit ? '먹고 싶은 것이 서로 달라요' : `${countWord(done.length)} 분 조건이 모두 모였어요`;
  const guide = !isAllIn
    ? `${missing.map((id) => `${nameOf(room, id)} 님`).join(', ')} 조건이 오면 이 표에 더해져요`
    : area ? `${area}에서 ${countWord(done.length)} 분 조건을 함께 보고 식당을 골라 드릴게요` : `${countWord(done.length)} 분 조건으로 만날 지역부터 골라 드릴게요`;

  return (
    <Card width="100%">
      <Col gap="block">
        <Col gap="component">
          <Row gap="block" style={{flexWrap: 'wrap', rowGap: SP.chips}}>
            {people.map((id) => {
              const isIn = room.people[id].cond === 'submitted';
              return (
                <Row key={id} gap="text">
                  <Avatar who={id} letter={nameOf(room, id).slice(0, 1)} isDone={isIn} isWaiting={!isIn} />
                  <T role="caption" weight="bold" tone={isIn ? 'primary' : 'secondary'}>{id === me ? '나' : nameOf(room, id)}</T>
                </Row>
              );
            })}
          </Row>
          <Col gap="tight">
            {isAllIn && isSplit
              ? <T role="label" weight="medium" as="h3" tone="caution">{title}</T>
              : <T role="subtitle" weight="bold" as="h3">{title}</T>}
            <T tone="secondary" isMultiline as="p">{guide}</T>
          </Col>
        </Col>
        <Hairline />
        <ConditionTable room={room} people={done} me={me} />
        {hidden > 0 && (
          <Row gap="text" align="flex-start">
            <AppIcon name="lock" size="sm" tone="secondary" isFilled={false} style={{marginBlockStart: 3}} />
            <T tone="secondary" isMultiline as="p" style={{flex: 1, minWidth: 0}}>{`친구가 공개하지 않은 조건 ${hidden}개는 내용 없이 추천에만 써요.`}</T>
          </Row>
        )}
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
      </Col>
    </Card>
  );
}

/* ---------- D03, D04 추천 ---------- */

/**
 * '후보 N곳 비교하고 투표하기' 버튼입니다. 세 사람 조건이 모두 모인 뒤에만 누를 수 있습니다.
 * 2판에서는 입력창 위(lg 52, isFixed)에 둡니다. 시안 G7 B처럼 카드 맨 아래에 두면 첫 화면에서 입력창에 가려집니다. 1판에서는 카드 안(md 40)에 둡니다.
 */
export function VoteStartButton({count, isFixed = false}: {count: number; isFixed?: boolean}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isWaitingWiden = room.rejected !== undefined && room.widened === undefined;
  const isWaitingRequest = !room.regionFirst && room.request?.state === 'shown';
  // 서연 조건을 기다리는 동안에는 버튼을 끄고 안내 한 줄만 둡니다. 눌러서 같은 안내 말이 두 번 쌓이지 않게 합니다(V1 검토 8).
  const isWaitingLast = room.recommend === 'provisional' && room.voting === 'none';
  const isDisabled = count === 0 || person.voteStarted || room.voting === 'revote' || room.voting === 'done' || isWaitingWiden || isWaitingLast || isWaitingRequest;
  const hint = person.voteStarted ? undefined : isWaitingLast ? '서연 님 조건이 오면 투표를 열 수 있어요' : isWaitingRequest ? '서연 님 요청에 먼저 답하면 투표를 시작할 수 있어요' : undefined;
  return (
    <Col gap="chips">
      {room.voting === 'open' && !person.voteStarted && <StatusBand title="투표가 시작됐어요" description="가고 싶은 곳을 고른 뒤 투표해 주세요." />}
      <Button
        size={isFixed ? 'lg' : 'md'}
        variant="primary"
        label={`후보 ${count}곳 비교하고 투표하기`}
        width="100%"
        isDisabled={isDisabled}
        isLoading={isSending && !isDisabled}
        onClick={() => send({type: 'startVote'})}
      />
      {hint && <T role="caption" tone="secondary" style={{textAlign: 'center'}}>{hint}</T>}
    </Col>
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

  const down = isFirstList ? [] : places.filter((item) => item.change === 'down');

  return (
    <Col gap="component">
      {/* '순위 내려감'은 카드 안 이름표 대신 목록 위 안내 한 줄로 알려 줍니다(2026-12-15 V1 검토). */}
      {down.length > 0 && <T tone="secondary" isMultiline as="p">{`${down.map((item) => shortPlaceName(item.place)).join(', ')} 순위가 내려갔어요.`}</T>}
      {appendedFrom > 0 && <T tone="secondary" isMultiline as="p">{`앞의 ${appendedFrom}곳은 그대로예요. 새로 찾은 곳만 보여 드릴게요.`}</T>}
      <CandidateList
        places={places}
        from={appendedFrom}
        isNew={(item) => !isFirstList && item.change === 'new'}
        footer={isVoteHost && !room.regionFirst ? <VoteStartButton count={places.length} /> : undefined}
      />
      {/* 대화를 이어 가는 말이라 카드 밖 칩으로 둡니다. 기본 3곳, 더 원하면 2곳씩 더 받습니다. */}
      {showMore && (
        <SuggestionRow label="이어서 할 수 있는 일">
          <ActionChip
            label={hasMore ? '추가 후보 받기' : '더 찾을 후보가 없어요'}
            isDisabled={!hasMore || isSending}
            onClick={() => send({type: 'moreCandidates'})}
          />
        </SuggestionRow>
      )}
    </Col>
  );
}

/* ---------- E01 후보 빼기 ---------- */

export function PeekCard({item, rank}: {item: Ranked; rank: number}) {
  return <PlaceCandidate item={item} rank={rank} />;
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
  return (
    <Col gap="component">
      <CandidateList
        places={places}
        isNew={(item) => widened !== 'keep' && item.change === 'new'}
        footer={!room.regionFirst && isVoteHost && room.recommend === 'final' ? <VoteStartButton count={places.length} /> : undefined}
      />
      {isLatest && room.recommend === 'provisional' && (
        <StatusBand title="아직 모든 조건이 모이지 않았어요" description="모든 분의 조건이 모이면 투표를 시작할 수 있어요." />
      )}
    </Col>
  );
}

/* ---------- 추천 근거 시트 ---------- */

const SCOPES = [
  {isMine: false, label: '모두'},
  {isMine: true, label: '내 조건만'},
] as const;

function ScopeTabs({isMine, count, onChange}: {isMine: boolean; count: number; onChange: (isMine: boolean) => void}) {
  return (
    <Row role="group" aria-label="누구 조건으로 볼지" style={{padding: 2, borderRadius: 'var(--pa-radius-full)', backgroundColor: 'var(--color-background-muted)'}}>
      {SCOPES.map((scope) => {
        const isOn = scope.isMine === isMine;
        return (
          <Pressable key={scope.label} isRow isPressed={isOn} hAlign="center" vAlign="center" onClick={() => onChange(scope.isMine)}
            style={{flex: 1, minHeight: 40, borderRadius: 'var(--pa-radius-full)', backgroundColor: isOn ? 'var(--color-background-surface)' : 'transparent', boxShadow: isOn ? 'var(--pa-shadow-1)' : undefined}}>
            <T weight="bold" tone={isOn ? 'primary' : 'secondary'}>{scope.isMine ? scope.label : `${countWord(count)} 분 모두`}</T>
          </Pressable>
        );
      })}
    </Row>
  );
}

export function ReasonsSheet({isOpen, onOpenChange, onExcluded}: {isOpen: boolean; onOpenChange: (isOpen: boolean) => void; onExcluded?: () => void}) {
  useScreenLog(isOpen ? 'evidence_sheet' : null);
  const {room, me, send, isSending} = useChat();
  const place = useReasonsPlace();
  const [isMine, setIsMine] = useState(false);
  const [isMatchedOpen, setIsMatchedOpen] = useState(false);
  const found = place ? findRanked(room, me, place) : undefined;
  if (!place || !found) return null;
  const canExclude = room.voting === 'none' && ['final', 'provisional'].includes(room.recommend)
    && currentPlaces(room).some(item => item.place === place);
  const all = found.item.evidence ?? [];
  const evidence = isMine ? all.filter((item) => item.owner === me) : all;
  const {ok, total, notes} = fitsOf(evidence);
  const matched = evidence.filter((item) => item.fit === 'ok');
  const close = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setIsMine(false);
      setIsMatchedOpen(false);
    }
  };
  return (
    <PlaceSheet isOpen={isOpen} onOpenChange={close} title={`${shortPlaceName(place)} · 조건 비교`}
      footer={
        <ButtonRow>
          {canExclude && (
            <Button size="lg" variant="secondary" label="이 후보 빼기" width="100%" isDisabled={isSending}
              onClick={() => {
                send({type: 'excludePlace', place});
                close(false);
                onExcluded?.();
              }} />
          )}
          <Button size="lg" variant="primary" label="확인했어요" width="100%" onClick={() => close(false)} />
        </ButtonRow>
      }>
      <Col gap="block" style={{paddingInline: SP.gutter}}>
        <ScopeTabs isMine={isMine} count={new Set(all.map((item) => item.owner)).size} onChange={setIsMine} />
        {total === 0 ? (
          <T tone="secondary" isMultiline as="p">견줘 볼 조건이 없어요.</T>
        ) : (
          <>
            <ConditionItems room={room} me={me} items={notes} head={<ConditionCount ok={ok} total={total} notes={notes.length} />} />
            {matched.length > 0 && (
              <Col>
                <Hairline />
                <Pressable isRow hAlign="between" vAlign="center" width="100%" isExpanded={isMatchedOpen} onClick={() => setIsMatchedOpen(!isMatchedOpen)} style={{minHeight: 'var(--pa-touch-target)', marginBlockStart: SP.text}}>
                  <T weight="bold" tone="secondary">{`맞는 조건 ${ok}개 보기`}</T>
                  <Chevron open={isMatchedOpen} />
                </Pressable>
                <Expand open={isMatchedOpen}>
                  <VStack style={{paddingBlock: `${SP.text} ${SP.chips}`}}><ConditionItems room={room} me={me} items={matched} /></VStack>
                </Expand>
              </Col>
            )}
          </>
        )}
      </Col>
    </PlaceSheet>
  );
}
