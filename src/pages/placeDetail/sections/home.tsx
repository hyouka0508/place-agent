/**
 * 음식점 상세 화면 홈 탭의 구역 부품입니다. 자매수산, 구구당 강남본점, 할머니의 부뚜막 강남역점이 함께 씁니다.
 * 네이버 플레이스 홈 탭 캡처(402px 너비)의 배치, 글자 크기, 간격을 옮겼습니다.
 * 글과 사진 데이터는 각 가게의 HomeTab.tsx에 있습니다.
 *
 * - 머리 부분(HomeHeaderView): place+ 표시, 가게 이름, 분류와 별점, 버튼 줄, 큰 사진 줄
 * - 탭 줄 아래 구역: 쿠폰, 알림 카드, 네이버 예약, 정보 줄, place+ 결제 데이터, 메뉴, AI 브리핑, 클립,
 *   방문자 사진·영상, 리뷰 쓰기 안내, 방문자 리뷰, 테마리스트, 블로그 리뷰, 지도, 비슷한 맛집과 카페,
 *   정보 수정 제안, 주변, 관련 링크
 * - 실제 앱에서 누를 수 있는 버튼, 줄, 카드, 칩은 Pressable로 그려 누를 때 반응이 보입니다.
 *   대부분은 다른 화면으로 가는 자리라 반응만 있고, 아래 것은 실제로 바뀝니다.
 *   알림 버튼(켜고 끄기), 예약 날짜 칩(하나 고르기), 정보 줄 펼치기(정보 더보기, 길 안내와 방송 줄의 ⌄),
 *   전화번호와 주소 '복사', 정보 줄 '지도'(지도 구역으로 넘기기), 주변 분류 칩(ChipRow).
 * - 사진을 누르면 크게 보고, 사진이 나란히 놓인 줄은 같은 줄의 사진을 옆으로 넘겨 봅니다.
 *   누를 수 있는 카드 안의 사진과 그림(안내 그림, 쿠폰 그림, 링크 아이콘)은 따로 누르지 않습니다(isStatic).
 * - 리뷰 작성자 프로필 사진은 쓰지 않고, 이름 첫 글자를 넣은 회색 원으로 대신합니다.
 */
import {useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {
  Accessibility,
  ArrowDownToLine,
  ArrowUp,
  BadgeCheck,
  Bus,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  Clock,
  CornerUpRight,
  Eye,
  Globe,
  Info,
  MapPin,
  Navigation,
  Maximize2,
  MessageCircleMore,
  Pencil,
  Phone,
  PersonStanding,
  Share,
  Sparkles,
  Star,
  Store,
  TicketPercent,
  Tv,
  type LucideIcon,
} from 'lucide-react';
import NaverMapView from '../../../components/NaverMapView';
import {Pressable} from '../../../components/Pressable';
import type {LatLng} from '../../../shared/locations';
import {ChipRow, DateRow, GapBand, HScroll, Line, MoreButton, PlacePhoto, PlaceSection, type PlacePhotoData} from '../parts';
import {scrollToSection} from '../scrollToSection';
import {tone} from '../tone';

// ---------- 공통 모양 ----------

/** 카드와 상자의 모서리입니다(캡처 기준 12). 테마의 --pa-place-radius(8)보다 둥급니다. */
const RADIUS_BOX = '12px';
const SUPPORTING: CSSProperties = {fontSize: 'var(--text-supporting-size)'};
const SUB_13: CSSProperties = {...SUPPORTING, ...tone.sub};
const WHITE: CSSProperties = {color: 'var(--color-on-dark, #fff)'};
const FLEX_1: CSSProperties = {flex: '1 1 0', minWidth: 0};
const NO_SHRINK: CSSProperties = {flexShrink: 0};
const MINT_BG = 'color-mix(in srgb, var(--pa-place-green-soft) 50%, var(--pa-place-box))';
const TEAL = 'var(--color-data-teal-4)';
const ORANGE = 'var(--color-data-categorical-orange)';

/** 글자 사이의 작은 점(·)입니다. */
export function Dot() {
  return (
    <Text size="base" style={{...tone.weak, marginInline: '4px'}}>
      ·
    </Text>
  );
}

const AVATAR: CSSProperties = {
  flexShrink: 0,
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-line)',
  border: '1px solid var(--pa-place-box)',
};

/** 프로필 사진 대신 쓰는 이름 첫 글자 원입니다. */
export function InitialAvatar({name, size = 28}: {name: string; size?: number}) {
  return (
    <HStack hAlign="center" vAlign="center" style={{...AVATAR, width: size, height: size}} aria-hidden>
      <Text size={size < 20 ? '3xs' : 'sm'} weight="bold" style={tone.sub}>
        {name.slice(0, 1)}
      </Text>
    </HStack>
  );
}

/** 사진 자리에 두는 회색 칸입니다(사람 얼굴이 보이는 사진 대신). */
export function GrayBox({width, height, radius = 'var(--pa-place-radius)', children}: {width: number | string; height: number | string; radius?: string; children?: ReactNode}) {
  return (
    <VStack vAlign="end" style={{width, height, borderRadius: radius, backgroundColor: 'var(--pa-place-box)', flexShrink: 0, overflow: 'hidden'}}>
      {children}
    </VStack>
  );
}

/** 좌우로 선이 지나가는 가운데 버튼 줄입니다(정보 더보기, 클립 올리고). */
function CenterLine({children}: {children: ReactNode}) {
  return (
    <HStack vAlign="center" paddingInline={4}>
      <VStack style={FLEX_1}>
        <Line />
      </VStack>
      {children}
      <VStack style={FLEX_1}>
        <Line />
      </VStack>
    </HStack>
  );
}

/** 글 안에 끼워 넣는 누를 수 있는 글자입니다(지도, 거리뷰, 지번, 복사). 줄바꿈 흐름을 지키려고 inline-flex로 둡니다. */
const INLINE_PRESS: CSSProperties = {display: 'inline-flex', verticalAlign: 'baseline'};

function InlineLink({label, onClick, children}: {label?: string; onClick?: () => void; children: ReactNode}) {
  return (
    <Pressable isRow label={label} onClick={onClick} style={INLINE_PRESS}>
      <Text size="base" style={tone.link}>
        {children}
      </Text>
    </Pressable>
  );
}

/** 글을 클립보드에 복사합니다. 브라우저가 막으면 아무 일도 하지 않습니다. */
function copyText(text: string) {
  navigator.clipboard?.writeText(text).catch(() => undefined);
}

/** '복사' 글자입니다. 누르면 text를 복사하고 글자가 '복사됨'으로 바뀝니다. */
export function CopyLink({text, what, isInline = false, style}: {text: string; what: string; isInline?: boolean; style?: CSSProperties}) {
  const [isCopied, setCopied] = useState(false);
  return (
    <Pressable
      isRow
      label={isCopied ? `${what}를 복사했습니다` : `${what} 복사`}
      onClick={() => {
        copyText(text);
        setCopied(true);
      }}
      style={{...(isInline ? INLINE_PRESS : undefined), ...style}}>
      <Text size="base" style={tone.link}>
        {isCopied ? '복사됨' : '복사'}
      </Text>
    </Pressable>
  );
}

// ---------- 머리 부분 ----------

export type HeaderPhoto = {photo: PlacePhotoData; width: number; isVideo?: boolean};
export type HomeHeaderData = {
  name: string;
  category: string;
  /** 별점(예: 4.76). 없으면 별을 그리지 않습니다. */
  rating?: string;
  reviews: string;
  /** 한 줄 소개(AI 요약)입니다. */
  summary?: string;
  /** 방송 출연 이름입니다(예: 생방송투데이). */
  tv?: string;
  /** 가게 이름 옆의 '쿠폰' 표시를 붙일지 정합니다(할머니의 부뚜막). */
  hasCoupon?: boolean;
  /** 영업 상태 줄입니다(예: 영업 중 · 20:20에 라스트오더). 할머니의 부뚜막 캡처에만 있습니다. */
  hours?: {status: string; detail: string};
  /** 거리와 지역 줄입니다(예: 13km · 서울 서초구 ⌄). 할머니의 부뚜막 캡처에만 있습니다. */
  distance?: {value: string; area: string};
  photos: HeaderPhoto[];
  /** 이름 위 place+ 표시입니다. 없으면 붙입니다(손작업 세 곳). 공통 상세 화면은 데이터에 없으므로 끕니다. */
  hasPlusBadge?: boolean;
};

const PLUS_BADGE: CSSProperties = {
  alignSelf: 'flex-start',
  height: '20px',
  paddingInline: '8px',
  borderRadius: 'var(--radius-full)',
  background: 'linear-gradient(90deg, var(--pa-place-plus), var(--pa-place-accent))',
};
const AI_CHIP: CSSProperties = {height: '18px', paddingInline: '5px', borderRadius: 'var(--pa-place-radius-sm)', backgroundColor: 'var(--pa-place-box)'};
const COUPON_MARK: CSSProperties = {
  flexShrink: 0,
  height: '18px',
  paddingInline: '4px',
  borderRadius: '3px',
  backgroundColor: 'var(--pa-place-green-soft)',
};
const TV_CHIP: CSSProperties = {height: '16px', paddingInline: '5px', borderRadius: 'var(--radius-full)', border: '1px solid var(--pa-place-text-sub)'};
const ACTION: CSSProperties = {
  flex: '1 1 0', minWidth: 0, minHeight: 54, borderRadius: 14,
  paddingBlock: 4, wordBreak: 'keep-all', overflowWrap: 'anywhere',
};
const ACTION_STYLES = {
  soft: ACTION, strong: ACTION, line: ACTION,
  on: {...ACTION, backgroundColor: 'var(--pa-place-accent-soft)'},
};

