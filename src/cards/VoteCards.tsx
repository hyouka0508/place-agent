/**
 * 투표, 투표 결과, 확정 카드입니다(F01~F03). 2판(C2)에서 다듬었습니다.
 *
 * - VotingCandidates (F01-1, F02-1): 추천 카드 안에서 투표합니다. 투표하는 동안에도 '상세보기'로 가게를 볼 수 있습니다(기존 방식 유지).
 *   투표를 마치면 같은 자리에 진행 상황 띠와 '투표 바꾸기'가 나옵니다(2026-12-05 팀 요청). 새 카드를 붙이지 않습니다.
 * - VoteCard, VoteWaitCard: 예전 방(투표 카드를 따로 붙이던 때)의 대화를 그리기 위해 남겨 둡니다.
 * - VoteFooter (F01-1 아래 고정 영역): 'N곳 투표 완료하기'. 투표하는 동안 입력창 자리에 놓습니다.
 * - VoteResultCard (2판): 곳마다 몇 표, 누가 골랐는지 보여 주고 주최자가 최종 장소를 고릅니다.
 * - FinalCard (F03-1 최종 장소 확정): 선택 근거, 나에게 맞는 점, 맞지 않는 점은 그 후보의 근거(evidence)에서 씁니다.
 * - ReservedNoticeCard: 예전 방의 친구 대화를 그리기 위해 남겨 둡니다.
 */
