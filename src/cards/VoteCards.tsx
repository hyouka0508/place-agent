/**
 * 투표와 최종 장소 카드입니다(G8 B, G9 B, 2026-12-16).
 *
 * - VotingCandidates: 추천 카드가 있던 자리에서 투표합니다. 한 카드가 고르기 → 내 표 잠금과 기다리는 사람 상태로 바뀝니다.
 *   왼쪽 원은 고르기, 가운데와 화살표는 상세보기입니다. 새 카드를 붙이지 않습니다(2026-12-05 팀 요청).
 * - VoteFooter: 투표하는 동안 입력창 자리에 놓는 'N곳에 투표하기'입니다.
 * - VoteResultCard: 표가 많은 순으로 보여 주고, 가장 많은 곳 하나만 파란 버튼으로 정하게 합니다. 다른 곳은 펼쳐서 정합니다.
 * - FinalCard: 정한 곳 → 조건과 미리 알아둘 점 → 다음 할 일 → 예약하기 순서입니다. 장소 선정 이유는 시트에서 봅니다.
 * - VoteCard, ReservedNoticeCard: 예전 방의 대화를 그리기 위해 남겨 둡니다.
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {VStack} from '@astryxdesign/core/Stack';
import {CardButton} from '../components/ActionChip';
import {BottomCTA} from '../components/cards';
import {Pressable} from '../components/Pressable';
import PlaceSheet from '../components/PlaceSheet';
import {AppIcon} from '../design';
import {Bar, CheckPop, Chevron, Expand} from '../design/motion';
import {Avatar, Col, ConditionCount, Hairline, Mark, Row, SP, T, Tag} from '../design/parts';
import {MEETING, josa, type UserId} from '../shared/people';
import {PLACES, type Evidence, type PlaceId, type Ranked} from '../shared/places';
import {currentPlaces, nameOf, supporters, voters, type Room, type VoteCount} from '../shared/room';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {useIsLatest} from './cardHelpers';
import {ConditionItems} from './ConditionItems';
import {Meta, NextLine, PlaceHead, ReasonLine, TextButton, Thumb, ValueRow, fitsOf, metaParts, shortPlaceName} from './pieces';
import {findRanked, legText, legsFor} from './v2helpers';

/* ---------- 사람 상태 ---------- */

/** 투표를 마친 사람은 초록 체크, 기다리는 사람은 점선 원입니다. */
function VoterFaces({room, people}: {room: Room; people: UserId[]}) {
  return (
    <Row gap="chips" role="img" aria-label={people.map((id) => `${nameOf(room, id)} ${room.people[id].voteDone ? '투표함' : '기다리는 중'}`).join(', ')} style={{flexShrink: 0}}>
      {people.map((id) => {
        const isDone = room.people[id].voteDone;
        return <Avatar key={id} who={id} letter={nameOf(room, id).slice(0, 1)} isDone={isDone} isWaiting={!isDone} />;
      })}
    </Row>
  );
}

/* ---------- 투표 ---------- */

function BallotRow({item, rank, isOn, isLocked}: {item: Ranked; rank: number; isOn: boolean; isLocked: boolean}) {
  const {room, send, openDetail} = useChat();
  const name = PLACES[item.place].name;
  return (
    <Row gap="tight" style={{minHeight: 72}}>
      {isLocked ? (
        <Row role={isOn ? 'img' : undefined} aria-label={isOn ? '내가 고른 곳' : undefined} style={{width: 32, height: 'var(--pa-touch-target)', flexShrink: 0}}>
          <CheckPop on={isOn} size="md" />
        </Row>
      ) : (
        <Pressable isRow isCheckbox isPressed={isOn} vAlign="center" label={`${name}에 투표하기`} onClick={() => send({type: 'toggleVote', place: item.place})}
          style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', flexShrink: 0}}>
          <Mark isOn={isOn} />
        </Pressable>
      )}
      <Pressable isRow vAlign="center" label={`${rank}순위 ${name} 상세보기`} onClick={() => openDetail(item.place)} style={{flex: 1, minWidth: 0, gap: SP.component, paddingBlock: SP.chips}}>
        <Thumb place={item.place} rank={rank} size={48} />
        <Col gap="tight" style={{flex: 1}}>
          <ReasonLine room={room} item={item} />
          <T role="label" weight="bold">{shortPlaceName(item.place)}</T>
          <Meta parts={metaParts(item.place, {isShort: true})} />
        </Col>
        <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
      </Pressable>
    </Row>
  );
}

