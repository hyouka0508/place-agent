/**
 * 조건 취합, 지역, 추천, 후보 빼기 카드입니다(D01~D05, E01~E03).
 *
 * - AggregateCard (D01 조건 취합 현황, 주최자)
 * - RegionCard (D02 만남 지역 제안, 주최자)
 * - RecommendCard (D03 임시 추천, D04 늦은 응답 반영)
 * - PeekCard (E01 위쪽, '후보 1곳 더 보기'로 연 후보)
 * - RejectReasonCard (E01 빼는 이유)
 * - AdjustCard (E02 조건 조정, 후보를 뺀 사람)
 * - ResearchCard (E03 재탐색 결과)
 * - ReasonsSheet (D05 추천 근거 확인): 보는 사람에 따라 '나'로 표시하는 줄이 다릅니다.
 */
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {uiImages} from '../assets';
import {ButtonRow, CardTitle, InfoRow, SectionLabel, StatusBand} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import PersonRow from '../components/PersonRow';
import PlaceSheet from '../components/PlaceSheet';
import {HOST, MEETING, PEOPLE, type UserId} from '../shared/people';
import type {PlaceId, Ranked} from '../shared/places';
import {
  averageMinutes,
  conditionRows,
  countWord,
  invitedPeople,
  members,
  notSubmitted,
  ownConditionCount,
  submitted,
  voteHostId,
  type Widen,
} from '../shared/room';
import {useChat} from '../state/room';
import NaverMapView from '../components/NaverMapView';
import {GANGNAM, START_LOCATIONS} from '../shared/locations';
import {CandidateMap, CompactCandidate, OptionCard, PlaceCandidate, RankRow, useIsLatest} from './common';
import {VotingCandidates} from './VoteCards';
import {ProgressSummary} from './progress';

/* ---------- D01 조건 취합 현황 ---------- */

