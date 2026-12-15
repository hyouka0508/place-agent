/**
 * 대화 안 예약 카드입니다(BOOKING-SPEC B2·B3·B4·B5, 2026-12-15 C5). 네이버 AI 예약처럼 대화 안에서 예약 신청까지 합니다.
 * 결제와 정산은 없습니다. 예약 상태는 방의 room.reservation(C1)이고, 버튼은 서버 동작을 보냅니다.
 *
 * - BookingConfirmCard(B2, card.kind 'bookingConfirm'): 예약 요약, 확인 안내(펼쳐보기), 개인정보 동의 글,
 *   '예약 변경'(openBookingPicker)과 '네, 동의합니다'(agreeBooking)
 * - BookingPickerCard(B3, 'bookingPicker'): 날짜·시간·인원·예약 상품·요청 사항을 고르고 '선택 완료'(submitBookingPicker)
 * - BookingStatusCard(B4·B5, 'bookingStatus'): 확정 대기 또는 예약 확정. 확정이면 '예약 내역 보기'(openReserved)
 *
 * 대화 화면(ChatScreen, C2)의 renderCard가 entry.id를 넘겨 그립니다. 예전 카드(뒤에 새 예약 카드가 온 카드)는
 * 흐리게 두고 누를 수 없습니다. 에이전트 말(카드 위 글)은 서버가 씁니다.
 */
import {useState, type CSSProperties, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CalendarDays, ChevronDown, ChevronUp, MessageSquareText, UsersRound} from 'lucide-react';
import {placePhotos} from '../../../assets';
import {StatusChip} from '../../../components/chips';
import {Pressable} from '../../../components/Pressable';
import {PLACES, type PlaceId} from '../../../shared/places';
import {isLatestCard, type Booking, type Person} from '../../../shared/room';
import {useChat} from '../../../state/room';
import {DEFAULT_TIME_SLOTS, bookingDates, photosOf, productIdOf, timeLabel} from '../generic/data';
import {PrivacySheet, type PrivacyKind} from './PrivacySheet';

const BOOKING_KINDS = new Set<string>(['bookingConfirm', 'bookingPicker', 'bookingStatus']);

/** 이 카드가 대화에서 가장 나중의 예약 카드인지입니다. 뒤에 새 예약 카드가 오면 예전 카드가 됩니다. */
function isLatestBookingCard(person: Person, entryId: number): boolean {
  for (let i = person.feed.length - 1; i >= 0; i -= 1) {
    const entry = person.feed[i];
    if (entry.from === 'agent' && entry.card && BOOKING_KINDS.has(entry.card.kind)) return entry.id === entryId;
  }
  return false;
}

function useBooking(entryId: number) {
  const {room, me, send, isSending} = useChat();
  const place = room.finalPlace;
  const reservation = room.reservation;
  const isLatest = isLatestBookingCard(room.people[me], entryId);
  return {room, me, send, isSending, place, reservation, isLatest};
}

/* ---------- 모양 ---------- */

const SUMMARY: CSSProperties = {borderRadius: '12px', backgroundColor: 'var(--color-background-muted)'};
const THUMB: CSSProperties = {width: '56px', height: '56px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0, display: 'block'};
const THUMB_EMPTY: CSSProperties = {width: '56px', height: '56px', borderRadius: '8px', flexShrink: 0, backgroundColor: 'var(--pa-color-photo-empty)'};
const NOTICE: CSSProperties = {borderRadius: '12px', border: '1px solid var(--color-border)'};
const ROW_ICON: CSSProperties = {flexShrink: 0, color: 'var(--color-text-secondary)'};
const LINK: CSSProperties = {
  appearance: 'none',
  margin: 0,
  padding: 0,
  border: 'none',
  backgroundColor: 'transparent',
  font: 'inherit',
  color: 'inherit',
  textDecorationLine: 'underline',
  textDecorationStyle: 'dotted',
  textUnderlineOffset: '3px',
  cursor: 'pointer',
};
const PAST: CSSProperties = {opacity: 0.5};
const FLEX_1: CSSProperties = {flex: '1 1 0', minWidth: 0};
const PRE_LINE: CSSProperties = {whiteSpace: 'pre-line'};

const CHIP_BASE: CSSProperties = {
  borderRadius: '8px',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-background-surface)',
  transition: 'background-color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)',
};
const CHIP_ON: CSSProperties = {...CHIP_BASE, border: '1px solid var(--color-accent)', backgroundColor: 'var(--color-accent-muted)'};
const CHIP_OFF: CSSProperties = {...CHIP_BASE, backgroundColor: 'var(--color-background-muted)', border: '1px solid transparent'};
const DATE_CHIP: CSSProperties = {width: '72px', height: '60px', flexShrink: 0};
const TIME_CHIP: CSSProperties = {height: '36px', paddingInline: 'var(--spacing-3)', flexShrink: 0};
const PEOPLE_CHIP: CSSProperties = {height: '36px', minWidth: '52px', paddingInline: 'var(--spacing-3)', flexShrink: 0};
const PRODUCT_ROW: CSSProperties = {minHeight: '44px', paddingInline: 'var(--spacing-3)', paddingBlock: 'var(--spacing-2)', width: '100%'};
const RADIO: CSSProperties = {width: '18px', height: '18px', borderRadius: '50%', flexShrink: 0, border: '1.5px solid var(--pa-color-radio-border)'};
const RADIO_ON: CSSProperties = {...RADIO, border: '5px solid var(--color-accent)'};
const SCROLL_ROW: CSSProperties = {overflowX: 'auto', scrollbarWidth: 'none', marginInline: 'calc(var(--spacing-4) * -1)', paddingInline: 'var(--spacing-4)'};
const ACCENT_TEXT: CSSProperties = {color: 'var(--color-accent)'};

