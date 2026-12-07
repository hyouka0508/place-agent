/**
 * 음식점 상세 화면(네이버 플레이스 모양)에서 여러 탭이 함께 쓰는 부품입니다.
 * 예전에는 캡처 그림을 이어 붙였고, 2026-12-07에 팀 요청으로 글자와 버튼을 모두 컴포넌트로 바꿨습니다.
 * 사진만 캡처에서 잘라 그림으로 씁니다(src/assets/places/<가게>/photos).
 *
 * 색은 팀 테마의 --pa-place-* 토큰을 씁니다. 그림 크기와 가로로 넘기는 줄은 Astryx Stack 속성으로 정할 수 없어서
 * 인라인 스타일로 넣었습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChevronDown, ChevronRight, Play} from 'lucide-react';
import {tone} from './tone';

/** 잘라 낸 사진 한 장입니다. width, height는 화면 402px 기준 크기입니다. */
export type PlacePhotoData = {src: string; alt: string};


const GAP_BAND: CSSProperties = {height: 'var(--pa-place-gap-height)', backgroundColor: 'var(--pa-place-gap)', flexShrink: 0};
const LINE: CSSProperties = {height: '1px', backgroundColor: 'var(--pa-place-line)', flexShrink: 0};

/** 구역 사이의 굵은 회색 띠입니다. */
export function GapBand() {
  return <VStack style={GAP_BAND} aria-hidden />;
}

/** 얇은 구분선입니다. */
export function Line() {
  return <VStack style={LINE} aria-hidden />;
}

/**
 * 제목이 있는 구역입니다. 위에 굵은 띠를 두고, 안쪽 좌우 여백은 16입니다.
 * - count: 제목 옆 숫자 (예: 메뉴 24)
 * - hasChevron: 제목 옆 '>' 표시
 * - trailing: 제목 줄 오른쪽 글자나 버튼 (예: 메뉴판 이미지)
 * - isFlush: 안쪽을 좌우 여백 없이 둡니다(가로로 넘기는 사진 줄처럼 끝까지 닿는 내용).
 */
export function PlaceSection({
  title,
  count,
  hasChevron = false,
  trailing,
  hasBand = true,
  isFlush = false,
  background,
  children,
}: {
  title?: ReactNode;
  count?: ReactNode;
  hasChevron?: boolean;
  trailing?: ReactNode;
  hasBand?: boolean;
  isFlush?: boolean;
  background?: string;
  children?: ReactNode;
}) {
  return (
    <VStack>
      {hasBand && <GapBand />}
      <VStack gap={4} paddingBlock={5} style={background ? {backgroundColor: background} : undefined}>
        {title && (
          <HStack paddingInline={4} vAlign="center" hAlign="between" gap={2}>
            <HStack gap={1} vAlign="center">
              <Text size="lg" weight="bold" style={tone.text}>
                {title}
              </Text>
              {count !== undefined && (
                <Text size="lg" weight="medium" style={tone.sub}>
                  {count}
                </Text>
              )}
              {hasChevron && <Icon icon={ChevronRight} size="sm" color="secondary" />}
            </HStack>
            {trailing}
          </HStack>
        )}
        {isFlush ? children : <VStack paddingInline={4}>{children}</VStack>}
      </VStack>
    </VStack>
  );
}

const SCROLL_ROW: CSSProperties = {overflowX: 'auto', scrollbarWidth: 'none', flexWrap: 'nowrap'};

/** 옆으로 넘기는 줄입니다. 양끝에 화면 여백 16을 둡니다. */
export function HScroll({gap = 2, children}: {gap?: 0.5 | 1 | 1.5 | 2 | 3 | 4; children: ReactNode}) {
  return (
    <HStack gap={gap} paddingInline={4} style={SCROLL_ROW}>
      {children}
    </HStack>
  );
}

const PHOTO_WRAP: CSSProperties = {position: 'relative', flexShrink: 0, overflow: 'hidden', backgroundColor: 'var(--pa-place-box)'};
const PHOTO_IMG: CSSProperties = {display: 'block', width: '100%', height: '100%', objectFit: 'cover'};
const PHOTO_BADGE: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 'var(--spacing-1-5)',
  insetInlineStart: 'var(--spacing-1-5)',
  paddingInline: 'var(--spacing-1)',
  borderRadius: 'var(--pa-place-radius-sm)',
  backgroundColor: 'rgba(0, 0, 0, 0.55)',
  color: 'var(--color-text-inverse, #fff)',
};
const PHOTO_PLUS: CSSProperties = {...PHOTO_BADGE, backgroundColor: 'var(--pa-place-plus)', borderRadius: 'var(--radius-full)', paddingInline: 'var(--spacing-1-5)'};
const PHOTO_CAPTION: CSSProperties = {
  position: 'absolute',
  insetInline: 0,
  insetBlockEnd: 0,
  padding: 'var(--spacing-1-5) var(--spacing-2)',
  background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.5))',
  color: '#fff',
};
const PHOTO_CORNER: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 'var(--spacing-1-5)',
  insetInlineEnd: 'var(--spacing-1-5)',
  color: '#fff',
  filter: 'drop-shadow(0 0 2px rgba(0, 0, 0, 0.5))',
};
const PHOTO_COUNT: CSSProperties = {
  position: 'absolute',
  insetBlockEnd: 'var(--spacing-1-5)',
  insetInlineEnd: 'var(--spacing-1-5)',
  minWidth: '18px',
  paddingInline: 'var(--spacing-1)',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  color: '#fff',
  textAlign: 'center',
};

