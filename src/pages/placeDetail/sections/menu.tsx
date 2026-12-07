/**
 * 메뉴 탭에서 두 가게가 함께 쓰는 부품입니다(네이버 플레이스 메뉴 탭 캡처를 옮겼습니다).
 * 분류 칩 줄, 분류 구역(제목과 개수, 메뉴 줄), 최근 업데이트 안내, 메뉴판 이미지로 보기 줄을 그립니다.
 * 글과 사진은 각 가게의 MenuTab.tsx에 둡니다.
 */
import type {CSSProperties} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChipRow, HScroll, Line, PlacePhoto, PlaceSection, type PlacePhotoData} from '../parts';
import {tone} from '../tone';

/** 메뉴 한 줄입니다. price는 캡처 글 그대로('66,000원', '무료') 적습니다. */
export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  photo?: PlacePhotoData;
  /** 이름 위의 '대표' 표시 */
  isSignature?: boolean;
};

const ROW_GAP: CSSProperties = {gap: '15px'};
const TEXT_COLUMN: CSSProperties = {flex: 1, minWidth: 0};
const BADGE: CSSProperties = {
  alignSelf: 'flex-start',
  height: '16px',
  paddingInline: '5px',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--pa-place-line-strong)',
};
const NOTICE: CSSProperties = {...tone.weak, fontSize: 'var(--text-supporting-size)'};

/** 맨 위의 분류 칩 줄입니다. 아래에 얇은 선이 붙습니다. */
export function MenuCategoryChips({items, selected = 0}: {items: string[]; selected?: number}) {
  return (
    <VStack>
      <VStack paddingBlock={3}>
        <ChipRow items={items} selected={selected} />
      </VStack>
      <Line />
    </VStack>
  );
}

/** 가격입니다. 숫자는 굵게, 끝의 '원'은 보통 굵기로 씁니다. */
function MenuPrice({price}: {price: string}) {
  const hasWon = price.endsWith('원');
  return (
    <Text size="lg" weight="bold" style={tone.text}>
      {hasWon ? price.slice(0, -1) : price}
      {hasWon && (
        <Text size="lg" weight="normal" style={tone.text}>
          원
        </Text>
      )}
    </Text>
  );
}

/** 메뉴 한 줄입니다. 왼쪽에 글, 오른쪽에 정사각형 사진이 있고 둘은 세로 가운데로 맞춥니다. */
export function MenuRow({item, photoSize}: {item: MenuItem; photoSize: number}) {
  return (
    <HStack gap={4} vAlign="center">
      <VStack gap={1} style={TEXT_COLUMN}>
        {item.isSignature && (
          <HStack vAlign="center" style={BADGE}>
            <Text size="xsm" style={tone.sub}>
              대표
            </Text>
          </HStack>
        )}
        <Text size="lg" weight="bold" style={tone.text}>
          {item.name}
        </Text>
        {item.description && (
          <Text size="base" maxLines={2} hasTruncateTooltip={false} style={tone.sub}>
            {item.description}
          </Text>
        )}
        <MenuPrice price={item.price} />
      </VStack>
      {item.photo && <PlacePhoto photo={item.photo} width={photoSize} height={photoSize} />}
    </HStack>
  );
}

/**
 * 메뉴 분류 구역입니다(예: 회 4). 제목이 없으면 메뉴 줄만 그립니다.
 * updatedAt을 주면 마지막 줄 아래에 선을 긋고 최근 업데이트 안내를 붙입니다.
 */
export function MenuSection({
  title,
  items,
  photoSize,
  hasBand = true,
  hasCount = true,
  updatedAt,
}: {
  title?: string;
  items: MenuItem[];
  photoSize: number;
  hasBand?: boolean;
  hasCount?: boolean;
  updatedAt?: string;
}) {
  return (
    <PlaceSection title={title} count={title && hasCount ? items.length : undefined} hasBand={hasBand}>
      <VStack style={ROW_GAP}>
        {items.map((item, index) => (
          <VStack key={`${item.name}-${index}`} style={ROW_GAP}>
            {index > 0 && <Line />}
            <MenuRow item={item} photoSize={photoSize} />
          </VStack>
        ))}
        {updatedAt && (
          <>
            <Line />
            <VStack gap={1}>
              <Text style={NOTICE}>최근 업데이트 {updatedAt}</Text>
              <Text style={NOTICE}>메뉴 항목과 가격은 각 매장의 사정에 따라 기재된 내용과 다를 수 있습니다.</Text>
            </VStack>
          </>
        )}
      </VStack>
    </PlaceSection>
  );
}

/**
 * 메뉴판 이미지로 보기 구역입니다. count는 전체 장수이고, photos는 캡처에 보이는 사진만 넣습니다.
 * size는 정사각형 사진 한 변의 길이(402px 화면 기준)입니다.
 */
export function MenuBoardSection({count, photos, size}: {count: number; photos: PlacePhotoData[]; size: number}) {
  return (
    <PlaceSection title="메뉴판 이미지로 보기" count={count} isFlush>
      <HScroll gap={3}>
        {photos.map((photo) => (
          <PlacePhoto key={photo.src} photo={photo} width={size} height={size} />
        ))}
      </HScroll>
    </PlaceSection>
  );
}