import {CardButton} from '../components/ActionChip';
import {type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {useSnapPaging} from '@astryxdesign/core/SnapPaging';
import {PhotoViewer} from '../pages/placeDetail/PhotoViewer';
import {PlacePhoto} from '../pages/placeDetail/parts';
import type {PlaceDetailKey} from '../pages/placeDetail';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {AlertTriangle, Check, CheckCircle2, ChevronRight} from 'lucide-react';
import {placeGalleryPhotos} from '../assets';
import {BottomCTA, InfoRow, CardTitle, StatusBand} from '../components/cards';
import {StatusChip} from '../components/chips';
import {Pressable} from '../components/Pressable';
import {ConditionWarnings} from './ConditionWarnings';
import {MEETING} from '../shared/people';
import {PLACES, type PlaceId, type Ranked} from '../shared/places';
import {currentPlaces, nameOf, supporters, voters, type VoteCount} from '../shared/room';
import {useChat} from '../state/room';
import {CandidateMap, CompactCandidate, PlaceCandidate, PlaceMap, SmallPhoto} from './common';
import {conditionSummary, findRanked, legsFor, placeMetaLine} from './v2helpers';
import {placePhoto, useIsLatest} from './cardHelpers';

/* ---------- F01-1, F02-1 추천 카드 안의 투표 ---------- */

const VOTE_CHECK_ON: CSSProperties = {
  width: '24px',
  height: '24px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent)',
  color: 'var(--color-on-accent)',
  flexShrink: 0,
};
const VOTE_CHECK_OFF: CSSProperties = {
  width: '24px',
  height: '24px',
  borderRadius: 'var(--pa-radius-full)',
  border: '1.5px solid var(--pa-color-radio-border)',
  backgroundColor: 'var(--color-background-body)',
  flexShrink: 0,
};
const VOTE_THUMB: CSSProperties = {
  position: 'relative',
  width: '56px',
  height: '56px',
  flexShrink: 0,
  borderRadius: '10px',
  overflow: 'hidden',
  backgroundColor: 'var(--color-background-muted)',
};
const VOTE_RANK_FIRST: CSSProperties = {
  position: 'absolute',
  insetBlockStart: '4px',
  insetInlineStart: '4px',
  width: '20px',
  height: '20px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent)',
  color: 'var(--color-on-accent)',
};
const VOTE_RANK_OTHER: CSSProperties = {
  ...VOTE_RANK_FIRST,
  backgroundColor: 'rgba(17, 17, 17, 0.84)',
  color: '#FFFFFF',
};

/** G8 B 진화형: 한 카드 안에서 모든 후보를 체크리스트로 한눈에 비교하고 고릅니다. */
export function VotingCandidates() {
  const {room, me, send, isSending, openDetail} = useChat();
  const person = room.people[me];
  const places = currentPlaces(room);
  const canVote = room.voting === 'open' && !person.voteDone;
  const people = voters(room);
  const done = people.filter((id) => room.people[id].voteDone);
  const waiting = people.filter((id) => !room.people[id].voteDone);

  return (
    <VStack gap={3}>
      <CandidateMap places={places} />
      <Card variant="candidate" width="100%">
        <VStack gap={3} data-vote-start>
          <HStack hAlign="between" vAlign="center" gap={2}>
            <Text as="h3" size="lg" weight="bold">
              가고 싶은 곳을 모두 골라 주세요
            </Text>
            {person.votes.length > 0 && (
              <StatusChip label={`${person.votes.length}곳 선택`} kind="rankSoft" />
            )}
          </HStack>
          <VStack gap={1.5}>
            {places.map((item, index) => {
              const rank = index + 1;
              const place = PLACES[item.place];
              const photo = placePhoto(item.place);
              const isVoted = person.votes.includes(item.place);
              const cond = conditionSummary(room, item);
              return (
                <HStack
                  key={item.place}
                  gap={2}
                  vAlign="center"
                  padding={2}
                  style={{
                    borderRadius: '14px',
                    backgroundColor: isVoted ? 'var(--color-accent-muted)' : 'transparent',
                    border: isVoted ? '1px solid var(--color-accent)' : '1px solid transparent',
                  }}>
                  <Pressable
                    isRow
                    gap={3}
                    vAlign="center"
                    isPressed={isVoted}
                    isDisabled={!canVote}
                    label={`${place.name} ${isVoted ? '투표 취소' : '투표하기'}`}
                    onClick={() => canVote && send({type: 'toggleVote', place: item.place})}
                    style={{flex: 1, minWidth: 0, paddingBlock: '2px'}}>
                    <HStack hAlign="center" vAlign="center" style={isVoted ? VOTE_CHECK_ON : VOTE_CHECK_OFF} aria-hidden>
                      {isVoted && <Icon icon={Check} size="sm" color="inherit" />}
                    </HStack>
                    {photo && (
                      <VStack style={VOTE_THUMB}>
                        <img src={photo} alt={`${place.name} 사진`} style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} />
                        <HStack hAlign="center" vAlign="center" style={rank === 1 ? VOTE_RANK_FIRST : VOTE_RANK_OTHER} aria-hidden>
                          <Text size="xsm" weight="bold" color="inherit">{rank}</Text>
                        </HStack>
                      </VStack>
                    )}
                    <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
                      <Text
                        size="xsm"
                        weight="bold"
                        maxLines={1}
                        style={{color: cond.isCaution ? 'var(--color-text-warning)' : 'var(--color-text-accent)'}}>
                        {cond.highlight}
                      </Text>
                      <HStack gap={1.5} vAlign="center">
                        <Text size="lg" weight="bold" maxLines={1}>
                          {place.name}
                        </Text>
                        {item.change === 'new' && <StatusChip label="새로 찾은 곳" kind="rankSoft" />}
                      </HStack>
                      <Text type="supporting" maxLines={1}>
                        {cond.fraction} · {placeMetaLine(item.place)}
                      </Text>
                    </VStack>
                  </Pressable>
                  <Pressable
                    isRow
                    hAlign="center"
                    vAlign="center"
                    label={`${place.name} 상세보기`}
                    onClick={() => openDetail(item.place as PlaceDetailKey)}
                    style={{width: '36px', height: '44px', flexShrink: 0}}>
                    <Icon icon={ChevronRight} size="sm" color="secondary" />
                  </Pressable>
                </HStack>
              );
            })}
          </VStack>
        </VStack>
      </Card>
      {person.voteDone && (
        <StatusBand
          title={`${people.length}명 중 ${done.length}명 투표 완료`}
          end={waiting.length > 0 ? `${waiting.map((id) => nameOf(room, id)).join(', ')} 대기 중` : '모두 완료'}
        />
      )}
      {person.voteDone && room.voting === 'open' && !room.voteResult && (
        <CardButton variant="outline" label="투표 바꾸기" isDisabled={isSending} onClick={() => send({type: 'changeVote'})} />
      )}
    </VStack>
  );
}