/**
 * 사진 한 장입니다. 크기는 402px 화면 기준 숫자나 '100%' 같은 값으로 줍니다.
 * - badge: 왼쪽 위 작은 글자 (예: 대표)
 * - isPlacePlus: 왼쪽 위 place+ 표시
 * - caption: 아래쪽 흰 글자 (예: 클립 올린 사람 이름)
 * - isVideo: 오른쪽 위 재생 표시
 * - count: 오른쪽 아래 사진 장수
 */
export function PlacePhoto({
  photo,
  width,
  height,
  radius = 'var(--pa-place-radius)',
  badge,
  isPlacePlus = false,
  caption,
  isVideo = false,
  count,
}: {
  photo: PlacePhotoData;
  width: number | string;
  height: number | string;
  radius?: string;
  badge?: string;
  isPlacePlus?: boolean;
  caption?: string;
  isVideo?: boolean;
  count?: number;
}) {
  return (
    <VStack style={{...PHOTO_WRAP, width, height, borderRadius: radius}}>
      <img src={photo.src} alt={photo.alt} loading="lazy" style={PHOTO_IMG} />
      {badge && (
        <Text size="xsm" weight="medium" style={PHOTO_BADGE}>
          {badge}
        </Text>
      )}
      {isPlacePlus && (
        <Text size="xsm" weight="bold" style={PHOTO_PLUS}>
          place+
        </Text>
      )}
      {caption && (
        <Text size="xsm" weight="medium" style={PHOTO_CAPTION}>
          {caption}
        </Text>
      )}
      {isVideo && (
        <VStack style={PHOTO_CORNER}>
          <Icon icon={Play} size="sm" />
        </VStack>
      )}
      {count !== undefined && (
        <Text size="xsm" weight="bold" style={PHOTO_COUNT}>
          {count}
        </Text>
      )}
    </VStack>
  );
}

const CHIP: CSSProperties = {
  flexShrink: 0,
  height: '32px',
  paddingInline: 'var(--spacing-3)',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--pa-place-line)',
  backgroundColor: 'var(--color-background-surface)',
  whiteSpace: 'nowrap',
};
const CHIP_SELECTED: CSSProperties = {...CHIP, backgroundColor: 'var(--pa-place-text)', borderColor: 'var(--pa-place-text)'};

/** 둥근 칩입니다(주변 분류, 메뉴 분류, 리뷰 필터). 화면을 보여 주기만 하므로 누를 수 없습니다. */
export function PlaceChip({label, isSelected = false}: {label: ReactNode; isSelected?: boolean}) {
  return (
    <HStack vAlign="center" style={isSelected ? CHIP_SELECTED : CHIP}>
      <Text size="sm" weight={isSelected ? 'bold' : 'medium'} style={isSelected ? {color: '#fff'} : tone.text}>
        {label}
      </Text>
    </HStack>
  );
}

/** 칩을 옆으로 넘기는 줄입니다. */
export function ChipRow({items, selected}: {items: string[]; selected?: number}) {
  return (
    <HScroll gap={1.5}>
      {items.map((item, index) => (
        <PlaceChip key={item} label={item} isSelected={index === selected} />
      ))}
    </HScroll>
  );
}

const MORE: CSSProperties = {
  alignSelf: 'center',
  height: '36px',
  paddingInline: 'var(--spacing-4)',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-box)',
};

/** 가운데 놓는 회색 '더보기' 버튼 모양입니다(정보 더보기 >, 펼쳐서 더보기 ⌄). */
export function MoreButton({label, isDown = false}: {label: string; isDown?: boolean}) {
  return (
    <HStack gap={1} vAlign="center" style={MORE}>
      <Text size="sm" weight="medium" style={tone.text}>
        {label}
      </Text>
      <Icon icon={isDown ? ChevronDown : ChevronRight} size="xsm" color="secondary" />
    </HStack>
  );
}

const FOOTER: CSSProperties = {backgroundColor: 'var(--pa-place-gap)'};

/** 맨 아래 네이버 바닥 글자입니다. */
export function PlaceFooter() {
  return (
    <VStack gap={2} hAlign="center" paddingBlockStart={5} paddingBlockEnd={10} style={FOOTER}>
      <HStack gap={3}>
        {['이용약관', '고객센터', '리뷰운영정책', '신고센터'].map((item) => (
          <Text key={item} size="xsm" style={tone.weak}>
            {item}
          </Text>
        ))}
      </HStack>
      <Text size="xsm" weight="bold" style={tone.weak}>
        NAVER
      </Text>
    </VStack>
  );
}
