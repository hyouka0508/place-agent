/**
 * 공통 상세 화면의 예약 탭입니다(네이버 예약 모양). 예약 상품마다 확정 방식, 이름, 인원, 설명, 날짜 칩을 그립니다.
 * 날짜 칩은 모임 날짜(12월 19일 토요일)를 앞뒤로 보여 주고 모임 날짜를 골라 둡니다. 첫 칸은 오늘이라 흐리게 둡니다.
 * 실제 예약은 대화에서 이어집니다(BOOKING-SPEC). 아래 '예약하기'는 모임 장소로 정해진 가게에서만 눌립니다.
 */
import {Fragment} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {useDetailRecord} from '../detailContext';
import {Line, PlaceChip, PlaceSection} from '../parts';
import {BookingProduct, BookingTitle, TabBody} from '../sections/news';
import {tone} from '../tone';
import {DEFAULT_TIME_SLOTS, bookingDates, capacityOf, confirmLabel, isReservable, timeLabel} from './data';
import {EmptyNote, NoteBox, ReserveButton} from './parts';

export default function BookingTab() {
  const record = useDetailRecord();
  if (!isReservable(record)) {
    return (
      <PlaceSection title="네이버 예약" hasBand={false}>
        <EmptyNote>네이버 예약을 받지 않는 곳이에요. 가게에 직접 연락해 주세요.</EmptyNote>
      </PlaceSection>
    );
  }
  const products = record.booking?.products ?? [];
  const dates = bookingDates(3, 3);
  const meetingIndex = dates.findIndex((date) => date.isMeeting);
  const chips = ['오늘', ...dates.slice(1).map((date) => `${date.month}. ${date.day}. (${date.weekday})`)];
  const slots = record.booking?.timeSlots?.length ? record.booking.timeSlots : DEFAULT_TIME_SLOTS;
  return (
    <TabBody gap={5}>
      <BookingTitle title="방문예약" count={products.length} />
      <VStack gap={5}>
        {products.map((product, index) => (
          <Fragment key={`${product.title}-${index}`}>
            {index > 0 && (
              <VStack paddingInline={4}>
                <Line />
              </VStack>
            )}
            <BookingProduct
              product={{
                badge: confirmLabel(record),
                title: product.title,
                capacity: capacityOf(product),
                description: product.description ?? '',
                dates: chips,
                selectedDate: meetingIndex,
              }}
            />
          </Fragment>
        ))}
      </VStack>
      <VStack gap={2} paddingInline={4}>
        <Text size="base" weight="bold" style={tone.text}>
          예약 가능한 시간
        </Text>
        <HStack gap={1.5} wrap="wrap">
          {slots.map((slot) => (
            <PlaceChip key={slot} label={timeLabel(slot)} />
          ))}
        </HStack>
      </VStack>
      <VStack paddingInline={4}>
        <NoteBox>
          <Text size="sm" weight="bold" style={tone.text}>
            예약 시 확인해 주세요!
          </Text>
          <Text size="sm" style={tone.mid}>
            {record.booking?.confirmType === 'instant'
              ? '이 장소는 예약 즉시 확정돼요.'
              : '이 장소는 사장님 확인 후 예약이 확정돼요. 확정되면 네이버앱 알림으로 안내 드릴게요.'}
          </Text>
          {record.booking?.notice && (
            <Text size="sm" style={tone.mid}>
              {record.booking.notice}
            </Text>
          )}
        </NoteBox>
      </VStack>
      <ReserveButton />
    </TabBody>
  );
}