export function AggregateCard({entryId}: {entryId: number}) {
  const {room, send, isSending} = useChat();
  const people = invitedPeople(room);
  const done = submitted(room).filter((id) => people.includes(id));
  const missing = notSubmitted(room);
  const isActive = useIsLatest(entryId, 'aggregate') && room.recommend === 'none';

  const description = (id: UserId) => {
    const role = id === HOST ? '주최자' : '동행자';
    const person = room.people[id];
    if (person.cond === 'submitted') return `${role} · 조건 ${ownConditionCount(person, id)}개`;
    if (person.invite === 'pending') return `${role} · 초대 응답 전`;
    return `${role} · 조건 입력 중`;
  };

  return (
    <Card width="100%">
      <VStack gap={6}>
        <VStack gap={3}>
          <Text as="h3" size="xl" weight="bold">
            조건 취합 현황
          </Text>
          <ProgressSummary label="조건을 보낸 사람" text={`현재 ${done.length}명이 조건을 보냈어요.`} value={done.length} max={people.length} />
        </VStack>
        <VStack gap={3}>
          {people.map((id) => {
            const isDone = room.people[id].cond === 'submitted';
            return (
              <PersonRow
                key={id}
                name={PEOPLE[id].fullName}
                description={description(id)}
                color={PEOPLE[id].avatarColor}
                end={
                  isDone ? (
                    <StatusChip label="완료" kind="done" />
                  ) : (
                    <HStack gap={2} vAlign="center">
                      <Button
                        size="sm"
                        variant="chip"
                        label="다시 알리기"
                        isDisabled={!isActive || isSending}
                        onClick={() => send({type: 'remind'})}
                      />
                      <StatusChip label="대기" kind="waiting" />
                    </HStack>
                  )
                }
              />
            );
          })}
        </VStack>
        <ButtonRow>
          {missing.length > 0 && (
            <Button
              variant="secondary"
              label="기다리기"
              width="100%"
              isDisabled={!isActive || isSending}
              onClick={() => send({type: 'wait'})}
            />
          )}
          <Button
            variant="primary"
            label={missing.length > 0 ? '먼저 추천받기' : '추천받기'}
            width="100%"
            isDisabled={!isActive || isSending || done.length < 2}
            onClick={() => send({type: 'requestRecommend'})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

/* ---------- D02 만남 지역 제안 ---------- */

const MAP: CSSProperties = {
  position: 'relative',
  width: '100%',
  height: '170px',
  borderRadius: 'var(--pa-radius-photo)',
  backgroundColor: 'var(--pa-color-map-bg)',
  overflow: 'hidden',
};
// 지도 그림(330×170)과 이름표는 한 칸에 겹쳐 놓고, 카드가 넓으면 가운데에 둡니다.
const MAP_CANVAS: CSSProperties = {position: 'relative', width: '330px', height: '170px', flexShrink: 0};
const MAP_IMAGE: CSSProperties = {position: 'absolute', insetBlockStart: 0, insetInlineStart: 0};

// 지도 위 이름표 위치입니다(피그마 737:1335). 지원 님 자리는 피그마에 없어서 비어 있는 왼쪽 아래에 두었습니다.
const LABEL_POSITION: Record<UserId | 'center', {x: number; y: number}> = {
  jaeyeon: {x: 52, y: 54},
  ara: {x: 238, y: 96},
  jiwon: {x: 70, y: 120},
  center: {x: 184, y: 76},
};

function MapLabel({label, at, isCenter = false}: {label: string; at: {x: number; y: number}; isCenter?: boolean}) {
  return (
    <HStack style={{position: 'absolute', insetInlineStart: `${at.x}px`, insetBlockStart: `${at.y}px`}}>
      <StatusChip label={label} kind={isCenter ? 'mapCenter' : 'map'} />
    </HStack>
  );
}

export function RegionCard({entryId}: {entryId: number}) {
  const {room, send, isSending} = useChat();
  const people = invitedPeople(room);
  const done = submitted(room).filter((id) => people.includes(id));
  const isActive = useIsLatest(entryId, 'region') && room.recommend === 'region';

  return (
    <Card width="100%">
      <VStack gap={4}>
        {/* 실제 네이버 지도에 출발 장소와 강남을 표시합니다. 지도를 그릴 수 없으면 피그마의 지도 그림을 보여 줍니다. */}
        <NaverMapView
          label="출발 장소와 만남 지역 지도"
          markers={[
            ...done.map((id) => ({key: id, position: START_LOCATIONS[id], label: PEOPLE[id].name, hasDot: true})),
            // 강남 이름표는 점 아래에 둡니다. 위에 두면 북쪽에서 오는 점선(재연, 지원)을 가립니다.
            {key: 'center', position: GANGNAM, label: '강남', isCenter: true, hasDot: true, isLabelBelow: true},
          ]}
          routes={done.map((id) => ({key: id, from: START_LOCATIONS[id], to: GANGNAM}))}
          fallback={
            <VStack style={MAP} hAlign="center">
              <VStack style={MAP_CANVAS}>
                <img src={uiImages.regionMap} alt="" width={330} height={170} style={MAP_IMAGE} />
                {done.map((id) => (
                  <MapLabel key={id} label={PEOPLE[id].name} at={LABEL_POSITION[id]} />
                ))}
                <MapLabel label="강남" at={LABEL_POSITION.center} isCenter />
              </VStack>
            </VStack>
          }
        />
        <HStack gap={2} vAlign="center">
          <Text size="lg" weight="bold">
            강남역 근처
          </Text>
          <StatusChip label={`평균 ${averageMinutes(done)}분`} kind="done" />
        </HStack>
        <VStack gap={2}>
          {people.map((id) => {
            const person = room.people[id];
            const isDone = person.cond === 'submitted';
            const where = isDone
              ? (person.start ?? PEOPLE[id].start).replace(/ 근처$/, '')
              : person.invite === 'pending'
                ? '초대 응답 전'
                : '조건 입력 중';
            return (
              <InfoRow
                key={id}
                size="sm"
                label={`${PEOPLE[id].name} · ${where}`}
                value={isDone ? `${PEOPLE[id].minutesToGangnam}분` : '응답 뒤 계산'}
                isValueMuted={!isDone}
              />
            );
          })}
        </VStack>
        <ButtonRow>
          <Button
            variant="outline"
            label="다른 지역 보기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'chooseRegion', region: 'other'})}
          />
          <Button
            variant="primary"
            label="강남으로 정하기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'chooseRegion', region: 'gangnam'})}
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
  const isDisabled = person.voteStarted || room.voting === 'revote' || room.voting === 'done' || isWaitingWiden || isSending;
  return (
    <Button
      variant="primary"
      label={`후보 ${count}곳 비교하고 투표하기`}
      width="100%"
      isDisabled={isDisabled}
      onClick={() => send({type: 'startVote'})}
    />
  );
}

export function RecommendCard({
  entryId,
  places,
  hasVoteButton,
}: {
  entryId: number;
  places: Ranked[];
  hasVoteButton: boolean;
}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isLatest = useIsLatest(entryId, 'recommend');
  const canPeek = isLatest && !person.peeked && room.voting === 'none' && places.length >= 3 && !room.rejected;
  // 투표를 진행하는 카드이면, 투표를 시작한 뒤에는 이 자리에서 투표합니다.
  const isVoteHost = hasVoteButton && voteHostId(person) === entryId;
  if (isVoteHost && person.voteStarted) return <VotingCandidates />;

  return (
    <VStack gap={3}>
      {/* 화면에 보이는 후보(위의 두 곳)만 지도에 표시합니다. 셋째 후보는 '후보 1곳 더 보기'를 누르기 전까지 보여 주지 않습니다. */}
      <CandidateMap places={places.slice(0, 2)} />
      {places.slice(0, 2).map((item, index) => (
        <PlaceCandidate key={item.place} item={item} rank={index + 1} />
      ))}
      {canPeek && (
        <HStack hAlign="center">
          <Button size="sm" variant="more" label="후보 1곳 더 보기" isDisabled={isSending} onClick={() => send({type: 'peek'})}>
            <HStack gap={1} vAlign="center">
              <Text size="sm" weight="bold" color="inherit">
                후보 1곳 더 보기
              </Text>
              <img src={uiImages.chevronMore} alt="" width={14} height={14} />
            </HStack>
          </Button>
        </HStack>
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
      <VStack gap={4}>
        <CardTitle title="빼는 이유" />
        <ChoiceChips
          label="빼는 이유"
          type="multiple"
          options={REASONS.map((value) => ({value, label: value}))}
          value={reasons}
          onChange={(value) => isActive && setReasons(value)}
        />
        <ButtonRow>
          <Button
            variant="secondary"
            label="취소"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'cancelReject', entryId})}
          />
          <Button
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
      <VStack gap={4}>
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
          <Button
            variant="secondary"
            label="그대로 두기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'adjust', option: 'keep'})}
          />
          <Button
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

/* ---------- D05 추천 근거 확인 ---------- */

export function ReasonsSheet({isOpen, onOpenChange}: {isOpen: boolean; onOpenChange: (isOpen: boolean) => void}) {
  const {room} = useChat();
  const audience = members(room).filter((id) => room.people[id].cond === 'submitted');
  // 이름은 보여 주지 않습니다(2026-12-05 팀 요청). 같은 조건은 한 줄로 합치고, 공개하지 않은 조건은 개수를 더해 한 줄로 씁니다.
  const all = conditionRows(room, audience);
  const privateCount = all
    .filter((row) => row.label.startsWith('공개하지 않은'))
    .reduce((sum, row) => sum + PEOPLE[row.owner].privateConditions, 0);
  const rows = [
    ...all.filter((row, index) => !row.label.startsWith('공개하지 않은') && all.findIndex((other) => other.label === row.label) === index),
    ...(privateCount > 0 ? [{label: `공개하지 않은 조건 ${privateCount}개`, status: 'done' as const}] : []),
  ];
  const partial = rows.filter((row) => row.status === 'partial');

  return (
    <PlaceSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="반영한 조건"
      footer={<Button size="lg" variant="primary" label="확인" width="100%" onClick={() => onOpenChange(false)} />}>
      <VStack gap={3} paddingInline={5}>
        <VStack gap={2}>
          <SectionLabel>만남 맥락</SectionLabel>
          <InfoRow size="sm" label="날짜" value={MEETING.dateTime} />
          <InfoRow size="sm" label="인원과 목적" value={`${audience.length}명 · ${MEETING.purpose}`} />
          <InfoRow size="sm" label="지역" value={`강남 (평균 이동 ${averageMinutes(audience)}분)`} />
        </VStack>
        <Divider />
        <VStack gap={3}>
          <SectionLabel>취향 반영 결과</SectionLabel>
          {rows.map((row) => (
            <HStack key={row.label} gap={2} vAlign="center">
              <Text size="lg" weight="bold" style={{flex: '1 1 0'}}>
                {row.label}
              </Text>
              {row.status === 'done' ? (
                <StatusChip label="반영" kind="done" />
              ) : (
                <StatusChip label="후보 3곳 중 2곳" kind="warning" />
              )}
            </HStack>
          ))}
        </VStack>
        {partial.length > 0 && (
          <StatusBand
            title={`일부만 반영한 조건 ${partial.length}개`}
            description="국물 요리는 회 조건과 함께 맞는 곳이 2곳이었어요."
          />
        )}
      </VStack>
    </PlaceSheet>
  );
}

