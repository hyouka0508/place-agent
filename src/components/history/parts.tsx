/**
 * 대화 기록 화면의 작은 부품입니다: 말한 사람 아바타, 말 한 줄(말풍선), 새 기록 점.
 *
 * - 색만으로 사람을 나누지 않고, 말풍선 위에 늘 이름을 씁니다(계획서 5장, 디자인시스템 리뷰 C1).
 * - 나와 그린이(내 쪽)의 말은 오른쪽, 친구와 친구 에이전트의 말은 왼쪽입니다. 피클의 에이전트끼리 대화 화면과 같은 배치입니다.
 * - 아바타 색은 대화 화면의 사람 줄(PersonRow)과 같은 토큰(--pa-color-person-*)을 씁니다. 친구 에이전트는 그 친구의 색입니다.
 */
import type {CSSProperties} from 'react';
import {Avatar} from '@astryxdesign/core/Avatar';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {mascotMedia} from '../../assets';
import type {TalkFrom} from '../../shared/v2/script';
import {clockText, speakerColor, speakerName, type HistoryMessage} from './model';

type AvatarSize = 'xsm' | 'sm' | 'md' | 24 | 32 | 36;

/** 말한 사람의 아바타입니다. 그린이는 캐릭터 그림, 사람과 친구 에이전트는 이름 첫 글자입니다. */
export function SpeakerAvatar({from, size = 32, hasAgentMark = true}: {from: TalkFrom; size?: AvatarSize; hasAgentMark?: boolean}) {
  const color = speakerColor(from);
  if (color === 'greeni') {
    return (
      <HStack style={GREENI_AVATAR}>
        <Avatar src={mascotMedia.Default.image} name="그린이" size={size} tooltip={false} />
      </HStack>
    );
  }
  // 친구 에이전트도 친구 이름 첫 글자로 그립니다(민지 님 에이전트 → 민).
  const name = from === 'minjiAgent' ? '민지' : from === 'seoyeonAgent' ? '서연' : speakerName(from);
  const colors = {
    '--pa-avatar-bg': `var(--pa-color-person-${color}-bg)`,
    '--pa-avatar-text': `var(--pa-color-person-${color}-text)`,
    flexShrink: 0,
  } as CSSProperties;
  const isAgent = hasAgentMark && (from === 'minjiAgent' || from === 'seoyeonAgent');
  return (
    <HStack style={isAgent ? {...colors, ...AGENT_AVATAR} : colors}>
      <Avatar name={name} size={size} tooltip={false} />
      {isAgent && (
        <HStack style={AGENT_MARK} aria-hidden>
          <Avatar src={mascotMedia.Default.image} name="그린이" size={16} tooltip={false} />
        </HStack>
      )}
    </HStack>
  );
}

// 친구 에이전트는 친구 아바타 오른쪽 아래에 작은 그린이 표식(16)을 붙여 사람과 구분합니다.
const AGENT_AVATAR: CSSProperties = {position: 'relative', flexShrink: 0};
const AGENT_MARK: CSSProperties = {
  position: 'absolute',
  insetBlockEnd: 'calc(var(--spacing-1) * -1)',
  insetInlineEnd: 'calc(var(--spacing-1) * -1)',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent-muted)',
  border: 'var(--spacing-0-5) solid var(--color-background-body)',
};

const GREENI_AVATAR: CSSProperties = {borderRadius: 'var(--pa-radius-full)', backgroundColor: 'var(--color-accent-muted)', flexShrink: 0};
const MIN_0: CSSProperties = {minWidth: 0};
const SHRINK_0: CSSProperties = {flexShrink: 0};

// 말풍선: 흰 배경 위 회색 상대방(--pa-bubble-agent)과 하늘색 나의 말풍선(--pa-bubble-user), 16/24 한글 본문.
const BUBBLE: CSSProperties = {
  maxWidth: '80%',
  paddingBlock: 'var(--spacing-3)',
  paddingInline: 'var(--spacing-4)',
  borderRadius: 'var(--radius-chat)',
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
  wordBreak: 'keep-all',
};
const BUBBLE_START: CSSProperties = {...BUBBLE, borderRadius: '20px 20px 20px 5px', backgroundColor: 'var(--pa-bubble-agent, var(--color-background-muted))'};
const BUBBLE_OURS: CSSProperties = {...BUBBLE, borderRadius: '20px 20px 5px 20px', backgroundColor: 'var(--pa-bubble-user, var(--color-accent-muted))'};
const BUBBLE_TEXT: CSSProperties = {
  fontSize: 'var(--pa-text-article-size)',
  lineHeight: 'var(--pa-text-article-leading)',
};