function productsOf(place: PlaceId) {
  return PLACES[place]?.record.booking?.products ?? [];
}

function productOf(place: PlaceId, productId: string) {
  const products = productsOf(place);
  const index = products.findIndex((product, i) => productIdOf(product, i) === productId);
  return index === -1 ? undefined : products[index];
}

function rangeOf(product: {minPeople?: number; maxPeople?: number} | undefined): [number, number] {
  return [product?.minPeople ?? 1, product?.maxPeople ?? 6];
}

/** 가게 사진입니다. 장소 데이터 사진, 1판 사진, 회색 칸 순서로 씁니다. */
function PlaceThumb({place}: {place: PlaceId}) {
  const record = PLACES[place]?.record;
  const legacyKey = record?.slug as keyof typeof placePhotos | undefined;
  const src = (record && photosOf(record, ['food', 'interior', 'exterior'])[0]?.src) ?? (legacyKey && legacyKey in placePhotos ? placePhotos[legacyKey] : undefined);
  if (!src) return <VStack style={THUMB_EMPTY} aria-hidden />;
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

/** 예약 요약 상자입니다(B2·B4·B5). 가게 이름, 일시, 인원과 상품, 요청 사항, 가게 사진입니다. */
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

/* ---------- B2 예약 확인 ---------- */

/** '예약 시 확인해 주세요!' 상자입니다. 펼치면 상품 설명과 가게 안내를 보여 줍니다. */
function BookingNotice({place, booking}: {place: PlaceId; booking: Booking}) {
  const [isOpen, setIsOpen] = useState(false);
  const product = productOf(place, booking.productId);
  const notice = PLACES[place]?.record.booking?.notice;
  const extra = [product?.description, notice].filter(Boolean).join('\n\n');
  return (
    <VStack gap={2} padding={4} style={NOTICE}>
      <Text type="supporting" weight="bold" color="primary">
        예약 시 확인해 주세요!
      </Text>
      <Text type="supporting" color="secondary">
        {booking.confirmType === 'instant' ? '이 장소는 예약 즉시 확정돼요.' : '이 장소는 사장님 확인 후 예약이 확정돼요. 확정되면 네이버앱 알림으로 안내 드릴게요.'}
      </Text>
      {extra && isOpen && (
        <Text type="supporting" color="secondary" style={PRE_LINE}>
          {extra}
        </Text>
      )}
      {extra && (
        <HStack>
          <Pressable isRow gap={0.5} vAlign="center" label={isOpen ? '안내 접기' : '안내 펼쳐보기'} onClick={() => setIsOpen((open) => !open)}>
            <Text type="supporting" weight="medium" color="secondary">
              {isOpen ? '접기' : '펼쳐보기'}
            </Text>
            <Icon icon={isOpen ? ChevronUp : ChevronDown} size="xsm" color="secondary" />
          </Pressable>
        </HStack>
      )}
    </VStack>
  );
}

export function BookingConfirmCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending, place, reservation, isLatest} = useBooking(entryId);
  const person = room.people[me];
  const [sheet, setSheet] = useState<PrivacyKind | null>(null);
  if (!place || !reservation) return null;
  const isDraft = reservation.status === 'draft';
  const isActive = isLatest && isDraft;
  // 동의한 카드는 고른 버튼을 남기고, 예약 변경으로 지나간 카드는 흐리게 둡니다.
  const isAgreed = !isDraft && isLatestCard(person, entryId, 'bookingConfirm');
  return (
    <Card width="100%">
      <VStack gap={4} style={isActive || isAgreed ? undefined : PAST}>
        <BookingSummary place={place} booking={reservation} />
        <BookingNotice place={place} booking={reservation} />
        <Text type="supporting" color="secondary">
          예약에 필요한 정보가 업체에 전달됩니다. 개인정보 제공에 동의해 주시면 예약을 신청할게요.{' '}
          <button type="button" style={LINK} onClick={() => setSheet('collect')}>
            개인정보 수집 및 이용 안내
          </button>
          {', '}
          <button type="button" style={LINK} onClick={() => setSheet('thirdParty')}>
            개인정보 제3자 제공 동의
          </button>
        </Text>
        <HStack gap={2}>
          <Button variant="outline" label="예약 변경" width="100%" isDisabled={!isActive || isSending} onClick={() => send({type: 'openBookingPicker'})} />
          <Button
            variant="primary"
            label={isAgreed ? '동의했어요' : '네, 동의합니다'}
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'agreeBooking'})}
          />
        </HStack>
      </VStack>
      <PrivacySheet kind={sheet} placeName={PLACES[place]?.name ?? ''} onClose={() => setSheet(null)} />
    </Card>
  );
}