/** 머리 부분의 둥근 버튼입니다. 알림 버튼만 켜고 끄고, 나머지는 누를 때 반응만 보입니다. */
function ActionButton({
  label,
  icon,
  kind,
  isPressed,
  onClick,
}: {
  label: string;
  icon?: LucideIcon;
  kind: keyof typeof ACTION_STYLES;
  isPressed?: boolean;
  onClick?: () => void;
}) {
  const color = isPressed ? tone.accent : tone.text;
  return (
    <Pressable gap={1} hAlign="center" vAlign="center" isPressed={isPressed} onClick={onClick} style={ACTION_STYLES[kind]}>
      {icon && <Icon icon={icon} size="lg" style={color} />}
      <Text size="sm" weight="medium" style={color}>
        {label}
      </Text>
    </Pressable>
  );
}

/** 탭 줄 위에 놓는 가게 머리 부분입니다(G11 A: 대표 사진 우선 + 핵심 4액션 + 모임 조건 요약 배너). */
export function HomeHeaderView({data, onReserve, contextBanner}: {data: HomeHeaderData; onReserve?: () => void; contextBanner?: ReactNode}) {
  const headerPhotos = data.photos.map((item) => item.photo);
  return (
    <VStack gap={4} paddingBlockEnd={3}>
      {data.photos.length ? (
        <HStack data-place-photos="" width="100%" style={{overflowX: 'auto', scrollSnapType: 'x mandatory', overscrollBehaviorX: 'contain'}}>
          {data.photos.map((item, index) => (
            <VStack key={item.photo.src} width="100%" style={{position: 'relative', flexShrink: 0, scrollSnapAlign: 'start'}}>
              <PlacePhoto
                photo={item.photo}
                width="100%"
                height="clamp(180px, min(66.67vw, 35dvh), 352px)"
                radius="0px"
                isVideo={item.isVideo}
                gallery={headerPhotos}
                galleryIndex={index}
              />
              {data.photos.length > 1 && (
                <Text size="sm" weight="medium" style={{
                  position: 'absolute', bottom: 12, right: 'var(--pa-page-inset)', borderRadius: 14,
                  padding: '3px 10px', color: 'white', backgroundColor: 'rgba(0,0,0,.58)',
                  pointerEvents: 'none', fontVariantNumeric: 'tabular-nums',
                }}>{index + 1} / {data.photos.length}</Text>
              )}
            </VStack>
          ))}
        </HStack>
      ) : <VStack height="var(--pa-detail-top)" aria-hidden />}
      <VStack gap={1.5} style={{paddingInline: 'var(--pa-page-inset)'}}>
        {data.hasPlusBadge !== false && (
          <HStack vAlign="center" style={PLUS_BADGE}>
            <Text size="sm" weight="bold" style={WHITE}>
              place+
            </Text>
          </HStack>
        )}
        <HStack gap={1.5} vAlign="center" wrap="wrap">
          <Text size="2xl" weight="bold" style={{...tone.text, wordBreak: 'keep-all', overflowWrap: 'anywhere'}}>
            {data.name}
          </Text>
          {data.hasCoupon && (
            <HStack gap={0.5} vAlign="center" style={COUPON_MARK}>
              <Icon icon={TicketPercent} size="xsm" style={tone.green} />
              <Text size="xsm" weight="medium" style={tone.green}>
                쿠폰
              </Text>
            </HStack>
          )}
        </HStack>
        <VStack gap={0.5}>
          <HStack vAlign="center" wrap="wrap">
            <Text size="base" style={tone.sub}>
              {data.category}
            </Text>
            {data.rating && (
              <>
                <Dot />
                <Icon icon={Star} size="sm" style={{...tone.star, fill: 'var(--pa-place-star)'}} />
                <Text size="base" style={tone.text}>
                  {data.rating}
                </Text>
              </>
            )}
            <Dot />
            <Text size="base" style={tone.text}>
              {data.reviews}
            </Text>
          </HStack>
          {data.summary && (
            <HStack gap={1.5} vAlign="center">
              <Text size="base" style={tone.text}>
                {data.summary}
              </Text>
              <HStack gap={0.5} vAlign="center" style={AI_CHIP}>
                <Text size="xsm" weight="bold" style={tone.sub}>
                  AI 요약
                </Text>
                <Icon icon={Info} size="xsm" style={tone.sub} />
              </HStack>
            </HStack>
          )}
          {data.hours && (
            <HStack vAlign="center" wrap="wrap">
              <Text size="base" weight="bold" style={tone.text}>
                {data.hours.status}
              </Text>
              <Dot />
              <Text size="base" style={tone.text}>
                {data.hours.detail}
              </Text>
            </HStack>
          )}
          {data.distance && (
            // 지역 줄의 ⌄는 펼칠 데이터가 없어 누를 때 반응만 보입니다.
            <HStack>
              <Pressable isRow vAlign="center">
                <Text size="base" weight="bold" style={tone.text}>
                  {data.distance.value}
                </Text>
                <Dot />
                <Text size="base" style={tone.text}>
                  {data.distance.area}
                </Text>
                <Icon icon={ChevronDown} size="xsm" style={{...tone.sub, marginInlineStart: '4px'}} />
              </Pressable>
            </HStack>
          )}
          {data.tv && (
            <HStack gap={1.5} vAlign="center">
              <HStack vAlign="center" style={TV_CHIP}>
                <Text size="3xs" weight="bold" style={tone.sub}>
                  TV
                </Text>
              </HStack>
              <Text size="base" style={tone.text}>
                {data.tv}
              </Text>
            </HStack>
          )}
        </VStack>
      </VStack>
      <HStack vAlign="start" style={{paddingInline: 'var(--pa-page-inset)'}}>
        <ActionButton label="전화" icon={Phone} kind="line" />
        <ActionButton label="길찾기" icon={Navigation} kind="strong" />
        <ActionButton label="예약" icon={CalendarDays} kind="soft" onClick={onReserve} />
        <ActionButton label="공유" icon={Share} kind="line" />
      </HStack>
      {contextBanner}
    </VStack>
  );
}

// ---------- 쿠폰, 알림 (자매수산) ----------

const COUPON_BOX: CSSProperties = {borderRadius: RADIUS_BOX, backgroundColor: 'var(--pa-place-box)'};
const WHITE_CARD: CSSProperties = {
  borderRadius: RADIUS_BOX,
  border: '1px solid var(--pa-place-line)',
  backgroundColor: 'var(--color-background-surface)',
};
const RED_PILL: CSSProperties = {height: '16px', paddingInline: '5px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--pa-place-red)'};

/** 쿠폰 상자와 그 아래 알림 카드입니다. */
export function CouponAndNotice({
  coupon,
  notice,
}: {
  coupon: {photo: PlacePhotoData; title: string};
  notice: {photo: PlacePhotoData; date: string; title: string};
}) {
  return (
    <VStack gap={3} paddingBlockStart={4} paddingBlockEnd={4}>
      <VStack paddingInline={4}>
        <VStack gap={3} padding={3} style={COUPON_BOX}>
          <Text size="base" weight="bold" style={tone.text}>
            쿠폰
          </Text>
          {/* 쿠폰 카드는 누를 때 반응만 보입니다(쿠폰 목록 화면은 없습니다). */}
          <Pressable isRow gap={2} vAlign="center" width="100%" style={{...WHITE_CARD, padding: 'var(--spacing-2) var(--spacing-3)'}}>
            <PlacePhoto photo={coupon.photo} width={34} height={34} radius="6px" isStatic />
            <VStack gap={0.5} style={FLEX_1}>
              <Text size="sm" weight="medium" style={tone.green}>
                쿠폰이 있어요
              </Text>
              <HStack vAlign="center">
                <Text size="base" weight="bold" style={{...tone.green, ...NO_SHRINK}}>
                  N예약
                </Text>
                <Dot />
                <Text size="base" style={tone.text} maxLines={1} hasTruncateTooltip={false}>
                  {coupon.title}
                </Text>
              </HStack>
            </VStack>
            <Text type="supporting" weight="medium" justify="center" style={{...tone.green, ...NO_SHRINK, width: '28px'}}>
              모두 보기
            </Text>
          </Pressable>
        </VStack>
      </VStack>
      <HScroll gap={2}>
        <Pressable isRow gap={3} vAlign="center" style={{...WHITE_CARD, padding: 'var(--spacing-3)', width: '360px', flexShrink: 0}}>
          <PlacePhoto photo={notice.photo} width={44} height={44} radius="6px" isStatic />
          <VStack gap={0.5} style={FLEX_1}>
            <HStack gap={1} vAlign="center">
              <HStack vAlign="center" style={RED_PILL}>
                <Text size="xsm" weight="bold" style={WHITE}>
                  알림
                </Text>
              </HStack>
              <Text style={SUB_13}>{notice.date}</Text>
            </HStack>
            <Text size="base" weight="bold" style={tone.text} maxLines={1} hasTruncateTooltip={false}>
              {notice.title}
            </Text>
          </VStack>
        </Pressable>
      </HScroll>
    </VStack>
  );
}

// ---------- 쿠폰 하나 (할머니의 부뚜막) ----------

/**
 * 쿠폰 상자입니다(알림 카드 없이 쿠폰 카드 하나). 오른쪽 ↓를 포함해 카드를 누르면 쿠폰을 받아 체크로 바뀝니다.
 * 쿠폰 탭의 쿠폰 카드(sections/news.tsx)와 같은 방식입니다.
 */
