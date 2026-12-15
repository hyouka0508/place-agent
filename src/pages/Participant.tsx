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
import {ChatContext, currentSid, useAgentReply, useRoomAction, useRoomQuery, type ChatContextValue} from '../state/room';
import {markChatSeen} from '../components/useReveal';
import ChatScreen from './ChatScreen';
import Onboarding, {type TrackData} from './Onboarding';
import type {PlaceDetailKey} from './placeDetail';
import ReservedScreen from './ReservedScreen';
import {ScenarioStart} from './StartPage';
import SurveyScreen, {FeedbackScreen} from './SurveyScreen';

const PlaceDetailScreen = lazy(() => import('./PlaceDetailScreen'));

// 2판 시작 화면을 확인했는지 이 방(sid와 방 만든 시각) 기준으로 적어 둡니다. 새로고침해도 다시 묻지 않습니다.
const SCENARIO_PREFIX = 'pa:v2:scenario:';
const scenarioKey = (sid: string | null, createdAt: number) => `${SCENARIO_PREFIX}${sid ?? 'none'}:${createdAt}`;

function isScenarioConfirmed(sid: string | null, createdAt: number): boolean {
  try {
    return window.localStorage.getItem(scenarioKey(sid, createdAt)) === '1';
  } catch {
    return false;
  }
}

function markScenarioConfirmed(sid: string | null, createdAt: number): void {
  try {
    window.localStorage.setItem(scenarioKey(sid, createdAt), '1');
  } catch {
    // 저장소를 못 쓰는 브라우저에서는 이번 화면에서만 기억합니다(Session의 상태).
  }
}

export default function Participant({me}: {me: UserId}) {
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
  // 화면 로그(track)는 따로 보냅니다. 같은 것을 쓰면 로그를 보내는 동안 버튼이 잠기고, 로그 실패가 '보내지 못했어요'로 뜹니다.
  const tracker = useRoomAction(me, room.createdAt);
  const track = (event: string, data?: TrackData) => tracker.mutate({type: 'track', event, data});
  // 2판 시작 화면을 이 방에서 확인했는지입니다. 방을 초기화하면(createdAt이 바뀌면) Session이 새로 만들어져 다시 보입니다.
  const [scenarioSeen, setScenarioSeen] = useState(() => isScenarioConfirmed(currentSid(), room.createdAt));
  const [detail, setDetail] = useState<PlaceDetailKey | null>(null);
  const [isReasonsOpen, setIsReasonsOpen] = useState(false);
  const [isReservedOpen, setIsReservedOpen] = useState(false);
  const streaming = useAgentReply(me, room);

  // 온보딩 중에는 지금까지 온 말을 본 것으로 적어 둡니다. 온보딩을 마친 뒤 오는 말은 대화 화면에서 한 글자씩 써집니다.
  const mine = room.people[me];
  const onboardingSeen = mine && mine.onboarding !== 'done' ? (mine.feed.at(-1)?.id ?? 0) : undefined;
  const seenKey = `${me}:${room.createdAt}`;
  useEffect(() => {
    if (onboardingSeen !== undefined) markChatSeen(seenKey, onboardingSeen);
  }, [seenKey, onboardingSeen]);

  const value = useMemo<ChatContextValue>(
    () => ({
      room,
      me,
      host: hostOf(room),
      send: (next) => action.mutate(next),
      isSending: action.isPending || disconnected,
      openDetail: setDetail,
      openReasons: () => setIsReasonsOpen(true),
      openReserved: () => {
        setIsReservedOpen(true);
        if (!room.people[me].reservedSeen) action.mutate({type: 'viewReservation'});
      },
      streaming,
    }),
    [room, me, action, streaming, disconnected],
  );

  const person = room.people[me];
  const host = value.host;
  let screen;
  if (room.feedbackOpen) {
    screen = <FeedbackScreen />;
  } else if (!isHostChosen(room) || (room.hostPick?.state === 'done' && !person.hostNoticeSeen)) {
    // 실험 전 사전설문, 주최자를 고르는 동안 기다리는 화면, 주최자 안내입니다.
    // 사전설문을 넣기 전에 만든 방은 주최자가 아라로 정해져 있고 hostPick이 없어서 건너뜁니다.
    screen = <SurveyScreen />;
  } else if (person.onboarding === 'entry' && me === host && person.invite !== 'pending' && !scenarioSeen) {
    screen = (
      <ScenarioStart
        onConfirm={() => {
          markScenarioConfirmed(currentSid(), room.createdAt);
          setScenarioSeen(true);
          track('scenario_confirmed');
        }}
      />
    );
  } else if (person.onboarding !== 'done') {
    screen = (
      <Onboarding
        me={me}
        person={person}
        send={value.send}
        sendAsync={(next) => action.mutateAsync(next)}
        isSending={value.isSending}
        track={track}
      />
    );
  } else if (me === host && room.reservation && !person.reservedSeen) {
    screen = <ReservedScreen />;
  } else if (me !== host && room.reservation && isReservedOpen) {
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
      {screen}
    </ChatContext>
  );
}
