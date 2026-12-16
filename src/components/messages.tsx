/** 에이전트의 말과 카드는 왼쪽에 같은 폭(--pa-chat-agent-width)까지만, 내 말은 오른쪽에 표시합니다. 누구의 말인지 자리로 나뉩니다(2026-12-16 사용자 요청). */
import type {CSSProperties, ReactNode} from 'react';
import {ChatMessage, ChatMessageBubble} from '@astryxdesign/core/Chat';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

// Text와 Markdown이 읽는 본문 글자 크기와 행간 토큰을 이 안에서만 대화 글자(16/24)로 바꿉니다. 카드 안의 글자는 그대로 둡니다.
const AGENT_TEXT: CSSProperties & Record<`--${string}`, string> = {
  width: 'fit-content', maxWidth: '100%', alignSelf: 'flex-start',
  backgroundColor: 'var(--pa-bubble-agent)', borderRadius: '20px 20px 20px 5px',
  padding: '12px 16px', wordBreak: 'keep-all', overflowWrap: 'anywhere',
  '--text-body-size': 'var(--pa-chat-text-size)',
  '--text-body-leading': 'var(--pa-chat-text-leading)',
};

// 말풍선과 카드가 함께 쓰는 폭입니다. 카드는 이 폭을 채우고, 말풍선은 글 길이만큼만 차지합니다.
const AGENT_COLUMN: CSSProperties = {maxWidth: 'var(--pa-chat-agent-width)'};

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
      <VStack gap={3} width="100%" style={AGENT_COLUMN}>
        {text && (
          <AgentText>
            <Text>{text}</Text>
          </AgentText>
        )}
        {children}
      </VStack>
    </ChatMessage>
  );
}
