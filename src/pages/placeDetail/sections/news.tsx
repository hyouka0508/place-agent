/**
 * 소식, 쿠폰, 예약 탭이 함께 쓰는 부품입니다(네이버 플레이스 캡처를 옮겼습니다).
 * - 소식: 가게 계정 줄, 사진, '알림'·'EVENT' 같은 표시가 붙은 제목, 본문, 더보기, 기간 칩, 좋아요 수, 날짜
 * - 쿠폰: 쿠폰 탭의 쿠폰 카드, 예약 탭 위의 쿠폰 상자
 * - 예약: 검색칸, '방문예약' 제목, 예약 상품 카드(사진, 확정 방식, 별점, 날짜 칩)
 * 글과 사진은 탭 파일에 두고, 이 파일은 모양만 정합니다.
 *
 * 누를 때 반응과 동작(2026-12-07 인터랙션)입니다. 상태는 화면 안에서만 기억합니다.
 * - 소식: 좋아요(♡)를 누르면 빨간 하트가 되고 숫자가 1 늘어납니다. 사진은 같은 글의 사진을 크게 봅니다.
 *   본문 더보기와 가게 계정 줄은 더 보여 줄 내용이 데이터에 없어서 누를 때 반응만 보입니다.
 * - 쿠폰: 쿠폰 카드나 줄을 누르면 내려받기 표시가 체크로 바뀝니다. '예약 2' 칩은 누르면 골라집니다.
 * - 예약: 날짜 칩은 하나만 고릅니다(지난 날은 누를 수 없습니다). 검색칸과 상품 글은 누를 때 반응만 보입니다.
 */
import {Fragment, useState, type CSSProperties, type ReactNode} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ArrowDownToLine, CalendarDays, Check, ChevronDown, Heart, Percent, Star} from 'lucide-react';
import {Pressable} from '../../../components/Pressable';
import {DateRow, HScroll, Line, PlacePhoto} from '../parts';
import {tone} from '../tone';
import type {PlacePhotoData} from '../parts';

/* ---------- 소식 ---------- */

const NEWS_PHOTO_RADIUS = '12px';
const AVATAR_RING: CSSProperties = {
  width: '38px',
  height: '38px',
  flexShrink: 0,
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--color-background-surface)',
  boxShadow: '0 0 4px rgba(0, 0, 0, 0.12)',
};
const NOTICE_BADGE: CSSProperties = {
  height: '26px',
  paddingInline: 'var(--spacing-2)',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-green-soft)',
};
const GRAY_PHOTO: CSSProperties = {flexShrink: 0, backgroundColor: 'var(--pa-place-box)'};
const NEWS_BODY: CSSProperties = {...tone.text, lineHeight: '23px', whiteSpace: 'pre-line'};
const NEWS_MORE: CSSProperties = {...tone.sub, lineHeight: '23px'};
const PERIOD_CHIP: CSSProperties = {
  alignSelf: 'flex-start',
  height: '26px',
  paddingInline: 'var(--spacing-1-5)',
  borderRadius: 'var(--pa-place-radius-sm)',
  backgroundColor: 'var(--pa-place-box)',
};
const LIKED_ICON: CSSProperties = {...tone.red, fill: 'var(--pa-place-red)'};

/** 가게 계정입니다. 소식 글마다 맨 위에 나옵니다. */
export type NewsAccount = {name: string; avatar: PlacePhotoData};

/**
 * 소식 글에 붙은 사진 한 장입니다. 크기는 402px 화면 기준입니다.
 * photo가 없으면 같은 크기의 회색 칸을 그립니다(사람 얼굴이 보이는 사진).
 */
export type NewsImage = {photo?: PlacePhotoData; width: number; height: number};

