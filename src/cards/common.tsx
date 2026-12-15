/**
 * 대화 카드들이 함께 쓰는 조각입니다.
 *
 * - PlaceCandidate: 후보 한 곳의 큰 카드(사진 120)입니다. 상세보기와 추천 근거 버튼이 붙습니다.
 * - CompactCandidate: 후보 한 곳의 작은 카드(사진 72)입니다(후보 1곳 더 보기, 투표 대기).
 * - RankRow: 순위 칩, 이름, 조건 충족 글이 한 줄인 목록 줄입니다(그대로인 후보).
 * - CheckCircle: 파란 원 안의 흰 체크(지름 22)입니다.
 */
import {Icon} from '@astryxdesign/core/Icon';
import {Ban, Car, LockKeyhole, MapPin, TrainFront, Utensils, Wallet} from 'lucide-react';
import {CardButton} from '../components/ActionChip';
import type {CSSProperties, ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {placePhoto} from './cardHelpers';
import CandidateCard from '../components/CandidateCard';
import {StatusChip} from '../components/chips';
import NaverMapView, {type MapMarker} from '../components/NaverMapView';
import SelectionMark from '../components/SelectionMark';
import {PLACE_LOCATIONS} from '../shared/locations';
import type {PlaceDetailKey} from '../pages/placeDetail';
import {PLACES, type PlaceId, type Ranked} from '../shared/places';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {candidateReason, setReasonsPlace} from './v2helpers';

/** 상세보기 버튼입니다. 모든 후보 가게의 상세 화면을 엽니다. */
export function DetailButton({place}: {place: PlaceId}) {
  const {openDetail} = useChat();
  // 2판(C5)부터 모든 가게가 상세를 엽니다. 상세 화면(getPlaceDetail)이 가게를 고르고, 없는 가게면 안내를 보여 줍니다.
  return (
    <CardButton size="sm" variant="outline" label="상세보기" onClick={() => openDetail(place as PlaceDetailKey)} />
  );
}

type PlaceCandidateProps = {
  item: Ranked;
  rank: number;
  isVoted?: boolean;
  /** 아래 버튼 줄의 오른쪽 버튼입니다. 없으면 '추천 근거'를 넣습니다. */
  action?: ReactNode;
  /** 순위 변화 칩을 보여 줄지 정합니다. */
  hasChange?: boolean;
};

// '추천 근거' 버튼은 아이콘 수만큼 길어지므로 글자 너비 그대로 두고, '상세보기'가 남은 너비를 채웁니다.
const NO_SHRINK: CSSProperties = {flexShrink: 0};
// 근거 아이콘은 2개까지 그리고 나머지는 '+2'처럼 셉니다. 3개와 '외 2개'를 쓰면 320 너비에서 '상세보기'가 잘렸습니다(2026-12-16 검수).
const MAX_ICONS = 2;

const evidenceIcons = {start: MapPin, transport: TrainFront, budget: Wallet, foods: Utensils, avoid: Ban, parking: Car, hidden: LockKeyhole};

export function PlaceCandidate({item, rank, isVoted, action, hasChange = true}: PlaceCandidateProps) {
  const {room, openReasons} = useChat();
  const place = PLACES[item.place];
  const sources = [...new Set((item.evidence ?? []).map(e => e.hidden ? 'hidden' : e.key))];
  // 근거 시트는 이 후보 한 곳을 보여 줍니다(시트를 여는 함수는 후보를 받지 않아서 먼저 적어 둡니다).
  const showReasons = () => {
    setReasonsPlace(item.place);
    openReasons();
    logEvent('evidence_opened', {place: item.place, from: 'candidate_card', rank});
  };
  return (
    <CandidateCard
      name={place.name}
      category={place.category}
      reason={candidateReason(room, item)}
      conditionText={item.condition}
      photo={placePhoto(item.place)}
      rank={rank}
      change={hasChange && item.change !== 'down' ? item.change : undefined}
      isVoted={isVoted}
      actions={
        <>
          <DetailButton place={item.place} />
          {action ?? (
            <CardButton size="sm" variant="soft" label="추천 근거" width="fit-content" style={NO_SHRINK} onClick={showReasons}>
              <HStack gap={1} vAlign="center">
                {sources.slice(0, MAX_ICONS).map(key => <Icon key={key} icon={evidenceIcons[key]} size="sm" color="inherit" />)}
                {sources.length > MAX_ICONS && <Text size="sm" color="inherit">+{sources.length - MAX_ICONS}</Text>}
                <Text color="inherit" weight="bold" size="base">추천 근거</Text>
              </HStack>
            </CardButton>
          )}
        </>
      }
    />
  );
}

const SMALL_PHOTO: CSSProperties = {
  width: 'var(--pa-photo-size-sm)',
  height: 'var(--pa-photo-size-sm)',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-photo)',
  objectFit: 'cover',
};