/* ---------- F01-1 투표 (예전 방) ---------- */

export function VoteCard({entryId, places}: {entryId: number; places: Ranked[]}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isActive = useIsLatest(entryId, 'vote') && room.voting === 'open' && !person.voteDone;

  return (
    <VStack gap={3}>
      {places.map((item, index) => {
        const isVoted = person.votes.includes(item.place);
        return (
          <PlaceCandidate
            key={item.place}
            item={item}
            rank={index + 1}
            isVoted={isVoted}
            hasChange={false}
            action={
              <Button
                size="sm"
                variant={isVoted ? 'primary' : 'soft'}
                label={isVoted ? '투표함' : '투표하기'}
                width="100%"
                isDisabled={!isActive || isSending}
                onClick={() => send({type: 'toggleVote', place: item.place})}>
                <HStack gap={1} vAlign="center">
                  {isVoted && <Icon icon={Check} size="sm" color="inherit" />}
                  <Text type="label" size="base" weight="bold" color="inherit">
                    {isVoted ? '투표함' : '투표하기'}
                  </Text>
                </HStack>
              </Button>
            }
          />
        );
      })}
    </VStack>
  );
}

export function VoteFooter() {
  const {room, me, send, isSending} = useChat();
  const count = room.people[me].votes.length;
  return (
    // 목록과 버튼 띠를 가는 선으로 나눠, 띠가 카드 위에 떠 보이지 않게 합니다.
    <BottomCTA hint="여러 곳을 고를 수 있어요" hasDivider>
      <Button
        size="lg"
        variant="primary"
        label={count > 0 ? `${count}곳 투표 완료하기` : '투표할 곳을 골라 주세요'}
        width="100%"
        isDisabled={count === 0 || isSending}
        onClick={() => send({type: 'finishVote'})}
      />
    </BottomCTA>
  );
}

/* ---------- F02-1 투표 대기 ---------- */

export function VoteWaitCard({entryId, places}: {entryId: number; places: Ranked[]}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const people = voters(room);
  const done = people.filter((id) => room.people[id].voteDone);
  const waiting = people.filter((id) => !room.people[id].voteDone);
  const isActive = useIsLatest(entryId, 'voteWait') && room.voting === 'open' && person.voteDone;

  return (
    <VStack gap={3}>
      {places.map((item, index) => (
        <CompactCandidate key={item.place} item={item} rank={index + 1} isMine={person.votes.includes(item.place)} />
      ))}
      <StatusBand
        title={`${people.length}명 중 ${done.length}명 투표 완료`}
        end={waiting.length > 0 ? `${waiting.map((id) => nameOf(room, id)).join(', ')} 대기 중` : '모두 완료'}
      />
      {room.voting === 'open' && (
        <CardButton
          variant="outline"
          label="투표 바꾸기"
          width="100%"
          isDisabled={!isActive || isSending}
          onClick={() => send({type: 'changeVote'})}
        />
      )}
    </VStack>
  );
}

/* ---------- F03-1 최종 장소 확정 ---------- */

// 최종 확정 카드의 사진은 작은 정사각형(88)을 한 줄로 늘어놓고 옆으로 넘겨 봅니다(2026-12-07 팀 요청).
// 전에는 카드 너비의 큰 정사각형 사진을 한 장씩 넘겼습니다. 사진을 누르면 크게 봅니다(음식점 상세 화면의 사진 보기와 같음).
// 넷째 사진이 조금 보이게 해서 옆으로 더 넘길 수 있다는 것을 알립니다.
const THUMB_SIZE = 88;
/** 투표 결과 줄의 '정하기' 버튼이 이름 길이에 밀려 줄어들지 않게 합니다. */
const NO_SHRINK: CSSProperties = {flexShrink: 0};