/** 소식 글 하나입니다. body의 줄바꿈(\n)과 잘린 글(…)은 캡처 그대로 적습니다. */
export type NewsPostData = {
  /** 제목 앞 초록 글자 (알림, EVENT, 임시휴무) */
  label: string;
  title: string;
  body?: string;
  hasMore?: boolean;
  /** 기간 칩 글자 (예: 2026.09.24. ~ 2026.09.27.) */
  period?: string;
  /** 좋아요 수. 없으면 '좋아요'라고 씁니다. */
  likes?: number;
  date: string;
  images?: NewsImage[];
  /** 오른쪽 위 '공지' 표시 */
  isNotice?: boolean;
};

/** 소식 사진 한 장입니다. 누르면 같은 글의 사진 묶음(gallery)을 크게 봅니다. */
function NewsPhoto({image, gallery}: {image: NewsImage; gallery: PlacePhotoData[]}) {
  const {photo, width, height} = image;
  if (!photo) {
    return (
      <VStack
        role="img"
        aria-label="사람 얼굴이 보여서 빼 둔 사진"
        style={{...GRAY_PHOTO, width, height, borderRadius: NEWS_PHOTO_RADIUS}}
      />
    );
  }
  return (
    <PlacePhoto
      photo={photo}
      width={width}
      height={height}
      radius={NEWS_PHOTO_RADIUS}
      gallery={gallery}
      galleryIndex={gallery.indexOf(photo)}
    />
  );
}

/** 소식 글 하나를 그립니다. 좋아요를 누르면 켜지고, 다시 누르면 꺼집니다. */
export function NewsPost({account, post}: {account: NewsAccount; post: NewsPostData}) {
  const {label, title, body, hasMore = false, period, likes, date, images = [], isNotice = false} = post;
  const [isLiked, setIsLiked] = useState(false);
  /** 회색 칸(빼 둔 사진)을 뺀, 크게 볼 수 있는 사진들입니다. */
  const gallery = images.flatMap((image) => (image.photo ? [image.photo] : []));
  const likeCount = likes === undefined ? undefined : likes + (isLiked ? 1 : 0);
  const bodyText = (
    <>
      {body && (
        <Text size="base" display="block" style={NEWS_BODY}>
          {body}
        </Text>
      )}
      {hasMore && (
        <Text size="base" style={NEWS_MORE}>
          더보기
        </Text>
      )}
    </>
  );
  return (
    <VStack gap={2} paddingBlock={6}>
      <HStack paddingInline={4} vAlign="center" hAlign="between">
        <Pressable isRow gap={2} vAlign="center">
          <HStack hAlign="center" vAlign="center" style={AVATAR_RING}>
            <PlacePhoto photo={account.avatar} width={35} height={35} radius="var(--radius-full)" isStatic />
          </HStack>
          <Text size="lg" weight="medium" style={tone.text}>
            {account.name}
          </Text>
        </Pressable>
        {isNotice && (
          <HStack vAlign="center" style={NOTICE_BADGE}>
            <Text type="supporting" weight="bold" style={tone.greenStrong}>
              공지
            </Text>
          </HStack>
        )}
      </HStack>
      <VStack gap={3}>
        {images.length > 0 && (
          <HScroll gap={0.5}>
            {images.map((image, index) => (
              <NewsPhoto key={image.photo?.src ?? `gray-${index}`} image={image} gallery={gallery} />
            ))}
          </HScroll>
        )}
        <VStack gap={3} paddingInline={4}>
          <VStack gap={1.5}>
            <Text size="lg" weight="bold" style={tone.text}>
              <Text size="lg" weight="bold" style={tone.greenStrong}>
                {label}
              </Text>{' '}
              {title}
            </Text>
            {/* 본문은 캡처에서 잘린 데까지만 있어서, 더보기가 있는 글은 누를 때 반응만 보입니다. */}
            {hasMore ? <Pressable>{bodyText}</Pressable> : body && <VStack>{bodyText}</VStack>}
            {period && (
              <HStack vAlign="center" style={PERIOD_CHIP}>
                <Text type="supporting" color="primary" style={tone.text}>
                  기간 {period}
                </Text>
              </HStack>
            )}
          </VStack>
          <HStack vAlign="center" hAlign="between">
            <Pressable
              isRow
              gap={1}
              vAlign="center"
              isPressed={isLiked}
              label={likeCount === undefined ? '좋아요' : `좋아요 ${likeCount}명`}
              onClick={() => setIsLiked((on) => !on)}>
              <Icon icon={Heart} size="md" style={isLiked ? LIKED_ICON : tone.text} />
              <Text size="base" style={tone.text}>
                {likeCount === undefined ? '좋아요' : `${likeCount}명`}
              </Text>
            </Pressable>
            <Text type="supporting" style={tone.sub}>
              {date}
            </Text>
          </HStack>
        </VStack>
      </VStack>
    </VStack>
  );
}