export function CouponBox({photo, label, title}: {photo: PlacePhotoData; label: string; title: string}) {
  const [isDone, setDone] = useState(false);
  return (
    <VStack paddingInline={4} paddingBlockStart={4} paddingBlockEnd={4}>
      <VStack gap={3} padding={3} style={COUPON_BOX}>
        <Text size="base" weight="bold" style={tone.text}>
          쿠폰
        </Text>
        <Pressable
          isRow
          gap={2}
          vAlign="center"
          width="100%"
          label={isDone ? `${title} 받음` : `${title} 받기`}
          isPressed={isDone}
          onClick={() => setDone(true)}
          style={{...WHITE_CARD, padding: 'var(--spacing-3)'}}>
          <PlacePhoto photo={photo} width={36} height={36} radius="6px" isStatic />
          <VStack gap={0.5} style={FLEX_1}>
            <Text size="sm" weight="medium" style={tone.green}>
              {label}
            </Text>
            <Text size="base" style={tone.text} maxLines={1} hasTruncateTooltip={false}>
              {title}
            </Text>
          </VStack>
          <Icon icon={isDone ? Check : ArrowDownToLine} size="md" style={{...(isDone ? tone.greenStrong : tone.text), ...NO_SHRINK}} />
        </Pressable>
      </VStack>
    </VStack>
  );
}

// ---------- 네이버 예약 ----------

export type BookingItem = {photo?: PlacePhotoData; title: string; meta: string};

const SEARCH_BOX: CSSProperties = {
  height: '37px',
  borderRadius: 'var(--pa-place-radius)',
  border: '1px solid var(--pa-place-text-weak)',
  backgroundColor: 'var(--color-background-surface)',
};
const DATE_CHIP: CSSProperties = {
  flexShrink: 0,
  minWidth: 0,
  height: '38px',
  paddingInline: 'var(--spacing-2)',
  whiteSpace: 'nowrap',
  borderRadius: 'var(--pa-place-radius)',
  border: '1px solid var(--pa-place-line)',
  backgroundColor: 'var(--color-background-surface)',
};

/** 고른 날짜 칩입니다. 다른 칩 줄(PlaceChip)의 고른 모양과 같게 어두운 바탕에 흰 글자로 둡니다. */
const DATE_CHIP_SELECTED: CSSProperties = {...DATE_CHIP, backgroundColor: 'var(--pa-place-text)', border: '1px solid var(--pa-place-text)'};
const DATE_CHIP_OFF: CSSProperties = {...DATE_CHIP, cursor: 'default'};

/**
 * 예약 상품 한 줄과 날짜 칩 줄입니다. 상품 줄은 누를 때 반응만 보입니다.
 * 날짜 칩은 하나만 고를 수 있고, 같은 칩을 다시 누르면 고른 것이 풀립니다.
 * 첫 칩(오늘)은 캡처에서 흐린 글자라 예약할 수 없는 날로 보고 누를 수 없게 둡니다.
 */
function BookingItemView({item, dates, selectedDate}: {item: BookingItem; dates: string[]; selectedDate?: number}) {
  const [selected, setSelected] = useState<number | undefined>(selectedDate);
  return (
    <VStack gap={3}>
      <HStack style={{paddingInline: 'var(--pa-page-inset)'}}>
        <Pressable isRow gap={2} vAlign="center">
          {item.photo && <PlacePhoto photo={item.photo} width={37} height={37} radius="6px" isStatic />}
          <VStack>
            <Text size="base" style={tone.text}>
              {item.title}
            </Text>
            <Text style={SUB_13}>{item.meta}</Text>
          </VStack>
        </Pressable>
      </HStack>
      <DateRow>
        {dates.map((date, index) => {
          const isOff = index === 0;
          const isSelected = index === selected;
          return (
            <Pressable
              key={date}
              isRow
              hAlign="center"
              vAlign="center"
              isPressed={isSelected}
              isDisabled={isOff}
              onClick={() => setSelected(isSelected ? undefined : index)}
              style={isOff ? DATE_CHIP_OFF : isSelected ? DATE_CHIP_SELECTED : DATE_CHIP}>
              <Text size="sm" weight={isSelected ? 'bold' : 'normal'} style={isOff ? tone.weak : isSelected ? WHITE : tone.text}>
                {date}
              </Text>
            </Pressable>
          );
        })}
      </DateRow>
    </VStack>
  );
}

/** 네이버 예약 구역입니다(회색 바탕). 상품마다 날짜 칩 줄이 붙습니다. 검색 상자는 누를 때 반응만 보입니다. */
export function BookingSection({count, items, dates, selectedDate}: {count?: string; items: BookingItem[]; dates: string[]; selectedDate?: number}) {
  return (
    <PlaceSection title="네이버 예약" count={count} hasChevron hasBand={false} isFlush background="var(--pa-place-box)">
      <VStack gap={4}>
        <VStack style={{paddingInline: 'var(--pa-page-inset)'}}>
          <Pressable isRow gap={2} vAlign="center" width="100%" style={{...SEARCH_BOX, paddingInline: 'var(--spacing-4)'}}>
            <Icon icon={CalendarDays} size="sm" style={tone.sub} />
            <Text size="base" weight="medium" style={{...tone.text, ...FLEX_1}}>
              인원, 날짜, 시간으로 검색
            </Text>
            <Icon icon={ChevronDown} size="sm" style={tone.sub} />
          </Pressable>
        </VStack>
        {items.map((item) => (
          <BookingItemView key={item.title} item={item} dates={dates} selectedDate={selectedDate} />
        ))}
      </VStack>
    </PlaceSection>
  );
}

// ---------- 정보 줄 ----------

export type SubwayData = {line: '2' | '9'; text: string};
export type InfoData = {
  address: string;
  subway: SubwayData;
  directions: string;
  hours: {status: string; detail: string};
  phone: string;
  url: string;
  links: string[];
  tv?: string;
  amenities: string;
};

const LINE_BADGE: CSSProperties = {width: '18px', height: '18px', borderRadius: 'var(--radius-full)', flexShrink: 0};
const LINE_COLORS: Record<SubwayData['line'], string> = {
  '2': 'var(--pa-place-green)',
  '9': 'var(--color-data-yellow-4)',
};
const SINBUNDANG: CSSProperties = {
  height: '18px',
  paddingInline: '6px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'color-mix(in srgb, var(--pa-place-red) 70%, var(--pa-place-text))',
  flexShrink: 0,
};
const INFO_ICON: CSSProperties = {...tone.weak, flexShrink: 0, marginBlockStart: '2px'};

/** 지하철 줄(2 신분당 강남역 11번 출구에서 322m)입니다. */
function SubwayRow({subway}: {subway: SubwayData}) {
  return (
    <HStack gap={1} vAlign="center">
      <HStack hAlign="center" vAlign="center" style={{...LINE_BADGE, backgroundColor: LINE_COLORS[subway.line]}}>
        <Text size="xsm" weight="bold" style={WHITE}>
          {subway.line}
        </Text>
      </HStack>
      <HStack vAlign="center" style={SINBUNDANG}>
        <Text size="sm" weight="medium" style={WHITE}>
          신분당
        </Text>
      </HStack>
      <Text size="base" style={tone.text}>
        {subway.text}
      </Text>
    </HStack>
  );
}

export function InfoRow({icon, children}: {icon: LucideIcon; children: ReactNode}) {
  return (
    <HStack gap={2} vAlign="start">
      <Icon icon={icon} size="sm" style={INFO_ICON} />
      <VStack gap={1} style={FLEX_1}>
        {children}
      </VStack>
    </HStack>
  );
}

/** 한 줄로 잘라 보이는 정보 줄입니다. 펼치면 데이터에 있는 글을 끝까지 보여 줍니다. */
type InfoLine = 'directions' | 'url' | 'tv' | 'amenities';

/** 펼친 긴 주소(누리집)가 화면 밖으로 나가지 않도록 아무 곳에서나 줄을 바꿉니다. */
const WRAP_ANYWHERE: CSSProperties = {overflowWrap: 'anywhere'};

/**
 * 주소, 길 안내, 영업시간, 전화, 누리집, 편의시설 줄과 '정보 더보기'입니다.
 * - 길 안내, 누리집, 방송, 편의시설 줄은 한 줄로 잘려 있고, 데이터에는 그보다 긴 글이 있습니다.
 *   '정보 더보기'를 누르면 이 줄들을 모두 펼치고('정보 접기'로 바뀜), 다시 누르면 접습니다.
 *   길 안내와 방송 줄은 ⌄가 붙어 있어 그 줄만 눌러서 펼치고 접을 수도 있습니다.
 * - 영업시간 ⌄는 더 보여 줄 데이터가 없어 누를 때 반응만 보입니다.
 * - '지도'는 아래 지도 구역으로 화면을 넘기고, '복사'는 전화번호를 복사합니다. 거리뷰, 누리집, 블로그, 인스타그램은 반응만 보입니다.
 */
