/**
 * 공통 상세 화면의 정보 탭입니다. 소개, 편의시설, 주차, 영업시간, 결제수단, 전화, 지도와 주소, 정보 출처 순서입니다.
 * 손작업 세 곳의 정보 탭 부품(sections/info)을 그대로 씁니다. 데이터에 없는 구역은 그리지 않습니다.
 */
import type {ComponentType, CSSProperties, SVGProps} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {
  Accessibility,
  Baby,
  Bike,
  CalendarCheck,
  Car,
  Check,
  CircleParking,
  DoorClosed,
  PawPrint,
  ShoppingBag,
  Toilet,
  Users,
  Wifi,
  Wine,
} from 'lucide-react';
import type {PlaceRecord} from '../../../shared/v2/placeSchema';
import {useDetailRecord} from '../detailContext';
import {GapBand} from '../parts';
import {CopyLink} from '../sections/home';
import {FacilityGrid, IconLine, InfoNote, InfoSection, TwoColumnList, type Facility} from '../sections/info';
import {tone} from '../tone';
import {weeklyLines} from './data';
import {PlaceMapSection} from './parts';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const INTRO: CSSProperties = {...tone.text, lineHeight: '22px', whiteSpace: 'pre-line'};

/** 편의시설 글에 맞는 아이콘입니다. 맞는 것이 없으면 체크 표시를 씁니다. */
const FACILITY_ICONS: [RegExp, IconType][] = [
  [/단체/, Users],
  [/예약/, CalendarCheck],
  [/룸|개별|프라이빗/, DoorClosed],
  [/주차|발렛/, Car],
  [/무선|와이파이|wifi/i, Wifi],
  [/포장/, ShoppingBag],
  [/배달/, Bike],
  [/화장실/, Toilet],
  [/유아|아기|키즈/, Baby],
  [/반려/, PawPrint],
  [/휠체어|장애/, Accessibility],
  [/콜키지|와인/, Wine],
];

function facilitiesOf(record: PlaceRecord): Facility[] {
  const labels = new Set(record.amenities.raw ?? []);
  if (record.amenities.groupSeating) labels.add('단체 이용 가능');
  if (record.amenities.reservation) labels.add('예약');
  if (record.amenities.privateRoom) labels.add('룸');
  return [...labels].map((label) => ({label, icon: FACILITY_ICONS.find(([pattern]) => pattern.test(label))?.[1] ?? Check}));
}

const PARKING: Record<string, {title: string; tag?: string}> = {
  free: {title: '주차가능', tag: '무료'},
  paid: {title: '주차가능', tag: '유료'},
  none: {title: '주차 불가'},
};

export default function InfoTab() {
  const record = useDetailRecord();
  const facilities = facilitiesOf(record);
  const parking = record.amenities.parking ? PARKING[record.amenities.parking] : undefined;
  const hours = weeklyLines(record);
  const fetched = record.source.fetchedAt.slice(0, 10).replace(/-/g, '.');
  return (
    <VStack paddingBlockEnd={4}>
      {record.intro && (
        <>
          <VStack paddingInline={4} paddingBlockStart={5} paddingBlockEnd={6}>
            <Text size="base" style={INTRO}>
              {record.intro}
            </Text>
          </VStack>
          <GapBand />
        </>
      )}
      {facilities.length > 0 && (
        <InfoSection title="편의시설 및 서비스" hasLine={false}>
          <FacilityGrid items={facilities} />
        </InfoSection>
      )}
      {parking && (
        <InfoSection title="주차" hasLine={facilities.length > 0}>
          <VStack gap={3}>
            <IconLine icon={CircleParking} title={parking.title} tag={parking.tag} tagTone={parking.tag === '유료' ? 'filled' : 'muted'} />
            {record.amenities.parkingNote && <InfoNote>{record.amenities.parkingNote}</InfoNote>}
          </VStack>
        </InfoSection>
      )}
      {hours.length > 0 && (
        <InfoSection title="영업시간">
          <VStack gap={2}>
            <TwoColumnList items={hours} rowGap="12px" />
            {record.hours.holiday && <InfoNote>{record.hours.holiday}</InfoNote>}
            {record.hours.note && <InfoNote>{record.hours.note}</InfoNote>}
          </VStack>
        </InfoSection>
      )}
      {record.payments && record.payments.length > 0 && (
        <InfoSection title="결제수단">
          <TwoColumnList items={record.payments.map((title) => ({title}))} rowGap="15px" />
        </InfoSection>
      )}
      {record.phone && (
        <InfoSection title="전화">
          <HStack gap={2} vAlign="center">
            <Text size="base" style={tone.text}>
              {record.phone}
            </Text>
            <CopyLink text={record.phone} what="전화번호" />
          </HStack>
        </InfoSection>
      )}
      <PlaceMapSection record={record} />
      <VStack paddingInline={4} paddingBlockStart={2}>
        <InfoNote>
          {record.sample ? '예시로 만든 가게 정보예요. 실제 가게 정보와 다를 수 있어요.' : `네이버 플레이스 정보를 ${fetched}에 옮겨 왔어요. 지금과 다를 수 있어요.`}
        </InfoNote>
      </VStack>
    </VStack>
  );
}
