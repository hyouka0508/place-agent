import {AppIcon} from '../design';
import {Col, Row, SP, T} from '../design/parts';
import {PLACES, type PlaceId} from '../shared/places';
import type {Booking} from '../shared/room';
import {ORIGINS} from '../shared/v2/travel';
import {useChat} from '../state/room';
import {NoticeBox, shortPlaceName} from './pieces';
import {reminderRoute} from './v2helpers';

function departure(time: string, duration: number) {
  const match = time.match(/(오전|오후)?\s*(\d{1,2}):(\d{2})/);
  if (!match) return '약속 ' + duration + '분 전';
  const hour = match[1] ? (Number(match[2]) % 12) + (match[1] === '오후' ? 12 : 0) : Number(match[2]);
  const minutes = (hour * 60 + Number(match[3]) - duration + 1440) % 1440;
  return (minutes < 720 ? '오전 ' : '오후 ') + (Math.floor(minutes / 60) % 12 || 12) + ':' + String(minutes % 60).padStart(2, '0');
}

/**
 * 출발 시각 안내입니다(확정 카드, 예약 내역). 실제 푸시나 위치 권한 없이, 고른 이동 수단과 예약 시간으로 계산한 값만 보여 줍니다.
 * 주소는 쓰지 않고 '잠실역 → 교대역' 같은 이동 경로만 보여 줍니다(2026-12-16 사용자 요청).
 */
export default function DepartureReminder({place, booking}: {place: PlaceId; booking: Booking}) {
  const {room, me} = useChat();
  const conditions = room.people[me].conditions;
  if (!conditions) return null;
  const {station} = PLACES[place].record;
  const {route, transit, walk, time} = reminderRoute(place, conditions);
  const steps = transit
    ? [route.route || '대중교통', route.transfers ? `환승 ${route.transfers}회` : '환승 없음', station.exit, walk ? `도보 ${walk}분` : undefined]
    : [];
  return (
    <Col gap="component">
      <Col gap="tight">
        <Row gap="text">
          <AppIcon name="bell" size="sm" tone="accent" />
          <T weight="bold" tone="accent">출발 알림</T>
        </Row>
        <T role="label" weight="bold">{`${departure(booking.time, time + 10)}에 출발해 보세요`}</T>
      </Col>
      <NoticeBox gap="text" style={{padding: SP.gutter}}>
        <Row gap="chips">
          <AppIcon name={transit ? 'subway' : 'car'} size="sm" tone="secondary" />
          <T role="label" weight="bold" isMultiline>{`${ORIGINS[conditions.start].name} → ${transit ? station.name : shortPlaceName(place)}`}</T>
        </Row>
        <T tone="secondary" isMultiline as="p">{[`약 ${time}분`, ...steps].filter(Boolean).map((step) => step?.replaceAll(' ', '\u00a0')).join(' · ')}</T>
      </NoticeBox>
    </Col>
  );
}
