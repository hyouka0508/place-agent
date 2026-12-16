/**
 * 상세 화면 아래에 붙는 버튼 하나입니다(G11 A, 2026-12-16). 지금 할 일이 있을 때만 보입니다.
 *
 * - 투표하는 동안: 이 가게를 고르거나 고른 것을 뺍니다. 대화의 투표 줄에서 원을 누르는 것과 같은 일이고, 대화로 돌아가 'N곳에 투표하기'로 마칩니다.
 * - 장소를 정한 뒤: 주최자가 예약을 시작합니다. 예약 탭에는 같은 버튼이 이미 있어 숨깁니다.
 */
import {use} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {BottomCTA} from '../../components/cards';
import {PLACES, type PlaceId} from '../../shared/places';
import {ChatContext, type ChatContextValue} from '../../state/room';
import {useDetailFrame} from './detailContext';

export function DetailCta({tab}: {tab: string}) {
  const chat = use(ChatContext);
  return chat ? <Cta chat={chat} tab={tab} /> : null;
}

function Cta({chat, tab}: {chat: ChatContextValue; tab: string}) {
  const {room, me, host, send, isSending} = chat;
  const {placeId, close} = useDetailFrame();
  const place = placeId as PlaceId;
  const person = room.people[me];
  const isVoting = room.voting === 'open' && person.voteStarted && !person.voteDone && !room.voteResult && !!room.ballot?.includes(place);
  if (isVoting) {
    const isOn = person.votes.includes(place);
    return (
      <BottomCTA hasDivider hint={isOn ? '투표할 곳으로 골랐어요' : '여러 곳을 골라도 돼요'}>
        <Button size="lg" variant={isOn ? 'secondary' : 'primary'} width="100%" isDisabled={isSending} label={isOn ? '고른 곳에서 빼기' : '투표할 곳으로 고르기'}
          onClick={() => {
            send({type: 'toggleVote', place});
            close();
          }} />
      </BottomCTA>
    );
  }
  const record = PLACES[place]?.record;
  const canBook = record?.amenities.reservation !== false && (record?.booking?.products.length ?? 0) > 0;
  if (room.finalPlace !== place || me !== host || room.reservation || !canBook || tab === 'booking') return null;
  return (
    <BottomCTA hasDivider>
      <Button size="lg" variant="primary" width="100%" isDisabled={isSending} label="예약하기"
        onClick={() => {
          send({type: 'startReservation', where: 'place_card'});
          close();
        }} />
    </BottomCTA>
  );
}
