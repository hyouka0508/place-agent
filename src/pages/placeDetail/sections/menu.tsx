/**
 * 메뉴 탭에서 두 가게가 함께 쓰는 부품입니다(네이버 플레이스 메뉴 탭 캡처를 옮겼습니다).
 * 분류 칩 줄, 분류 구역(제목과 개수, 메뉴 줄), 최근 업데이트 안내, 메뉴판 이미지로 보기 줄을 그립니다.
 * 글과 사진은 각 가게의 MenuTab.tsx에 둡니다.
 *
 * 누르면 바뀌는 것:
 * - 분류 칩을 누르면 그 칩이 골라지고, 제목이 같은 분류 구역으로 화면이 넘어갑니다(구역이 없으면 고르기만 합니다).
 *   분류 구역은 data-menu-category에 제목을 적어 두고, 칩 이름과 같은 구역을 찾습니다.
 * - 메뉴 사진과 메뉴판 사진을 누르면 크게 보입니다. 같은 구역의 사진을 옆으로 넘겨 볼 수 있습니다.
 */
import {useRef, type CSSProperties} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChipRow, HScroll, Line, PlacePhoto, PlaceSection, type PlacePhotoData} from '../parts';
import {scrollToSection} from '../scrollToSection';
import {tone} from '../tone';

/** 메뉴 한 줄입니다. price는 캡처 글 그대로('66,000원', '무료') 적습니다. */
export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  photo?: PlacePhotoData;
  /** 이름 위의 '대표' 표시 */
  isSignature?: boolean;
  /** 이름 위의 빨간 '신규' 표시(할머니의 부뚜막 메뉴 탭, 2026-12-07) */
  isNew?: boolean;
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
/** '신규' 표시입니다. 빨간 바탕에 흰 글자입니다. */
const NEW_BADGE: CSSProperties = {
  alignSelf: 'flex-start',
  height: '16px',
  paddingInline: '5px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-new)',
};
const ON_RED: CSSProperties = {color: 'var(--color-on-dark, #fff)'};
const NOTICE: CSSProperties = {...tone.weak, fontSize: 'var(--text-supporting-size)'};

/**
 * 맨 위의 분류 칩 줄입니다. 아래에 얇은 선이 붙습니다.
 * 칩을 누르면 같은 탭 안에서 이름이 같은 분류 구역(data-menu-category)을 찾아 그 구역으로 넘깁니다.
 */
export function MenuCategoryChips({items, selected = 0}: {items: string[]; selected?: number}) {
  const rowRef = useRef<HTMLElement>(null);
  const goToCategory = (index: number) => {
    const root = rowRef.current?.parentElement;
    if (!root) return;
    const target = Array.from(root.querySelectorAll<HTMLElement>('[data-menu-category]')).find(
      (element) => element.dataset.menuCategory === items[index],
    );
    if (target) scrollToSection(target);
  };
  return (
    <VStack ref={rowRef}>
      <VStack paddingBlock={3}>
        <ChipRow items={items} selected={selected} onSelect={goToCategory} />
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

/**
 * 메뉴 한 줄입니다. 왼쪽에 글, 오른쪽에 정사각형 사진이 있고 둘은 세로 가운데로 맞춥니다.
 * 사진을 누르면 크게 보입니다. gallery를 주면 그 묶음(같은 구역의 사진)을 옆으로 넘겨 봅니다.
 */
export function MenuRow({
  item,
  photoSize,
  gallery,
  galleryIndex,
}: {
  item: MenuItem;
  photoSize: number;
  gallery?: PlacePhotoData[];
  galleryIndex?: number;
}) {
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
        {item.isNew && (
          <HStack vAlign="center" style={NEW_BADGE}>
            <Text size="xsm" style={ON_RED}>
              신규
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
      {item.photo && (
        <PlacePhoto photo={item.photo} width={photoSize} height={photoSize} gallery={gallery} galleryIndex={galleryIndex} />
      )}
    </HStack>
  );
}

/**
 * 메뉴 분류 구역입니다(예: 회 4). 제목이 없으면 메뉴 줄만 그립니다.
 * updatedAt을 주면 마지막 줄 아래에 선을 긋고 최근 업데이트 안내를 붙입니다.
 * 제목이 있으면 data-menu-category에 제목을 적어, 같은 이름의 분류 칩을 누르면 이 구역으로 넘어오게 합니다.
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
  // 이 구역의 사진을 한 묶음으로 모아, 사진을 누르면 옆으로 넘겨 볼 수 있게 합니다.
  const gallery = items.flatMap((item) => (item.photo ? [item.photo] : []));
  const galleryIndexes = items.map((item, index) => (item.photo ? items.slice(0, index).filter((before) => before.photo).length : undefined));
  return (
    <VStack data-menu-category={title}>
      <PlaceSection title={title} count={title && hasCount ? items.length : undefined} hasBand={hasBand}>
        <VStack style={ROW_GAP}>
          {items.map((item, index) => (
            <VStack key={`${item.name}-${index}`} style={ROW_GAP}>
              {index > 0 && <Line />}
              <MenuRow item={item} photoSize={photoSize} gallery={gallery} galleryIndex={galleryIndexes[index]} />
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
    </VStack>
  );
}

/**
 * 메뉴판 이미지로 보기 구역입니다. count는 전체 장수이고, photos는 캡처에 보이는 사진만 넣습니다.
 * size는 정사각형 사진 한 변의 길이(402px 화면 기준)입니다. 사진을 누르면 이 줄의 사진을 옆으로 넘겨 봅니다.
 */
export function MenuBoardSection({count, photos, size}: {count: number; photos: PlacePhotoData[]; size: number}) {
  return (
    <PlaceSection title="메뉴판 이미지로 보기" count={count} isFlush>
      <HScroll gap={3}>
        {photos.map((photo, index) => (
          <PlacePhoto key={photo.src} photo={photo} width={size} height={size} gallery={photos} galleryIndex={index} />
        ))}
      </HScroll>
    </PlaceSection>
  );
}
