/**
 * 음식점 상세 화면의 주변 탭 부품입니다. 자매수산, 구구당 강남본점, 할머니의 부뚜막 강남역점이 함께 씁니다.
 * 캡처(네이버 플레이스 주변 탭)의 분류 칩 두 줄과 가게 목록을 컴포넌트로 다시 그렸습니다.
 * 가게 이름, 표시, 혜택, 거리 같은 글과 사진은 탭 파일에 둡니다.
 *
 * 누르면 바뀌는 것:
 * - 첫 줄 분류 칩(맛집·카페 등)은 한 번에 하나만 골라집니다.
 * - 둘째 줄 칩(음식점 등)은 처음에 아무것도 고르지 않았고, 누르면 하나만 골라지며 다시 누르면 풀립니다.
 * - 칩을 골라도 목록은 그대로입니다(시안 데이터가 고정).
 * - 가게 이름과 정보 줄은 누를 때 반응만 보입니다(가게 상세 화면이 없습니다).
 * - 사진을 누르면 크게 보이고, 같은 가게의 사진을 옆으로 넘겨 볼 수 있습니다.
 */
import {useState, type CSSProperties} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {CalendarCheck, Info, MessageCircleMore, PersonWheelchair, Plus, TicketPercent} from 'lucide-react';
import {Pressable} from '../../../components/Pressable';
import {HScroll, PlacePhoto, type PlacePhotoData} from '../parts';
import {tone} from '../tone';

/** 가게 이름 옆 작은 표시입니다. */
export type AroundBadge = 'npay' | 'booking' | 'talk' | 'coupon';

/** 사진 한 장입니다. photo가 null이면 사람 얼굴이 보이는 사진이라 회색 칸으로 둡니다. */
export type AroundPhoto = {photo: PlacePhotoData | null; caption?: string};

/** 주변 가게 한 곳입니다. 글은 캡처에 적힌 그대로입니다. */
export type AroundPlace = {
  name: string;
  badges?: AroundBadge[];
  category: string;
  /** 혜택 한 줄 (쿠폰, 이벤트) */
  benefit?: string;
  /** 영업 상태 (영업 중, 영업 전, 영업 종료, 곧 영업 시작). 캡처에 없으면 비워 두고 리뷰 수부터 씁니다. */
  status?: string;
  review: string;
  /** 휠체어 표시가 있는 가게 */
  isAccessible?: boolean;
  distance: string;
  isAd?: boolean;
  /** 첫 사진의 place+ 표시 */
  isPlacePlus?: boolean;
  photos: AroundPhoto[];
};

const CHIP_BASE: CSSProperties = {flexShrink: 0, borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap'};
const CHIP_OUTLINE: CSSProperties = {
  ...CHIP_BASE,
  height: '36px',
  paddingInline: '11px',
  border: '1px solid var(--pa-place-line)',
  backgroundColor: 'var(--color-background-surface)',
};
const CHIP_SELECTED: CSSProperties = {...CHIP_OUTLINE, backgroundColor: 'var(--pa-place-text-mid)', border: '1px solid var(--pa-place-text-mid)'};
const CHIP_FILLED: CSSProperties = {...CHIP_BASE, height: '34px', paddingInline: '12px', backgroundColor: 'var(--pa-place-box)'};
const CHIP_FILLED_SELECTED: CSSProperties = {...CHIP_FILLED, backgroundColor: 'var(--pa-place-text-mid)'};
const CHIP_BAR: CSSProperties = {paddingBlock: '11px'};
const CHIP_BAR_LINE: CSSProperties = {height: '1.5px', backgroundColor: 'var(--pa-place-box)', flexShrink: 0};

const PLACE: CSSProperties = {paddingBlockStart: '14px', paddingBlockEnd: '15px'};
const PLACE_LINE: CSSProperties = {height: '1px', backgroundColor: 'var(--pa-place-line)'};
const PLACE_INFO: CSSProperties = {paddingInline: 'var(--spacing-4)'};
const HEADER: CSSProperties = {rowGap: 'var(--spacing-1)'};
const NAME: CSSProperties = {...tone.link, marginInlineEnd: '2px'};
const BADGE: CSSProperties = {
  height: '15px',
  paddingInline: '3px',
  borderRadius: '3px',
  backgroundColor: 'var(--pa-place-green-soft)',
  color: 'var(--pa-place-green-deep)',
  flexShrink: 0,
};
const BADGE_ICON: CSSProperties = {width: '10px', height: '10px'};
const NPAY: CSSProperties = {
  height: '13px',
  paddingInlineStart: '1.5px',
  paddingInlineEnd: '2px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-green)',
  color: '#fff',
  flexShrink: 0,
};
const NPAY_N: CSSProperties = {
  width: '10px',
  height: '10px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: '#fff',
  ...tone.green,
  fontSize: '7px',
  lineHeight: '10px',
  textAlign: 'center',
};
const NPAY_TEXT: CSSProperties = {color: '#fff', lineHeight: '13px'};
const NPAY_PLUS: CSSProperties = {width: '10px', height: '10px', strokeWidth: 4};
const DOT: CSSProperties = {...tone.weak, paddingInline: '1px'};
const WHEELCHAIR: CSSProperties = {
  width: '15px',
  height: '15px',
  borderRadius: '3px',
  backgroundColor: 'var(--pa-place-text-weak)',
  color: '#fff',
};
const WHEELCHAIR_ICON: CSSProperties = {width: '11px', height: '11px'};
const AD: CSSProperties = {
  height: '15px',
  paddingInlineStart: '5px',
  paddingInlineEnd: '3px',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--pa-place-line)',
  ...tone.sub,
  flexShrink: 0,
};
const AD_ICON: CSSProperties = {width: '10px', height: '10px'};
const GRAY_PHOTO: CSSProperties = {flexShrink: 0, backgroundColor: 'var(--pa-place-box)'};