type GalleryPhoto = {src: string; alt: string};

/** 대표 사진과 매장 사진을 순서대로 돌려줍니다. 사진이 없는 새 후보는 빈 목록입니다. */
function galleryOf(place: PlaceId): GalleryPhoto[] {
  const main = placePhoto(place);
  const extra: readonly GalleryPhoto[] = place in placeGalleryPhotos ? placeGalleryPhotos[place as keyof typeof placeGalleryPhotos] : [];
  return main ? [{src: main, alt: `${PLACES[place].name} 대표 사진`}, ...extra] : [...extra];
}

/** 작은 정사각형 사진을 한 줄로 늘어놓고 옆으로 넘겨 봅니다. 사진을 누르면 크게 보고, 크게 본 화면에서도 옆으로 넘깁니다. */
function PhotoGallery({place}: {place: PlaceId}) {
  const photos = galleryOf(place);
  const paging = useSnapPaging();

  if (photos.length === 0) return null;
  return (
    <PhotoViewer>
      <Carousel gap={2} hasSnap={paging} hasEdgeFade={false} aria-label={`${PLACES[place].name} 사진`}>
        {photos.map((photo, index) => (
          <PlacePhoto
            key={photo.src}
            photo={photo}
            width={THUMB_SIZE}
            height={THUMB_SIZE}
            radius="var(--pa-radius-photo)"
            gallery={photos}
            galleryIndex={index}
          />
        ))}
      </Carousel>
    </PhotoViewer>
  );
}

const FINAL_NAME: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)', minWidth: 0, wordBreak: 'keep-all'};

const BOOKING_LABEL = {draft: '예약 진행 중', requested: '예약 요청함', confirmed: '예약 확정'} as const;

const STEP_DOT_ON: CSSProperties = {
  width: '22px',
  height: '22px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent)',
  color: 'var(--color-on-accent)',
  flexShrink: 0,
};
const STEP_DOT_OFF: CSSProperties = {
  width: '22px',
  height: '22px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-border)',
  color: 'var(--color-text-secondary)',
  flexShrink: 0,
};

