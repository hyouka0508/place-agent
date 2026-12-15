/**
 * 채팅 안의 예약 카드입니다(BOOKING-SPEC §4, 네이버 'AI 플레이스 에이전트' 예약과 같은 구성).
 * 모양은 우리 카드, 구성과 문구는 네이버 것을 따릅니다. 결제는 없습니다(결정 6 = B).
 *
 * - BookingConfirmCard (B2): 요약 카드, '예약 전에 확인해 주세요' 안내, 개인정보 동의 글, '예약 변경' / '네, 동의합니다'.
 * - BookingPickerCard (B3): 날짜·시간·인원·예약 상품을 고르고 요청 사항을 적습니다. '선택 완료'를 누르면 새 B2가 붙습니다.
 * - BookingStatusCard (B4, B5): 확정 대기 / 예약 확정. 확정되면 '예약 내역 보기'로 예약 내역 화면(B6)을 엽니다.
 *
 * 카드는 예약의 지금 값(room.reservation)을 그립니다. 새 카드가 붙으면 지난 카드는 흐려지고 버튼이 꺼집니다.
 */
import {CardButton} from '../components/ActionChip';
import {useState, type CSSProperties, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Carousel} from '@astryxdesign/core/Carousel';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CalendarDays, ClipboardCheck, MessageSquareText, UsersRound} from 'lucide-react';
import {ButtonRow} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import PlaceSheet from '../components/PlaceSheet';
import {MEETING} from '../shared/people';
import {PLACES, type PlaceId} from '../shared/places';
import {productIdOf} from '../shared/reducer';
import type {Booking} from '../shared/room';
import {useChat} from '../state/room';
import DepartureReminder from './DepartureReminder';
import {placePhoto, useIsLatest} from './cardHelpers';

const DOTTED_LINK: CSSProperties = {
  textDecorationLine: 'underline',
  textDecorationStyle: 'dotted',
  textUnderlineOffset: '3px',
  cursor: 'pointer',
  background: 'none',
  border: 'none',
  padding: 0,
  textAlign: 'start',
  font: 'inherit',
  color: 'var(--color-text-primary)',
};

function productsOf(place: PlaceId) {
  return (PLACES[place].record.booking?.products ?? []).map((product, index) => ({...product, id: productIdOf(product, index)}));
}

function productTitle(place: PlaceId, productId: string): string {
  return productsOf(place).find((p) => p.id === productId)?.title ?? '일반 예약';
}