export function InfoRows({data}: {data: InfoData}) {
  const rootRef = useRef<HTMLElement>(null);
  const [openLines, setOpenLines] = useState<Partial<Record<InfoLine, boolean>>>({});
  const lines: InfoLine[] = data.tv ? ['directions', 'url', 'tv', 'amenities'] : ['directions', 'url', 'amenities'];
  const isAllOpen = lines.every((line) => openLines[line]);
  const toggleLine = (line: InfoLine) => setOpenLines((prev) => ({...prev, [line]: !prev[line]}));
  const toggleAll = () => setOpenLines(Object.fromEntries(lines.map((line) => [line, !isAllOpen])));
  // 지도 구역(MapSection)은 같은 홈 탭 안에 있습니다. data-home-map 표시로 찾습니다.
  const goToMap = () => scrollToSection(rootRef.current?.parentElement?.querySelector<HTMLElement>('[data-home-map]') ?? null);
  const lineProps = (line: InfoLine) => (openLines[line] ? {} : {maxLines: 1, hasTruncateTooltip: false as const});
  return (
    <VStack ref={rootRef} gap={5} paddingBlockStart={4} paddingBlockEnd={5}>
      <VStack gap={3} paddingInline={4}>
        <InfoRow icon={MapPin}>
          <Text size="base" style={tone.text}>
            {data.address} <Icon icon={ChevronDown} size="xsm" style={{...tone.sub, display: 'inline-block', verticalAlign: '-1px'}} />{' '}
            <InlineLink label="지도 구역으로 가기" onClick={goToMap}>
              지도
            </InlineLink>
            <Text size="base" style={{...tone.weak, marginInline: '4px'}}>
              ·
            </Text>
            <InlineLink>거리뷰</InlineLink>
          </Text>
          <SubwayRow subway={data.subway} />
        </InfoRow>
        <InfoRow icon={CornerUpRight}>
          <Pressable
            isRow
            gap={1}
            vAlign="center"
            width="100%"
            onClick={() => toggleLine('directions')}>
            <Text size="base" style={{...tone.text, ...FLEX_1}} {...lineProps('directions')}>
              {data.directions}
            </Text>
            <Icon icon={openLines.directions ? ChevronUp : ChevronDown} size="xsm" style={{...tone.sub, ...NO_SHRINK}} />
          </Pressable>
        </InfoRow>
        <InfoRow icon={Clock}>
          <HStack>
            <Pressable isRow vAlign="center">
              <Text size="base" style={tone.text}>
                {data.hours.status}
              </Text>
              <Dot />
              <Text size="base" style={tone.text}>
                {data.hours.detail}
              </Text>
              <Icon icon={ChevronDown} size="xsm" style={{...tone.sub, marginInlineStart: '4px'}} />
            </Pressable>
          </HStack>
        </InfoRow>
        <InfoRow icon={Phone}>
          <HStack gap={1} vAlign="center">
            <Text size="base" style={tone.text}>
              {data.phone}
            </Text>
            <Icon icon={Info} size="xsm" style={tone.sub} />
            <CopyLink text={data.phone} what="전화번호" style={{marginInlineStart: '4px'}} />
          </HStack>
        </InfoRow>
        <InfoRow icon={Globe}>
          <Pressable width="100%">
            <Text size="base" style={{...tone.link, ...(openLines.url ? WRAP_ANYWHERE : undefined)}} {...lineProps('url')}>
              {data.url}
            </Text>
          </Pressable>
          <HStack vAlign="center">
            {data.links.map((link, index) => (
              <HStack key={link} vAlign="center">
                {index > 0 && <Dot />}
                <Pressable isRow>
                  <Text size="base" style={tone.link}>
                    {link}
                  </Text>
                </Pressable>
              </HStack>
            ))}
          </HStack>
        </InfoRow>
        {data.tv && (
          <InfoRow icon={Tv}>
            <Pressable
              isRow
              gap={1}
              vAlign="center"
              width="100%"
              onClick={() => toggleLine('tv')}>
              <Text size="base" style={{...tone.text, ...FLEX_1}} {...lineProps('tv')}>
                {data.tv}
              </Text>
              <Icon icon={openLines.tv ? ChevronUp : ChevronDown} size="xsm" style={{...tone.sub, ...NO_SHRINK}} />
            </Pressable>
          </InfoRow>
        )}
        <InfoRow icon={Store}>
          <Text size="base" style={tone.text} {...lineProps('amenities')}>
            {data.amenities}
          </Text>
        </InfoRow>
      </VStack>
      <CenterLine>
        <MoreButton label={isAllOpen ? '정보 접기' : '정보 더보기'} isOpen={isAllOpen} onClick={toggleAll} />
      </CenterLine>
    </VStack>
  );
}

// ---------- place+ 결제 데이터 ----------

export type StatsData = {
  menus: string[];
  day: string;
  time: string;
  /** 시간대 막대 5개입니다. height는 402px 화면 기준 px, label은 막대 아래 글자입니다. */
  bars: {height: number; label?: string; isPeak?: boolean}[];
  average: string;
};

const STATS_BOX: CSSProperties = {borderRadius: RADIUS_BOX, backgroundColor: 'var(--pa-place-stats-bg)'};
const BAR_LIGHT = 'color-mix(in srgb, var(--pa-place-accent) 35%, var(--pa-place-accent-soft))';
const BAR_PEAK = 'color-mix(in srgb, var(--pa-place-accent) 65%, var(--pa-place-stats-bg))';
const BAR_BASE: CSSProperties = {height: '1px', backgroundColor: 'var(--pa-place-accent-soft)'};
const RANK: CSSProperties = {...tone.text, fontStyle: 'italic', width: '14px', flexShrink: 0};

