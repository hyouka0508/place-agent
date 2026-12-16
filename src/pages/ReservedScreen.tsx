/**
 * 예약 내역 화면입니다(G10 B, 2026-12-16). 대화의 '예약 내역 보기'를 누르면 열립니다.
 * 언제 어디서 만나는지를 제목으로 크게 쓰고, 예약 요약과 출발 알림만 보여 줍니다(2026-12-16 사용자 요청: 정보를 줄임). 축하 그림은 쓰지 않습니다(정한 것 15).
 * 수락자는 대화의 예약 알림에서 '예약 확인하기'를 누르면 같은 모양의 화면을 봅니다(onClose를 넘김). 결제는 없습니다.
 */
import type {CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {BookingSummary, friendNames} from '../cards/BookingCards';
import {PlaceMap} from '../cards/common';
import DepartureReminder from '../cards/DepartureReminder';
import {shortPlaceName} from '../cards/pieces';
import {BottomCTA} from '../components/cards';
import {AppIcon} from '../design';
import {Col, SP, T} from '../design/parts';
import {nameOf} from '../shared/room';
import {useChat} from '../state/room';

// 머리 막대가 없는 화면이라, 홈 화면에 추가해 열면 상태 표시줄 아래에서 시작하도록 위 안전 영역을 더합니다.
const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto', padding: SP.gutter, paddingBlockStart: 'calc(var(--pa-space-section) + env(safe-area-inset-top, 0px))'};
const STATE: CSSProperties = {width: 56, height: 56, flexShrink: 0, borderRadius: 'var(--pa-radius-full)'};

/** '12월 19일(토)'과 '오후 7:00'을 말로 씁니다. 예: 토요일 저녁 7시 */
function spokenWhen(date: string, time: string): string {
  const day = date.match(/\((.)\)/)?.[1];
  const match = time.match(/(오전|오후)\s*(\d{1,2}):(\d{2})/);
  if (!day || !match) return `${date} ${time}`;
  const hour = Number(match[2]);
  const part = match[1] === '오후' && hour >= 5 && hour < 12 ? '저녁' : match[1];
  return `${day}요일 ${part} ${hour}시${match[3] === '00' ? '' : ` ${Number(match[3])}분`}`;
}

/** onClose가 있으면 닫아도 공유 상태는 바꾸지 않고, 다시 열 수 있습니다. */
export default function ReservedScreen({onClose}: {onClose?: () => void}) {
  const {room, me, send, isSending, host} = useChat();
  const reservation = room.reservation;
  const place = room.finalPlace;
  if (!reservation || !place) return null;
  // 2판은 주최자 혼자라 닫기 버튼이 있어도 주최자 화면입니다. 친구 화면일 때만 "OO 님이 예약했어요"로 씁니다.
  const isGuest = me !== host;
  const isConfirmed = reservation.status === 'confirmed';
  const close = onClose ?? (() => send({type: 'closeReserved'}));
  const subtitle = isConfirmed
    ? isGuest ? `${nameOf(room, host)} 님이 예약했어요.` : `예약이 확정됐어요. ${friendNames(room, me)}에게도 알렸어요.`
    : '예약을 신청했어요. 사장님이 승인하면 다시 알려드릴게요.';

  return (
    <VStack height="100%">
      <Col gap="block" style={SCROLL}>
        <Col gap="component">
          <HStack hAlign="center" vAlign="center" aria-hidden style={{...STATE, backgroundColor: isConfirmed ? 'var(--pa-color-person-green-bg)' : 'var(--color-background-muted)'}}>
            <AppIcon name={isConfirmed ? 'checkCircle' : 'clock'} size="lg" tone={isConfirmed ? 'positive' : 'secondary'} />
          </HStack>
          <Col gap="text">
            <T role="title" weight="bold" as="h1">{`${spokenWhen(reservation.date, reservation.time)},\n${shortPlaceName(place)}에서 만나요`}</T>
            <T tone="secondary" isMultiline as="p">{subtitle}</T>
          </Col>
        </Col>
        <BookingSummary place={place} booking={reservation} />
        {isConfirmed && <DepartureReminder place={place} booking={reservation} />}
        <PlaceMap place={place} />
      </Col>
      <BottomCTA>
        <Button size="lg" variant="primary" label="채팅으로 돌아가기" width="100%" isDisabled={!isGuest && isSending} onClick={close} />
      </BottomCTA>
    </VStack>
  );
}
