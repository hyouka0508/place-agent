/**
 * 참가자 한 사람의 화면입니다(?user=p1, p2, p3. 예전 링크 ?user=ara 등도 열립니다).
 * 방을 1초마다 불러오고, 참가자 상태에 따라 사전설문, 온보딩, 예약 완료(주최자)나 예약 확인(수락자), 음식점 상세, 대화 화면 중 하나를 보여 줍니다.
 */
import {useEffect, useMemo, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import type {UserId} from '../shared/people';
import {hostOf, isHostChosen} from '../shared/room';
import {ChatProvider, useAgentReply, useRoomAction, useRoomQuery, type ChatContextValue} from '../state/room';
import {markChatSeen} from '../components/useReveal';
import ChatScreen from './ChatScreen';
import Onboarding from './Onboarding';
import PlaceDetailScreen from './PlaceDetailScreen';
import type {PlaceDetailKey} from './placeDetail';
import ReservedScreen from './ReservedScreen';
import SurveyScreen from './SurveyScreen';

export default function Participant({me}: {me: UserId}) {
  const query = useRoomQuery();
  const action = useRoomAction(me);
  const [detail, setDetail] = useState<PlaceDetailKey | null>(null);
  const [isReasonsOpen, setIsReasonsOpen] = useState(false);
  const [isReservedOpen, setIsReservedOpen] = useState(false);
  const room = query.data;
  const streaming = useAgentReply(me, room);

  // 온보딩 중에는 지금까지 온 말을 본 것으로 적어 둡니다. 온보딩을 마친 뒤 오는 말은 대화 화면에서 한 글자씩 써집니다.
  const mine = room?.people[me];
  const onboardingSeen = mine && mine.onboarding !== 'done' ? (mine.feed.at(-1)?.id ?? 0) : undefined;
  const seenKey = `${me}:${room?.createdAt}`;
  useEffect(() => {
    if (onboardingSeen !== undefined) markChatSeen(seenKey, onboardingSeen);
  }, [seenKey, onboardingSeen]);

  const value = useMemo<ChatContextValue | null>(
    () =>
      room
        ? {
            room,
            me,
            host: hostOf(room),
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
  const host = value.host;
  let screen;
  if (!isHostChosen(room) || (room.hostPick?.state === 'done' && !person.hostNoticeSeen)) {
    // 실험 전 사전설문, 주최자를 고르는 동안 기다리는 화면, 주최자 안내입니다.
    // 사전설문을 넣기 전에 만든 방은 주최자가 아라로 정해져 있고 hostPick이 없어서 건너뜁니다.
    screen = <SurveyScreen />;
  } else if (person.onboarding !== 'done') {
    screen = <Onboarding me={me} person={person} send={value.send} isSending={value.isSending} />;
  } else if (me === host && room.reservation && !person.reservedSeen) {
    screen = <ReservedScreen />;
  } else if (me !== host && room.reservation && isReservedOpen) {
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
