/**
 * 공통 상세 화면의 사진 탭입니다. 종류 칩(전체, 음식, 내부, 외부, 메뉴판, 소식)과 세 칸 사진 격자입니다.
 * 사진을 누르면 크게 보고, 고른 종류의 사진을 옆으로 넘겨 봅니다. 손작업 세 곳도 같은 격자(PhotoGrid)를 씁니다.
 */
import {useState, type CSSProperties} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {useDetailRecord} from '../detailContext';
import {HScroll, PlaceChip, PlacePhoto, type PlacePhotoData} from '../parts';
import {PHOTO_KINDS, photosOf} from './data';
import {EmptyNote} from './parts';

const GRID: CSSProperties = {display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px'};

/** 세 칸 사진 격자입니다. 칸은 정사각형입니다. */
export function PhotoGrid({photos}: {photos: PlacePhotoData[]}) {
  if (photos.length === 0) return <EmptyNote>사진을 준비하고 있어요</EmptyNote>;
  return (
    <VStack style={GRID}>
      {photos.map((photo, index) => (
        <PlacePhoto key={`${photo.src}-${index}`} photo={photo} width="100%" height="auto" aspectRatio="1 / 1" radius="0" gallery={photos} galleryIndex={index} />
      ))}
    </VStack>
  );
}

export default function PhotoTab() {
  const record = useDetailRecord();
  const all = photosOf(record);
  const kinds = PHOTO_KINDS.filter((item) => all.some((photo) => photo.kind === item.kind));
  const [kind, setKind] = useState<string | null>(null);
  const shown = kind ? all.filter((photo) => photo.kind === kind) : all;
  return (
    <VStack gap={3} paddingBlockStart={4} paddingBlockEnd={6}>
      {kinds.length > 0 && (
        <HScroll gap={1.5}>
          <PlaceChip label={`전체 ${all.length}`} isSelected={kind === null} onClick={() => setKind(null)} />
          {kinds.map((item) => (
            <PlaceChip key={item.kind} label={item.label} isSelected={kind === item.kind} onClick={() => setKind(item.kind)} />
          ))}
        </HScroll>
      )}
      <HStack>
        <VStack width="100%">
          <PhotoGrid photos={shown} />
        </VStack>
      </HStack>
    </VStack>
  );
}

/**
 * 손작업 세 곳의 사진 탭입니다(2026-12-15). 피그마 탭 줄(홈 소식 메뉴 예약 리뷰 사진 주변 정보)에 맞춰 넣었고,
 * 사진은 그 가게 탭들이 이미 쓰는 사진에서 고릅니다(data.ts의 pickGalleryPhotos).
 */
export function LegacyPhotoTab({photos}: {photos: PlacePhotoData[]}) {
  return (
    <VStack gap={3} paddingBlockStart={4} paddingBlockEnd={6}>
      <HScroll gap={1.5}>
        <PlaceChip label={`전체 ${photos.length}`} isSelected />
      </HScroll>
      <PhotoGrid photos={photos} />
    </VStack>
  );
}
