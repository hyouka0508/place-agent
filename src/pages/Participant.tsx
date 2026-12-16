import ConversationFrame from '../components/ConversationFrame';
/**
 * 참가자 한 사람의 화면입니다(?user=p1, p2, p3. 예전 링크 ?user=ara 등도 열립니다).
 * 방을 1초마다 불러오고, 참가자 상태에 따라 사전설문, 온보딩, 예약 완료(주최자)나 예약 확인(수락자), 음식점 상세, 대화 화면 중 하나를 보여 줍니다.
 */
import {lazy, Suspense, useEffect, useMemo, useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import type {UserId} from '../shared/people';
import {hostOf, isHostChosen, type Room} from '../shared/room';
import {ChatContext, useAgentReply, useRoomAction, useRoomQuery, type ChatContextValue} from '../state/room';
import {markChatSeen} from '../components/useReveal';
import {useChatWarmup} from '../state/warmChat';
import {useBackClose} from '../components/useBackClose';
import ConditionChat from '../cards/ConditionChat';
import ChatScreen from './ChatScreen';
import Onboarding from './Onboarding';
import type {PlaceDetailKey} from './placeDetail';
import ReservedScreen from './ReservedScreen';
import {useStudy} from '../survey/studyContext';
import SurveyScreen, {FeedbackScreen} from './SurveyScreen';

const PlaceDetailScreen = lazy(() => import('./PlaceDetailScreen'));

export default function Participant({me}: {me: UserId}) {
  // 첫 채팅 답이 늦지 않도록 화면을 열 때 대화 서버를 미리 깨워 둡니다.
  useChatWarmup();
  const query = useRoomQuery(me);
  const room = query.data;
  if (!room) {
    return (
      <VStack height="100%" hAlign="center" vAlign="center" paddingInline={4}>
        {query.isError || query.isPaused ? (
          <Banner status="error" title="연결을 확인해 주세요" description="연결되면 자동으로 다시 불러와요." />
        ) : (
          <Spinner label="불러오는 중" />
        )}
      </VStack>
    );
  }
  return <Session key={room.createdAt} room={room} me={me} disconnected={query.isError || query.isPaused} />;
}

// 방을 초기화하면 이전 화면의 입력값, 상세 페이지, 열려 있던 시트도 함께 비웁니다.
function Session({room, me, disconnected}: {room: Room; me: UserId; disconnected: boolean}) {
  const action = useRoomAction(me, room.createdAt);
  const {intercept} = useStudy();
  const [detail, setDetail] = useState<PlaceDetailKey | null>(null);
  const [isReasonsOpen, setIsReasonsOpen] = useState(false);
  const [isReservedOpen, setIsReservedOpen] = useState(false);
  const streaming = useAgentReply(me, room);
  // 휴대폰의 뒤로 가기는 앱을 나가지 않고 음식점 상세 화면, 예약 내역 화면을 닫습니다.
  useBackClose(detail !== null, () => setDetail(null));
  useBackClose(isReservedOpen, () => setIsReservedOpen(false));

  // 온보딩 중에는 지금까지 온 말을 본 것으로 적어 둡니다. 온보딩을 마친 뒤 오는 말은 대화 화면에서 한 글자씩 써집니다.
  const mine = room.people[me];
  const onboardingSeen = mine && (mine.onboarding !== 'done' || (room.regionFirst && mine.cond === 'input')) ? (mine.feed.at(-1)?.id ?? 0) : undefined;
  const seenKey = `${me}:${room.createdAt}`;
  useEffect(() => {
    if (onboardingSeen !== undefined) markChatSeen(seenKey, onboardingSeen);
  }, [seenKey, onboardingSeen]);

  const value = useMemo<ChatContextValue>(
    () => ({
      room,
      me,
      host: hostOf(room),
      send: (next) => { if (!intercept(next)) action.mutate(next); },
      say: async (text) => {
        if (intercept({type: 'say', text})) return true;
        // 서버는 앞 답을 처리하는 중에 온 말을 받지 않습니다. 받지 않았으면 입력창에 글을 되돌려 놓습니다(2026-12-16 검수).
        const lastId = room.people[me].feed.at(-1)?.id ?? 0;
        try {
          const {room: next} = await action.mutateAsync({type: 'say', text});
          return next.people[me].feed.some((entry) => entry.id > lastId && entry.from === 'user');
        } catch {
          return false;
        }
      },
      isSending: action.isPending || disconnected,
      openDetail: setDetail,
      openReasons: () => setIsReasonsOpen(true),
      openReserved: () => {
        setIsReservedOpen(true);
        if (!room.people[me].reservedSeen) action.mutate({type: 'viewReservation'});
      },
      streaming,
    }),
    [room, me, action, streaming, disconnected, intercept],
  );

  const person = room.people[me];
  let screen;
  if (room.feedbackOpen) {
    screen = <FeedbackScreen />;
  } else if (!isHostChosen(room) || (room.hostPick?.state === 'done' && !person.hostNoticeSeen)) {
    // 실험 전 사전설문, 주최자를 고르는 동안 기다리는 화면, 주최자 안내입니다.
    // 사전설문을 넣기 전에 만든 방은 주최자가 아라로 정해져 있고 hostPick이 없어서 건너뜁니다.
    screen = <SurveyScreen />;
  } else if (person.onboarding !== 'done' || !room.meeting) {
    screen = <Onboarding me={me} person={person} send={value.send} isSending={value.isSending} />;
  } else if (person.cond === 'input' && room.regionFirst) {
    screen = <ConditionChat />;
  } else if (room.reservation && isReservedOpen) {
    // 예약 내역은 주최자도 '예약 내역 보기'(openReserved)로만 엽니다. 예약 확인 단계부터 화면이 바뀌지 않게 합니다(BOOKING-SPEC §9).
    screen = <ReservedScreen onClose={() => setIsReservedOpen(false)} />;
  } else if (detail) {
    screen = (
      <Suspense fallback={<Spinner label="음식점 정보 불러오는 중" />}>
        <PlaceDetailScreen place={detail} onClose={() => setDetail(null)} />
      </Suspense>
    );
  } else {
    screen = <ChatScreen isReasonsOpen={isReasonsOpen} onReasonsOpenChange={setIsReasonsOpen} />;
  }

  return (
    <ChatContext value={value}>
      {disconnected && <Banner status="warning" title="연결을 확인해 주세요" description="연결되면 자동으로 다시 불러와요." />}
      {!disconnected && action.isError && (
        <Banner status="error" title="보내지 못했어요" description={action.error.message} isDismissable container="section" />
      )}
      <ConversationFrame>{screen}</ConversationFrame>
    </ChatContext>
  );
}