/** 소식 글 목록입니다. 글 사이에 얇은 선을 둡니다. */
export function NewsList({account, posts}: {account: NewsAccount; posts: NewsPostData[]}) {
  return (
    <VStack paddingBlockEnd={2}>
      {posts.map((post, index) => (
        <Fragment key={`${post.date}-${post.title}`}>
          {index > 0 && <Line />}
          <NewsPost account={account} post={post} />
        </Fragment>
      ))}
    </VStack>
  );
}

/* ---------- 쿠폰 ---------- */

const FILTER_CHIP: CSSProperties = {
  alignSelf: 'flex-start',
  height: '34px',
  paddingInline: 'var(--spacing-3)',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--pa-place-line)',
};
const COUPON_CARD: CSSProperties = {
  minHeight: '58px',
  paddingInline: 'var(--spacing-3)',
  borderRadius: '12px',
  border: '1px solid var(--pa-place-line)',
};
const COUPON_THUMB_RADIUS = '6px';
const COUPON_ROW: CSSProperties = {
  minHeight: '44px',
  paddingInline: 'var(--spacing-2)',
  borderRadius: '10px',
  backgroundColor: 'var(--color-background-surface)',
  boxShadow: '0 0 3px rgba(0, 0, 0, 0.1)',
};
const COUPON_BOX: CSSProperties = {borderRadius: '12px', backgroundColor: 'var(--pa-place-stats-bg)'};
const COUPON_ICON: CSSProperties = {
  width: '15px',
  height: '12px',
  borderRadius: '2px',
  backgroundColor: 'var(--pa-place-green)',
};
const COUPON_ICON_MARK: CSSProperties = {width: '9px', height: '9px', color: '#fff', strokeWidth: 3};
const N_LOGO: CSSProperties = {...tone.greenStrong, fontWeight: 900};
const DOT: CSSProperties = tone.weak;
/** 고른 '예약 2' 칩입니다. 바탕은 팀 테마의 '골라진 칩 바탕'입니다. */
const FILTER_CHIP_ON: CSSProperties = {...FILTER_CHIP, backgroundColor: 'var(--pa-place-text-mid)', border: '1px solid var(--pa-place-text-mid)'};
const WHITE_TEXT: CSSProperties = {color: '#fff'};
const FILTER_COUNT_ON: CSSProperties = {color: 'var(--pa-place-line-strong)'};
const SHRINK_TEXT: CSSProperties = {flex: 1, minWidth: 0};

/** 쿠폰 하나입니다. note는 쿠폰 이름 위 작은 초록 글, tag는 예약 탭 쿠폰 상자에서 이름 앞 초록 글입니다. */
export type CouponData = {photo: PlacePhotoData; title: string; note?: string; tag?: string};