/** 요약 상자 모양입니다(C5 예약 요약과 같은 값: 회색 바탕, 모서리 12, 사진 56·모서리 8). */
const SUMMARY: CSSProperties = {borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'};
const THUMB: CSSProperties = {width: '56px', height: '56px', borderRadius: 'var(--pa-radius-button-sm)', objectFit: 'cover', flexShrink: 0, display: 'block'};
const FLEX_1: CSSProperties = {flex: 1, minWidth: 0};

function SummaryRow({icon, children}: {icon: typeof CalendarDays; children: ReactNode}) {
  return (
    <HStack gap={1.5} vAlign="center">
      <Icon icon={icon} size="sm" color="secondary" />
      <Text type="supporting" color="primary" weight="medium">
        {children}
      </Text>
    </HStack>
  );
}

/** B2·B4·B5가 함께 쓰는 예약 요약 상자입니다. 가게 이름, 일시, 인원과 상품, 요청 사항, 사진(있을 때만). */
function BookingSummary({place, booking, chip}: {place: PlaceId; booking: Booking; chip?: {label: string; kind: 'waiting' | 'done'}}) {
  const photo = placePhoto(place);
  return (
    <HStack gap={3} vAlign="start" padding={4} style={SUMMARY}>
      <VStack gap={2} style={FLEX_1}>
        <HStack gap={2} vAlign="center">
          <Text weight="bold" maxLines={1}>
            {PLACES[place].name}
          </Text>
          {chip && <StatusChip label={chip.label} kind={chip.kind} />}
        </HStack>
        <VStack gap={1}>
          <SummaryRow icon={CalendarDays}>
            {booking.date} {booking.time}
          </SummaryRow>
          <SummaryRow icon={UsersRound}>{`${booking.people}명 · ${productTitle(place, booking.productId)}`}</SummaryRow>
          {booking.request && <SummaryRow icon={MessageSquareText}>{booking.request}</SummaryRow>}
        </VStack>
      </VStack>
      {photo && <img src={photo} alt={`${PLACES[place].name} 사진`} style={THUMB} />}
    </HStack>
  );
}

/* ---------- B2 예약 확인·동의 ---------- */

const PRIVACY = {
  collect: {
    title: '개인정보 수집 및 이용 안내',
    rows: ['수집 항목: 예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항', '이용 목적: 예약 확인과 안내', '보관 기간: 예약 이용이 끝난 뒤 바로 파기'],
  },
  share: {
    title: '개인정보 제3자 제공 동의',
    rows: ['제공 항목: 예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항', '이용 목적: 예약 확인과 안내', '보관 기간: 예약 이용이 끝난 뒤 바로 파기'],
  },
} as const;

export function BookingConfirmCard({entryId}: {entryId: number}) {
  const {room, me, host, send, isSending} = useChat();
  const isLatest = useIsLatest(entryId, 'bookingConfirm');
  const [sheet, setSheet] = useState<keyof typeof PRIVACY | null>(null);
  const place = room.finalPlace;
  const booking = room.reservation;
  if (!place || !booking) return null;
  const isActive = isLatest && booking.status === 'draft' && me === host;
  const notice = PLACES[place].record.booking?.notice;
  const details = productsOf(place)
    .map((p) => p.description)
    .filter((text): text is string => Boolean(text));

  return (
    <Card width="100%">
      <VStack gap={4}>
        <BookingSummary place={place} booking={booking} />
        <Card variant="noticeInfo" padding={4} width="100%">
          <VStack gap={2}>
            <HStack gap={1.5} vAlign="center">
              <Icon icon={ClipboardCheck} size="sm" color="accent" />
              <Text size="sm" weight="bold">
                예약 전에 확인해 주세요
              </Text>
            </HStack>
            <Text size="sm" color="secondary">
              {booking.confirmType === 'instant'
                ? '이 장소는 예약 즉시 확정돼요.'
                : '이 장소는 사장님 확인 후 예약이 확정돼요. 확정되면 네이버앱 알림으로 안내 드릴게요.'}
            </Text>
            {(notice || details.length > 0) && (
              <Collapsible
                trigger={
                  <Text size="sm" weight="medium" style={{color: 'var(--color-text-accent)'}}>
                    펼쳐보기
                  </Text>
                }>
                <VStack gap={1} paddingBlockStart={1}>
                  {[...details, ...(notice ? [notice] : [])].map((line) => (
                    <Text key={line} size="sm" color="secondary">
                      {line}
                    </Text>
                  ))}
                </VStack>
              </Collapsible>
            )}
          </VStack>
        </Card>
        <VStack gap={2}>
          <Text size="sm">예약에 필요한 정보가 업체에 전달됩니다. 개인정보 제공에 동의해 주시면 예약을 신청할게요.</Text>
          {(Object.keys(PRIVACY) as (keyof typeof PRIVACY)[]).map((key) => (
            <button key={key} type="button" style={DOTTED_LINK} onClick={() => setSheet(key)}>
              <Text size="sm">{PRIVACY[key].title}</Text>
            </button>
          ))}
        </VStack>
        {me === host && (
          <ButtonRow>
            <CardButton variant="outline" label="예약 변경" width="100%" isDisabled={!isActive || isSending} onClick={() => send({type: 'openBookingPicker'})} />
            <CardButton variant="primary" label="네, 동의합니다" width="100%" isDisabled={!isActive || isSending} onClick={() => send({type: 'agreeBooking'})} />
          </ButtonRow>
        )}
      </VStack>
      <PlaceSheet
        isOpen={sheet !== null}
        onOpenChange={(open) => !open && setSheet(null)}
        title={sheet ? PRIVACY[sheet].title : ''}
        footer={<Button variant="primary" size="lg" label="확인" width="100%" onClick={() => setSheet(null)} />}>
        <VStack gap={2} paddingInline={4} paddingBlockEnd={2}>
          {sheet &&
            [...PRIVACY[sheet].rows, ...(sheet === 'share' ? [`제공받는 곳: ${PLACES[place].name}`] : [])].map((row) => (
              <Text key={row} size="sm" color="secondary">
                {row}
              </Text>
            ))}
        </VStack>
      </PlaceSheet>
    </Card>
  );
}

/* ---------- B3 날짜·시간·인원 고르기 ---------- */

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];
const DEFAULT_SLOTS = ['17:00', '18:00', '19:00', '20:00', '21:00'];

