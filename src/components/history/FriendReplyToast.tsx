/**
 * 친구가 답하면 채팅 아래쪽(입력창 바로 위)에 4초 동안 잠깐 뜨는 알림입니다(2026-12-15 흐름 검수 1번).
 *
 * - 채팅에는 최종 결정만 남기는 원칙(2026-12-15 사용자 요청)을 지키려고 대화 기록(feed)에는 넣지 않습니다.
 *   대신 메뉴의 작은 점만으로는 답을 놓치기 쉬워서, 누가 답했는지 잠깐 보여 주고 '보기'로 그 대화를 바로 엽니다.
 * - 모양은 네이버 지도 아래쪽 알림 띠(어두운 바탕, 둥근 모서리)를 따랐습니다.
 * - 서연 요청처럼 채팅에 카드로 오는 말은 띄우지 않습니다(model.latestFriendReply가 뺍니다).
 */
import type {CSSProperties} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {PEOPLE, type FriendId} from '../../shared/people';
import {Pressable} from '../Pressable';
import type {HistoryMessage} from './model';
import {SpeakerAvatar} from './parts';

const MotionStack = motion.create(VStack);
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

// 입력창 바로 위에 띄웁니다. 서랍(zIndex 20)보다는 아래, 헤더와 채팅보다는 위입니다.
const WRAP: CSSProperties = {
  position: 'absolute',
  insetInline: 'var(--spacing-4)',
  insetBlockEnd: 'calc(var(--pa-composer-height) + var(--spacing-2))',
  zIndex: 15,
};
const BAR: CSSProperties = {
  backgroundColor: 'color-mix(in srgb, var(--color-text-primary) 88%, transparent)',
  borderRadius: 'var(--pa-radius-notice)',
  boxShadow: 'var(--pa-composer-shadow)',
};
const ON_DARK: CSSProperties = {color: 'var(--color-background-body)'};
const ACTION: CSSProperties = {color: 'var(--color-accent-muted)', flexShrink: 0};
const MIN_0: CSSProperties = {minWidth: 0};

type FriendReplyToastProps = {
  reply: {thread: FriendId; message: HistoryMessage} | null;
  onOpen: (thread: FriendId) => void;
};

export default function FriendReplyToast({reply, onOpen}: FriendReplyToastProps) {
  const reduce = useReducedMotion();
  return (
    <VStack style={WRAP} role="status" aria-live="polite">
      <AnimatePresence>
        {reply && (
          <MotionStack
            key={reply.message.id}
            initial={{opacity: 0, y: reduce ? 0 : 12}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: reduce ? 0 : 12}}
            transition={{duration: reduce ? 0 : 0.24, ease: EASE_OUT}}>
            <Pressable
              label={`${PEOPLE[reply.thread].name} 님이 답했어요. 대화 보기`}
              onClick={() => onOpen(reply.thread)}
              isRow
              width="100%"
              style={BAR}>
              <HStack gap={3} vAlign="center" paddingInline={4} paddingBlock={3} width="100%">
                <SpeakerAvatar from={reply.thread} size="sm" />
                <VStack gap={0} width="100%" style={MIN_0}>
                  <Text size="sm" weight="bold" style={ON_DARK}>
                    {PEOPLE[reply.thread].name} 님이 답했어요
                  </Text>
                  <Text size="sm" maxLines={1} style={ON_DARK}>
                    {reply.message.text}
                  </Text>
                </VStack>
                <Text size="sm" weight="bold" style={ACTION}>
                  보기
                </Text>
              </HStack>
            </Pressable>
          </MotionStack>
        )}
      </AnimatePresence>
    </VStack>
  );
}
