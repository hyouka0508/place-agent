/**
 * 투표, 확정, 예약 카드입니다(F01~F03).
 *
 * - VotingCandidates (F01-1, F02-1): 추천 카드 안에서 투표합니다. 투표를 시작하면 '추천 근거' 버튼이 '투표하기'로 바뀌고,
 *   투표를 마치면 같은 자리에 진행 상황 띠와 '투표 바꾸기'가 나옵니다(2026-12-05 팀 요청). 새 카드를 붙이지 않습니다.
 * - VoteCard, VoteWaitCard: 예전 방(투표 카드를 따로 붙이던 때)의 대화를 그리기 위해 남겨 둡니다.
 * - VoteCard (F01-1 후보 비교와 투표): 카드마다 '투표하기'를 눌러 여러 곳에 투표합니다.
 * - VoteFooter (F01-1 아래 고정 영역): 'N곳 투표 완료하기'. 투표하는 동안 입력창 자리에 놓습니다.
 * - VoteWaitCard (F02-1 투표 대기): 다른 사람이 투표하면 진행 상황 띠가 바로 바뀝니다.
 * - RevoteCard (F02-2 동점 재투표): 보는 사람에게 맞춘 설명과 동점인 곳 고르기
 * - FinalCard (F03-1 최종 장소 확정): '나에게 맞는 점'은 사람마다 다릅니다. 예약은 주최자만 합니다.
 * - ReservationCard (F03-2 예약 내용 검토, 주최자): 시연용이라 실제로 예약하지 않습니다.
 * - ReservedNoticeCard (수락자): 주최자가 예약하면 '예약 확인하기'로 예약 확인 화면을 엽니다.
 */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {useSnapPaging} from '@astryxdesign/core/SnapPaging';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Check} from 'lucide-react';
import {placeGalleryPhotos} from '../assets';
import {BulletList, InfoRow, StatusBand} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import {HOST, MEETING, PEOPLE, josa, type UserId} from '../shared/people';
import {PLACES, type PlaceId, type Ranked} from '../shared/places';
import {currentPlaces, supporters, voters, wantedFoods, type Room} from '../shared/room';
import {useChat} from '../state/room';
import {CandidateMap, CompactCandidate, OptionCard, PlaceCandidate, PlaceMap, placePhoto, useIsLatest} from './common';

/* ---------- F01-1, F02-1 추천 카드 안의 투표 ---------- */

