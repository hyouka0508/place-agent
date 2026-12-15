/**
 * 공통 상세 화면의 주변 탭입니다. 같은 만남 지역(허브)의 다른 가게를 가까운 순으로 보여 줍니다.
 * 줄을 누르면 그 가게의 상세 화면으로 바뀝니다. 거리는 좌표 사이 곧은 거리입니다.
 */
import type {CSSProperties} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Star} from 'lucide-react';
import {Pressable} from '../../../components/Pressable';
import {PLACES, budgetLabel} from '../../../shared/places';
import {useChat} from '../../../state/room';
import {useDetailRecord} from '../detailContext';
import {Line, PlacePhoto, PlaceSection} from '../parts';
import {Dot} from '../sections/home';
import {tone} from '../tone';
import {distanceMeters, distanceText, formatCount, photosOf} from './data';
import {EmptyNote} from './parts';

const THUMB = 76;
const STAR: CSSProperties = {...tone.star, fill: 'currentColor'};
const ROW: CSSProperties = {width: '100%', paddingBlock: 'var(--spacing-1)'};

export default function AroundTab() {
  const record = useDetailRecord();
  const {openDetail} = useChat();
  const around = Object.values(PLACES)
    .filter((place) => place.hub === record.hub && place.id !== record.id)
    // 좌표가 둘 다 있을 때만 거리를 셉니다. 없으면 자료 순서대로 두고 거리 글을 빼요.
    .map((place) => ({place, meters: record.coord && place.record.coord ? distanceMeters(record.coord, place.record.coord) : undefined}))
    .sort((a, b) => (a.meters ?? Infinity) - (b.meters ?? Infinity));
  return (
    <PlaceSection title="주변 음식점" count={around.length || undefined} hasBand={false}>
      {around.length === 0 ? (
        <EmptyNote>같은 지역의 다른 가게가 아직 없어요</EmptyNote>
      ) : (
        <VStack gap={3}>
          {around.map(({place, meters}, index) => {
            const photo = photosOf(place.record, ['food', 'interior', 'exterior'])[0];
            const reviews = formatCount(place.record.visitorReviewCount);
            return (
              <VStack key={place.id} gap={3}>
                {index > 0 && <Line />}
                <Pressable isRow gap={3} vAlign="center" label={`${place.name} 상세 보기`} onClick={() => openDetail(place.id)} style={ROW}>
                  {photo && <PlacePhoto photo={photo} width={THUMB} height={THUMB} isStatic />}
                  <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
                    <HStack gap={1.5} vAlign="center">
                      <Text size="base" weight="bold" style={tone.link}>
                        {place.name}
                      </Text>
                      <Text size="sm" style={tone.sub}>
                        {place.category}
                      </Text>
                    </HStack>
                    <HStack vAlign="center" wrap="wrap">
                      {[
                        place.record.rating ? (
                          <HStack key="rating" vAlign="center">
                            <Icon icon={Star} size="xsm" style={STAR} />
                            <Text size="sm" style={{...tone.text, marginInlineStart: '2px'}}>
                              {place.record.rating}
                            </Text>
                          </HStack>
                        ) : null,
                        reviews ? (
                          <Text key="reviews" size="sm" style={tone.text}>
                            리뷰 {reviews}
                          </Text>
                        ) : null,
                        meters !== undefined ? (
                          <Text key="meters" size="sm" style={tone.text}>
                            {distanceText(meters)}
                          </Text>
                        ) : null,
                      ]
                        .filter(Boolean)
                        // 있는 값 사이에만 점을 찍어요(빈 값 뒤에 점이 남지 않게).
                        .flatMap((node, i) => (i === 0 ? [node] : [<Dot key={`dot-${i}`} />, node]))}
                    </HStack>
                    {place.record.budget && (
                      <Text size="sm" style={tone.sub}>
                        {budgetLabel(place.record.budget)}
                      </Text>
                    )}
                  </VStack>
                </Pressable>
              </VStack>
            );
          })}
        </VStack>
      )}
    </PlaceSection>
  );
}