/** 'place+ 매장에서 결제된 데이터로 알아봤어요!' 구역입니다. ⌄가 붙은 고르기 줄은 고를 목록 데이터가 없어 누를 때 반응만 보입니다. */
export function StatsSection({data}: {data: StatsData}) {
  return (
    <PlaceSection>
      <VStack gap={3}>
        <HStack gap={1} vAlign="center">
          <Text size="lg" weight="bold" style={tone.plus}>
            place+
          </Text>
          <Text size="base" style={tone.text}>
            매장에서 결제된 데이터로 알아봤어요!
          </Text>
          <Icon icon={Info} size="sm" style={tone.sub} />
        </HStack>
        <HStack gap={2}>
          <VStack gap={2} padding={4} style={{...STATS_BOX, ...FLEX_1, height: '152px'}}>
            <VStack>
              <Pressable isRow vAlign="center" hAlign="between" width="100%">
                <Text size="base" weight="medium" style={tone.text}>
                  주간 기준
                </Text>
                <Icon icon={ChevronDown} size="sm" style={tone.sub} />
              </Pressable>
              <Text size="base" weight="medium" style={tone.link}>
                인기 많은 메뉴
              </Text>
            </VStack>
            <VStack gap={2}>
              {data.menus.map((menu, index) => (
                <HStack key={menu} gap={2} vAlign="center">
                  <Text size="base" weight="bold" style={RANK}>
                    {index + 1}
                  </Text>
                  <Text size="base" weight="bold" style={tone.weak}>
                    -
                  </Text>
                  <Text size="base" style={tone.text} maxLines={1} hasTruncateTooltip={false}>
                    {menu}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </VStack>
          <VStack gap={1} padding={4} style={{...STATS_BOX, ...FLEX_1, height: '152px'}}>
            <VStack>
              <Pressable isRow vAlign="center" hAlign="between" width="100%">
                <Text size="base" weight="medium" style={tone.text}>
                  {data.day}{' '}
                  <Text size="base" weight="medium" style={tone.link}>
                    {data.time}
                  </Text>
                </Text>
                <Icon icon={ChevronDown} size="sm" style={tone.sub} />
              </Pressable>
              <Text size="base" weight="bold" style={tone.text}>
                가장 인기에요!
              </Text>
            </VStack>
            <VStack gap={0.5} style={{marginBlockStart: 'auto'}}>
              <HStack hAlign="around" vAlign="end" style={{height: '56px'}}>
                {data.bars.map((bar, index) => (
                  <VStack
                    key={index}
                    style={{width: '11px', height: `${bar.height}px`, borderRadius: '6px 6px 0 0', backgroundColor: bar.isPeak ? BAR_PEAK : BAR_LIGHT}}
                  />
                ))}
              </HStack>
              <VStack style={BAR_BASE} />
              <HStack hAlign="around">
                {data.bars.map((bar, index) => (
                  <Text key={index} size="xsm" weight={bar.isPeak ? 'bold' : 'normal'} justify="center" style={{width: '20px', ...(bar.isPeak ? tone.text : tone.weak)}}>
                    {bar.label ?? ''}
                  </Text>
                ))}
              </HStack>
            </VStack>
          </VStack>
        </HStack>
        <Pressable isRow vAlign="center" hAlign="between" width="100%" style={{...STATS_BOX, height: '47px', paddingInline: 'var(--spacing-4)'}}>
          <Text size="base" weight="bold" style={tone.text}>
            1회 결제 시 평균{' '}
            <Text size="base" weight="bold" style={tone.link}>
              {data.average}
            </Text>{' '}
            지불해요.
          </Text>
          <Icon icon={ChevronDown} size="sm" style={tone.sub} />
        </Pressable>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 메뉴 ----------

export type MenuItem = {photo: PlacePhotoData; name: string; price: string; isMain?: boolean};

/** 메뉴 구역입니다(옆으로 넘기는 사진 + 이름 + 가격). 사진을 누르면 메뉴 사진을 옆으로 넘겨 봅니다. '메뉴판 이미지'는 반응만 보입니다. */
export function MenuSection({count, items}: {count: string; items: MenuItem[]}) {
  const menuPhotos = items.map((item) => item.photo);
  return (
    <PlaceSection
      title="메뉴"
      count={count}
      hasChevron
      isFlush
      trailing={
        <Pressable isRow>
          <Text size="base" style={tone.link}>
            메뉴판 이미지
          </Text>
        </Pressable>
      }>
      <HScroll gap={3}>
        {items.map((item, index) => (
          <VStack key={item.name} gap={2} style={{width: '131px', flexShrink: 0}}>
            <PlacePhoto
              photo={item.photo}
              width={131}
              height={131}
              radius="10px"
              badge={item.isMain ? '대표' : undefined}
              gallery={menuPhotos}
              galleryIndex={index}
            />
            <VStack>
              <Text size="base" style={tone.text} maxLines={1} hasTruncateTooltip={false}>
                {item.name}
              </Text>
              <Text size="base" weight="bold" style={tone.text}>
                {item.price}
              </Text>
            </VStack>
          </VStack>
        ))}
      </HScroll>
    </PlaceSection>
  );
}

// ---------- AI 브리핑 ----------

export type AiBriefingData = {
  intro: string;
  points: {text: string; who: string; more: string}[];
  sources: string;
  cards: {name: string; date: string; quote: string}[];
};

const AI_BG = 'linear-gradient(var(--pa-place-stats-bg), var(--color-background-surface) 45%)';
const AI_WHO: CSSProperties = {
  display: 'inline-block',
  marginInlineStart: '6px',
  paddingInline: '8px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-stats-bg)',
  lineHeight: '20px',
  verticalAlign: 'middle',
};
const AI_CARD: CSSProperties = {width: '220px', height: '90px', flexShrink: 0, borderRadius: RADIUS_BOX, backgroundColor: 'var(--pa-place-stats-bg)'};
const AI_NUMBER: CSSProperties = {
  width: '15px',
  height: '15px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'color-mix(in srgb, var(--pa-place-accent) 15%, var(--pa-place-accent-soft))',
  flexShrink: 0,
};
const BULLET: CSSProperties = {...tone.text, width: '16px', flexShrink: 0};
const ASK_BOX: CSSProperties = {
  height: '54px',
  paddingInlineStart: '18px',
  paddingInlineEnd: '10px',
  borderRadius: 'var(--radius-full)',
  border: '1.5px solid transparent',
  background:
    'linear-gradient(var(--color-background-surface), var(--color-background-surface)) padding-box, linear-gradient(90deg, color-mix(in srgb, var(--pa-place-accent) 35%, var(--color-background-surface)), color-mix(in srgb, var(--pa-place-plus) 30%, var(--color-background-surface))) border-box',
  boxShadow: '0 0 14px color-mix(in srgb, var(--pa-place-accent) 18%, transparent)',
};
const ASK_BUTTON: CSSProperties = {width: '34px', height: '34px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--pa-place-text-weak)', flexShrink: 0};

/** AI 브리핑 구역입니다(리뷰 요약, 출처 카드, 질문 입력칸 모양). 출처 줄, 출처 카드, 질문 입력칸 모양은 누를 때 반응만 보입니다. */
export function AiBriefing({data}: {data: AiBriefingData}) {
  return (
    <PlaceSection
      title={
        <>
          <Icon icon={Sparkles} size="sm" style={{...tone.accent, display: 'inline-block', verticalAlign: '-2px', marginInlineEnd: '6px'}} />
          AI 브리핑
        </>
      }
      isFlush
      background={AI_BG}>
      <VStack gap={3}>
        <VStack gap={2} paddingInline={4}>
          <Text size="lg" style={tone.text}>
            {data.intro}
          </Text>
          {data.points.map((point) => (
            <HStack key={point.text} vAlign="start">
              <Text size="lg" style={BULLET}>
                ∘
              </Text>
              <Text size="lg" style={{...tone.text, ...FLEX_1}}>
                {point.text}
                <Text size="sm" style={{...AI_WHO, ...tone.sub}}>
                  {point.who}{' '}
                  <Text size="sm" style={tone.weak}>
                    {point.more}
                  </Text>
                </Text>
              </Text>
            </HStack>
          ))}
        </VStack>
        <HStack paddingInline={4}>
          <Pressable isRow gap={0.5} vAlign="center">
            <Text size="base" weight="medium" style={tone.text}>
              {data.sources}
            </Text>
            <Icon icon={ChevronRight} size="xsm" style={tone.text} />
          </Pressable>
        </HStack>
        <HScroll gap={4}>
          {data.cards.map((card, index) => (
            <Pressable key={card.name} gap={1.5} style={{...AI_CARD, padding: 'var(--spacing-4)'}}>
              <HStack gap={1} vAlign="center">
                <HStack hAlign="center" vAlign="center" style={AI_NUMBER}>
                  <Text size="3xs" weight="bold" style={tone.accent}>
                    {index + 1}
                  </Text>
                </HStack>
                <InitialAvatar name={card.name} size={16} />
                <Text size="base" style={tone.sub}>
                  {card.name}
                </Text>
                <Dot />
                <Text size="base" style={tone.weak}>
                  {card.date}
                </Text>
              </HStack>
              <Text size="base" style={tone.text} maxLines={2} hasTruncateTooltip={false}>
                <Text size="base" weight="bold" style={tone.text}>
                  ❝{' '}
                </Text>
                {card.quote}
              </Text>
            </Pressable>
          ))}
        </HScroll>
        <HStack gap={1} vAlign="center" paddingInline={4}>
          <Text size="sm" style={tone.weak}>
            AI 답변으로 정확하지 않은 정보가 포함될 수 있어요.
          </Text>
          <Icon icon={Info} size="xsm" style={tone.weak} />
        </HStack>
        <VStack paddingInline={4}>
          <Pressable isRow gap={2} vAlign="center" width="100%" style={ASK_BOX}>
            <Text size="lg" style={{...tone.weak, ...FLEX_1}}>
              플레이스 에이전트에게 물어보세요
            </Text>
            <HStack hAlign="center" vAlign="center" style={ASK_BUTTON}>
              <Icon icon={ArrowUp} size="md" style={WHITE} />
            </HStack>
          </Pressable>
        </VStack>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 클립 ----------

/** photo가 null이면 사람 얼굴이 보이는 사진이라 회색 칸을 둡니다. */
export type ClipItem = {photo: PlacePhotoData | null; caption: string; isVerified?: boolean};

const CLIP_CAPTION: CSSProperties = {padding: 'var(--spacing-2)', ...tone.sub};
const CLIP_POINT: CSSProperties = {height: '33px', paddingInline: '18px', borderRadius: 'var(--radius-full)', backgroundColor: MINT_BG};
const N_CIRCLE: CSSProperties = {width: '16px', height: '16px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--pa-place-green)'};
const VERIFIED: CSSProperties = {position: 'absolute', insetInlineEnd: 'var(--spacing-2)', insetBlockEnd: 'var(--spacing-1-5)', pointerEvents: 'none', ...WHITE};

/**
 * 클립 구역입니다(세로로 긴 영상 사진 줄과 '클립 올리고 포인트 바로 적립').
 * 사진을 누르면 이 줄의 사진을 옆으로 넘겨 봅니다(회색 칸은 빠집니다). 포인트 버튼은 반응만 보입니다.
 */
export function ClipSection({items}: {items: ClipItem[]}) {
  const clipPhotos = items.flatMap((item) => (item.photo ? [item.photo] : []));
  return (
    <PlaceSection title="클립" isFlush>
      <VStack gap={4}>
        <HScroll gap={1.5}>
          {items.map((item) =>
            item.photo ? (
              <VStack key={item.caption} style={{position: 'relative', flexShrink: 0}}>
                <PlacePhoto
                  photo={item.photo}
                  width={131}
                  height={217}
                  caption={item.caption}
                  gallery={clipPhotos}
                  galleryIndex={clipPhotos.indexOf(item.photo)}
                />
                {item.isVerified && <Icon icon={BadgeCheck} size="sm" style={VERIFIED} />}
              </VStack>
            ) : (
              <GrayBox key={item.caption} width={131} height={217}>
                <Text size="xsm" weight="medium" style={CLIP_CAPTION}>
                  {item.caption}
                </Text>
              </GrayBox>
            ),
          )}
        </HScroll>
        <CenterLine>
          <Pressable isRow gap={1} vAlign="center" style={CLIP_POINT}>
            <Text size="base" style={tone.text}>
              클립 올리고
            </Text>
            <HStack hAlign="center" vAlign="center" style={{...N_CIRCLE, marginInlineStart: '4px'}}>
              <Text size="3xs" weight="bold" style={WHITE}>
                N
              </Text>
            </HStack>
            <Text size="base" weight="bold" style={tone.green}>
              포인트 바로 적립
            </Text>
            <Icon icon={ChevronRight} size="xsm" style={tone.green} />
          </Pressable>
        </CenterLine>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 방문자 사진·영상 ----------

const GRID: CSSProperties = {borderRadius: RADIUS_BOX, overflow: 'hidden'};
const GRID_CELL: CSSProperties = {flex: '1 1 0', minWidth: 0, aspectRatio: '1 / 1'};

/** 방문자 사진·영상 구역입니다(3칸 × 3줄, 바깥 모서리만 둥급니다). 사진을 누르면 9장을 차례로 넘겨 봅니다. */
export function VisitorMedia({items}: {items: {photo: PlacePhotoData; isVideo?: boolean}[]}) {
  const gallery = items.slice(0, 9).map((item) => item.photo);
  const rows = [0, 3, 6].map((start) => items.slice(start, start + 3).map((item, offset) => ({...item, index: start + offset})));
  return (
    <PlaceSection title="방문자 사진·영상" hasChevron>
      <VStack gap={1} style={GRID}>
        {rows.map((row, rowIndex) => (
          <HStack key={rowIndex} gap={1}>
            {row.map((item) => (
              <VStack key={item.photo.src} style={GRID_CELL}>
                <PlacePhoto photo={item.photo} width="100%" height="100%" radius="0" isVideo={item.isVideo} gallery={gallery} galleryIndex={item.index} />
              </VStack>
            ))}
          </HStack>
        ))}
      </VStack>
    </PlaceSection>
  );
}

// ---------- 리뷰 쓰기 안내 ----------

const WRITE_BUTTON: CSSProperties = {height: '35px', borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--pa-place-accent-soft)'};

/** '○○ 다녀오셨나요? 클립과 리뷰로 경험을 남겨보세요!'와 리뷰 쓰기 버튼입니다. 리뷰 쓰기는 반응만 보이고, 안내 그림은 누르지 않습니다. */
export function ReviewPrompt({name, illustration}: {name: string; illustration: PlacePhotoData}) {
  return (
    <PlaceSection>
      <VStack gap={1}>
        <HStack vAlign="center" hAlign="between">
          <Text size="lg" weight="bold" style={{...tone.text, lineHeight: '24px'}}>
            <Text size="lg" weight="bold" style={tone.accent}>
              {name}
            </Text>{' '}
            다녀오셨나요?
            <br />
            클립과 리뷰로 경험을 남겨보세요!
          </Text>
          <PlacePhoto photo={illustration} width={105} height={65} radius="0" isStatic />
        </HStack>
        <Pressable isRow gap={1.5} hAlign="center" vAlign="center" width="100%" style={WRITE_BUTTON}>
          <Icon icon={Pencil} size="sm" style={tone.accent} />
          <Text size="base" weight="bold" style={tone.accent}>
            리뷰 쓰기
          </Text>
        </Pressable>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 방문자 리뷰 ----------

export type Keyword = {emoji: string; label: string; count: number};
export type VisitorReview = {
  name: string;
  meta: string;
  text: string;
  photo: PlacePhotoData;
  photoCount: number;
  keyword: {emoji: string; label: string};
  more: string;
  reply?: {name: string; date: string; text: string};
};

const KEYWORD_ROW: CSSProperties = {position: 'relative', height: '41px', borderRadius: '6px', overflow: 'hidden', backgroundColor: 'var(--pa-place-box)'};
const KEYWORD_FILL: CSSProperties = {position: 'absolute', insetBlock: 0, insetInlineStart: 0, borderRadius: '6px', backgroundColor: 'var(--pa-place-bar)'};
const KEYWORD_CONTENT: CSSProperties = {position: 'relative', height: '100%'};
/** 순위가 낮을수록 막대 색이 옅어집니다(캡처 색을 따랐습니다). */
const KEYWORD_OPACITY = [1, 0.55, 0.3, 0.18, 0.12];
const REVIEW_LINES: CSSProperties = {...tone.text, lineHeight: '23px'};
const REVIEW_CHIP: CSSProperties = {height: '23px', paddingInline: '7px', borderRadius: '6px', backgroundColor: 'var(--pa-place-box)'};
const REPLY_BOX: CSSProperties = {position: 'relative', borderRadius: RADIUS_BOX, backgroundColor: 'var(--pa-place-box)'};
const REPLY_NOTCH: CSSProperties = {
  position: 'absolute',
  insetBlockStart: '-5px',
  insetInlineStart: '20px',
  width: '10px',
  height: '10px',
  transform: 'rotate(45deg)',
  backgroundColor: 'var(--pa-place-box)',
};

/**
 * 방문자 리뷰 하나입니다. 리뷰 글과 키워드 칩은 누를 때 반응만 보입니다.
 * 글은 캡처에서 이미 잘린 글(…)이라 펼쳐도 더 보여 줄 내용이 없습니다. 사진은 누르면 크게 봅니다.
 */
function ReviewItem({review, isLast}: {review: VisitorReview; isLast: boolean}) {
  return (
    <VStack gap={3} paddingInline={4} paddingBlockStart={6} paddingBlockEnd={isLast ? 0 : 6}>
      <HStack gap={2} vAlign="center">
        <InitialAvatar name={review.name} />
        <Text size="lg" weight="bold" style={tone.text}>
          {review.name}
        </Text>
        <Text style={{...SUPPORTING, ...tone.weak}}>{review.meta}</Text>
      </HStack>
      <HStack gap={4} vAlign="start">
        <VStack gap={2} style={FLEX_1}>
          <Pressable width="100%">
            <Text size="base" style={REVIEW_LINES} maxLines={3} hasTruncateTooltip={false}>
              {review.text}
            </Text>
          </Pressable>
          <HStack gap={1}>
            <Pressable isRow gap={1} vAlign="center" style={REVIEW_CHIP}>
              <Text size="sm">{review.keyword.emoji}</Text>
              <Text style={{...SUPPORTING, ...tone.sub}}>{review.keyword.label}</Text>
            </Pressable>
            <Pressable isRow vAlign="center" style={REVIEW_CHIP}>
              <Text style={{...SUPPORTING, ...tone.sub}}>{review.more}</Text>
            </Pressable>
          </HStack>
        </VStack>
        <PlacePhoto photo={review.photo} width={82} height={82} count={review.photoCount} />
      </HStack>
      {review.reply && (
        <VStack gap={1.5} padding={4} style={{...REPLY_BOX, marginBlockStart: '6px'}}>
          <VStack style={REPLY_NOTCH} aria-hidden />
          <HStack gap={2} vAlign="center">
            <Text size="base" weight="bold" style={tone.text}>
              {review.reply.name}
            </Text>
            <Text size="sm" style={tone.weak}>
              |
            </Text>
            <Text style={SUB_13}>{review.reply.date}</Text>
          </HStack>
          <Text size="base" style={REVIEW_LINES} maxLines={3} hasTruncateTooltip={false}>
            {review.reply.text}
          </Text>
        </VStack>
      )}
    </VStack>
  );
}

/** 방문자 리뷰 구역입니다(키워드 막대 5개와 리뷰 목록). */
export function VisitorReviews({total, keywords, reviews}: {total: string; keywords: Keyword[]; reviews: VisitorReview[]}) {
  const max = Math.max(...keywords.map((keyword) => keyword.count));
  return (
    <PlaceSection title="방문자 리뷰" count={total} hasChevron isFlush>
      <VStack>
        <VStack paddingInline={4} style={{rowGap: '3px'}}>
          {keywords.map((keyword, index) => (
            <VStack key={keyword.label} style={{...KEYWORD_ROW, opacity: index === 4 ? 0.45 : 1}}>
              <VStack style={{...KEYWORD_FILL, width: `${(keyword.count / max) * 83}%`, opacity: KEYWORD_OPACITY[index]}} />
              <HStack gap={2} vAlign="center" paddingInline={3} style={KEYWORD_CONTENT}>
                <Text size="lg" style={{width: '20px', textAlign: 'center'}}>
                  {keyword.emoji}
                </Text>
                <Text size="lg" weight="medium" style={{...tone.text, ...FLEX_1}}>
                  &quot;{keyword.label}&quot;
                </Text>
                <Text size="base" weight="bold" style={{color: TEAL}}>
                  {keyword.count}
                </Text>
              </HStack>
            </VStack>
          ))}
        </VStack>
        {reviews.map((review, index) => (
          <VStack key={review.name}>
            {index > 0 && <Line />}
            <ReviewItem review={review} isLast={index === reviews.length - 1} />
          </VStack>
        ))}
      </VStack>
    </PlaceSection>
  );
}

// ---------- 테마리스트 (구구당) ----------

export type ThemeListData = {
  title: string;
  author: string;
  places: string;
  views: string;
  photos: {photo: PlacePhotoData; label: string}[];
  more: string;
  note: string;
};

const THEME_CARD: CSSProperties = {borderRadius: '16px', backgroundColor: 'color-mix(in srgb, var(--pa-place-red) 60%, var(--color-background-surface))'};
const THEME_NOTE: CSSProperties = {position: 'relative', borderRadius: RADIUS_BOX, backgroundColor: 'rgba(255, 255, 255, 0.3)'};
const THEME_NOTE_NOTCH: CSSProperties = {...REPLY_NOTCH, insetInlineStart: '48px', backgroundColor: 'rgba(255, 255, 255, 0.3)', clipPath: 'polygon(0 0, 100% 0, 0 100%)'};
const THEME_PHOTO: CSSProperties = {position: 'relative', aspectRatio: '1 / 1', borderRadius: RADIUS_BOX, overflow: 'hidden'};
const THEME_SELECTED: CSSProperties = {...THEME_PHOTO, border: '3px solid var(--color-on-dark, #fff)'};
const THEME_MORE: CSSProperties = {position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.35)', pointerEvents: 'none'};
const THEME_AVATAR: CSSProperties = {...AVATAR, width: '35px', height: '35px', border: '2px solid var(--color-on-dark, #fff)', backgroundColor: 'var(--pa-place-box)'};

/**
 * '이 장소가 포함된 테마리스트' 구역입니다(분홍 카드). 첫 사진이 이 가게이고 흰 테두리를 둡니다.
 * 사진을 누르면 세 장을 옆으로 넘겨 봅니다. 리스트 제목 줄과 도움말(?)은 누를 때 반응만 보입니다.
 */
export function ThemeListSection({count, data}: {count: string; data: ThemeListData}) {
  const themePhotos = data.photos.map((item) => item.photo);
  return (
    <PlaceSection
      title="이 장소가 포함된 테마리스트"
      count={count}
      trailing={
        <Pressable label="테마리스트 도움말">
          <Icon icon={CircleHelp} size="md" style={tone.link} />
        </Pressable>
      }>
      <VStack gap={4} padding={4} style={THEME_CARD}>
        <Pressable isRow gap={2} vAlign="center" width="100%">
          <HStack hAlign="center" vAlign="center" style={THEME_AVATAR} aria-hidden>
            <Text size="sm" weight="bold" style={tone.sub}>
              {data.author.slice(0, 1)}
            </Text>
          </HStack>
          <VStack>
            <Text size="lg" weight="bold" style={WHITE}>
              {data.title}
            </Text>
            <HStack vAlign="center">
              <Text size="sm" weight="bold" style={WHITE}>
                {data.author}
              </Text>
              <Text size="sm" style={{...WHITE, marginInline: '4px', opacity: 0.7}}>
                ·
              </Text>
              <Text size="sm" style={WHITE}>
                {data.places}
              </Text>
              <Text size="sm" style={{...WHITE, marginInline: '4px', opacity: 0.7}}>
                ·
              </Text>
              <Icon icon={Eye} size="xsm" style={{...WHITE, marginInlineEnd: '2px'}} />
              <Text size="sm" style={WHITE}>
                {data.views}
              </Text>
            </HStack>
          </VStack>
        </Pressable>
        <HStack gap={2}>
          {data.photos.map((item, index) => (
            <VStack key={item.label} gap={1.5} hAlign="center" style={FLEX_1}>
              <VStack style={{...(index === 0 ? THEME_SELECTED : THEME_PHOTO), width: '100%'}}>
                <PlacePhoto photo={item.photo} width="100%" height="100%" radius="0" gallery={themePhotos} galleryIndex={index} />
                {index === data.photos.length - 1 && (
                  <HStack hAlign="center" vAlign="center" style={THEME_MORE}>
                    <Text size="lg" weight="bold" style={WHITE}>
                      {data.more}
                    </Text>
                  </HStack>
                )}
              </VStack>
              <HStack gap={0.5} vAlign="center" style={{maxWidth: '100%'}}>
                <Icon icon={MapPin} size="xsm" style={{...WHITE, flexShrink: 0}} />
                <Text size="base" weight={index === 0 ? 'bold' : 'normal'} style={WHITE} maxLines={1} hasTruncateTooltip={false}>
                  {item.label}
                </Text>
              </HStack>
            </VStack>
          ))}
        </HStack>
        <VStack paddingInline={4} paddingBlock={3} style={THEME_NOTE}>
          <VStack style={THEME_NOTE_NOTCH} aria-hidden />
          <Text size="base" style={{...WHITE, lineHeight: '23px'}} maxLines={2} hasTruncateTooltip={false}>
            {data.note}
          </Text>
        </VStack>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 블로그 리뷰 ----------

export type BlogReview = {name: string; blog?: string; title: string; text: string; photo: PlacePhotoData; photoCount: number; date: string};

/** 블로그 리뷰 구역입니다. 글 하나가 통째로 누르는 줄이고(반응만), 그 안의 작은 사진은 따로 누르지 않습니다. */
export function BlogReviews({total, items, hasBand = true}: {total: string; items: BlogReview[]; hasBand?: boolean}) {
  return (
    <PlaceSection title="블로그 리뷰" count={total} hasChevron hasBand={hasBand}>
      <VStack>
        {items.map((item, index) => (
          <VStack key={item.title}>
            {index > 0 && <Line />}
            <VStack paddingBlockStart={index === 0 ? 0 : 5} paddingBlockEnd={index === items.length - 1 ? 0 : 5}>
              <Pressable gap={3} width="100%">
                <HStack gap={2} vAlign="center">
                  <InitialAvatar name={item.name} />
                  <Text size="lg" weight="medium" style={tone.text}>
                    {item.name}
                  </Text>
                  {item.blog && (
                    <Text style={SUB_13} maxLines={1} hasTruncateTooltip={false}>
                      {item.blog}
                    </Text>
                  )}
                </HStack>
                <HStack gap={4} vAlign="start">
                  <VStack gap={2} style={FLEX_1}>
                    <Text size="lg" weight="bold" style={{...tone.text, lineHeight: '24px'}} maxLines={2} hasTruncateTooltip={false}>
                      {item.title}
                    </Text>
                    <Text size="base" style={{...tone.sub, lineHeight: '23px'}} maxLines={2} hasTruncateTooltip={false}>
                      {item.text}
                    </Text>
                  </VStack>
                  <PlacePhoto photo={item.photo} width={82} height={82} count={item.photoCount} isStatic />
                </HStack>
                <Text style={SUB_13}>{item.date}</Text>
              </Pressable>
            </VStack>
          </VStack>
        ))}
      </VStack>
    </PlaceSection>
  );
}

// ---------- 지도 ----------

export type MapData = {name: string; position: LatLng; address: string; subway: SubwayData; directions: string; hasMore?: boolean};

const MAP_WRAP: CSSProperties = {position: 'relative', borderRadius: 'var(--pa-place-radius)', overflow: 'hidden'};
const MAP_FALLBACK: CSSProperties = {height: 'var(--pa-map-height)', backgroundColor: 'var(--pa-place-box)'};
const MAP_EXPAND: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 'var(--spacing-3)',
  insetInlineEnd: 'var(--spacing-3)',
  width: '32px',
  height: '32px',
  borderRadius: 'var(--pa-place-radius)',
  backgroundColor: 'var(--color-background-surface)',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.15)',
};
const ROUTE_BAR: CSSProperties = {height: '39px', borderRadius: 'var(--pa-place-radius)', border: '1px solid var(--pa-place-line)', overflow: 'hidden'};
const ROUTE_DIVIDER: CSSProperties = {width: '1px', alignSelf: 'stretch', backgroundColor: 'var(--pa-place-line)'};

/**
 * 지도 구역입니다(네이버 지도, 주소, 길 안내, 대중교통·자동차·도보 버튼).
 * '복사'는 주소를 복사합니다. 지도 크게 보기, 지번, 길 찾기 버튼은 누를 때 반응만 보입니다.
 * 정보 줄의 '지도'가 이 구역으로 넘어올 수 있도록 data-home-map 표시를 붙입니다.
 */
export function MapSection({data}: {data: MapData}) {
  const routes: {label: string; icon: LucideIcon}[] = [
    {label: '대중교통', icon: Bus},
    {label: '자동차', icon: Car},
    {label: '도보', icon: PersonStanding},
  ];
  return (
    <VStack data-home-map="">
      <PlaceSection title="지도">
        <VStack gap={4}>
          <VStack style={MAP_WRAP}>
            <NaverMapView
              label={`${data.name} 위치 지도`}
              markers={[{key: 'place', position: data.position, label: data.name, isCenter: true, hasDot: true}]}
              fallback={<VStack style={MAP_FALLBACK} />}
            />
            <Pressable isRow label="지도 크게 보기" hAlign="center" vAlign="center" style={MAP_EXPAND}>
              <Icon icon={Maximize2} size="sm" style={tone.text} />
            </Pressable>
          </VStack>
          <VStack gap={3}>
            <InfoRow icon={MapPin}>
              <Text size="base" style={tone.text}>
                {data.address} <InlineLink>지번</InlineLink>
                <Text size="base" style={{...tone.weak, marginInline: '4px'}}>
                  ·
                </Text>
                <CopyLink text={data.address} what="주소" isInline />
              </Text>
              <SubwayRow subway={data.subway} />
            </InfoRow>
            <InfoRow icon={CornerUpRight}>
              <Text size="base" style={{...tone.text, lineHeight: '22px'}}>
                {data.directions}
                {data.hasMore && <Icon icon={ChevronDown} size="xsm" style={{...tone.sub, marginInlineStart: '6px', verticalAlign: '-1px'}} />}
              </Text>
            </InfoRow>
          </VStack>
          <HStack vAlign="center" style={ROUTE_BAR}>
            {routes.map((route, index) => (
              <HStack key={route.label} vAlign="center" style={FLEX_1}>
                {index > 0 && <VStack style={ROUTE_DIVIDER} />}
                <Pressable isRow gap={1.5} hAlign="center" vAlign="center" style={FLEX_1}>
                  <Icon icon={route.icon} size="sm" style={tone.text} />
                  <Text size="base" style={tone.text}>
                    {route.label}
                  </Text>
                </Pressable>
              </HStack>
            ))}
          </HStack>
        </VStack>
      </PlaceSection>
    </VStack>
  );
}

// ---------- 비슷한 맛집, 함께 가볼만한 카페 ----------

export type PlaceCard = {
  photo: PlacePhotoData;
  isPlacePlus?: boolean;
  name: string;
  /** 이름 아래 한 줄입니다. isHighlight이면 주황 굵은 글자입니다. */
  line?: {text: string; isHighlight?: boolean};
  category: string;
  status: string;
  reviews: string;
  distance: string;
};

const CARD_PHOTO: CSSProperties = {width: '100%', aspectRatio: '1 / 1'};
const AD_CHIP: CSSProperties = {alignSelf: 'flex-start', height: '17px', paddingInline: '4px', borderRadius: 'var(--radius-full)', border: '1px solid var(--pa-place-line)', marginBlockStart: '2px'};
const PAGER_BUTTON: CSSProperties = {width: '33px', height: '33px', borderRadius: 'var(--radius-full)', border: '1px solid var(--pa-place-line)'};
const CARD_LINE: CSSProperties = {lineHeight: '20px'};

/** 가게 카드 하나입니다. 카드 전체가 누르는 자리이고(다른 가게 화면은 없어 반응만), 사진은 따로 누르지 않습니다. */
function PlaceCardView({card}: {card: PlaceCard}) {
  return (
    <Pressable gap={2} style={FLEX_1}>
      <VStack style={CARD_PHOTO}>
        <PlacePhoto photo={card.photo} width="100%" height="100%" isPlacePlus={card.isPlacePlus} isStatic />
      </VStack>
      <VStack>
        <Text size="lg" style={{...tone.text, ...CARD_LINE}} maxLines={1} hasTruncateTooltip={false}>
          {card.name}
        </Text>
        {card.line && (
          <Text
            size="base"
            weight={card.line.isHighlight ? 'bold' : 'normal'}
            style={{...(card.line.isHighlight ? {color: ORANGE} : tone.text), ...CARD_LINE}}
            maxLines={1}
            hasTruncateTooltip={false}>
            {card.line.text}
          </Text>
        )}
        <HStack vAlign="center">
          <Text size="base" style={{...tone.weak, ...CARD_LINE}} maxLines={1} hasTruncateTooltip={false}>
            {card.category}
          </Text>
        </HStack>
        <HStack vAlign="center">
          <Text size="base" style={{...tone.text, ...CARD_LINE}}>
            {card.status}
          </Text>
          <Dot />
          <Text size="base" style={{...tone.weak, ...CARD_LINE}}>
            {card.reviews}
          </Text>
        </HStack>
        <Text size="base" style={{...tone.weak, ...CARD_LINE}}>
          {card.distance}
        </Text>
        <HStack gap={0.5} vAlign="center" style={AD_CHIP}>
          <Text size="xsm" style={tone.sub}>
            광고
          </Text>
          <Icon icon={Info} size="xsm" style={tone.sub} />
        </HStack>
      </VStack>
    </Pressable>
  );
}

/**
 * 사진 카드 2칸 격자와 '‹ 1 / 4 ›' 넘김 버튼입니다(비슷한 맛집, 함께 가볼만한 카페).
 * 다음 쪽 카드 데이터가 없어 '›'는 반응만 보이고, 첫 쪽이라 '‹'는 누를 수 없습니다.
 */
export function PlaceCardGrid({title, cards}: {title: string; cards: PlaceCard[]}) {
  const rows = [cards.slice(0, 2), cards.slice(2, 4)];
  return (
    <PlaceSection title={title}>
      <VStack gap={5}>
        <VStack gap={4}>
          {rows.map((row, index) => (
            <HStack key={index} gap={4} vAlign="start">
              {row.map((card) => (
                <PlaceCardView key={card.name} card={card} />
              ))}
            </HStack>
          ))}
        </VStack>
        <HStack gap={4} hAlign="center" vAlign="center">
          <Pressable isRow label="이전 쪽" isDisabled hAlign="center" vAlign="center" style={{...PAGER_BUTTON, cursor: 'default'}}>
            <Icon icon={ChevronLeft} size="sm" style={tone.weak} />
          </Pressable>
          <Text size="base" style={tone.text}>
            <Text size="base" weight="bold" style={tone.green}>
              1
            </Text>{' '}
            / 4
          </Text>
          <Pressable isRow label="다음 쪽" hAlign="center" vAlign="center" style={PAGER_BUTTON}>
            <Icon icon={ChevronRight} size="sm" style={tone.text} />
          </Pressable>
        </HStack>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 정보 수정 제안 ----------

/** '알고 계신 정보와 다른 정보가 있나요?' 띠입니다. '정보 수정 제안하기'는 반응만 보이고, 그림은 누르지 않습니다. */
export function EditSuggestion({illustration}: {illustration: PlacePhotoData}) {
  return (
    <VStack>
      <GapBand />
      <HStack vAlign="center" hAlign="between" style={{height: '92px', paddingInline: '32px 40px', backgroundColor: MINT_BG}}>
        <VStack gap={1.5}>
          <Text size="lg" style={{...tone.text, lineHeight: '21px'}}>
            알고 계신 정보와 다른 정보가 있나요?
            <br />
            사진으로 간단하게 제보해 주세요.
          </Text>
          <HStack>
            <Pressable isRow gap={0.5} vAlign="center">
              <Text size="base" style={tone.link}>
                정보 수정 제안하기
              </Text>
              <Icon icon={ChevronRight} size="xsm" style={tone.link} />
            </Pressable>
          </HStack>
        </VStack>
        <PlacePhoto photo={illustration} width={100} height={88} radius="0" isStatic />
      </HStack>
    </VStack>
  );
}

// ---------- 주변 ----------

export type AroundBadge = 'npay' | 'booking' | 'talk' | 'coupon';
export type AroundPlace = {
  name: string;
  badges: AroundBadge[];
  category: string;
  description?: string;
  status: string;
  reviews: string;
  isAccessible?: boolean;
  distance: string;
  photos: {photo: PlacePhotoData; caption: string; isPlacePlus?: boolean}[];
};

const SMALL_BADGE: CSSProperties = {height: '17px', paddingInline: '4px', borderRadius: '3px', backgroundColor: 'var(--pa-place-green-soft)', flexShrink: 0};
const NPAY_BADGE: CSSProperties = {...SMALL_BADGE, borderRadius: 'var(--radius-full)', backgroundColor: 'var(--pa-place-green)', paddingInline: '6px'};
const ACCESS_BADGE: CSSProperties = {width: '18px', height: '18px', borderRadius: '4px', backgroundColor: 'var(--pa-place-text-weak)'};
const PHOTO_STRIP: CSSProperties = {flexShrink: 0, borderRadius: 'var(--pa-place-radius)', overflow: 'hidden'};

function AroundBadgeView({kind}: {kind: AroundBadge}) {
  if (kind === 'npay') {
    return (
      <HStack vAlign="center" style={NPAY_BADGE}>
        <Text size="xsm" weight="bold" style={WHITE}>
          N pay+
        </Text>
      </HStack>
    );
  }
  const items: Record<Exclude<AroundBadge, 'npay'>, {label: string; icon: LucideIcon}> = {
    booking: {label: '예약', icon: CalendarDays},
    talk: {label: '톡톡', icon: MessageCircleMore},
    coupon: {label: '쿠폰', icon: TicketPercent},
  };
  const item = items[kind];
  return (
    <HStack gap={0.5} vAlign="center" style={SMALL_BADGE}>
      <Icon icon={item.icon} size="xsm" style={tone.green} />
      <Text size="xsm" weight="bold" style={tone.green}>
        {item.label}
      </Text>
    </HStack>
  );
}

/**
 * 주변 구역입니다(분류 칩과 가까운 가게 목록, 가게마다 사진 4장 줄).
 * 분류 칩은 하나씩 고를 수 있고(목록은 그대로), 가게 이름 줄은 반응만 보입니다. 사진은 그 가게의 4장을 넘겨 봅니다.
 */
export function AroundSection({places}: {places: AroundPlace[]}) {
  return (
    <PlaceSection title="주변" hasChevron isFlush>
      <VStack gap={4}>
        <ChipRow items={['맛집·카페', '놀거리', '취미생활', '명소', '아이와함께']} selected={0} />
        <VStack>
          {places.map((place, index) => (
            <VStack key={place.name}>
              {index > 0 && (
                <VStack paddingInline={4}>
                  <Line />
                </VStack>
              )}
              <VStack gap={3} paddingBlockStart={index === 0 ? 0 : 4} paddingBlockEnd={index === places.length - 1 ? 0 : 4}>
                <VStack paddingInline={4}>
                  <Pressable gap={1} width="100%">
                    <HStack gap={1.5} vAlign="center" wrap="wrap">
                      <Text size="lg" weight="medium" style={tone.link}>
                        {place.name}
                      </Text>
                      {place.badges.map((badge) => (
                        <AroundBadgeView key={badge} kind={badge} />
                      ))}
                      <Text size="base" style={tone.weak}>
                        {place.category}
                      </Text>
                    </HStack>
                    {place.description && (
                      <Text size="base" style={tone.text}>
                        {place.description}
                      </Text>
                    )}
                    <HStack vAlign="center">
                      <Text size="base" style={tone.text}>
                        {place.status}
                      </Text>
                      <Dot />
                      <Text size="base" style={tone.weak}>
                        {place.reviews}
                      </Text>
                      {place.isAccessible && (
                        <>
                          <Dot />
                          <HStack hAlign="center" vAlign="center" style={ACCESS_BADGE}>
                            <Icon icon={Accessibility} size="xsm" style={WHITE} label="휠체어 이용 가능" />
                          </HStack>
                        </>
                      )}
                      <Dot />
                      <Text size="base" style={tone.weak}>
                        {place.distance}
                      </Text>
                    </HStack>
                  </Pressable>
                </VStack>
                <HScroll>
                  <HStack gap={0.5} style={PHOTO_STRIP}>
                    {place.photos.map((item, photoIndex) => (
                      <PlacePhoto
                        key={item.photo.src}
                        photo={item.photo}
                        width={97}
                        height={129}
                        radius="0"
                        caption={item.caption}
                        isPlacePlus={item.isPlacePlus}
                        gallery={place.photos.map((each) => each.photo)}
                        galleryIndex={photoIndex}
                      />
                    ))}
                  </HStack>
                </HScroll>
              </VStack>
            </VStack>
          ))}
        </VStack>
      </VStack>
    </PlaceSection>
  );
}

// ---------- 관련 링크 ----------

/** 관련 링크 구역입니다(식신, 다이닝코드). 줄을 누르면 반응만 보이고(바깥 누리집은 열지 않습니다), 아이콘은 따로 누르지 않습니다. */
export function RelatedLinks({links}: {links: {icon: PlacePhotoData; label: string}[]}) {
  return (
    <PlaceSection title="관련 링크" count={String(links.length)}>
      <VStack>
        {links.map((link, index) => (
          <VStack key={link.label}>
            {index > 0 && <Line />}
            <Pressable isRow gap={4} vAlign="center" width="100%" style={{height: '50px'}}>
              <PlacePhoto photo={link.icon} width={24} height={24} radius="6px" isStatic />
              <Text size="lg" style={tone.link}>
                {link.label}
              </Text>
            </Pressable>
          </VStack>
        ))}
      </VStack>
    </PlaceSection>
  );
}