function VoteToggle({place, isVoted, isDisabled}: {place: PlaceId; isVoted: boolean; isDisabled: boolean}) {
  const {send} = useChat();
  return (
    <Button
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
    </Button>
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
          end={waiting.length > 0 ? `${waiting.map((id) => PEOPLE[id].name).join(', ')} 대기 중` : '모두 완료'}
        />
      )}
      {person.voteDone && room.voting === 'open' && (
        <Button variant="outline" label="투표 바꾸기" width="100%" isDisabled={isSending} onClick={() => send({type: 'changeVote'})} />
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
      <Text size="sm" weight="medium" color="secondary">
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
        end={waiting.length > 0 ? `${waiting.map((id) => PEOPLE[id].name).join(', ')} 대기 중` : '모두 완료'}
      />
      {room.voting === 'open' && (
        <Button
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

/* ---------- F02-2 동점 재투표 ---------- */

/**
 * 보는 사람에게 맞춘 설명입니다. 다른 사람이 원하는 음식과 맞는 곳을 알려 줍니다.
 * 다른 사람의 이름은 쓰지 않고 몇 명인지만 씁니다(2026-12-05 팀 요청).
 */
function revoteHints(room: Room, me: UserId, tie: PlaceId[]): string[] {
  // 한 사람은 원하는 음식과 맞는 첫 후보 한 곳에만 셉니다.
  const fits = new Map<PlaceId, {count: number; foods: string[]}>();
  for (const id of voters(room)) {
    if (id === me) continue;
    const foods = wantedFoods(room.people[id]);
    const fit = tie.find((place) => foods.some((food) => PLACES[place].foods.includes(food)));
    if (!fit) continue;
    const entry = fits.get(fit) ?? {count: 0, foods: []};
    entry.count += 1;
    for (const food of foods) {
      if (PLACES[fit].foods.includes(food) && !entry.foods.includes(food)) entry.foods.push(food);
    }
    fits.set(fit, entry);
  }
  const hints = tie.flatMap((place) => {
    const entry = fits.get(place);
    if (!entry) return [];
    const short = PLACES[place].name.split(' ')[0];
    const foods = entry.foods.join(', ');
    return [`${entry.count}명은 ${josa(foods, '을', '를')} 원해서 ${josa(short, '이', '가')} 더 맞아요.`];
  });
  hints.push(`${PEOPLE[me].name} 님의 예산과 이동 시간은 ${tie.length === 2 ? '두' : '모든'} 곳 모두 맞아요.`);
  return hints;
}

export function RevoteCard({entryId, places}: {entryId: number; places: PlaceId[]}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const [choice, setChoice] = useState<PlaceId>(person.revote ?? places[0]);
  const isActive = useIsLatest(entryId, 'revote') && room.voting === 'revote' && !person.revote;
  const votes = (place: PlaceId) => voters(room).filter((id) => room.people[id].votes.includes(place)).length;

  return (
    <VStack gap={3}>
      <Card variant="explain" width="100%">
        <BulletList title={`${PEOPLE[me].name} 님에게 드리는 설명`} titleColor="var(--pa-color-chip-text)" items={revoteHints(room, me, places)} />
      </Card>
      <VStack gap={2}>
        {places.map((place) => (
          <OptionCard
            key={place}
            label={PLACES[place].name}
            title={PLACES[place].name}
            description={`${PLACES[place].tags} · ${votes(place)}표`}
            isSelected={choice === place}
            isDisabled={!isActive}
            onSelect={() => setChoice(place)}
          />
        ))}
      </VStack>
      <Button
        size="lg"
        variant="primary"
        label={person.revote ? '다시 투표했어요' : '다시 투표하기'}
        width="100%"
        isDisabled={!isActive || isSending}
        onClick={() => send({type: 'revote', place: choice})}
      />
    </VStack>
  );
}

/* ---------- F03-1 최종 장소 확정 ---------- */

// 최종 확정 카드의 사진은 정사각형이고, 매장 사진을 옆으로 넘겨 봅니다(2026-12-07 팀 요청, 예전에는 327×110 띠).
// Carousel은 사진마다 너비 없는 칸으로 감싸므로, 사진 너비는 묶음 너비(100cqw)로 정합니다.
const GALLERY: CSSProperties = {position: 'relative', borderRadius: 'var(--pa-radius-photo)', overflow: 'hidden', containerType: 'inline-size'};
const GALLERY_PHOTO: CSSProperties = {width: '100cqw', flexShrink: 0, aspectRatio: '1 / 1', objectFit: 'cover', display: 'block'};
const SINGLE_PHOTO: CSSProperties = {width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block', borderRadius: 'var(--pa-radius-photo)'};
const GALLERY_COUNT: CSSProperties = {
  position: 'absolute',
  insetBlockEnd: 'var(--spacing-3)',
  insetInlineEnd: 'var(--spacing-3)',
  paddingInline: 'var(--spacing-2)',
  paddingBlock: 'var(--spacing-0-5)',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-color-photo-count-bg)',
  color: 'var(--color-on-accent)',
  pointerEvents: 'none',
};
const FINAL_EMPTY: CSSProperties = {
  aspectRatio: '1 / 1',
  borderRadius: 'var(--pa-radius-photo)',
  backgroundColor: 'var(--pa-color-photo-empty)',
};

type GalleryPhoto = {src: string; alt: string};

/** 대표 사진과 매장 사진을 순서대로 돌려줍니다. 사진이 없는 새 후보는 빈 목록입니다. */
function galleryOf(place: PlaceId): GalleryPhoto[] {
  const main = placePhoto(place);
  const extra: readonly GalleryPhoto[] = place in placeGalleryPhotos ? placeGalleryPhotos[place as keyof typeof placeGalleryPhotos] : [];
  return main ? [{src: main, alt: `${PLACES[place].name} 대표 사진`}, ...extra] : [...extra];
}

/** 정사각형 사진을 한 장씩 옆으로 넘겨 봅니다. 오른쪽 아래에 지금 몇 번째 사진인지 보여 줍니다. */
function PhotoGallery({place}: {place: PlaceId}) {
  const photos = galleryOf(place);
  const paging = useSnapPaging();
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const scroller = rootRef.current?.querySelector<HTMLElement>('.astryx-carousel-scroller');
    if (!scroller) return;
    const update = () => setIndex(Math.round(scroller.scrollLeft / Math.max(scroller.clientWidth, 1)));
    scroller.addEventListener('scroll', update, {passive: true});
    return () => scroller.removeEventListener('scroll', update);
  }, []);

  if (photos.length === 0) {
    return (
      <VStack hAlign="center" vAlign="center" style={FINAL_EMPTY}>
        <Text size="xsm" weight="medium" color="secondary">
          사진
        </Text>
      </VStack>
    );
  }
  if (photos.length === 1) {
    return <img src={photos[0].src} alt={photos[0].alt} style={SINGLE_PHOTO} />;
  }
  return (
    <VStack style={GALLERY}>
      <Carousel ref={rootRef} gap={0} hasSnap={paging} hasEdgeFade={false} aria-label={`${PLACES[place].name} 사진`}>
        {photos.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" draggable={false} style={GALLERY_PHOTO} />
        ))}
      </Carousel>
      <Text size="xsm" weight="bold" style={GALLERY_COUNT} aria-hidden>
        {`${Math.min(index + 1, photos.length)} / ${photos.length}`}
      </Text>
    </VStack>
  );
}

