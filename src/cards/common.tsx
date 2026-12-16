/**
 * 대화 카드들이 함께 쓰는 조각입니다. 후보 모양은 CandidateList.tsx, 작은 조각은 pieces.tsx에 있습니다.
 */
import {HStack} from '@astryxdesign/core/HStack';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import NaverMapView, {type MapMarker} from '../components/NaverMapView';
import SelectionMark from '../components/SelectionMark';
import {PLACE_LOCATIONS} from '../shared/locations';
import {PLACES, type PlaceId} from '../shared/places';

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

/** 음식점 한 곳의 지도입니다(최종 확정 카드, 예약 확인 화면). */
export function PlaceMap({place}: {place: PlaceId}) {
  const position = PLACE_LOCATIONS[place];
  const markers: MapMarker[] = position ? [{key: place, position, label: PLACES[place].name, isCenter: true}] : [];
  return <NaverMapView markers={markers} label={`${PLACES[place].name} 위치 지도`} />;
}

