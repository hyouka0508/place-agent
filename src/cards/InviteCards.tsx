/**
 * 만남 만들기와 초대 카드입니다(B01~B04). B 줄은 팀이 완성한 화면이라 항목 값이 SemiBold입니다.
 *
 * - MeetingSummaryCard (B01 만남 요약, 주최자): '초대하기'를 누르면 InviteSheet가 열립니다.
 * - InviteSheet (B02 동행자 초대): 함께 참여하는 사람을 골라 초대합니다.
 * - InvitationCard (B03 초대 수락, 동행자): 수락하기와 거절하기
 * - InviteStatusCard (B04 초대 현황, 주최자): 동행자가 응답하면 바로 바뀝니다.
 */
import {ActionChip} from '../components/ActionChip';
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {naverServiceIcons, uiImages} from '../assets';
import {ButtonRow, CardTitle, InfoRow} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import PersonRow from '../components/PersonRow';
import PlaceSheet from '../components/PlaceSheet';
import {MEETING, PEOPLE, USER_IDS, type UserId} from '../shared/people';
import {fullNameOf, nameOf} from '../shared/room';
import {useChat} from '../state/room';
import {ProgressSummary} from './progress';

// B 카드의 제목과 항목 사이 간격은 28입니다. Stack의 간격 단계에 없어서 토큰을 인라인 스타일로 씁니다.

export function MeetingRows({withHost = false}: {withHost?: boolean}) {
  const {room, host} = useChat();
  return (
    <VStack gap={3}>
      {withHost && <InfoRow label="주최자" value={fullNameOf(room, host)} weight="semibold" />}
      <InfoRow label="날짜" value={MEETING.dateTime} weight="semibold" />
      <InfoRow label="지역" value="조건 모은 뒤 확정" weight="semibold" />
      <InfoRow label="인원" value={`${MEETING.size}명`} weight="semibold" />
    </VStack>
  );
}