/** 쿠폰 탭 맨 위의 '예약 2' 칩 줄과 아래 구분선입니다. 칩을 누르면 골라지고, 다시 누르면 풀립니다. */
export function CouponFilter({label, count}: {label: string; count: number}) {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <VStack>
      <HStack paddingInline={4} paddingBlock={2}>
        <Pressable
          isRow
          gap={1.5}
          vAlign="center"
          isPressed={isSelected}
          onClick={() => setIsSelected((on) => !on)}
          style={isSelected ? FILTER_CHIP_ON : FILTER_CHIP}>
          <Text size="base" style={isSelected ? WHITE_TEXT : tone.text}>
            {label}
          </Text>
          <Text size="base" style={isSelected ? FILTER_COUNT_ON : tone.sub}>
            {count}
          </Text>
        </Pressable>
      </HStack>
      <Line />
    </VStack>
  );
}

/** 내려받기 표시입니다. 쿠폰을 받으면 체크로 바뀝니다. */
function DownloadMark({isDone}: {isDone: boolean}) {
  return <Icon icon={isDone ? Check : ArrowDownToLine} size="md" style={isDone ? tone.greenStrong : tone.text} />;
}

/** 쿠폰 탭의 쿠폰 카드입니다(작은 그림, N예약 · 쿠폰 이름, 내려받기 표시). 누르면 쿠폰을 받아 체크로 바뀝니다. */
export function CouponCard({coupon}: {coupon: CouponData}) {
  const [isDone, setIsDone] = useState(false);
  return (
    <Pressable
      isRow
      gap={2}
      vAlign="center"
      isPressed={isDone}
      label={isDone ? `${coupon.title}, 받은 쿠폰` : `${coupon.title} 받기`}
      onClick={() => setIsDone(true)}
      style={COUPON_CARD}>
      <PlacePhoto photo={coupon.photo} width={34} height={34} radius={COUPON_THUMB_RADIUS} isStatic />
      <VStack gap={0.5} style={SHRINK_TEXT}>
        {coupon.note && (
          <Text size="sm" style={tone.greenStrong}>
            {coupon.note}
          </Text>
        )}
        <Text size="base" style={tone.text}>
          <Text size="base" style={N_LOGO}>
            N
          </Text>
          <Text size="base" style={tone.greenStrong}>
            예약
          </Text>
          <Text size="base" style={DOT}>
            {' · '}
          </Text>
          {coupon.title}
        </Text>
      </VStack>
      <DownloadMark isDone={isDone} />
    </Pressable>
  );
}

/** 예약 탭 쿠폰 상자의 쿠폰 줄 하나입니다. 누르면 쿠폰을 받아 체크로 바뀝니다. */
function CouponRow({coupon}: {coupon: CouponData}) {
  const [isDone, setIsDone] = useState(false);
  return (
    <Pressable
      isRow
      gap={2}
      vAlign="center"
      isPressed={isDone}
      label={isDone ? `${coupon.title}, 받은 쿠폰` : `${coupon.title} 받기`}
      onClick={() => setIsDone(true)}
      style={COUPON_ROW}>
      <PlacePhoto photo={coupon.photo} width={27} height={27} radius="var(--radius-full)" isStatic />
      <Text size="base" style={{...tone.text, ...SHRINK_TEXT}}>
        {coupon.tag && (
          <Text size="base" weight="medium" style={tone.greenStrong}>
            {coupon.tag}{' '}
          </Text>
        )}
        {coupon.title}
      </Text>
      <DownloadMark isDone={isDone} />
    </Pressable>
  );
}

/** 예약 탭 위의 쿠폰 상자입니다('쿠폰 쿠폰이 N개 있어요!'와 쿠폰 줄). */
export function CouponBox({coupons}: {coupons: CouponData[]}) {
  return (
    <VStack gap={1.5} paddingInlineStart={4} paddingInlineEnd={4} paddingBlockStart={4} paddingBlockEnd={3} style={COUPON_BOX}>
      <HStack gap={3} vAlign="center">
        <HStack gap={1} vAlign="center">
          <HStack hAlign="center" vAlign="center" style={COUPON_ICON} aria-hidden>
            <Icon icon={Percent} size="xsm" style={COUPON_ICON_MARK} />
          </HStack>
          <Text size="base" weight="bold" style={tone.greenStrong}>
            쿠폰
          </Text>
        </HStack>
        <Text size="base" style={tone.text}>
          쿠폰이{' '}
          <Text size="base" weight="bold" style={tone.text}>
            {coupons.length}
          </Text>
          개 있어요!
        </Text>
      </HStack>
      <VStack gap={1.5} paddingInlineStart={4}>
        {coupons.map((coupon) => (
          <CouponRow key={coupon.title} coupon={coupon} />
        ))}
      </VStack>
    </VStack>
  );
}

