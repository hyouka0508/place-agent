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
import {ActionChip} from '../components/ActionChip';
import {type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {useSnapPaging} from '@astryxdesign/core/SnapPaging';
import {PhotoViewer} from '../pages/placeDetail/PhotoViewer';
import {PlacePhoto} from '../pages/placeDetail/parts';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Check} from 'lucide-react';
import {placeGalleryPhotos} from '../assets';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {InfoRow, BulletList, CardTitle, StatusBand} from '../components/cards';
import {StatusChip} from '../components/chips';
import {type UserId} from '../shared/people';
import {PLACES, type PlaceId, type Ranked} from '../shared/places';
import {countWord, currentPlaces, nameOf, supporters, voters, type Room, type VoteCount} from '../shared/room';
import {useChat} from '../state/room';
import {CandidateMap, CompactCandidate, PlaceCandidate, PlaceMap, SmallPhoto} from './common';
import {findRanked, legsFor} from './v2helpers';
import {placePhoto, useIsLatest} from './cardHelpers';

/* ---------- F01-1, F02-1 추천 카드 안의 투표 ---------- */

function VoteToggle({place, isVoted, isDisabled}: {place: PlaceId; isVoted: boolean; isDisabled: boolean}) {
  const {send} = useChat();
  return (
    <ActionChip
      size="sm"
      variant={isVoted ? 'primary' : 'soft'}
      label={isVoted ? '투표함' : '투표하기'}
      width="100%"
      isDisabled={isDisabled}
      onClick={() => send({type: 'toggleVote', place})}>
      {/* SEED Small 버튼: 아이콘과 글자 사이 4, 글자 14 Bold */}
      <HStack gap={1} vAlign="center">
        {isVoted && <Icon icon={Check} size="sm" color="inherit" />}
        <Text type="label" size="base" weight="bold" color="inherit">
          {isVoted ? '투표함' : '투표하기'}
        </Text>
      </HStack>
    </ActionChip>
  );
}

/** 투표를 시작한 뒤의 추천 카드 내용입니다. 후보는 지금 남은 후보 전부입니다. */
export function VotingCandidates() {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const places = currentPlaces(room);
  const canVote = room.voting === 'open' && !person.voteDone && !isSending;
  const people = voters(room);
  const done = people.filter((id) => room.people[id].voteDone);
  const waiting = people.filter((id) => !room.people[id].voteDone);

  return (
    <VStack gap={3}>
      <CandidateMap places={places} />
      {places.map((item, index) => {
        const isVoted = person.votes.includes(item.place);
        return (
          <PlaceCandidate
            key={item.place}
            item={item}
            rank={index + 1}
            isVoted={isVoted}
            hasChange={false}
            action={<VoteToggle place={item.place} isVoted={isVoted} isDisabled={!canVote} />}
          />
        );
      })}
      {person.voteDone && (
        <StatusBand
          title={`${people.length}명 중 ${done.length}명 투표 완료`}
          end={waiting.length > 0 ? `${waiting.map((id) => nameOf(room, id)).join(', ')} 대기 중` : '모두 완료'}
        />
      )}
      {person.voteDone && room.voting === 'open' && (
        <ActionChip variant="outline" label="투표 바꾸기" width="100%" isDisabled={isSending} onClick={() => send({type: 'changeVote'})} />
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
              <ActionChip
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
              </ActionChip>
            }
          />
        );
      })}
    </VStack>
  );
}

const FOOTER: CSSProperties = {
  borderBlockStart: 'var(--border-width) solid var(--color-border)',
  backgroundColor: 'var(--color-background-surface)',
};