const FINAL_NAME: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)', flexShrink: 0};

export function FinalCard({entryId, place}: {entryId: number; place: PlaceId}) {
  const {room, me, send, isSending} = useChat();
  const info = PLACES[place];
  const people = voters(room);
  const isLatest = useIsLatest(entryId, 'final');
  const hasReservationCard = room.people[me].feed.some((entry) => entry.from === 'agent' && entry.card?.kind === 'reservation');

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
          <StatusChip label={`동의 ${supporters(room, place).length} / ${people.length}`} kind="done" />
        </HStack>
        <PlaceMap place={place} />
        <BulletList title="선택 근거" items={info.final.reasons} />
        <BulletList
          title={`${PEOPLE[me].name} 님에게 맞는 점`}
          titleColor="var(--pa-color-fit-text)"
          color="fit"
          items={info.final.fits[me]}
        />
        <BulletList title="맞지 않는 점" titleColor="var(--color-text-warning)" color="warning" items={info.final.misses} />
        {me === HOST ? (
          <Button
            variant="primary"
            label={room.reservation ? '예약했어요' : '예약하기'}
            width="100%"
            isDisabled={!isLatest || hasReservationCard || room.reservation !== undefined || isSending}
            onClick={() => send({type: 'startReservation'})}
          />
        ) : (
          <StatusBand
            title={room.reservation ? `${PEOPLE[HOST].name} 님이 예약했어요` : `${PEOPLE[HOST].name} 님이 예약을 진행해요`}
            description={room.reservation ? `${MEETING.dateTime} · ${room.reservation.seat} · ${room.reservation.mood}` : '예약을 마치면 알려 드릴게요.'}
          />
        )}
      </VStack>
    </Card>
  );
}

/* ---------- F03-2 예약 내용 검토 ---------- */

export function ReservationCard() {
  const {room, me, send, isSending} = useChat();
  const place = room.finalPlace ?? currentPlaces(room)[0]?.place ?? 'jamaesusan';
  const cantEat = room.people[me].profile.cantEat.filter((item) => item !== '없음');
  const [seat, setSeat] = useState('룸');
  const [mood, setMood] = useState('조용한 자리');
  const [request, setRequest] = useState(cantEat.length > 0 ? `${cantEat.join(', ')}는 빼 주세요` : '');
  const isDone = room.reservation !== undefined;

  return (
    <Card width="100%">
      <VStack gap={5}>
        <VStack gap={3}>
          <InfoRow label="장소" value={PLACES[place].name} />
          <InfoRow label="날짜" value={MEETING.date} />
          <InfoRow label="시간" value={MEETING.time} />
          <InfoRow label="인원" value={`${voters(room).length}명`} />
        </VStack>
        <Divider />
        <VStack gap={2}>
          <Text type="supporting" weight="bold">
            좌석
          </Text>
          <ChoiceChips
            label="좌석"
            type="single"
            options={['홀', '룸', '창가'].map((value) => ({value, label: value}))}
            value={seat}
            onChange={(value) => !isDone && value && setSeat(value)}
          />
        </VStack>
        <VStack gap={2}>
          <Text type="supporting" weight="bold">
            분위기
          </Text>
          <ChoiceChips
            label="분위기"
            type="single"
            options={['조용한 자리', '상관없음'].map((value) => ({value, label: value}))}
            value={mood}
            onChange={(value) => !isDone && value && setMood(value)}
          />
        </VStack>
        {/* 이름은 좌석, 분위기와 같은 모양으로 위에 따로 씁니다. */}
        <VStack gap={2}>
          <Text type="supporting" weight="bold">
            요청 사항
          </Text>
          <TextInput
            label="요청 사항"
            isLabelHidden
            value={request}
            onChange={setRequest}
            isReadOnly={isDone}
            placeholder="요청 사항을 적어 주세요"
            width="100%"
          />
        </VStack>
        <InfoRow label="예약금" value="10,000원 · 네이버페이" />
        <Button
          variant="primary"
          label={isDone ? '예약했어요' : '이대로 예약하기'}
          width="100%"
          isDisabled={isDone || isSending}
          onClick={() => send({type: 'reserve', seat, mood, request})}
        />
      </VStack>
    </Card>
  );
}

/* ---------- 수락자의 예약 알림 ---------- */

/** 주최자가 예약하면 수락자 대화에 붙습니다. 누를 때마다 예약 확인 화면을 엽니다(2026-12-05 팀 요청). */
export function ReservedNoticeCard() {
  const {openReserved} = useChat();
  return <Button variant="primary" label="예약 확인하기" width="100%" onClick={openReserved} />;
}
