/**
 * 참가자 한 사람의 화면입니다(?user=ara, jaeyeon, jiwon).
 * 방을 1초마다 불러오고, 참가자 상태에 따라 온보딩, 예약 완료(주최자)나 예약 확인(수락자), 음식점 상세, 대화 화면 중 하나를 보여 줍니다.
 */
import {useMemo, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import type {UserId} from '../shared/people';
import {HOST} from '../shared/people';
import {ChatProvider, useAgentReply, useRoomAction, useRoomQuery, type ChatContextValue} from '../state/room';
import ChatScreen from './ChatScreen';
import Onboarding from './Onboarding';
import PlaceDetailScreen from './PlaceDetailScreen';
import ReservedScreen from './ReservedScreen';

export default function Participant({me}: {me: UserId}) {
  const query = useRoomQuery();
  const action = useRoomAction(me);
  const [detail, setDetail] = useState<'gugudang' | 'jamaesusan' | null>(null);
  const [isReasonsOpen, setIsReasonsOpen] = useState(false);
  const [isReservedOpen, setIsReservedOpen] = useState(false);
  const room = query.data;
  const streaming = useAgentReply(me, room);

  const value = useMemo<ChatContextValue | null>(
    () =>
      room
        ? {
            room,
            me,
            send: (next) => action.mutate(next),
            isSending: action.isPending,
            openDetail: setDetail,
            openReasons: () => setIsReasonsOpen(true),
            openReserved: () => setIsReservedOpen(true),
            streaming,
          }
        : null,
    [room, me, action, streaming],
  );

  if (!value || !room) {
    return (
      <VStack height="100%" hAlign="center" vAlign="center" paddingInline={4} paddingBlock={5}>
        {query.isError ? (
          <Banner status="error" title="방을 불러오지 못했어요" description={String(query.error?.message ?? '')} />
        ) : (
          <Spinner label="불러오는 중" />
        )}
      </VStack>
    );
  }

  const person = room.people[me];
  let screen;
  if (person.onboarding !== 'done') {
    screen = <Onboarding me={me} person={person} send={value.send} isSending={value.isSending} />;
  } else if (me === HOST && room.reservation && !person.reservedSeen) {
    screen = <ReservedScreen />;
  } else if (me !== HOST && room.reservation && isReservedOpen) {
    screen = <ReservedScreen onClose={() => setIsReservedOpen(false)} />;
  } else if (detail) {
    screen = <PlaceDetailScreen place={detail} onClose={() => setDetail(null)} />;
  } else {
    screen = <ChatScreen isReasonsOpen={isReasonsOpen} onReasonsOpenChange={setIsReasonsOpen} />;
  }

  return (
    <ChatProvider value={value}>
      {action.isError && (
        <Banner status="error" title="보내지 못했어요" description={action.error.message} isDismissable container="section" />
      )}
      {screen}
    </ChatProvider>
  );
}