export function FinalCard({entryId, place}: {entryId: number; place: PlaceId}) {
  const {room, me, send, isSending, host} = useChat();
  const info = PLACES[place];
  const people = voters(room);
  const isLatest = useIsLatest(entryId, 'final');
  const travel = legsFor(room, me, info.hub);
  const ranked = findRanked(room, me, place)?.item;
  const evidence = ranked?.evidence ?? [];
  const cond = ranked ? conditionSummary(room, ranked) : null;
  const fits = evidence.filter(e => e.owner === me && e.fit === 'ok').map(e => e.label);
  const votes = supporters(room, place).length;
  const canBook = info.record.amenities.reservation !== false && (info.record.booking?.products.length ?? 0) > 0;
  const mainPhoto = placePhoto(place);
  return (
    <Card variant="final" width="100%">
      <VStack gap={4}>
        {/* G9 B 머리: 대표 썸네일 + '정한 곳' + 가게명 + 메타 */}
        <HStack gap={3} vAlign="center">
          {mainPhoto && (
            <img
              src={mainPhoto}
              alt={`${info.name} 사진`}
              style={{width: '64px', height: '64px', borderRadius: 'var(--pa-radius-photo)', objectFit: 'cover', flexShrink: 0}}
            />
          )}
          <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
            <Text size="xsm" weight="bold" color="accent">
              정한 곳
            </Text>
            <Text weight="bold" style={FINAL_NAME}>
              {info.name}
            </Text>
            <Text type="supporting" maxLines={1}>
              {placeMetaLine(place)}
            </Text>
          </VStack>
        </HStack>

        {/* 정한 것 14 기준 조건 충족 & 미리 알아둘 점 요약 박스 */}
        {cond && (
          <VStack padding={3} gap={2} style={{background: 'var(--color-background-muted)', borderRadius: 'var(--pa-radius-notice)'}}>
            <HStack gap={1.5} vAlign="center" wrap="wrap">
              {cond.allMet ? (
                <Icon icon={CheckCircle2} size="sm" style={{color: 'var(--pa-color-positive)'}} />
              ) : (
                <Icon icon={AlertTriangle} size="sm" style={{color: 'var(--color-text-warning)'}} />
              )}
              <Text size="base" weight="bold" style={cond.allMet ? {color: 'var(--pa-color-positive)'} : undefined}>
                {cond.fraction}
              </Text>
              {cond.warnings > 0 && (
                <Text size="sm" weight="bold" style={{color: 'var(--color-text-warning)'}}>
                  · 미리 알아둘 점 {cond.warnings}개
                </Text>
              )}
            </HStack>
            <ConditionWarnings evidence={evidence} compact />
          </VStack>
        )}

        {/* G9 B 다음 할 일 1·2·3 타임라인 */}
        {canBook && (
          <VStack gap={3}>
            <Text size="sm" weight="bold" color="secondary">
              다음 할 일
            </Text>
            <HStack gap={3} vAlign="start">
              <HStack hAlign="center" vAlign="center" style={STEP_DOT_ON}>
                <Text size="xsm" weight="bold" color="inherit">1</Text>
              </HStack>
              <VStack gap={0}>
                <Text size="base" weight="bold">예약 신청하기</Text>
                <Text type="supporting">{`${MEETING.dateTime} · ${MEETING.size}명`}</Text>
              </VStack>
            </HStack>
            <HStack gap={3} vAlign="start">
              <HStack hAlign="center" vAlign="center" style={STEP_DOT_OFF}>
                <Text size="xsm" weight="bold" color="inherit">2</Text>
              </HStack>
              <VStack gap={0}>
                <Text size="base" weight="medium">가게가 확인하면 알려 드릴게요</Text>
                <Text type="supporting">사장님이 승인하면 다시 알려드릴게요</Text>
              </VStack>
            </HStack>
            <HStack gap={3} vAlign="start">
              <HStack hAlign="center" vAlign="center" style={STEP_DOT_OFF}>
                <Text size="xsm" weight="bold" color="inherit">3</Text>
              </HStack>
              <VStack gap={0}>
                <Text size="base" weight="medium">출발 30분 전에 알려 드릴게요</Text>
              </VStack>
            </HStack>
          </VStack>
        )}

        {me !== host ? (
          <StatusBand
            title={room.reservation ? `${nameOf(room, host)} 님이 예약했어요` : `${nameOf(room, host)} 님이 예약을 진행해요`}
            description={room.reservation ? `${room.reservation.date} ${room.reservation.time} · ${room.reservation.people}명` : '예약을 마치면 알려 드릴게요.'}
          />
        ) : canBook ? (
          <CardButton
            variant="primary"
            label={room.reservation ? BOOKING_LABEL[room.reservation.status] : '예약하기'}
            width="100%"
            isDisabled={!isLatest || room.reservation !== undefined || isSending}
            onClick={() => send({type: 'startReservation', where: 'final_card'})}
          />
        ) : (
          <StatusBand title="네이버 예약을 받지 않는 곳이에요" description="가게에 직접 연락해 주세요." />
        )}

        <Divider />
        <Collapsible
          trigger={
            <HStack hAlign="between" vAlign="center" width="100%" style={{minHeight: '40px'}}>
              <VStack gap={0}>
                <Text size="base" weight="bold">왜 여기로 정했나요</Text>
                <Text type="supporting">
                  {`${votes}표${travel ? ` · 가장 먼 분 ${travel.longest}분` : ''}`}
                </Text>
              </VStack>
            </HStack>
          }
          defaultIsOpen={false}>
          <VStack gap={3} paddingBlockStart={3}>
            <PhotoGallery place={place} />
            <PlaceMap place={place} />
            <VStack gap={1.5}>
              <InfoRow label="투표" value={people.length + '명 중 ' + votes + '명 선택'} />
              <HStack gap={1} aria-hidden>
                {people.map((id, index) => (
                  <VStack key={id} height="var(--spacing-1)" style={{flex: 1, borderRadius: 'var(--pa-radius-full)', background: index < votes ? 'var(--color-accent)' : 'var(--color-border)'}} />
                ))}
              </HStack>
            </VStack>
            {travel && <InfoRow label="이동 시간" value={'최대 ' + travel.longest + '분'} />}
            {fits.length > 0 && (
              <VStack gap={1.5}>
                <Text size="sm" color="secondary">내게 맞는 조건</Text>
                <HStack gap={1.5} wrap="wrap">
                  {fits.map(label => (
                    <HStack key={label} paddingBlock={1} paddingInline={2} style={{background: 'var(--color-background-muted)', borderRadius: 'var(--pa-radius-button-sm)'}}>
                      <Text size="sm" weight="medium" style={{wordBreak: 'keep-all'}}>{label.replace(/ 빼기$/, ' 제외')}</Text>
                    </HStack>
                  ))}
                </HStack>
              </VStack>
            )}
          </VStack>
        </Collapsible>
      </VStack>
    </Card>
  );
}