export function MeetingSummaryCard() {
  const {room, me, host} = useChat();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isDone = room.invited || me !== host;
  const companions = USER_IDS.filter((id) => id !== host)
    .map((id) => nameOf(room, id))
    .join('·');

  // 2026-12-15 V1 검토: 초대가 끝난 뒤에는 글 없는 버튼 대신, 테두리 없는 회색 안내 카드로 보여 줍니다.
  if (isDone) {
    return (
      <Card width="100%" variant="muted">
        <VStack gap={5}>
          <CardTitle title="만남 요약" description={`${companions} 님을 초대했어요.`} />
          <MeetingRows />
        </VStack>
      </Card>
    );
  }

  return (
    <Card width="100%">
      <VStack gap={5}>
        <CardTitle title="만남 요약" description="동행자 두 분을 초대하면 각자 조건을 보낼 수 있어요." />
        <MeetingRows />
        <ActionChip variant="primary" label="초대하기" width="100%" onClick={() => setIsSheetOpen(true)}>
          {/* SEED Medium 버튼: 아이콘 16, 아이콘과 글자 사이 6, 글자 14 Bold */}
          <HStack gap={1.5} vAlign="center">
            <img src={uiImages.userPlus} alt="" width={16} height={16} />
            <Text type="label" size="base" weight="bold" color="inherit">
              초대하기
            </Text>
          </HStack>
        </ActionChip>
      </VStack>
      <InviteSheet isOpen={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </Card>
  );
}

function InviteSheet({isOpen, onOpenChange}: {isOpen: boolean; onOpenChange: (isOpen: boolean) => void}) {
  const {room, send, isSending, host} = useChat();
  const companions = USER_IDS.filter((id) => id !== host);
  const [invitees, setInvitees] = useState<string[]>(companions);

  const invite = () => {
    send({type: 'invite', invitees: invitees as UserId[]});
    onOpenChange(false);
  };

  return (
    <PlaceSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="동행자 초대"
      description="이번 모임에 함께할 두 사람을 모두 골라 주세요."
      footer={
        <Button
          size="lg"
          variant="primary"
          label={invitees.length === companions.length ? '2명 초대하기' : '두 사람을 모두 골라 주세요'}
          width="100%"
          isDisabled={invitees.length !== companions.length || isSending}
          onClick={invite}
        />
      }>
      <VStack gap={6} paddingInline={4}>
        <VStack gap={3}>
          <Text type="supporting" weight="bold">
            함께 참여하는 사람
          </Text>
          <ChoiceChips
            label="함께 참여하는 사람"
            type="multiple"
            options={companions.map((id) => ({
              value: id,
              label: invitees.includes(id) ? `${fullNameOf(room, id)} ✓` : fullNameOf(room, id),
            }))}
            value={invitees}
            onChange={setInvitees}
          />
        </VStack>
        {/* 연락처 불러오기는 동작하지 않습니다. 모양만 보여 줍니다. */}
        <Card variant="contacts" width="100%">
          <HStack gap={3} vAlign="center">
            <Card variant="iconSlot" padding={1.5}>
              <img src={naverServiceIcons.contacts} alt="" width={24} height={24} />
            </Card>
            <VStack gap={0.5} width="100%">
              <Text weight="bold">네이버 주소록</Text>
              <Text type="supporting">
                이번 실험에서는 연락처를 불러오지 않아요.
              </Text>
            </VStack>
          </HStack>
        </Card>
      </VStack>
    </PlaceSheet>
  );
}

export function InvitationCard() {
  const {room, me, send, isSending} = useChat();
  const invite = room.people[me].invite;
  const [confirmDecline, setConfirmDecline] = useState(false);
  const isPending = invite === 'pending';

  return (
    <Card width="100%">
      <VStack gap={5}>
        {/* '초대' 이름표는 제목에 붙은 표시라서 제목과 한 묶음으로 둡니다(후보 카드의 순위 이름표와 이름 사이처럼 8). */}
        <VStack gap={2}>
          <HStack>
            <StatusChip label="초대" kind="done" />
          </HStack>
          <CardTitle title={MEETING.title} description="수락하면 내가 공개한 조건만 전달돼요" />
        </VStack>
        <MeetingRows withHost />
        {isPending && confirmDecline && <Text>거절하면 모임에서 빠져요. 추천이 시작되기 전까지 다시 참여할 수 있어요.</Text>}
        {isPending ? (
          <ButtonRow>
            <ActionChip
              variant="secondary"
              label={confirmDecline ? '거절 확정' : '거절하기'}
              width="100%"
              isDisabled={isSending}
              onClick={() => confirmDecline ? send({type: 'respondInvite', accept: false}) : setConfirmDecline(true)}
            />
            <ActionChip
              variant="primary"
              label={confirmDecline ? '돌아가기' : '수락하기'}
              width="100%"
              isDisabled={isSending}
              onClick={() => confirmDecline ? setConfirmDecline(false) : send({type: 'respondInvite', accept: true})}
            />
          </ButtonRow>
        ) : invite === 'declined' && room.recommend === 'none' ? (
          <ActionChip variant="secondary" label="다시 참여하기" width="100%" isDisabled={isSending}
            onClick={() => send({type: 'respondInvite', accept: true})} />
        ) : (
          <ActionChip variant="secondary" label={invite === 'declined' ? '거절했어요' : '수락했어요'} width="100%" isDisabled />
        )}
      </VStack>
    </Card>
  );
}

const INVITE_CHIP = {
  host: {label: '수락', kind: 'done'},
  accepted: {label: '수락', kind: 'done'},
  pending: {label: '대기', kind: 'waiting'},
  declined: {label: '거절', kind: 'waiting'},
  none: {label: '초대 안 함', kind: 'waiting'},
} as const;

export function InviteStatusCard() {
  const {room, host} = useChat();
  const people = USER_IDS.filter((id) => room.people[id].invite !== 'none');
  const accepted = people.filter((id) => ['host', 'accepted'].includes(room.people[id].invite)).length;

  return (
    <Card width="100%">
      <VStack gap={5}>
        <VStack gap={3}>
          <Text as="h3" size="xl" weight="bold">
            초대 현황
          </Text>
          <ProgressSummary label="초대를 받아들인 사람" text={`현재 ${accepted}명이 초대됐어요.`} value={accepted} max={people.length} />
        </VStack>
        <VStack gap={3}>
          {people.map((id) => {
            const chip = INVITE_CHIP[room.people[id].invite];
            return (
              <PersonRow
                key={id}
                name={fullNameOf(room, id)}
                description={id === host ? '초대자' : '동행자'}
                color={PEOPLE[id].avatarColor}
                end={<StatusChip label={chip.label} kind={chip.kind} />}
              />
            );
          })}
        </VStack>
      </VStack>
    </Card>
  );
}
