/**
 * 채팅 안의 예약 카드입니다(G10 B, 2026-12-16). 구성은 네이버 'AI 플레이스 에이전트' 예약을 따르고, 결제는 없습니다(결정 6 = B).
 *
 * - BookingConfirmCard: 요약 상자, '예약 전에 확인해 주세요', 동의, '예약 변경'과 '예약 신청하기' 순서입니다. 동의를 켜야 신청할 수 있습니다.
 *   동의 내용은 화살표를 누르면 따로 화면이 열립니다(pages/PrivacyScreen.tsx). 2026-12-16 사용자 요청입니다.
 * - BookingPickerCard: 날짜·시간·인원·예약 상품을 고르고 요청 사항을 적습니다. '이대로 바꾸기'를 누르면 새 확인 카드가 붙습니다.
 * - BookingStatusCard: 신청함 → 가게 확인 중 → 확정 단계와 예약 내용을 보여 줍니다. 확정되면 '예약 내역 보기'로 예약 내역 화면을 엽니다.
 *
 * 카드는 예약의 지금 값(room.reservation)을 그립니다. 새 카드가 붙으면 지난 카드의 버튼은 꺼집니다.
 */
import {useState} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CardButton} from '../components/ActionChip';
import {ButtonRow} from '../components/cards';
import {ChoiceChips} from '../components/chips';
import {Pressable} from '../components/Pressable';
import {AppIcon} from '../design';
import {Col, Mark, Row, SP, T} from '../design/parts';
import {MEETING} from '../shared/people';
import {PLACES, type PlaceId} from '../shared/places';
import {productIdOf} from '../shared/reducer';
import {members, nameOf, type Booking, type Room} from '../shared/room';
import {useChat} from '../state/room';
import DepartureReminder from './DepartureReminder';
import {useIsLatest} from './cardHelpers';
import {IconLine, NoticeBox, Thumb} from './pieces';

function productsOf(place: PlaceId) {
  return (PLACES[place].record.booking?.products ?? []).map((product, index) => ({...product, id: productIdOf(product, index)}));
}

function productTitle(place: PlaceId, productId: string): string {
  return productsOf(place).find((p) => p.id === productId)?.title ?? '일반 예약';
}

/** 예약 요약 상자입니다(예약 확인, 예약 상태, 예약 내역). 가게 이름, 일시, 인원과 상품, 요청 사항, 사진입니다. */
export function BookingSummary({place, booking}: {place: PlaceId; booking: Booking}) {
  return (
    <NoticeBox style={{padding: SP.gutter}}>
      <Row gap="component" align="flex-start">
        <Col gap="chips" style={{flex: 1}}>
          <T role="label" weight="bold" as="h3" isMultiline>{PLACES[place].name}</T>
          <Col gap="text">
            <IconLine icon="calendar" tone="primary">{`${booking.date} ${booking.time.replace(' ', '\u00a0')}`}</IconLine>
            <IconLine icon="people" tone="primary">{`${booking.people}명 · ${productTitle(place, booking.productId)}`}</IconLine>
            {booking.request && <IconLine icon="edit" tone="primary">{booking.request}</IconLine>}
          </Col>
        </Col>
        <Thumb place={place} size={56} />
      </Row>
    </NoticeBox>
  );
}

/** 함께 가는 친구 이름입니다. 예: 민지·서연 님 */
export function friendNames(room: Room, me: string): string {
  return `${members(room).filter((id) => id !== me).map((id) => nameOf(room, id)).join('·')} 님`;
}

/* ---------- 예약 확인과 동의 ---------- */

/** 가게가 적어 둔 예약 안내입니다(상품 설명, 예약 안내). 없으면 빈 목록입니다. */
function shopLines(place: PlaceId): string[] {
  const notice = PLACES[place].record.booking?.notice;
  return [...productsOf(place).map((p) => p.description).filter((text): text is string => Boolean(text)), ...(notice ? [notice] : [])];
}