/** 사진 72 칸입니다. 사진이 없는 후보는 칸을 그리지 않습니다(회색 '사진' 칸은 쓰지 않음). */
export function SmallPhoto({place}: {place: PlaceId}) {
  const photo = placePhoto(place);
  return photo ? <img src={photo} alt={`${PLACES[place].name} 사진`} style={SMALL_PHOTO} /> : null;
}

export function CompactCandidate({item, rank, isMine = false}: {item: Ranked; rank: number; isMine?: boolean}) {
  const place = PLACES[item.place];
  return (
    <Card variant={isMine ? 'voted' : 'candidate'} width="100%">
      <HStack gap={3} vAlign="center">
        <SmallPhoto place={item.place} />
        {/* 순위 이름표 줄과 이름 사이는 후보 카드와 같은 8입니다. */}
        <VStack gap={2} width="100%">
          <HStack gap={1.5} vAlign="center" hAlign="between">
            <HStack gap={1.5} vAlign="center">
              <StatusChip label={`${rank}순위`} kind={rank === 1 ? 'rank' : 'rankSoft'} />
              <Text size="sm" weight="medium" color="secondary" maxLines={1}>
                {place.category}
              </Text>
            </HStack>
            {isMine && <StatusChip label="내 투표" kind="rank" />}
          </HStack>
          <VStack gap={0.5}>
            <Text size="lg" weight="bold">
              {place.name}
            </Text>
            <Text type="supporting">
              {item.condition}
              {place.minutes !== undefined ? ` · 이동 ${place.minutes}분` : ''}
            </Text>
          </VStack>
        </VStack>
      </HStack>
    </Card>
  );
}

export function RankRow({item, rank}: {item: Ranked; rank: number}) {
  return (
    <HStack gap={2} vAlign="center">
      <StatusChip label={`${rank}순위`} kind={rank === 1 ? 'rank' : 'rankSoft'} />
      <Text weight="bold" maxLines={1} style={{flex: '1 1 0'}}>
        {PLACES[item.place].name}
      </Text>
      <Text size="sm" weight="medium" color="secondary">
        {item.short}
      </Text>
    </HStack>
  );
}

/** 고를 수 있는 줄입니다(조건 조정, 다시 투표). 제목, 설명, 오른쪽 동그라미 표시가 있습니다. */
export function OptionCard({
  label,
  title,
  description,
  isSelected,
  onSelect,
  isDisabled,
  end,
}: {
  label: string;
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
  isDisabled?: boolean;
  /** 동그라미 왼쪽에 붙는 작은 글입니다. 예: 추천 */
  end?: string;
}) {
  return (
    <SelectableCard isSelected={isSelected} label={label} onChange={onSelect} isDisabled={isDisabled} padding={3} width="100%">
      <HStack gap={2} vAlign="center">
        <VStack gap={0.5} width="100%">
          <Text weight="bold" color={isSelected ? 'accent' : 'primary'}>
            {title}
          </Text>
          <Text type="supporting">
            {description}
          </Text>
        </VStack>
        {end && (
          <Text size="sm" weight="bold" color="secondary" style={{flexShrink: 0}}>
            {end}
          </Text>
        )}
        <SelectionMark isSelected={isSelected} />
      </HStack>
    </SelectableCard>
  );
}


/** 파란 원 안의 흰 체크입니다(예약 완료 화면의 등록 줄). */
export function CheckCircle() {
  return <SelectionMark isSelected />;
}

/* ---------- 음식점 위치 지도 ---------- */

/** 지도 이름표에 쓰는 짧은 이름입니다. 끝의 지점 이름(강남본점, 강남역점)을 뺍니다. */
function shortPlaceName(place: PlaceId): string {
  return PLACES[place].name.replace(/ 강남\S*점$/, '');
}

/** 후보 음식점을 순위 이름표로 한 지도에 보여 줍니다. 주소가 없는 후보는 빼고, 지도를 그릴 수 없으면 아무것도 보여 주지 않습니다. */
export function CandidateMap({places}: {places: Ranked[]}) {
  const markers: MapMarker[] = places.flatMap((item, index) => {
    const position = PLACE_LOCATIONS[item.place];
    if (!position) return [];
    return [{key: item.place, position, label: `${index + 1}순위 ${shortPlaceName(item.place)}`, isFirst: index === 0}];
  });
  return <NaverMapView markers={markers} label="후보 음식점 위치 지도" />;
}

/** 음식점 한 곳의 지도입니다(최종 확정 카드, 예약 확인 화면). */
export function PlaceMap({place}: {place: PlaceId}) {
  const position = PLACE_LOCATIONS[place];
  const markers: MapMarker[] = position ? [{key: place, position, label: PLACES[place].name, isCenter: true}] : [];
  return <NaverMapView markers={markers} label={`${PLACES[place].name} 위치 지도`} />;
}