function Ballot({places}: {places: Ranked[]}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isLocked = person.voteDone || room.voting !== 'open';
  const people = voters(room);
  const done = people.filter((id) => room.people[id].voteDone);
  const waiting = people.filter((id) => !room.people[id].voteDone);
  const waitingText = waiting.map((id) => nameOf(room, id)).join('·');
  return (
    <Card width="100%" data-vote-start="">
      <Col gap="component">
        <Row gap="component" align="flex-start" style={{justifyContent: 'space-between'}}>
          <Col gap="tight" style={{flex: 1}}>
            <T role="subtitle" weight="bold" as="h3">{isLocked ? `${people.length}명 중 ${done.length}명이 투표했어요` : '가고 싶은 곳을 모두 골라 주세요'}</T>
            {isLocked && (
              <T tone="secondary" isMultiline as="p">
                {waiting.length === 0 ? '모두 투표를 마쳤어요' : waiting.length === 1 ? `${waitingText} 님만 남았어요. 투표하면 바로 결과를 보여 드릴게요` : `${waitingText} 님이 투표하면 결과를 보여 드릴게요`}
              </T>
            )}
          </Col>
          {isLocked && <VoterFaces room={room} people={people} />}
        </Row>
        <Col>
          {places.map((item, index) => (
            <Col key={item.place}>
              {index > 0 && <Hairline style={{marginInlineStart: isLocked ? 34 : 46}} />}
              <BallotRow item={item} rank={index + 1} isOn={person.votes.includes(item.place)} isLocked={isLocked} />
            </Col>
          ))}
        </Col>
        {/* 결과가 이미 나왔으면 reducer가 바꾸기를 받지 않으므로 버튼도 숨깁니다. */}
        <Expand open={person.voteDone && room.voting === 'open' && !room.voteResult}>
          <TextButton label="투표 바꾸기" isDisabled={isSending} onClick={() => send({type: 'changeVote'})} />
        </Expand>
      </Col>
    </Card>
  );
}

/** 투표를 시작한 뒤의 추천 카드 내용입니다. 후보는 지금 남은 후보 전부입니다. */
export function VotingCandidates() {
  const {room} = useChat();
  return <Ballot places={currentPlaces(room)} />;
}

export function VoteCard({places}: {places: Ranked[]}) {
  return <Ballot places={places} />;
}

export function VoteFooter() {
  const {room, me, send, isSending} = useChat();
  const count = room.people[me].votes.length;
  return (
    <BottomCTA hint={count > 0 ? '여러 곳을 골라도 돼요' : '한 곳 이상 골라 주세요'} hasDivider>
      <Button
        size="lg"
        variant="primary"
        label={count > 0 ? `${count}곳에 투표하기` : '투표하기'}
        width="100%"
        isDisabled={count === 0 || isSending}
        onClick={() => send({type: 'finishVote'})}
      />
    </BottomCTA>
  );
}

/* ---------- 투표 결과 ---------- */

