/**
 * 예약 내역 화면입니다(F03-3, 738:1978 / BOOKING-SPEC B6). 대화의 '예약 내역 보기'를 누르면 이 화면을 보여 줍니다.
 * 수락자는 대화의 예약 알림에서 '예약 확인하기'를 누르면 같은 모양의 화면을 봅니다(onClose를 넘김).
 * 피그마에는 주최자 화면만 있어서, 수락자 화면은 같은 모양에 글만 바꿨습니다(2026-12-05 팀 요청).
 * 2026-12-15 C5: 네이버 AI 예약 흐름에 맞춰 바꿨습니다. 제목은 예약 상태(신청·확정)를 따르고, 줄은 장소·일시·인원·예약 상품·
 * 요청 사항·상태입니다. 1판의 좌석·분위기 줄, 돈을 낸 것처럼 보이던 줄, 시연 안내 글, 캘린더 등록 예시는 뺐습니다. 결제는 없습니다.
 */
import type {CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Check, Clock} from 'lucide-react';
import {CheckCircle, PlaceMap} from '../cards/common';
import {BottomCTA, InfoRow} from '../components/cards';
import {PLACES} from '../shared/places';
import {members, nameOf} from '../shared/room';
import {useChat} from '../state/room';
import {productIdOf} from './placeDetail/generic/data';

// 지도가 들어가서 내용이 화면보다 길어지면 넘기는 영역 안에서 원이 눌려 잘렸습니다. 줄어들지 않게 합니다.
const DONE_ICON: CSSProperties = {
  flexShrink: 0,
  width: '64px',
  height: '64px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-color-map-center)',
};
const WAITING_ICON: CSSProperties = {...DONE_ICON, backgroundColor: 'var(--color-background-muted)'};
const TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-done)'};
// 머리 막대가 없는 화면이라, 홈 화면에 추가해 열면 상태 표시줄 아래에서 시작하도록 위 안전 영역을 더합니다.
const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto', paddingBlockStart: 'calc(var(--spacing-10) + env(safe-area-inset-top, 0px))'};

function DoneRow({title, description}: {title: string; description: string}) {
  return (
    <Card width="100%" padding={3}>
      <HStack gap={3} vAlign="center">
        <CheckCircle />
        <VStack gap={0.5}>
          <Text weight="bold">{title}</Text>
          <Text type="supporting">
            {description}
          </Text>
        </VStack>
      </HStack>
    </Card>
  );
}

/** onClose가 있으면 수락자의 예약 확인 화면입니다. 닫아도 공유 상태는 바꾸지 않고, 다시 열 수 있습니다. */
export default function ReservedScreen({onClose}: {onClose?: () => void}) {
  const {room, me, send, isSending, host} = useChat();
  const reservation = room.reservation;
  const place = room.finalPlace;
  if (!reservation || !place) return null;
  const companions = members(room).filter((id) => id !== host);
  // 2판은 주최자 혼자라 닫기 버튼이 있어도 주최자 화면입니다. 친구 화면일 때만 "OO 님이 예약했어요"로 씁니다.
  const isGuest = me !== host;
  const isConfirmed = reservation.status === 'confirmed';
  const close = onClose ?? (() => send({type: 'closeReserved'}));
  const others = members(room).filter((id) => id !== host && id !== me);
  const products = PLACES[place].record.booking?.products ?? [];
  const product = products.find((item, index) => productIdOf(item, index) === reservation.productId);
  const hostName = nameOf(room, host);
  const title = isGuest
    ? isConfirmed
      ? `${hostName} 님이 예약했어요`
      : `${hostName} 님이 예약을 신청했어요`
    : isConfirmed
      ? '예약이 확정됐어요'
      : '예약을 신청했어요';
  const subtitle = isConfirmed
    ? isGuest
      ? '아래 내용으로 예약했어요'
      : `동행자 ${companions.length}명에게도 알렸어요`
    : '사장님이 확인하면 네이버앱 알림으로 알려 드릴게요';

  return (
    <VStack height="100%">
      <VStack gap={4} paddingInline={4} paddingBlockEnd={4} style={SCROLL}>
        <HStack hAlign="center" vAlign="center" style={isConfirmed ? DONE_ICON : WAITING_ICON}>
          {isConfirmed ? (
            <Check aria-hidden size={34} strokeWidth={3} color="var(--color-on-accent)" />
          ) : (
            <Clock aria-hidden size={32} strokeWidth={2.5} color="var(--color-icon-secondary)" />
          )}
        </HStack>
        <VStack gap={1.5}>
          <Text as="h1" weight="bold" style={TITLE}>
            {title}
          </Text>
          <Text weight="medium" color="secondary">
            {subtitle}
          </Text>
        </VStack>
        <Card variant="muted" width="100%">
          <VStack gap={3}>
            <InfoRow size="sm" label="장소" value={PLACES[place].name} />
            <InfoRow size="sm" label="일시" value={`${reservation.date} ${reservation.time}`} />
            <InfoRow size="sm" label="인원" value={`${reservation.people}명`} />
            {product && <InfoRow size="sm" label="예약 상품" value={product.title} />}
            {reservation.request && <InfoRow size="sm" label="요청 사항" value={reservation.request} />}
            <InfoRow size="sm" label="상태" value={isConfirmed ? '예약 확정' : '확정 대기'} />
            <InfoRow
              size="sm"
              label="함께 가는 사람"
              value={(isGuest ? [host, ...others] : companions).map((id) => nameOf(room, id)).join(', ')}
            />
          </VStack>
        </Card>
        <PlaceMap place={place} />
        {!isGuest && isConfirmed && <DoneRow title="동행자에게 알렸어요" description="친구들의 대화에 예약 내용을 보냈어요" />}
      </VStack>
      {/* 아래 여백 40을 고정으로 두어 버튼이 바닥에서 떠 보였습니다. 다른 화면과 같은 하단 띠로 바닥에 붙입니다(2026-12-16 설문 전 정리 1). */}
      <BottomCTA>
        <Button size="lg" variant="primary" label="채팅으로 돌아가기" width="100%" isDisabled={!isGuest && isSending} onClick={close} />
      </BottomCTA>
    </VStack>
  );
}