/**
 * 맨 위 분류 칩 두 줄입니다. 첫 줄은 테두리 칩(처음에는 첫 칩이 골라진 상태), 둘째 줄은 회색 칩입니다.
 * 첫 줄 칩을 누르면 그 칩이 골라집니다. 둘째 줄 칩을 누르면 그 칩만 골라지고(진한 회색 바탕), 다시 누르면 풀립니다.
 */
export function AroundChips({groups, kinds}: {groups: string[]; kinds: string[]}) {
  const [group, setGroup] = useState(0);
  const [kind, setKind] = useState<number | null>(null);
  return (
    <VStack>
      <VStack gap={5} style={CHIP_BAR}>
        <HScroll gap={1.5}>
          {groups.map((item, index) => {
            const isSelected = index === group;
            return (
              <Pressable
                key={item}
                isRow
                vAlign="center"
                isPressed={isSelected}
                onClick={() => setGroup(index)}
                style={isSelected ? CHIP_SELECTED : CHIP_OUTLINE}>
                <Text size="base" weight={isSelected ? 'medium' : 'normal'} style={isSelected ? {color: '#fff'} : tone.text}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </HScroll>
        <HScroll gap={1.5}>
          {kinds.map((item, index) => {
            const isSelected = index === kind;
            return (
              <Pressable
                key={item}
                isRow
                vAlign="center"
                isPressed={isSelected}
                onClick={() => setKind(isSelected ? null : index)}
                style={isSelected ? CHIP_FILLED_SELECTED : CHIP_FILLED}>
                <Text size="base" style={isSelected ? {color: '#fff'} : tone.text}>
                  {item}
                </Text>
              </Pressable>
            );
          })}
        </HScroll>
      </VStack>
      <VStack style={CHIP_BAR_LINE} aria-hidden />
    </VStack>
  );
}

/** 네이버페이 표시(초록 알약 모양)입니다. */
function NpayBadge() {
  return (
    <HStack gap={0.5} vAlign="center" style={NPAY} aria-label="네이버페이">
      <Text weight="bold" style={NPAY_N}>
        N
      </Text>
      <Text size="xsm" weight="bold" style={NPAY_TEXT}>
        pay
      </Text>
      <Icon icon={Plus} style={NPAY_PLUS} />
    </HStack>
  );
}

const BADGES = {
  booking: {icon: CalendarCheck, label: '예약'},
  talk: {icon: MessageCircleMore, label: '톡톡'},
  coupon: {icon: TicketPercent, label: '쿠폰'},
} as const;

/** 예약, 톡톡, 쿠폰 표시입니다(연한 초록 바탕, 초록 글자). */
function SmallBadge({kind}: {kind: AroundBadge}) {
  if (kind === 'npay') return <NpayBadge />;
  const {icon, label} = BADGES[kind];
  return (
    <HStack gap={0.5} vAlign="center" style={BADGE}>
      <Icon icon={icon} style={BADGE_ICON} />
      <Text size="xsm" weight="medium" style={{color: 'inherit'}}>
        {label}
      </Text>
    </HStack>
  );
}

function Dot() {
  return (
    <Text size="base" style={DOT} aria-hidden>
      ·
    </Text>
  );
}

/**
 * 가로로 넘기는 사진 네 장입니다. 첫 사진은 왼쪽, 마지막 사진은 오른쪽 모서리만 둥급니다.
 * 사진을 누르면 크게 보이고, 이 가게의 사진(회색 칸은 빼고)을 옆으로 넘겨 봅니다.
 */
function PhotoRow({place, width, height}: {place: AroundPlace; width: number; height: number}) {
  const last = place.photos.length - 1;
  const gallery = place.photos.flatMap((item) => (item.photo ? [item.photo] : []));
  return (
    <HScroll gap={0.5}>
      {place.photos.map((item, index) => {
        const radius =
          index === 0
            ? 'var(--pa-place-radius) 0 0 var(--pa-place-radius)'
            : index === last
              ? '0 var(--pa-place-radius) var(--pa-place-radius) 0'
              : '0';
        if (!item.photo) {
          return <VStack key={index} style={{...GRAY_PHOTO, width, height, borderRadius: radius}} aria-hidden />;
        }
        return (
          <PlacePhoto
            key={index}
            photo={item.photo}
            width={width}
            height={height}
            radius={radius}
            isPlacePlus={index === 0 && place.isPlacePlus}
            caption={item.caption}
            gallery={gallery}
            galleryIndex={gallery.indexOf(item.photo)}
          />
        );
      })}
    </HScroll>
  );
}

/**
 * 가게 한 곳: 이름과 표시, 혜택, 영업 상태 줄, 사진 줄입니다.
 * 이름부터 영업 상태 줄까지는 한 덩어리로 누를 수 있고, 누를 때 반응만 보입니다. 사진은 따로 누릅니다.
 */
function AroundPlaceRow({place, photoWidth, photoHeight}: {place: AroundPlace; photoWidth: number; photoHeight: number}) {
  return (
    <VStack gap={3} style={PLACE}>
      <Pressable gap={1} style={PLACE_INFO}>
        <HStack gap={1} vAlign="center" wrap="wrap" style={HEADER}>
          <Text size="lg" style={NAME}>
            {place.name}
          </Text>
          {place.badges?.map((kind) => <SmallBadge key={kind} kind={kind} />)}
          <Text size="base" style={tone.sub}>
            {place.category}
          </Text>
        </HStack>
        {place.benefit && (
          <Text size="base" style={tone.text}>
            {place.benefit}
          </Text>
        )}
        <HStack gap={2} vAlign="center" hAlign="between">
          <HStack gap={1} vAlign="center" wrap="wrap">
            {place.status && (
              <>
                <Text size="base" style={tone.text}>
                  {place.status}
                </Text>
                <Dot />
              </>
            )}
            <Text size="base" style={tone.text}>
              리뷰 {place.review}
            </Text>
            <Dot />
            {place.isAccessible && (
              <>
                <HStack hAlign="center" vAlign="center" style={WHEELCHAIR} aria-label="휠체어 이용 가능">
                  <Icon icon={PersonWheelchair} style={WHEELCHAIR_ICON} />
                </HStack>
                <Dot />
              </>
            )}
            <Text size="base" style={tone.text}>
              이 장소에서 {place.distance}
            </Text>
          </HStack>
          {place.isAd && (
            <HStack gap={0.5} vAlign="center" style={AD}>
              <Text size="xsm" style={{color: 'inherit'}}>
                광고
              </Text>
              <Icon icon={Info} style={AD_ICON} />
            </HStack>
          )}
        </HStack>
      </Pressable>
      <PhotoRow place={place} width={photoWidth} height={photoHeight} />
    </VStack>
  );
}

/**
 * 주변 가게 목록입니다. 가게 사이에 좌우 여백이 있는 얇은 선을 둡니다.
 * photoWidth, photoHeight는 캡처에서 잰 사진 크기(402px 화면 기준)입니다.
 */
export function AroundList({places, photoWidth, photoHeight}: {places: AroundPlace[]; photoWidth: number; photoHeight: number}) {
  return (
    <VStack>
      {places.map((place, index) => (
        <VStack key={`${place.name}-${index}`}>
          {index > 0 && (
            <VStack paddingInline={4}>
              <VStack style={PLACE_LINE} aria-hidden />
            </VStack>
          )}
          <AroundPlaceRow place={place} photoWidth={photoWidth} photoHeight={photoHeight} />
        </VStack>
      ))}
    </VStack>
  );
}