/* ---------- 예약 ---------- */

const SEARCH_BOX: CSSProperties = {
  height: '38px',
  paddingInline: 'var(--spacing-4)',
  borderRadius: 'var(--pa-place-radius)',
  border: '1px solid var(--pa-place-text-sub)',
};
const BOOKING_BADGE: CSSProperties = {
  alignSelf: 'flex-start',
  height: '17px',
  paddingInline: 'var(--spacing-1-5)',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-accent-soft)',
};
const DATE_CHIP: CSSProperties = {
  flexShrink: 0,
  minWidth: 0,
  height: '38px',
  paddingInline: 'var(--spacing-2)',
  whiteSpace: 'nowrap',
  borderRadius: '10px',
  border: '1px solid var(--pa-place-text-weak)',
};
const DATE_CHIP_PAST: CSSProperties = {...DATE_CHIP, border: 'none', backgroundColor: 'var(--pa-place-box)'};
/** 고른 날짜 칩입니다. 바탕은 팀 테마의 '골라진 칩 바탕'입니다. */
const DATE_CHIP_ON: CSSProperties = {...DATE_CHIP, border: '1px solid var(--pa-place-text-mid)', backgroundColor: 'var(--pa-place-text-mid)'};
const STAR_ICON: CSSProperties = {...tone.star, fill: 'currentColor'};
const PHOTO_RADIUS = '10px';

/** '인원, 날짜, 시간으로 검색' 칸입니다. 열리는 검색 화면이 시안에 없어서 누를 때 반응만 보입니다. */
export function BookingSearch() {
  return (
    <HStack style={{paddingInline: 'var(--pa-page-inset)'}}>
      <Pressable isRow gap={1.5} vAlign="center" style={{...SEARCH_BOX, flex: 1}}>
        <Icon icon={CalendarDays} size="sm" style={tone.text} />
        <Text size="base" style={{...tone.text, ...SHRINK_TEXT}}>
          인원, 날짜, 시간으로 검색
        </Text>
        <Icon icon={ChevronDown} size="md" style={tone.sub} />
      </Pressable>
    </HStack>
  );
}

/** '방문예약 1'처럼 숫자가 붙은 제목입니다. */
export function BookingTitle({title, count}: {title: string; count: number}) {
  return (
    <HStack gap={1.5} style={{paddingInline: 'var(--pa-page-inset)'}} vAlign="center">
      <Text size="lg" weight="bold" style={tone.text}>
        {title}
      </Text>
      <Text size="lg" weight="bold" style={tone.sub}>
        {count}
      </Text>
    </HStack>
  );
}

/** 예약 상품 하나입니다. dates의 첫 칸은 지난 날(오늘)이라 흐리게 그립니다. */
export type BookingProductData = {
  /** 상품 사진입니다. 없으면 사진 칸을 그리지 않습니다(공통 상세 화면, 2026-12-15). */
  photo?: PlacePhotoData;
  photoHeight?: number;
  /** 확정 방식 (바로확정, 신청후확정) */
  badge: string;
  title: string;
  capacity: string;
  /** 별점입니다. 없으면 별과 점수를 그리지 않습니다(할머니의 부뚜막 강남역점 예약 상품). */
  rating?: string;
  /** 리뷰 수입니다. 없으면 리뷰 글을 그리지 않습니다. */
  reviews?: number;
  description: string;
  dates: string[];
  /** 고른 날짜 칩의 순서입니다. 없으면 아무것도 고르지 않은 채로 시작합니다. */
  selectedDate?: number;
};

