import {useChat} from '../../../state/room';
import {useDetailFrame} from '../detailContext';

/**
 * 이 가게를 예약할 수 있는지와 예약을 시작하는 함수입니다.
 * 예약은 대화에서 이어집니다(BOOKING-SPEC): 모임 장소로 정해진 가게에서 주최자만 시작할 수 있고,
 * 누르면 상세 화면을 닫고 대화로 돌아가 예약 확인 카드(B2)를 받습니다. 기록은 서버의 booking_start(where: place_card)에 남습니다.
 */
export function useDetailBooking() {
  const {room, me, host, send, isSending} = useChat();
  const {placeId, close} = useDetailFrame();
  const isFinal = room.finalPlace === placeId;
  const reservation = isFinal ? room.reservation : undefined;
  const isDone = reservation !== undefined && reservation.status !== 'draft';
  const canStart = isFinal && me === host && !isDone && !isSending;
  let note: string;
  if (isDone) note = reservation.status === 'confirmed' ? '예약이 확정됐어요. 대화에서 예약 내역을 볼 수 있어요.' : '예약을 신청했어요. 사장님이 확인하면 대화에서 알려 드릴게요.';
  else if (!isFinal) note = '모임 장소로 정해지면 대화에서 바로 예약할 수 있어요.';
  else if (me !== host) note = '예약은 모임을 만든 사람이 해요.';
  else note = '누르면 대화로 돌아가 예약 내용을 확인해요.';
  const start = () => {
    if (!canStart) return;
    send({type: 'startReservation', where: 'place_card'});
    close();
  };
  return {canStart, isDone, note, start};
}