export function BookingConfirmCard({entryId}: {entryId: number}) {
  const {room, me, host, send, isSending, openPrivacy, isConsented, setConsented} = useChat();
  const isLatest = useIsLatest(entryId, 'bookingConfirm');
  const place = room.finalPlace;
  const booking = room.reservation;
  if (!place || !booking) return null;
  const isDraft = booking.status === 'draft';
  const isActive = isLatest && isDraft && me === host;
  const isLocked = !isActive || isSending;

  return (
    <Card width="100%">
      <Col gap="gutter">
        <BookingSummary place={place} booking={booking} />
        <Card variant="noticeInfo" padding={4} width="100%">
          <Col gap="text">
            <Row gap="text">
              <AppIcon name="calendarDone" size="sm" tone="accent" />
              <T weight="bold">예약 전에 확인해 주세요</T>
            </Row>
            <T tone="secondary" isMultiline as="p">
              {booking.confirmType === 'instant' ? '신청하면 바로 확정돼요.' : '사장님이 확인한 뒤 예약이 확정돼요. 승인하면 다시 알려드릴게요.'}
            </T>
            {shopLines(place).map((line) => <T key={line} tone="secondary" isMultiline as="p">{line}</T>)}
          </Col>
        </Card>
        {me === host && (
          <>
            <Row gap="chips">
              <Pressable isRow isCheckbox isPressed={isConsented || !isDraft} isDisabled={isLocked} vAlign="center" onClick={() => setConsented(!isConsented)} style={{flex: 1, minWidth: 0, minHeight: 'var(--pa-touch-target)', gap: SP.component}}>
                <Mark isOn={isConsented || !isDraft} />
                <T weight="bold" isMultiline>(필수) 개인정보 제공에 동의해요</T>
              </Pressable>
              <Pressable isRow vAlign="center" hAlign="end" label="개인정보 제공 내용 보기" onClick={openPrivacy} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', flexShrink: 0}}>
                <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
              </Pressable>
            </Row>
            <ButtonRow>
              <CardButton variant="outline" label="예약 변경" width="100%" isDisabled={isLocked} onClick={() => send({type: 'openBookingPicker'})} />
              <CardButton variant="primary" label={isDraft ? '예약 신청하기' : '예약을 신청했어요'} width="100%" isDisabled={isLocked || !isConsented} onClick={() => send({type: 'agreeBooking'})} />
            </ButtonRow>
          </>
        )}
      </Col>
    </Card>
  );
}

/* ---------- 날짜·시간·인원 고르기 ---------- */

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const DEFAULT_SLOTS = ['17:00', '18:00', '19:00', '20:00', '21:00'];

/** 모임 날짜(12월 19일) 앞뒤로 날짜 칩을 만듭니다. 값은 예약 날짜와 같은 꼴('12월 19일(토)')입니다. */
function dateOptions(): {value: string; label: string}[] {
  const match = MEETING.date.match(/(\d+)월\s*(\d+)일/);
  const month = match ? Number(match[1]) : 12;
  const day = match ? Number(match[2]) : 19;
  const base = new Date(2026, month - 1, day);
  return Array.from({length: 7}, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i - 3);
    const w = WEEKDAYS[d.getDay()];
    const label = `${d.getDate()}일(${w})`;
    return {value: `${d.getMonth() + 1}월 ${label}`, label: d.getMonth() === base.getMonth() ? label : `${d.getMonth() + 1}월 ${label}`};
  });
}