function Dot() {
  return (
    <Text size="base" style={DOT}>
      ·
    </Text>
  );
}

/**
 * 예약 상품 카드입니다(사진, 확정 방식, 이름, 인원·별점·리뷰, 설명, 날짜 칩).
 * 사진은 누르면 크게 봅니다. 상품 글은 누를 때 반응만 보입니다. 날짜 칩은 누른 날이 골라지고, 다시 누르면 풀립니다.
 */
export function BookingProduct({product}: {product: BookingProductData}) {
  const {photo, photoHeight = 200, badge, title, capacity, rating, reviews, description, dates} = product;
  const [selectedDate, setSelectedDate] = useState<number | null>(product.selectedDate ?? null);
  return (
    <VStack gap={3}>
      <VStack style={{paddingInline: 'var(--pa-page-inset)'}} gap={3}>
        {photo && <PlacePhoto photo={photo} width="100%" height={photoHeight} radius={PHOTO_RADIUS} />}
        <Pressable gap={2}>
          <VStack gap={1}>
            <HStack vAlign="center" style={BOOKING_BADGE}>
              <Text size="xsm" weight="medium" style={tone.link}>
                {badge}
              </Text>
            </HStack>
            <Text size="lg" weight="bold" style={tone.text}>
              {title}
            </Text>
          </VStack>
          <VStack gap={0.5}>
            <HStack gap={1} vAlign="center">
              <Text size="base" style={tone.text}>
                {capacity}
              </Text>
              {rating && (
                <>
                  <Dot />
                  <HStack gap={0.5} vAlign="center">
                    <Icon icon={Star} size="sm" style={STAR_ICON} />
                    <Text size="base" style={tone.text}>
                      {rating}
                    </Text>
                  </HStack>
                </>
              )}
              {reviews !== undefined && (
                <>
                  <Dot />
                  <Text size="base" style={tone.text}>
                    리뷰 {reviews}
                  </Text>
                </>
              )}
            </HStack>
            {description && (
              <Text size="base" style={tone.text}>
                {description}
              </Text>
            )}
          </VStack>
        </Pressable>
      </VStack>
      <DateRow>
        {dates.map((date, index) => {
          if (index === 0) {
            return (
              <HStack key={date} hAlign="center" vAlign="center" style={DATE_CHIP_PAST}>
                <Text size="sm" style={tone.weak}>
                  {date}
                </Text>
              </HStack>
            );
          }
          const isSelected = index === selectedDate;
          return (
            <Pressable
              key={date}
              isRow
              hAlign="center"
              vAlign="center"
              isPressed={isSelected}
              onClick={() => setSelectedDate(isSelected ? null : index)}
              style={isSelected ? DATE_CHIP_ON : DATE_CHIP}>
              <Text size="sm" style={isSelected ? WHITE_TEXT : tone.text}>
                {date}
              </Text>
            </Pressable>
          );
        })}
      </DateRow>
    </VStack>
  );
}

/** 예약 상품 목록입니다. 상품 사이에 좌우 여백이 있는 얇은 선을 둡니다. */
export function BookingProductList({products}: {products: BookingProductData[]}) {
  return (
    <VStack gap={5}>
      {products.map((product, index) => (
        <Fragment key={product.title}>
          {index > 0 && (
            <VStack style={{paddingInline: 'var(--pa-page-inset)'}}>
              <Line />
            </VStack>
          )}
          <BookingProduct product={product} />
        </Fragment>
      ))}
    </VStack>
  );
}

/** 탭 내용 전체를 감싸는 틀입니다. 맨 아래 바닥 글자 위에 여백을 둡니다. */
export function TabBody({gap = 4, children}: {gap?: 0 | 4 | 5; children: ReactNode}) {
  return (
    <VStack gap={gap} paddingBlockStart={4} paddingBlockEnd={10}>
      {children}
    </VStack>
  );
}
