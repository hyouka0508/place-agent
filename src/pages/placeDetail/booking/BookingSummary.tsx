/**
 * 예약 요약 상자입니다(BOOKING-SPEC B2·B4·B5, 2026-12-15 C5). 가게 이름, 일시, 인원과 상품, 요청 사항, 가게 사진(56px)입니다.
 * 대화 안 예약 카드(C2, src/cards)가 이 상자를 가져다 씁니다. 사진이 없으면 사진 칸 없이 글만 둡니다.
 *
 * 쓰는 법: `<BookingSummary place={room.finalPlace} booking={room.reservation} />`
 */
import type {CSSProperties, ReactNode} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {CalendarDays, MessageSquareText, UsersRound} from 'lucide-react';
import {placePhotos} from '../../../assets';
import {PLACES, type PlaceId} from '../../../shared/places';
import type {Booking} from '../../../shared/room';
import {photosOf, productIdOf} from '../generic/data';

const SUMMARY: CSSProperties = {borderRadius: '12px', backgroundColor: 'var(--color-background-muted)'};
const THUMB: CSSProperties = {width: '56px', height: '56px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0, display: 'block'};
const ROW_ICON: CSSProperties = {flexShrink: 0, color: 'var(--color-icon-secondary)'};
const FLEX_1: CSSProperties = {flex: '1 1 0', minWidth: 0};

function productOf(place: PlaceId, productId: string) {
  const products = PLACES[place]?.record.booking?.products ?? [];
  const index = products.findIndex((product, i) => productIdOf(product, i) === productId);
  return index === -1 ? undefined : products[index];
}

/** 가게 사진입니다. 장소 데이터 사진, 없으면 1판 사진을 씁니다. 둘 다 없으면 그리지 않습니다. */
function PlaceThumb({place}: {place: PlaceId}) {
  const record = PLACES[place]?.record;
  const legacyKey = record?.slug as keyof typeof placePhotos | undefined;
  const src = (record && photosOf(record, ['food', 'interior', 'exterior'])[0]?.src) ?? (legacyKey && legacyKey in placePhotos ? placePhotos[legacyKey] : undefined);
  if (!src) return null;
  return <img src={src} alt="" style={THUMB} />;
}

function SummaryRow({icon, children}: {icon: typeof CalendarDays; children: ReactNode}) {
  return (
    <HStack gap={1.5} vAlign="center">
      <Icon icon={icon} size="sm" style={ROW_ICON} />
      <Text type="supporting" color="primary" weight="medium">
        {children}
      </Text>
    </HStack>
  );
}

export function BookingSummary({place, booking}: {place: PlaceId; booking: Booking}) {
  const product = productOf(place, booking.productId);
  return (
    <HStack gap={3} vAlign="start" padding={4} style={SUMMARY}>
      <VStack gap={2} style={FLEX_1}>
        <Text size="base" weight="bold">
          {PLACES[place]?.name ?? '예약한 가게'}
        </Text>
        <VStack gap={1}>
          <SummaryRow icon={CalendarDays}>
            {booking.date} {booking.time}
          </SummaryRow>
          <SummaryRow icon={UsersRound}>{product ? `${booking.people}명 · ${product.title}` : `${booking.people}명`}</SummaryRow>
          {booking.request && <SummaryRow icon={MessageSquareText}>{booking.request}</SummaryRow>}
        </VStack>
      </VStack>
      <PlaceThumb place={place} />
    </HStack>
  );
}