/** '19:00' → '오후 7:00' (네이버 표기) */
function slotLabel(slot: string): string {
  if (/^(오전|오후)/.test(slot)) return slot;
  const [h, m = '00'] = slot.split(':');
  const hour = Number(h);
  const ampm = hour < 12 ? '오전' : '오후';
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${ampm} ${twelve}:${m.padStart(2, '0')}`;
}

function SectionTitle({title, hint}: {title: string; hint?: string}) {
  return (
    <Row gap="chips" style={{justifyContent: 'space-between'}}>
      <T role="label" weight="bold" as="h3">{title}</T>
      {hint && <T role="caption" tone="secondary">{hint}</T>}
    </Row>
  );
}

/** 한 명씩 빼고 더하는 단추입니다. */
function Stepper({value, min, max, isDisabled, onChange}: {value: number; min: number; max: number; isDisabled?: boolean; onChange: (value: number) => void}) {
  const button = (icon: 'minus' | 'plus', label: string, next: number) => {
    const isOff = isDisabled || next < min || next > max;
    return (
      <Pressable isRow hAlign="center" vAlign="center" label={label} isDisabled={isOff} onClick={() => onChange(next)}
        style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', borderRadius: 'var(--pa-radius-full)', border: 'var(--border-width) solid var(--color-border)', backgroundColor: 'var(--color-background-surface)', opacity: isOff ? 0.4 : undefined}}>
        <AppIcon name={icon} size="sm" />
      </Pressable>
    );
  };
  return (
    <Row gap="component" style={{flexShrink: 0}}>
      {button('minus', '한 명 빼기', value - 1)}
      <T role="subtitle" weight="bold" aria-live="polite" style={{minWidth: 40, textAlign: 'center', fontVariantNumeric: 'tabular-nums'}}>{`${value}명`}</T>
      {button('plus', '한 명 더하기', value + 1)}
    </Row>
  );
}

export function BookingPickerCard({entryId}: {entryId: number}) {
  const {room, me, host, send, isSending} = useChat();
  const isLatest = useIsLatest(entryId, 'bookingPicker');
  const place = room.finalPlace;
  const booking = room.reservation;
  const [date, setDate] = useState(booking?.date ?? MEETING.date);
  const [time, setTime] = useState(booking?.time ?? '오후 7:00');
  const [people, setPeople] = useState(booking?.people ?? MEETING.size);
  const [productId, setProductId] = useState(booking?.productId ?? '');
  const [request, setRequest] = useState(booking?.request ?? '');
  if (!place || !booking) return null;

  const isActive = isLatest && booking.status === 'draft' && me === host;
  const products = productsOf(place);
  const minPeople = products.length ? Math.min(...products.map((p) => p.minPeople ?? 1)) : 1;
  const maxPeople = products.length ? Math.max(...products.map((p) => p.maxPeople ?? 6)) : 6;
  const most = Math.min(maxPeople, 8);
  const fits = (p: (typeof products)[number], n: number) => (p.minPeople ?? 1) <= n && n <= (p.maxPeople ?? 99);
  const slots = (PLACES[place].record.booking?.timeSlots ?? DEFAULT_SLOTS).map(slotLabel);
  const chosen = products.find((p) => p.id === productId && fits(p, people));
  const choices = products.filter((p) => fits(p, people));
  const canSubmit = isActive && !isSending && Boolean(date && time && people && chosen);

  return (
    <Card width="100%">
      <VStack gap={5}>
        <T role="subtitle" weight="bold" as="h3">바꿀 내용을 골라 주세요</T>
        <VStack gap={2}>
          <SectionTitle title="날짜" />
          <ChoiceChips label="날짜" type="single" value={date} onChange={(v) => v && setDate(v)} options={dateOptions()} />
        </VStack>
        <VStack gap={2}>
          <SectionTitle title="시간" />
          <ChoiceChips label="시간" type="single" value={time} onChange={(v) => v && setTime(v)} options={slots.map((s) => ({value: s, label: s}))} />
        </VStack>
        <Row gap="component" style={{justifyContent: 'space-between'}}>
          <Col gap="tight" style={{flex: 1}}>
            <T role="label" weight="bold" as="h3">인원</T>
            <T role="caption" tone="secondary">{people >= most ? `${most}명까지 예약할 수 있어요` : `${minPeople}~${most}명`}</T>
          </Col>
          <Stepper value={people} min={minPeople} max={most} isDisabled={!isActive}
            onChange={(n) => {
              setPeople(n);
              const current = products.find((p) => p.id === productId);
              if (!current || !fits(current, n)) setProductId(products.find((p) => fits(p, n))?.id ?? '');
            }} />
        </Row>
        {choices.length > 1 && (
          <VStack gap={2}>
            <SectionTitle title="예약 상품" />
            <ChoiceChips label="예약 상품" type="single" value={chosen?.id ?? ''} onChange={(v) => v && setProductId(v)}
              options={choices.map((p) => ({value: p.id, label: p.title}))} />
          </VStack>
        )}
        <VStack gap={2}>
          <SectionTitle title="요청 사항" hint={`${request.length}/100`} />
          <TextInput
            label="요청 사항"
            isLabelHidden
            value={request}
            onChange={(next) => setRequest(next.slice(0, 100))}
            placeholder="가게에 전할 말을 적어 주세요"
            autoComplete="off"
            width="100%"
            isDisabled={!isActive}
          />
        </VStack>
        <CardButton
          variant="primary"
          label="이대로 바꾸기"
          width="100%"
          isDisabled={!canSubmit}
          onClick={() => chosen && send({type: 'submitBookingPicker', date, time, people, productId: chosen.id, request})}
        />
      </VStack>
    </Card>
  );
}

/* ---------- 예약 상태 ---------- */

/** 신청 → 가게 확인 → 확정 단계 막대입니다. 바로 확정되는 가게는 두 칸입니다. */
function Steps({names, at}: {names: string[]; at: number}) {
  return (
    <Row role="img" aria-label={`예약 단계: ${names[at]}`} gap="tight" align="flex-start">
      {names.map((name, index) => (
        <Col key={name} gap="text" style={{flex: 1}}>
          <HStack style={{height: 4, borderRadius: 'var(--pa-radius-full)', backgroundColor: index <= at ? 'var(--color-accent)' : 'var(--color-border)'}} />
          <T role="micro" weight={index === at ? 'bold' : 'normal'} tone={index === at ? 'primary' : 'secondary'}>{name}</T>
        </Col>
      ))}
    </Row>
  );
}

export function BookingStatusCard({entryId}: {entryId: number}) {
  const {room, openReserved} = useChat();
  const isLatest = useIsLatest(entryId, 'bookingStatus');
  const place = room.finalPlace;
  const booking = room.reservation;
  if (!place || !booking) return null;
  // 지난 상태 카드(확인 중)는 그때의 모양 그대로 둡니다. 마지막 카드만 지금 상태를 보입니다.
  const isConfirmed = booking.status === 'confirmed' && isLatest;
  const names = booking.confirmType === 'instant' ? ['신청함', '확정'] : ['신청함', '가게 확인 중', '확정'];
  return (
    <Card width="100%">
      <Col gap="block">
        <Col gap="component">
          <Steps names={names} at={isConfirmed ? names.length - 1 : Math.max(0, names.length - 2)} />
          <Col gap="tight">
            <T role="subtitle" weight="bold" as="h3">{isConfirmed ? '예약이 확정됐어요' : '가게가 확인하고 있어요'}</T>
            {!isConfirmed && <T tone="secondary" isMultiline as="p">사장님이 승인하면 다시 알려드릴게요.</T>}
          </Col>
        </Col>
        <BookingSummary place={place} booking={booking} />
        {isConfirmed && <DepartureReminder place={place} booking={booking} />}
        {isConfirmed && <CardButton variant="secondary" label="예약 내역 보기" onClick={openReserved} />}
      </Col>
    </Card>
  );
}
