/**
 * 친구가 보낸 말 카드입니다(2판 T4, 계획서 5장).
 *
 * 2026-12-15 사용자 요청: 요청 카드가 AI가 만든 안내처럼 보이지 않게.
 * 그래서 제목·설명 없이 친구 아바타와 이름, 친구가 쓴 말 그대로를 말풍선에 담고, 답은 버튼 두 개로 합니다.
 * 답한 뒤에는 버튼 대신 무엇을 골랐는지 한 줄로 남깁니다.
 */
import {CardButton} from '../components/ActionChip';
import type {CSSProperties} from 'react';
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

/** 받은 말풍선입니다. 내 말풍선(테마 chat-message-bubble)과 같은 값을 왼쪽에 둡니다: 회색 바탕, 모서리 24, 여백 12/16, 글자 16/24. */
const BUBBLE: CSSProperties & Record<`--${string}`, string> = {
  backgroundColor: 'var(--pa-color-bubble-me)',
  borderRadius: 'var(--radius-chat)',
  padding: 'var(--spacing-3) var(--spacing-4)',
  '--text-body-size': 'var(--pa-chat-text-size)',
  '--text-body-leading': 'var(--pa-chat-text-leading)',
};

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
            <VStack style={BUBBLE}>
              <Text>{text}</Text>
            </VStack>
          </HStack>
        </VStack>
      </HStack>
      {answered && isLatest ? (
        <HStack>
          <StatusChip label={answered} kind="done" />
        </HStack>
      ) : (
        <ButtonRow>
          <CardButton
            variant="secondary"
            label="지금 후보 유지"
            width="100%"
            isDisabled={!isOpen || isSending}
            onClick={() => send({type: 'answerRequest', accept: false})}
          />
          <CardButton
            variant="primary"
            label={variant === 'region' ? '다른 지역 보기' : '추가 후보 받기'}
            width="100%"
            isDisabled={!isOpen || isSending}
            onClick={() => send({type: 'answerRequest', accept: true})}
          />
        </ButtonRow>
      )}
    </VStack>
  );
}
