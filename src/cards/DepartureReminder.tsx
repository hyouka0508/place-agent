import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Bell, Car, TrainFront} from 'lucide-react';
import {PLACES, type PlaceId} from '../shared/places';
import type {Booking} from '../shared/room';
import {leg, ORIGINS} from '../shared/v2/travel';
import {useChat} from '../state/room';
import {useStudy} from '../survey/studyContext';
import {logEvent} from '../survey/log';

function departure(time: string, duration: number) {
  const match = time.match(/(오전|오후)?\s*(\d{1,2}):(\d{2})/);
  if (!match) return '약속 ' + duration + '분 전';
  const hour = match[1] ? (Number(match[2]) % 12) + (match[1] === '오후' ? 12 : 0) : Number(match[2]);
  const minutes = (hour * 60 + Number(match[3]) - duration + 1440) % 1440;
  return (minutes < 720 ? '오전 ' : '오후 ') + (Math.floor(minutes / 60) % 12 || 12) + ':' + String(minutes % 60).padStart(2, '0');
}

/** 가상 약속의 출발 전 알림. 실제 푸시나 위치 권한 없이 선택한 이동 수단과 예약 변경을 반영한다. */
export default function DepartureReminder({place, booking}: {place: PlaceId; booking: Booking}) {
  const {room, me} = useChat();
  const {enabled, finish} = useStudy();
  const conditions = room.people[me].conditions;
  if (!conditions) return null;
  const {record, hub, name} = PLACES[place];
  const route = leg(conditions.start, hub, conditions.transport);
  const transit = route.mode === 'transit';
  const walk = transit ? record.station.walkMinutes : undefined;
  const time = route.minutes + (walk ?? 0);
  const start = ORIGINS[conditions.start].name;
  const address = record.address.road || record.address.jibun;
  return (
    <>
      <Divider />
      <VStack gap={3}>
        <HStack gap={1.5} vAlign="center">
          <Icon icon={Bell} size="sm" color="accent" />
          <Text size="sm" weight="bold" color="accent">
            출발 전 알림 미리보기
          </Text>
        </HStack>
        <Text size="lg" weight="bold" style={{wordBreak: 'keep-all'}}>
          {departure(booking.time, time + 10)}에 출발해 보세요
        </Text>
        <Text color="secondary" style={{wordBreak: 'keep-all'}}>
          {start}에서 {transit && !walk ? record.station.name + '까지' : '약속 장소까지'} 약 {time}분 걸려요. 10분 여유를 뒀어요.
        </Text>
        <VStack gap={2} padding={3} style={{background: 'var(--color-background-muted)', borderRadius: 'var(--pa-radius-notice)'}}>
          <HStack gap={2} vAlign="center">
            <Icon icon={transit ? TrainFront : Car} size="md" color="secondary" />
            <Text weight="bold">
              {start} → {transit ? record.station.name : name}
            </Text>
          </HStack>
          <Text size="sm" color="secondary">
            {transit
              ? [
                  route.route || '대중교통',
                  route.transfers ? '환승 ' + route.transfers + '회' : '환승 없음',
                  record.station.exit,
                  walk ? '도보 ' + walk + '분' : '식당까지 도보 이동',
                ]
                  .filter(Boolean)
                  .join(' · ')
              : '자동차로 약 ' + route.minutes + '분'}
          </Text>
          {address && (
            <Text size="sm" color="secondary">
              {address}
            </Text>
          )}
        </VStack>
        {enabled && (
          <Button
            variant="primary"
            width="100%"
            label="알림 확인하고 설문 이어가기"
            onClick={() => {
              logEvent('reminder_viewed', {mode: route.mode, minutes: time});
              finish();
            }}
          />
        )}
      </VStack>
    </>
  );
}
