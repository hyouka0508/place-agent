/**
 * 대화 입력창입니다. 피그마 '채팅 입력' 컴포넌트(681:1336)와 같은 한 줄 모양입니다.
 *
 * Astryx의 ChatComposer는 입력칸 아래 줄에 보내기 버튼을 두는 두 줄 모양만 있어서,
 * 같은 Astryx 부품(TextInput, Button)과 공통 LiquidGlass으로 한 줄 입력창을 따로 만들었습니다.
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
import {LiquidGlass} from '../design/LiquidGlass';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {TextInput} from '@astryxdesign/core/TextInput';
import {motion, useReducedMotion} from 'motion/react';
import {uiImages} from '../assets';

// 글자 칸과 보내기 버튼은 44px이고 화살표 그림은 32px입니다.
// 글자 크기와 색은 안쪽 <input>이 읽는 토큰(--text-body-size, --color-text-primary, --color-text-secondary)을 이 칸에서만 바꿔서 정합니다.
// 바깥 유리 모양은 공통 LiquidGlass를 씁니다.
// 글자가 16px보다 작으면 iPhone이 글자 칸을 누를 때 화면을 확대합니다.
const INPUT_CONTROL = {
  height: 'var(--pa-send-button-size)',
  // 팀 테마의 입력칸 높이(52, SEED Text Input large)를 쓰지 않고, 알약 입력창(48) 안에 맞는 높이를 씁니다.
  minHeight: '0',
  backgroundColor: 'transparent',
  borderColor: 'transparent',
  boxShadow: 'none',
  paddingInline: '6px 0',
  '--text-body-size': 'var(--font-size-lg)',
  // 행간은 SEED t5와 같은 22입니다(2026-12-07).
  '--text-body-leading': 'var(--text-large-leading)',
  '--color-text-primary': 'var(--pa-color-input-text)',
  '--color-text-secondary': 'var(--pa-composer-placeholder)',
} as CSSProperties;

// ChatLayout 받침이 이미 아래 12를 두므로 그만큼 빼고 더합니다. 합이 --pa-cta-bottom(홈 막대 없으면 16, 있으면 그 높이)과 같아
// 다른 화면의 하단 버튼과 바닥 여백이 맞습니다. 전에는 12 + 34 = 46이 되어 아이폰에서 입력창이 떠 보였습니다(2026-12-16 설문 전 정리 1).
const COMPOSER_AREA: CSSProperties = {paddingInline: 'calc(var(--pa-page-inset) - var(--spacing-3))', paddingBlockEnd: 'max(var(--spacing-1), calc(var(--pa-cta-bottom) - var(--spacing-3)))'};

type ChatInputProps = {
  /** 보낼 글을 받습니다. 앞뒤 빈칸은 지운 글입니다. false로 끝나면 보내지 못한 것이라 글을 입력창에 되돌려 놓습니다. */
  onSubmit: (text: string) => void | Promise<boolean>;
  placeholder?: string;
  isDisabled?: boolean;
};

export default function ChatInput({
  onSubmit,
  placeholder = '그린이에게 물어보세요',
  isDisabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState('');
  const text = value.trim();
  const isReducedMotion = useReducedMotion();

  const submit = () => {
    if (!text || isDisabled) return;
    const sent = onSubmit(text);
    setValue('');
    // 그사이 새로 쓴 글이 있으면 덮어쓰지 않습니다.
    if (sent) void sent.then((ok) => { if (!ok) setValue((now) => now || text); });
  };

  return (
    <VStack data-pa-composer="" paddingBlockStart={2} style={COMPOSER_AREA}>
      <LiquidGlass shape="pill" elevation="floating" style={{padding: '4px 5px 4px 11px', backgroundImage: 'linear-gradient(162deg, rgba(255,255,255,.72), rgba(246,250,255,.22))'}}>
        <HStack gap={1} vAlign="center">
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
      </LiquidGlass>
    </VStack>
  );
}
