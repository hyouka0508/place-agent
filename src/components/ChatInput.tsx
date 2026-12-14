/**
 * 대화 입력창입니다. 피그마 '채팅 입력' 컴포넌트(681:1336)와 같은 한 줄 모양입니다.
 *
 * Astryx의 ChatComposer는 입력칸 아래 줄에 보내기 버튼을 두는 두 줄 모양만 있어서,
 * 같은 Astryx 부품(Card, TextInput, Button)으로 한 줄 입력창을 따로 만들었습니다.
 * 대화 틀(ChatLayout)의 composer 자리에 넣으면, 휴대폰 키보드가 올라올 때 입력창이 키보드 위에 붙는 처리는
 * ChatLayout이 그대로 해 줍니다.
 *
 * - 글자가 없으면 보내기 버튼이 연한 파란색이고, 눌러도 보내지 않습니다.
 * - 한글을 조합하는 중에 누른 Enter로는 보내지 않습니다(TextInput의 onEnter가 걸러 줍니다).
 *
 * 글자 칸의 테두리와 배경을 없애는 값은 controlStyle(인라인 스타일)로 넣었습니다.
 * Astryx 테마는 TextInput에 새 크기나 종류를 더할 수 없고, 테마 전체의 입력칸을 바꾸면 다른 화면의 입력칸도 바뀝니다.
 */
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {TextInput} from '@astryxdesign/core/TextInput';
import {motion, useReducedMotion} from 'motion/react';
import {uiImages} from '../assets';

// 글자 칸: 테두리와 배경 없이, 높이 32, 좌우 8, 글자 16 #222, 안내 글자는 SEED fg.placeholder 색
// 글자 크기와 색은 안쪽 <input>이 읽는 토큰(--text-body-size, --color-text-primary, --color-text-secondary)을 이 칸에서만 바꿔서 정합니다.
// 바깥 유리 모양(선, 그림자, 흐림)은 팀 테마의 Card variant:composer에 있습니다.
// 글자가 16px보다 작으면 iPhone이 글자 칸을 누를 때 화면을 확대합니다.
const INPUT_CONTROL = {
  height: 'var(--pa-send-button-size)',
  // 팀 테마의 입력칸 높이(52, SEED Text Input large)를 쓰지 않고, 알약 입력창(48) 안에 맞는 높이를 씁니다.
  minHeight: '0',
  backgroundColor: 'transparent',
  borderColor: 'transparent',
  boxShadow: 'none',
  paddingInline: 'var(--spacing-2)',
  '--text-body-size': 'var(--font-size-lg)',
  // 행간은 SEED t5와 같은 22입니다(2026-12-07).
  '--text-body-leading': 'var(--text-large-leading)',
  '--color-text-primary': 'var(--pa-color-input-text)',
  '--color-text-secondary': 'var(--pa-composer-placeholder)',
} as CSSProperties;

const COMPOSER_AREA: CSSProperties = {paddingBlockEnd: 'var(--spacing-7)'};

type ChatInputProps = {
  /** 보낼 글을 받습니다. 앞뒤 빈칸은 지운 글입니다. */
  onSubmit: (text: string) => void;
  placeholder?: string;
  isDisabled?: boolean;
};

export default function ChatInput({
  onSubmit,
  placeholder = 'AI Agent에게 물어보세요',
  isDisabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState('');
  const text = value.trim();
  const isReducedMotion = useReducedMotion();

  const submit = () => {
    if (!text || isDisabled) return;
    onSubmit(text);
    setValue('');
  };

  return (
    // 입력 영역: 위 16, 좌우 16, 아래 40 (좌우와 아래는 ChatLayout이 넣는 여백 12를 더한 값)
    // 아래 28은 Stack의 간격 단계에 없어서 토큰(--spacing-7)을 인라인 스타일로 넣었습니다.
    <VStack paddingBlockStart={4} paddingInline={1} style={COMPOSER_AREA}>
      <Card variant="composer">
        <HStack gap={3} vAlign="center">
          <TextInput
            label="메시지"
            isLabelHidden
            value={value}
            onChange={next => setValue(next.slice(0, 500))}
            onEnter={submit}
            placeholder={placeholder}
            enterKeyHint="send"
            autoComplete="off"
            width="100%"
            isDisabled={isDisabled}
            controlStyle={INPUT_CONTROL}
          />
          {/* 그림을 icon 자리에 넣으면 Astryx가 16px로 줄이므로, 버튼 내용으로 넣고 그림의 alt를 버튼 이름으로 씁니다. */}
          {/* 보낼 글이 생겨 버튼이 파랗게 바뀔 때 살짝 커졌다 돌아옵니다(2026-12-07 팀 요청). 회색으로 돌아갈 때는 움직이지 않습니다. */}
          <Button variant="send" label="보내기" isDisabled={isDisabled || !text} onClick={submit}>
            <motion.img
              key={text ? 'active' : 'idle'}
              src={text ? uiImages.sendActive : uiImages.sendIdle}
              alt="보내기"
              width={32}
              height={32}
              initial={text && !isReducedMotion ? {scale: 0.7} : false}
              animate={{scale: 1}}
              transition={{type: 'spring', bounce: 0.5, visualDuration: 0.25}}
            />
          </Button>
        </HStack>
      </Card>
    </VStack>
  );
}