/* ---------- B3 날짜·시간·인원 고르기 ---------- */

function Chip({isOn, isDisabled = false, label, onClick, style, children}: {isOn: boolean; isDisabled?: boolean; label: string; onClick: () => void; style: CSSProperties; children: ReactNode}) {
  return (
    <Pressable isRow hAlign="center" vAlign="center" label={label} isPressed={isOn} isDisabled={isDisabled} onClick={onClick} style={{...(isOn ? CHIP_ON : isDisabled ? CHIP_OFF : CHIP_BASE), ...style}}>
      {children}
    </Pressable>
  );
}

function PickerSection({title, aside, children}: {title: string; aside?: string; children: ReactNode}) {
  return (
    <VStack gap={2}>
      <HStack gap={2} vAlign="center">
        <Text size="base" weight="bold">
          {title}
        </Text>
        {aside && (
          <Text type="supporting" color="secondary">
            {aside}
          </Text>
        )}
      </HStack>
      {children}
    </VStack>
  );
}

export function BookingPickerCard({entryId}: {entryId: number}) {
  const {send, isSending, place, reservation, isLatest} = useBooking(entryId);
  const record = place ? PLACES[place]?.record : undefined;
  const products = place ? productsOf(place) : [];
  const [date, setDate] = useState(reservation?.date ?? '');
  const [time, setTime] = useState(reservation?.time ?? '');
  const [people, setPeople] = useState(reservation?.people ?? 0);
  const [productId, setProductId] = useState(reservation?.productId ?? '');
  const [request, setRequest] = useState(reservation?.request ?? '');
  if (!place || !reservation || !record) return null;
  const isActive = isLatest && reservation.status === 'draft';
  const product = productOf(place, productId);
  const [min, max] = rangeOf(product);
  const dates = bookingDates(2, 4);
  const slots = (record.booking?.timeSlots?.length ? record.booking.timeSlots : DEFAULT_TIME_SLOTS).map(timeLabel);
  const isFitting = people >= min && people <= max;
  const isReady = Boolean(date && time && people && product && isFitting);
  const pickProduct = (id: string) => {
    setProductId(id);
    const [low, high] = rangeOf(productOf(place, id));
    if (people < low || people > high) setPeople(Math.min(Math.max(people, low), high));
  };
  return (
    <Card width="100%">
      <VStack gap={5} style={isActive ? undefined : PAST}>
        <PickerSection title="날짜">
          <HStack gap={2} style={SCROLL_ROW}>
            {dates.map((item) => (
              <Chip key={item.label} isOn={date === item.label} isDisabled={!isActive} label={item.label} onClick={() => setDate(item.label)} style={DATE_CHIP}>
                <VStack hAlign="center" gap={0.5}>
                  <Text type="supporting" weight="bold" style={date === item.label ? ACCENT_TEXT : undefined}>
                    {item.month}월 {item.day}일
                  </Text>
                  <Text type="supporting" color={date === item.label ? undefined : 'secondary'} style={date === item.label ? ACCENT_TEXT : undefined}>
                    {item.weekday}요일
                  </Text>
                </VStack>
              </Chip>
            ))}
          </HStack>
        </PickerSection>
        <PickerSection title="시간">
          <HStack gap={2} wrap="wrap">
            {slots.map((slot) => (
              <Chip key={slot} isOn={time === slot} isDisabled={!isActive} label={slot} onClick={() => setTime(slot)} style={TIME_CHIP}>
                <Text type="supporting" weight="medium" style={time === slot ? ACCENT_TEXT : undefined}>
                  {slot}
                </Text>
              </Chip>
            ))}
          </HStack>
        </PickerSection>
        <PickerSection title="인원" aside={product ? `${min}~${max}명까지 선택 가능` : undefined}>
          <HStack gap={2} wrap="wrap">
            {[1, 2, 3, 4, 5, 6].map((count) => {
              const isOut = count < min || count > max;
              return (
                <Chip key={count} isOn={people === count} isDisabled={!isActive || isOut} label={`${count}명`} onClick={() => setPeople(count)} style={PEOPLE_CHIP}>
                  <Text type="supporting" weight="medium" color={isOut ? 'secondary' : undefined} style={people === count ? ACCENT_TEXT : undefined}>
                    {count}명
                  </Text>
                </Chip>
              );
            })}
          </HStack>
        </PickerSection>
        <PickerSection title="예약 상품">
          <VStack gap={2}>
            {products.map((item, index) => {
              const id = productIdOf(item, index);
              const [low, high] = rangeOf(item);
              const isOn = id === productId;
              return (
                <Chip key={id} isOn={isOn} isDisabled={!isActive} label={item.title} onClick={() => pickProduct(id)} style={PRODUCT_ROW}>
                  <HStack gap={2} vAlign="center" width="100%">
                    <VStack style={isOn ? RADIO_ON : RADIO} aria-hidden />
                    <Text type="supporting" weight="bold" style={{...FLEX_1, ...(isOn ? ACCENT_TEXT : undefined)}}>
                      {item.title}
                    </Text>
                    <Text type="supporting" color="secondary">
                      {low}~{high}명 예약 가능
                    </Text>
                  </HStack>
                </Chip>
              );
            })}
          </VStack>
        </PickerSection>
        <PickerSection title="요청 사항 (선택)">
          <TextInput
            label="요청 사항"
            isLabelHidden
            value={request}
            onChange={(next) => setRequest(next.slice(0, 200))}
            isReadOnly={!isActive}
            placeholder="가게에 전할 말을 적어 주세요"
            width="100%"
          />
        </PickerSection>
        <Button
          size="lg"
          variant="primary"
          label="선택 완료"
          width="100%"
          isDisabled={!isActive || !isReady || isSending}
          onClick={() => send({type: 'submitBookingPicker', date, time, people, productId, request})}
        />
      </VStack>
    </Card>
  );
}

/* ---------- B4·B5 진행 상태 ---------- */

export function BookingStatusCard({entryId}: {entryId: number}) {
  const {place, reservation, isLatest, room, me} = useBooking(entryId);
  const {openReserved} = useChat();
  if (!place || !reservation) return null;
  // 확정 대기 카드(B4) 뒤에 확정 카드(B5)가 오면 앞 카드는 '확정 대기'로 남깁니다.
  // 즉시 확정 가게는 진행 상태 카드가 하나라서 그 카드가 곧 확정 카드입니다.
  const isLatestStatus = isLatestCard(room.people[me], entryId, 'bookingStatus');
  const isConfirmed = isLatestStatus && reservation.status === 'confirmed';
  return (
    <Card width="100%">
      <VStack gap={4}>
        <HStack>
          <StatusChip label={isConfirmed ? '예약 확정' : '확정 대기'} kind={isConfirmed ? 'done' : 'waiting'} />
        </HStack>
        <BookingSummary place={place} booking={reservation} />
        {isConfirmed && isLatest && <Button variant="primary" label="예약 내역 보기" width="100%" onClick={openReserved} />}
      </VStack>
    </Card>
  );
}
