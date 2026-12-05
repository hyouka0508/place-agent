/**
 * 예약 완료 화면입니다(F03-3, 738:1978). 주최자가 '이대로 예약하기'를 누르면 대화 대신 이 화면을 보여 줍니다.
 * 시연용 화면이라 실제 예약, 결제, 캘린더 등록은 하지 않습니다.
 */
import type {CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Check} from 'lucide-react';
import {CheckCircle} from '../cards/common';
import {InfoRow} from '../components/cards';
import StatusBar from '../components/StatusBar';
import {HOST, MEETING, PEOPLE} from '../shared/people';
import {PLACES} from '../shared/places';
import {members} from '../shared/room';
import {useChat} from '../state/room';

const DONE_ICON: CSSProperties = {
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

export default function ReservedScreen() {
  const {room, send, isSending} = useChat();
  const reservation = room.reservation;
  const place = room.finalPlace;
  if (!reservation || !place) return null;
  const companions = members(room).filter((id) => id !== HOST);
  const close = () => send({type: 'closeReserved'});

  return (
    <VStack height="100%">
      <StatusBar />
      <VStack gap={4} paddingInline={5} paddingBlockStart={10} style={SCROLL}>
        <HStack hAlign="center" vAlign="center" style={DONE_ICON}>
          <Check aria-hidden size={34} strokeWidth={3} color="var(--color-on-accent)" />
        </HStack>
        <VStack gap={1.5}>
          <Text as="h1" weight="bold" style={TITLE}>
            예약을 마쳤어요
          </Text>
          <Text weight="medium" color="secondary">
            동행자 {companions.length}명에게도 알렸어요
          </Text>
        </VStack>
        <Card variant="muted" width="100%">
          <VStack gap={3}>
            <InfoRow size="sm" label="장소" value={PLACES[place].name} />
            <InfoRow size="sm" label="일시" value={MEETING.dateTime} />
            <InfoRow size="sm" label="인원" value={`${companions.length + 1}명`} />
            <InfoRow size="sm" label="좌석" value={`${reservation.seat} · ${reservation.mood}`} />
            <InfoRow size="sm" label="예약금" value="10,000원 결제 완료" />
          </VStack>
        </Card>
        <DoneRow title="네이버 캘린더에 등록했어요" description={`${MEETING.dateTime} ${MEETING.title}`} />
        <DoneRow
          title="동행자에게 공유했어요"
          description={`${companions.map((id) => PEOPLE[id].name).join(', ')} 님의 채팅에 표시`}
        />
      </VStack>
      <HStack gap={2} paddingInline={5} paddingBlockStart={4} paddingBlockEnd={10}>
        <Button size="lg" variant="outline" label="예약 내역 보기" width="100%" isDisabled={isSending} onClick={close} />
        <Button size="lg" variant="primary" label="채팅으로 돌아가기" width="100%" isDisabled={isSending} onClick={close} />
      </HStack>
    </VStack>
  );
}
