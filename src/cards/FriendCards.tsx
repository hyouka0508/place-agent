/**
 * 친구가 보낸 말 카드입니다(2판 T4, 계획서 5장).
 *
 * 2026-12-15 사용자 요청: 요청 카드가 AI가 만든 안내처럼 보이지 않게.
 * 그래서 제목·설명 없이 친구 아바타와 이름, 친구가 쓴 말 그대로를 말풍선에 담고, 답은 버튼 두 개로 합니다.
 * 답한 뒤에는 버튼 대신 무엇을 골랐는지 한 줄로 남깁니다.
 */
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ButtonRow} from '../components/cards';
import {StatusChip} from '../components/chips';
import {PersonAvatar} from '../components/PersonRow';
import {PEOPLE, type FriendId} from '../shared/people';
import {nameOf} from '../shared/room';
import type {RequestVariant} from '../shared/v2/script';
import {useChat} from '../state/room';
import {useIsLatest} from './cardHelpers';

const ANSWERED: Record<'accepted' | 'declined', Record<RequestVariant, string>> = {
  accepted: {region: '다른 지역을 찾아보기로 했어요', more: '후보를 더 받기로 했어요'},
  declined: {region: '지금 후보로 정하기로 했어요', more: '지금 후보로 정하기로 했어요'},
};

export function FriendRequestCard({entryId, from, text, variant}: {entryId: number; from: FriendId; text: string; variant: RequestVariant}) {
  const {room, send, isSending} = useChat();
  const isLatest = useIsLatest(entryId, 'friendRequest');
  const state = room.request?.state;
  const isOpen = isLatest && state === 'shown' && room.voting === 'none';
  const answered = state === 'accepted' || state === 'declined' ? ANSWERED[state][variant] : undefined;
  const name = nameOf(room, from);

  return (
    <VStack gap={3} width="100%">
      <HStack gap={2} vAlign="start">
        <PersonAvatar name={name} color={PEOPLE[from].avatarColor} />
        <VStack gap={1} width="100%">
          <Text size="sm" weight="bold">
            {name}
          </Text>
          {/* 친구가 쓴 말 그대로입니다. */}
          <HStack>
            <Card variant="muted" padding={3}>
              <Text>{text}</Text>
            </Card>
          </HStack>
        </VStack>
      </HStack>
      {answered && isLatest ? (
        <HStack>
          <StatusChip label={answered} kind="done" />
        </HStack>
      ) : (
        <ButtonRow>
          <Button
            variant="secondary"
            label="지금 후보 유지"
            width="100%"
            isDisabled={!isOpen || isSending}
            onClick={() => send({type: 'answerRequest', accept: false})}
          />
          <Button
            variant="primary"
            label={variant === 'region' ? '다른 지역 보기' : '후보 더 받기'}
            width="100%"
            isDisabled={!isOpen || isSending}
            onClick={() => send({type: 'answerRequest', accept: true})}
          />
        </ButtonRow>
      )}
    </VStack>
  );
}
