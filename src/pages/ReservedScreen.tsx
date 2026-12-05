/**
 * 예약 완료 화면입니다(F03-3, 738:1978). 주최자가 '이대로 예약하기'를 누르면 대화 대신 이 화면을 보여 줍니다.
 * 수락자는 대화의 예약 알림에서 '예약 확인하기'를 누르면 같은 모양의 예약 확인 화면을 봅니다(onClose를 넘김).
 * 피그마에는 주최자 화면만 있어서, 수락자 화면은 같은 모양에 글만 바꿨습니다(2026-12-05 팀 요청).
 * 시연용 화면이라 실제 예약, 결제, 캘린더 등록은 하지 않습니다.
 */
import type {CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Check} from 'lucide-react';
import {CheckCircle, PlaceMap} from '../cards/common';
import {InfoRow} from '../components/cards';
import {HOST, MEETING, PEOPLE} from '../shared/people';
import {PLACES} from '../shared/places';
import {members} from '../shared/room';
import {useChat} from '../state/room';

// 지도가 들어가서 내용이 화면보다 길어지면 넘기는 영역 안에서 원이 눌려 잘렸습니다. 줄어들지 않게 합니다.
const DONE_ICON: CSSProperties = {
  flexShrink: 0,
  width: '64px',
  height: '64px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-color-map-center)',
};
const TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-done)'};
const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto'};

function DoneRow({title, description}: {title: string; description: string}) {
  return (
    <Card width="100%" padding={3}>
      <HStack gap={3} vAlign="center">
        <CheckCircle />
        <VStack gap={0.5}>
          <Text weight="bold">{title}</Text>
          <Text size="sm" weight="medium" color="secondary">
            {description}
          </Text>
        </VStack>
      </HStack>
    </Card>
  );
}

/** onClose가 있으면 수락자의 예약 확인 화면입니다. 닫아도 공유 상태는 바꾸지 않고, 다시 열 수 있습니다. */
export default function ReservedScreen({onClose}: {onClose?: () => void}) {
  const {room, me, send, isSending} = useChat();
  const reservation = room.reservation;
  const place = room.finalPlace;
  if (!reservation || !place) return null;
  const companions = members(room).filter((id) => id !== HOST);
  const isGuest = onClose !== undefined;
  const close = onClose ?? (() => send({type: 'closeReserved'}));
  const others = members(room).filter((id) => id !== HOST && id !== me);

  return (
    <VStack height="100%">
      <VStack gap={4} paddingInline={5} paddingBlockStart={10} style={SCROLL}>
        <HStack hAlign="center" vAlign="center" style={DONE_ICON}>
          <Check aria-hidden size={34} strokeWidth={3} color="var(--color-on-accent)" />
        </HStack>
        <VStack gap={1.5}>
          <Text as="h1" weight="bold" style={TITLE}>
            {isGuest ? `${PEOPLE[HOST].name} 님이 예약했어요` : '예약을 마쳤어요'}
          </Text>
          <Text weight="medium" color="secondary">
            {isGuest ? '아래 내용으로 예약했어요' : `동행자 ${companions.length}명에게도 알렸어요`}
          </Text>
        </VStack>
        <Card variant="muted" width="100%">
          <VStack gap={3}>
            <InfoRow size="sm" label="장소" value={PLACES[place].name} />
            <InfoRow size="sm" label="일시" value={MEETING.dateTime} />
            <InfoRow size="sm" label="인원" value={`${companions.length + 1}명`} />
            <InfoRow size="sm" label="좌석" value={`${reservation.seat} · ${reservation.mood}`} />
            <InfoRow size="sm" label="예약금" value={isGuest ? `10,000원 (${PEOPLE[HOST].name} 님 결제)` : '10,000원 결제 완료'} />
          </VStack>
        </Card>
        <PlaceMap place={place} />
        <DoneRow title="네이버 캘린더에 등록했어요" description={`${MEETING.dateTime} ${MEETING.title}`} />
        {isGuest ? (
          <DoneRow
            title="함께 가는 사람"
            description={`${[HOST, ...others].map((id) => PEOPLE[id].name).join(', ')} 님과 함께 가요`}
          />
        ) : (
          <DoneRow
            title="동행자에게 공유했어요"
            description={`${companions.map((id) => PEOPLE[id].name).join(', ')} 님의 채팅에 표시`}
          />
        )}
      </VStack>
      <HStack gap={2} paddingInline={5} paddingBlockStart={4} paddingBlockEnd={10}>
        {!isGuest && (
          <Button size="lg" variant="outline" label="예약 내역 보기" width="100%" isDisabled={isSending} onClick={close} />
        )}
        <Button size="lg" variant="primary" label="채팅으로 돌아가기" width="100%" isDisabled={!isGuest && isSending} onClick={close} />
      </HStack>
    </VStack>
  );
}
