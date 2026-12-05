/**
 * 대화 한 줄입니다.
 * - 내 메시지: 오른쪽 회색 말풍선 (배경 #EDEDED, 모서리 24, 안쪽 여백 12/16, 글자 14)
 * - 에이전트 메시지: 말풍선 없이 왼쪽에 글자 16(피그마는 14, 2026-12-05 팀 요청으로 키움), 또는 카드
 * 말풍선 모양은 팀 테마(chat-message-bubble)에서 정합니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {ChatMessage, ChatMessageBubble} from '@astryxdesign/core/Chat';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

// Text와 Markdown이 읽는 본문 글자 크기 토큰을 이 안에서만 16으로 바꿉니다. 카드 안의 글자는 그대로 둡니다.
const AGENT_TEXT: CSSProperties & Record<`--${string}`, string> = {'--text-body-size': 'var(--font-size-lg)'};

/** 에이전트가 하는 말(글, GPT 답)을 감쌉니다. 카드는 감싸지 않습니다. */
export function AgentText({children}: {children: ReactNode}) {
  return <VStack style={AGENT_TEXT}>{children}</VStack>;
}

export function UserMessage({children}: {children: ReactNode}) {
  return (
    <ChatMessage sender="user">
      <ChatMessageBubble>{children}</ChatMessageBubble>
    </ChatMessage>
  );
}

type AgentMessageProps = {
  /** 에이전트가 하는 말입니다. 카드만 보여 줄 때는 비워 둡니다. */
  text?: string;
  /** 말 아래에 붙는 카드나 버튼입니다. */
  children?: ReactNode;
};

export function AgentMessage({text, children}: AgentMessageProps) {
  return (
    <ChatMessage sender="assistant">
      {text && (
        <AgentText>
          <Text>{text}</Text>
        </AgentText>
      )}
      {children}
    </ChatMessage>
  );
}
