/**
 * 공통 상세 화면(데이터로 그리는 상세)에서 여러 탭이 함께 쓰는 부품입니다.
 * 모양은 손작업 세 곳의 부품(placeDetail/parts.tsx, sections/*)과 같은 토큰과 간격을 씁니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ImageOff, MapPin} from 'lucide-react';
import NaverMapView from '../../../components/NaverMapView';
import type {PlaceRecord} from '../../../shared/v2/placeSchema';
import {Line, PlacePhoto, PlaceSection, type PlacePhotoData} from '../parts';
import {CopyLink, InfoRow} from '../sections/home';
import {tone} from '../tone';
import {photoOf} from './data';
import {useDetailBooking} from './useDetailBooking';

const EMPTY: CSSProperties = {minHeight: '120px', paddingInline: 'var(--spacing-4)'};
const NOTE_BOX: CSSProperties = {borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--pa-place-box)'};
const PHOTO_PLACEHOLDER: CSSProperties = {
  flexShrink: 0,
  borderRadius: '14px',
  backgroundColor: 'var(--pa-place-box)',
};
const MAP_FALLBACK: CSSProperties = {height: 'var(--pa-map-height)', borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--pa-place-box)'};
const KEYWORD_CHIP: CSSProperties = {
  height: '24px',
  paddingInline: 'var(--spacing-2)',
  borderRadius: 'var(--pa-place-radius-sm)',
  backgroundColor: 'var(--pa-place-box)',
};

/** 데이터가 아직 없는 구역에 넣는 안내 글입니다. */
export function EmptyNote({children}: {children: ReactNode}) {
  return (
    <VStack hAlign="center" vAlign="center" style={EMPTY}>
      <Text size="base" style={tone.sub}>
        {children}
      </Text>
    </VStack>
  );
}

/** 회색 바탕 안내 상자입니다(예약 탭 안내, 정보 출처 등). */
export function NoteBox({children}: {children: ReactNode}) {
  return (
    <VStack gap={1} padding={3} style={NOTE_BOX}>
      {children}
    </VStack>
  );
}

/** 사진이 아직 없는 가게의 머리 사진 자리입니다. */
export function PhotoPlaceholder({height = 196}: {height?: number}) {
  return (
    <HStack paddingInline={4}>
      <VStack gap={1} hAlign="center" vAlign="center" width="100%" style={{...PHOTO_PLACEHOLDER, height: `${height}px`}}>
        <Icon icon={ImageOff} size="md" style={tone.weak} />
        <Text size="sm" style={tone.weak}>
          사진을 준비하고 있어요
        </Text>
      </VStack>
    </HStack>
  );
}

/** 지도와 주소 줄입니다(홈 탭, 정보 탭). 지도 키가 없으면 회색 칸을 둡니다. */
export function PlaceMapSection({record, hasBand = true}: {record: PlaceRecord; hasBand?: boolean}) {
  return (
    <VStack data-home-map="">
      <PlaceSection title="지도" hasBand={hasBand}>
        <VStack gap={4}>
          <NaverMapView
            label={`${record.name} 위치 지도`}
            markers={[{key: 'place', position: record.coord, label: record.name, isCenter: true, hasDot: true}]}
            fallback={<VStack style={MAP_FALLBACK} />}
          />
          <InfoRow icon={MapPin}>
            <Text size="base" style={tone.text}>
              {record.address.road}{' '}
              <Text size="base" style={{...tone.weak, marginInline: '4px'}}>
                ·
              </Text>
              <CopyLink text={record.address.road} what="주소" isInline />
            </Text>
            {record.address.jibun && (
              <Text size="sm" style={tone.sub}>
                지번 {record.address.jibun}
              </Text>
            )}
          </InfoRow>
        </VStack>
      </PlaceSection>
    </VStack>
  );
}

/** 리뷰 키워드 칩 줄입니다. */
function KeywordChips({keywords}: {keywords: string[]}) {
  return (
    <HStack gap={1} wrap="wrap">
      {keywords.map((keyword) => (
        <HStack key={keyword} vAlign="center" style={KEYWORD_CHIP}>
          <Text size="sm" style={tone.mid}>
            {keyword}
          </Text>
        </HStack>
      ))}
    </HStack>
  );
}

/**
 * 방문자 리뷰 한 개입니다. R1 리뷰에는 작성자가 없고, 작성자 이름과 프로필 사진은 쓰지 않습니다(공통 규칙).
 * 사진이 있으면 오른쪽에 작게 둡니다. 누르면 크게 봅니다.
 */
export function ReviewItem({record, review, index, gallery}: {record: PlaceRecord; review: PlaceRecord['reviews'][number]; index: number; gallery?: PlacePhotoData[]}) {
  const photo = photoOf(record, review.photo, `${record.name} 방문자 사진`);
  const meta = [review.visitCount ? `${review.visitCount}번째 방문` : '', review.date ?? ''].filter(Boolean).join(' · ');
  return (
    <VStack gap={2}>
      {index > 0 && <Line />}
      <HStack gap={3} vAlign="start" paddingBlockStart={index > 0 ? 2 : 0}>
        <VStack gap={2} style={{flex: 1, minWidth: 0}}>
          <Text size="base" style={{...tone.text, lineHeight: '22px'}}>
            {review.text}
          </Text>
          {review.keywords && review.keywords.length > 0 && <KeywordChips keywords={review.keywords} />}
          {meta && (
            <Text size="sm" style={tone.weak}>
              {meta}
            </Text>
          )}
        </VStack>
        {photo && <PlacePhoto photo={photo} width={80} height={80} gallery={gallery} galleryIndex={gallery?.findIndex((item) => item.src === photo.src)} />}
      </HStack>
    </VStack>
  );
}

/** 예약하기 버튼과 그 아래 안내 한 줄입니다. */
export function ReserveButton() {
  const {canStart, isDone, note, start} = useDetailBooking();
  return (
    <VStack gap={2} paddingInline={4}>
      {!isDone && <Button size="lg" variant="primary" width="100%" label="예약하기" isDisabled={!canStart} onClick={start} />}
      <Text size="sm" style={tone.sub}>
        {note}
      </Text>
    </VStack>
  );
}