/* ---------- 2판 투표 결과 ---------- */

export function VoteResultCard({entryId, counts, top}: {entryId: number; counts: VoteCount[]; top: PlaceId[]}) {
  const {room, me, send, isSending, host} = useChat();
  const isLatest = useIsLatest(entryId, 'voteResult');
  const isOpen = isLatest && me === host && room.voting === 'open' && !room.finalPlace;
  const people = voters(room).length;
  // 표가 많은 곳부터, 같으면 후보 순서대로 놓습니다.
  const rows = counts.map((item, index) => ({...item, index})).sort((a, b) => b.count - a.count || a.index - b.index);
  const single = top.length === 1 ? top[0] : undefined;

  return (
    <Card width="100%">
      <VStack gap={4}>
        <CardTitle title="투표 결과" description={`${people}명이 모두 투표했어요. 표를 보고 최종 장소를 골라 주세요.`} />
        <VStack gap={3}>
          {rows.map((item) => {
            const isTop = top.includes(item.place);
            const isChosen = room.finalPlace === item.place;
            return (
              <HStack key={item.place} gap={3} vAlign="center">
                <SmallPhoto place={item.place} />
                <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
                  <HStack gap={1.5} vAlign="center">
                    <Text weight="bold" maxLines={1}>
                      {PLACES[item.place].name}
                    </Text>
                  </HStack>
                  <Text type="supporting" weight={isTop ? 'bold' : 'normal'} color={isTop ? 'accent' : 'secondary'}>
                    {item.count}표
                    {item.voters.length > 0 ? ` · ${item.voters.slice(0, 3).map((id) => nameOf(room, id)).join(', ') + (item.voters.length > 3 ? ' 외 ' + (item.voters.length - 3) + '명' : '')}` : ''}
                  </Text>
                </VStack>
                {isChosen ? (
                  <StatusChip label="결정" kind="rank" />
                ) : (
                  <CardButton
                    size="sm"
                    width="fit-content"
                    variant={item.place === single ? 'primary' : 'outline'}
                    style={NO_SHRINK}
                    label="정하기"
                    isDisabled={!isOpen || isSending}
                    onClick={() => send({type: 'chooseFinal', place: item.place})}
                  />
                )}
              </HStack>
            );
          })}
        </VStack>
      </VStack>
    </Card>
  );
}

/* ---------- 수락자의 예약 알림 ---------- */

/** 주최자가 예약하면 수락자 대화에 붙습니다. 누를 때마다 예약 확인 화면을 엽니다(2026-12-05 팀 요청). */
export function ReservedNoticeCard() {
  const {openReserved} = useChat();
  return <CardButton variant="primary" label="예약 확인하기" width="100%" onClick={openReserved} />;
}