/** 모임 날짜(12월 19일) 앞뒤로 날짜 칩을 만듭니다. 값은 예약 날짜와 같은 꼴('12월 19일(토)')입니다. */
function dateOptions(): {value: string; day: string; weekday: string}[] {
  const match = MEETING.date.match(/(\d+)월\s*(\d+)일/);
  const month = match ? Number(match[1]) : 12;
  const day = match ? Number(match[2]) : 19;
  const base = new Date(2026, month - 1, day);
  return Array.from({length: 7}, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i - 3);
    const w = WEEKDAYS[d.getDay()];
    return {value: `${d.getMonth() + 1}월 ${d.getDate()}일(${w})`, day: `${d.getMonth() + 1}월 ${d.getDate()}일`, weekday: `${w}요일`};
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
    <HStack gap={2} vAlign="center">
      <Text size="sm" weight="bold">
        {title}
      </Text>
      {hint && (
        <Text size="xsm" color="secondary">
          {hint}
        </Text>
      )}
    </HStack>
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
  const peopleOptions = Array.from({length: Math.min(maxPeople, 8) - minPeople + 1}, (_, i) => minPeople + i);
  const fits = (p: (typeof products)[number], n: number) => (p.minPeople ?? 1) <= n && n <= (p.maxPeople ?? 99);
  const slots = (PLACES[place].record.booking?.timeSlots ?? DEFAULT_SLOTS).map(slotLabel);
  const chosen = products.find((p) => p.id === productId && fits(p, people));
  const canSubmit = isActive && !isSending && Boolean(date && time && people && chosen);

  return (
    <Card width="100%">
      <VStack gap={5}>
        <VStack gap={2}>
          <SectionTitle title="날짜" />
          <Carousel gap={2} hasEdgeFade={false} aria-label="날짜">
            <ChoiceChips
              label="날짜"
              type="single"
              value={date}
              onChange={(v) => v && setDate(v)}
              options={dateOptions().map((d) => ({
                value: d.value,
                label: d.value,
                content: (
                  <VStack gap={0} hAlign="center">
                    <Text size="sm" weight="medium" color="inherit">
                      {d.day}
                    </Text>
                    <Text size="xsm" color="inherit">
                      {d.weekday}
                    </Text>
                  </VStack>
                ),
              }))}
            />
          </Carousel>
        </VStack>
        <VStack gap={2}>
          <SectionTitle title="시간" />
          <ChoiceChips label="시간" type="single" value={time} onChange={(v) => v && setTime(v)} options={slots.map((s) => ({value: s, label: s}))} />
        </VStack>
        <VStack gap={2}>
          <SectionTitle title="인원" hint={`${minPeople}~${maxPeople}명까지 선택 가능`} />
          <ChoiceChips
            label="인원"
            type="single"
            value={String(people)}
            onChange={(v) => {
              if (!v) return;
              const n = Number(v);
              setPeople(n);
              const current = products.find((p) => p.id === productId);
              if (!current || !fits(current, n)) setProductId(products.find((p) => fits(p, n))?.id ?? '');
            }}
            options={peopleOptions.map((n) => ({value: String(n), label: `${n}명`}))}
          />
        </VStack>
        <VStack gap={2}>
          <SectionTitle title="예약 상품" />
          <ChoiceChips
            label="예약 상품"
            type="single"
            value={chosen?.id ?? ''}
            onChange={(v) => v && setProductId(v)}
            options={products
              .filter((p) => fits(p, people))
              .map((p) => ({
                value: p.id,
                label: p.title,
                content: (
                  <HStack gap={2} vAlign="center">
                    <Text size="sm" weight="medium" color="inherit">
                      {p.title}
                    </Text>
                    <Text size="xsm" color="inherit">
                      {p.minPeople && p.maxPeople ? `${p.minPeople}~${p.maxPeople}명` : (p.capacity ?? '')}
                    </Text>
                  </HStack>
                ),
              }))}
          />
        </VStack>
        <VStack gap={2}>
          <SectionTitle title="요청 사항" hint="선택" />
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
          label="선택 완료"
          width="100%"
          isDisabled={!canSubmit}
          onClick={() => chosen && send({type: 'submitBookingPicker', date, time, people, productId: chosen.id, request})}
        />
      </VStack>
    </Card>
  );
}

/* ---------- B4·B5 예약 상태 ---------- */

export function BookingStatusCard({entryId}: {entryId: number}) {
  const {room, openReserved} = useChat();
  const isLatest = useIsLatest(entryId, 'bookingStatus');
  const place = room.finalPlace;
  const booking = room.reservation;
  if (!place || !booking) return null;
  // 지난 상태 카드(확정 대기)는 그때의 모양 그대로 둡니다. 마지막 카드만 지금 상태를 보입니다.
  const isConfirmed = booking.status === 'confirmed' && isLatest;
  return (
    <Card width="100%">
      <VStack gap={4}>
        <BookingSummary place={place} booking={booking} chip={isConfirmed ? {label: '예약 확정', kind: 'done'} : {label: '확정 대기', kind: 'waiting'}} />
        {!isConfirmed && booking.status === 'requested' && (
          <Text type="supporting" color="secondary" role="status">
            사장님이 확인하고 있어요. 확정되면 바로 알려 드릴게요.
          </Text>
        )}
        {isConfirmed && (
          <CardButton
            variant="secondary"
            label="예약 내역 보기"
            width="100%"
            onClick={() => {
              openReserved();
            }}
          />
        )}
        {isConfirmed && <DepartureReminder place={place} booking={booking} />}
      </VStack>
    </Card>
  );
}