export function VoteResultCard({entryId, counts, top}: {entryId: number; counts: VoteCount[]; top: PlaceId[]}) {
  const {room, me, send, isSending, host} = useChat();
  const isLatest = useIsLatest(entryId, 'voteResult');
  const isOpen = isLatest && me === host && room.voting === 'open' && !room.finalPlace;
  const [isZeroOpen, setIsZeroOpen] = useState(false);
  const [isPicking, setIsPicking] = useState(false);
  const people = voters(room);
  // 표가 많은 곳부터, 같으면 후보 순서대로 놓습니다. 표를 받지 않은 곳은 접어 둡니다.
  const rows = counts.map((item, index) => ({...item, index})).sort((a, b) => b.count - a.count || a.index - b.index);
  const shown = rows.filter((row) => row.count > 0);
  const zero = rows.filter((row) => row.count === 0);
  const max = rows[0]?.count ?? 0;
  const names = top.map(shortPlaceName);
  const single = top.length === 1 ? top[0] : undefined;
  const title = single ? `${josa(names[0], '이', '가')} ${max}표로 가장 많아요` : top.length === 2 ? `${josa(names[0], '과', '와')} ${josa(names[1], '이', '가')} ${max}표씩 같아요` : `${top.length}곳이 ${max}표씩 같아요`;
  const choose = (place: PlaceId) => send({type: 'chooseFinal', place});
  const others = rows.filter((row) => row.place !== single);

  return (
    <Card width="100%">
      <Col gap="block">
        <Row gap="component" align="flex-start" style={{justifyContent: 'space-between'}}>
          <Col gap="tight" style={{flex: 1}}>
            <T role="subtitle" weight="bold" as="h3">{title}</T>
            <T tone="secondary" isMultiline as="p">
              {room.finalPlace ? `${josa(shortPlaceName(room.finalPlace), '으로', '로')} 정했어요` : me !== host ? `${nameOf(room, host)} 님이 정하면 알려 드릴게요` : single ? `${people.length}명이 모두 투표했어요` : '한 곳을 골라 정해 주세요'}
            </T>
          </Col>
          <VoterFaces room={room} people={people} />
        </Row>
        <Col>
        <Col gap="component">
          {shown.map((row) => <ResultRow key={row.place} room={room} row={row} total={people.length} isTop={top.includes(row.place)} />)}
          {zero.length > 0 && (
            <Col>
              <Pressable isRow vAlign="center" isExpanded={isZeroOpen} onClick={() => setIsZeroOpen(!isZeroOpen)} style={{minHeight: 'var(--pa-touch-target)', gap: 'var(--pa-icon-gap-sm)', alignSelf: 'flex-start'}}>
                <T weight="bold" tone="secondary">{`표를 받지 않은 ${zero.length}곳 보기`}</T>
                <Chevron open={isZeroOpen} />
              </Pressable>
              <Expand open={isZeroOpen}>
                <Col gap="component" style={{paddingBlockStart: SP.chips}}>
                  {zero.map((row) => <ResultRow key={row.place} room={room} row={row} total={people.length} isTop={false} />)}
                </Col>
              </Expand>
            </Col>
          )}
        </Col>
        {/* 정한 뒤 버튼이 한꺼번에 사라지면 대화가 튀므로 접어서 없앱니다. */}
        <Expand open={isOpen}>
          <Col gap={single ? 'tight' : 'chips'} style={{paddingBlockStart: SP.block}}>
            {(single ? [single] : top).map((place) => (
              <CardButton key={place} variant={single ? 'primary' : 'secondary'} label={`${josa(shortPlaceName(place), '으로', '로')} 정하기`} isDisabled={isSending} onClick={() => choose(place)} />
            ))}
            {single && others.length > 0 && (
              <Col>
                <Pressable isRow hAlign="center" vAlign="center" width="100%" isExpanded={isPicking} onClick={() => setIsPicking(!isPicking)} style={{minHeight: 'var(--pa-touch-target)', gap: 'var(--pa-icon-gap-sm)'}}>
                  <T weight="bold" tone="secondary">다른 곳으로 정하기</T>
                  <Chevron open={isPicking} />
                </Pressable>
                <Expand open={isPicking}>
                  <Col gap="chips" style={{paddingBlockStart: SP.tight}}>
                    {others.map((row) => (
                      <CardButton key={row.place} variant="secondary" label={`${josa(shortPlaceName(row.place), '으로', '로')} 정하기`} isDisabled={isSending} onClick={() => choose(row.place)} />
                    ))}
                  </Col>
                </Expand>
              </Col>
            )}
          </Col>
        </Expand>
        </Col>
      </Col>
    </Card>
  );
}

function ResultRow({room, row, total, isTop}: {room: Room; row: VoteCount; total: number; isTop: boolean}) {
  return (
    <Row gap="component">
      <Thumb place={row.place} size={48} />
      <Col gap="text" style={{flex: 1}}>
        <Row gap="chips" style={{justifyContent: 'space-between'}}>
          <Row gap="text" style={{flex: 1, flexWrap: 'wrap'}}>
            <T role="label" weight={isTop ? 'bold' : 'medium'}>{shortPlaceName(row.place)}</T>
            {room.finalPlace === row.place && <Tag label="정한 곳" />}
          </Row>
          <T role="label" weight="bold" tone={isTop ? 'accent' : 'primary'} style={{fontVariantNumeric: 'tabular-nums'}}>{`${row.count}표`}</T>
        </Row>
        {row.count > 0 && (
          <VStack aria-hidden>
            <Bar value={row.count / total} height={6} tone={isTop ? 'var(--color-accent)' : 'var(--pa-color-radio-border)'} />
          </VStack>
        )}
        {row.voters.length > 0 && <T role="caption" tone="secondary">{row.voters.map((id) => nameOf(room, id)).join(', ')}</T>}
      </Col>
    </Row>
  );
}

/* ---------- 최종 장소 ---------- */

/** 조건 충족 개수와 미리 알아둘 점입니다. */
function EvidenceBox({room, me, evidence}: {room: Room; me: UserId; evidence: Evidence[]}) {
  const {ok, total, notes} = fitsOf(evidence);
  if (!total) return null;
  return <ConditionItems room={room} me={me} items={notes} head={<ConditionCount ok={ok} total={total} notes={notes.length} />} />;
}

const BOOKING_LABEL = {draft: '예약 내용 확인 중', requested: '예약 신청함', confirmed: '예약 확정'} as const;