export function VoteFooter() {
  const {room, me, send, isSending} = useChat();
  const count = room.people[me].votes.length;
  return (
    <VStack gap={2} hAlign="center" paddingInline={2} paddingBlockStart={3} paddingBlockEnd={4} style={FOOTER}>
      <Button
        size="lg"
        variant="primary"
        label={count > 0 ? `${count}곳 투표 완료하기` : '투표할 곳을 골라 주세요'}
        width="100%"
        isDisabled={count === 0 || isSending}
        onClick={() => send({type: 'finishVote'})}
      />
      <Text color="secondary">
        여러 곳을 고를 수 있어요
      </Text>
    </VStack>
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
        <ActionChip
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

/** 확정 카드의 근거 줄입니다. 후보의 evidence에서 나에게 맞는 점과 맞지 않는 점을 나눕니다. */
/** 친구가 숨긴 조건은 이름 없이 '숨긴 조건'으로만 말합니다. */
const HIDDEN = 'hidden';

function finalPoints(room: Room, me: UserId, place: PlaceId): {fits: string[]; misses: string[]} {
  const evidence = findRanked(room, me, place)?.item.evidence ?? [];
  const fits = evidence.filter((e) => e.owner === me && e.fit === 'ok').map((e) => e.label);
  // 같은 조건에 걸린 사람을 한 줄로 묶습니다. 예: '회·해산물 · 나, 서연 님 조건과 달라요'
  const groups = new Map<string, {who: string[]; partial: boolean}>();
  for (const e of evidence) {
    if (e.fit === 'ok') continue;
    const what = e.hidden ? HIDDEN : e.label;
    const group = groups.get(what) ?? {who: [], partial: true};
    group.who.push(e.owner === me ? '나' : `${nameOf(room, e.owner)} 님`);
    group.partial = group.partial && e.fit === 'partial';
    groups.set(what, group);
  }
  const misses = [...groups].map(([what, g]) =>
    what === HIDDEN
      ? `${g.who.join(', ')}이 숨긴 조건이 ${g.partial ? '조금 달라요' : '맞지 않아요'}`
      : `${what} · ${g.who.join(', ')} 조건과 ${g.partial ? '조금 달라요' : '달라요'}`,
  );
  return {fits, misses};
}

const BOOKING_LABEL = {draft: '예약 진행 중', requested: '예약 요청함', confirmed: '예약 확정'} as const;

export function FinalCard({entryId, place}: {entryId: number; place: PlaceId}) {
  const {room, me, send, isSending, host} = useChat();
  const info = PLACES[place];
  const people = voters(room);
  const isLatest = useIsLatest(entryId, 'final');
  const travel = legsFor(room, me, info.hub);
  const {fits, misses} = finalPoints(room, me, place);
  const canBook = info.record.amenities.reservation !== false && (info.record.booking?.products.length ?? 0) > 0;
  const reasons = [
    ...(travel ? [`${travel.legs.length === people.length ? `${countWord(people.length)} 분 모두` : travel.legs.map((leg) => (leg.who === me ? '나' : `${nameOf(room, leg.who)} 님`)).join(', ') + '은'} ${travel.longest}분 안에 와요`] : []),
    ...info.final.reasons,
  ];

  return (
    <Card variant="final" width="100%">
      <VStack gap={4}>
        <PhotoGallery place={place} />
        <HStack gap={2} vAlign="center">
          <Text weight="bold" style={FINAL_NAME}>
            {info.name}
          </Text>
          <Text size="sm" weight="medium" color="secondary" maxLines={1} style={{flex: '1 1 0'}}>
            {info.category} · {info.final.area}
          </Text>
        </HStack>
        <PlaceMap place={place} />
        <VStack padding={3} gap={3} style={{background: 'var(--color-background-muted)', borderRadius: 'var(--pa-radius-notice)'}}>
          <Text weight="bold">이곳을 선택한 이유</Text>
          <VStack gap={1.5}>
            <InfoRow label="투표" value={people.length + '명 중 ' + supporters(room, place).length + '명 선택'} />
            <HStack gap={1} aria-hidden>
              {people.map((id, index) => (
                <VStack key={id} height="var(--spacing-1)" style={{flex: 1, borderRadius: 'var(--pa-radius-full)', background: index < supporters(room, place).length ? 'var(--color-accent)' : 'var(--color-border)'}} />
              ))}
            </HStack>
          </VStack>
          {travel && <InfoRow label="이동 시간" value={'최대 ' + travel.longest + '분'} />}
          <InfoRow label="내 조건" value={fits.length + '개 충족'} />
          <Collapsible trigger={<Text color="accent" weight="medium">선택 근거 자세히 보기</Text>} defaultIsOpen={false}>
            <VStack gap={3} paddingBlockStart={3}>
              <BulletList title="장소 특징" items={reasons} />
              {fits.length > 0 && (
                <BulletList title="내게 맞는 점" titleColor="var(--pa-color-fit-text)" color="fit" items={fits} />
              )}
            </VStack>
          </Collapsible>
        </VStack>
        {misses.length > 0 && <BulletList title="미리 알아 둘 점" titleColor="var(--color-text-warning)" color="warning" items={misses} />}
        {me !== host ? (
          <StatusBand
            title={room.reservation ? `${nameOf(room, host)} 님이 예약했어요` : `${nameOf(room, host)} 님이 예약을 진행해요`}
            description={room.reservation ? `${room.reservation.date} ${room.reservation.time} · ${room.reservation.people}명` : '예약을 마치면 알려 드릴게요.'}
          />
        ) : canBook ? (
          <ActionChip
            variant="primary"
            label={room.reservation ? BOOKING_LABEL[room.reservation.status] : '예약하기'}
            width="100%"
            isDisabled={!isLatest || room.reservation !== undefined || isSending}
            onClick={() => send({type: 'startReservation', where: 'final_card'})}
          />
        ) : (
          <StatusBand title="네이버 예약을 받지 않는 곳이에요" description="가게에 직접 연락해 주세요." />
        )}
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
                  <ActionChip
                    size="sm"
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
  return <ActionChip variant="primary" label="예약 확인하기" width="100%" onClick={openReserved} />;
}