/** 말 한 줄입니다. 왼쪽 말은 아바타와 이름, 오른쪽 말은 이름(또는 설명)과 시각을 위에 씁니다. */
export function HistoryLine({message, showHead = true}: {message: HistoryMessage; showHead?: boolean}) {
  const time = clockText(message.at);
  if (message.side === 'end') {
    const label = message.caption ?? speakerName(message.from);
    return (
      <VStack gap={1} hAlign="end" width="100%">
        {showHead && (
          <Text type="supporting" size="xsm" hasTabularNumbers>
            {label} · {time}
          </Text>
        )}
        <VStack style={message.from === 'greeni' ? {...BUBBLE_OURS, backgroundColor: 'var(--pa-bubble-agent)'} : BUBBLE_OURS}>
          <Text color="primary" style={BUBBLE_TEXT}>
            {message.text}
          </Text>
        </VStack>
      </VStack>
    );
  }
  return (
    <HStack gap={2} vAlign="start" width="100%">
      <HStack style={showHead ? SHRINK_0 : HIDDEN_AVATAR} aria-hidden={!showHead}>
        <SpeakerAvatar from={message.from} />
      </HStack>
      <VStack gap={1} width="100%" style={MIN_0}>
        {showHead && (
          <HStack gap={1.5} vAlign="center">
            <Text as="span" size="xsm" weight="bold" color="primary">
              {speakerName(message.from)}
            </Text>
            <Text as="span" type="supporting" size="xsm" hasTabularNumbers>
              {time}
            </Text>
          </HStack>
        )}
        <VStack style={BUBBLE_START}>
          <Text color="primary" style={BUBBLE_TEXT}>
            {message.text}
          </Text>
        </VStack>
      </VStack>
    </HStack>
  );
}

// 같은 사람이 이어서 말하면 아바타 자리는 비워 두고 말풍선만 이어 붙입니다.
const HIDDEN_AVATAR: CSSProperties = {visibility: 'hidden', flexShrink: 0};

const DOT: CSSProperties = {
  width: 'var(--spacing-1-5)',
  height: 'var(--spacing-1-5)',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-color-critical, var(--pa-place-red))',
  flexShrink: 0,
};

// 메뉴 버튼 위에 얹는 점: 조금 크게, 흰 테두리를 둘러 유리 버튼 위에서도 보이게 합니다(네이버 앱 알림 점과 같은 방식).
const DOT_ON_BUTTON: CSSProperties = {
  ...DOT,
  width: 'var(--spacing-2)',
  height: 'var(--spacing-2)',
  border: 'var(--spacing-0-5) solid var(--color-background-body)',
  boxSizing: 'content-box',
};

const UNREAD_TEXT: CSSProperties = {
  color: 'var(--pa-color-critical, var(--pa-place-red))',
  whiteSpace: 'nowrap',
};

/** 새 기록이 있다는 작은 빨간 점입니다. 화면 읽기 프로그램에는 label을 읽어 줍니다. */
export function NewDot({label = '새 기록', isOnButton = false}: {label?: string; isOnButton?: boolean}) {
  return <HStack role="img" aria-label={label} style={isOnButton ? DOT_ON_BUTTON : DOT} />;
}

/** 색만으로 뜻을 전하지 않도록 점과 짧은 글을 함께 보여 줍니다. */
export function UnreadMark({label = '새 기록'}: {label?: string}) {
  return (
    <HStack gap={1} vAlign="center" style={SHRINK_0}>
      <HStack aria-hidden style={DOT} />
      <Text size="xsm" weight="bold" style={UNREAD_TEXT}>
        {label}
      </Text>
    </HStack>
  );
}