export function FinalCard({entryId, place}: {entryId: number; place: PlaceId}) {
  const {room, me, send, isSending, host, openDetail} = useChat();
  const [isWhyOpen, setIsWhyOpen] = useState(false);
  const isLatest = useIsLatest(entryId, 'final');
  const {record} = PLACES[place];
  const travel = legsFor(room, me, PLACES[place].hub);
  const evidence = findRanked(room, me, place)?.item.evidence ?? [];
  const votes = supporters(room, place);
  const canBook = record.amenities.reservation !== false && (record.booking?.products.length ?? 0) > 0;
  const status = room.reservation?.status;
  const booking = room.reservation;
  const when = booking ? `${booking.date} ${booking.time} · ${booking.people}명` : `${MEETING.date} 오후 7:00 · ${MEETING.size}명`;
  const isGuest = me !== host;
  const isInstant = record.booking?.confirmType === 'instant';
  const steps = canBook
    ? [
        {title: isGuest ? `${nameOf(room, host)} 님이 예약을 신청해요` : '예약 신청하기', sub: when},
        isInstant ? {title: '신청하면 바로 확정돼요'} : {title: '가게가 확인하면 알려 드릴게요', sub: '사장님이 승인하면 다시 알려드릴게요'},
        {title: '예약이 확정되면 출발할 시간을 알려 드릴게요'},
      ]
    : [{title: '가게에 직접 연락해 예약하기', sub: `${when}으로 말하면 돼요`}];
  const now = status === 'confirmed' ? 2 : status === 'requested' ? 1 : 0;

  return (
    <Card width="100%">
      <Col gap="block">
        <Pressable label={`${PLACES[place].name} 상세보기`} width="100%" hAlign="stretch" onClick={() => openDetail(place)}>
          <PlaceHead place={place} eyebrow="정한 곳" />
        </Pressable>
        <EvidenceBox room={room} me={me} evidence={evidence} />
        <Col gap="component">
          <T role="caption" weight="bold" tone="secondary">다음 할 일</T>
          {steps.map((step, index) => <NextLine key={step.title} n={index + 1} title={step.title} sub={step.sub} isNow={index === now} />)}
        </Col>
        {!isGuest && canBook && (
          <CardButton
            variant={status ? 'secondary' : 'primary'}
            label={status ? BOOKING_LABEL[status] : '예약하기'}
            isDisabled={!isLatest || status !== undefined || isSending}
            onClick={() => send({type: 'startReservation', where: 'final_card'})}
          />
        )}
        {!canBook && <T role="caption" tone="secondary" style={{textAlign: 'center'}}>네이버 예약을 받지 않는 곳이에요</T>}
        <Col gap="chips">
          <Hairline />
          <Pressable isRow vAlign="center" width="100%" onClick={() => { setIsWhyOpen(true); logEvent('final_reason_opened', {place}); }} style={{minHeight: 'var(--pa-touch-target)', gap: SP.component}}>
            <Col gap="tight" style={{flex: 1}}>
              <T weight="bold">장소 선정 이유 보기</T>
              <T role="caption" tone="secondary">{[`${votes.length}표`, ...(travel ? [`가장 먼 분 ${travel.longest}분`] : [])].join(' · ')}</T>
            </Col>
            <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
          </Pressable>
        </Col>
      </Col>
      <PlaceSheet isOpen={isWhyOpen} onOpenChange={setIsWhyOpen} title="장소 선정 이유"
        footer={<Button size="lg" variant="primary" label="확인했어요" width="100%" onClick={() => setIsWhyOpen(false)} />}>
        <Col gap="block" style={{paddingInline: SP.gutter}}>
          <Col gap="chips">
            <T role="label" weight="bold" as="h3">투표</T>
            {(room.voteResult ?? []).filter((row) => row.count > 0).sort((a, b) => b.count - a.count).map((row) => (
              <ValueRow key={row.place} label={shortPlaceName(row.place)} value={`${row.count}표 · ${row.voters.map((id) => nameOf(room, id)).join(', ')}`} />
            ))}
          </Col>
          {travel && (
            <>
              <Hairline />
              <Col gap="chips">
                <T role="label" weight="bold" as="h3">{`${travel.station}까지`}</T>
                {travel.legs.map((leg) => <ValueRow key={leg.who} icon={leg.mode === 'car' ? 'car' : 'subway'} label={nameOf(room, leg.who)} value={legText(leg)} />)}
              </Col>
            </>
          )}
          {evidence.length > 0 && (
            <>
              <Hairline />
              <Col gap="chips">
                <T role="label" weight="bold" as="h3">조건</T>
                <EvidenceBox room={room} me={me} evidence={evidence} />
              </Col>
            </>
          )}
        </Col>
      </PlaceSheet>
    </Card>
  );
}

/* ---------- 수락자의 예약 알림(예전 방) ---------- */

export function ReservedNoticeCard() {
  const {openReserved} = useChat();
  return <CardButton variant="primary" label="예약 확인하기" width="100%" onClick={openReserved} />;
}
