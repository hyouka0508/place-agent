import {useRef, useState} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Bell, ChevronLeft, ChevronRight, MapPin, Users, Utensils, Wallet} from 'lucide-react';
import {useReducedMotion} from 'motion/react';
import {ChoiceChips, StatusChip} from '../components/chips';
import {InfoRow} from '../components/cards';
import {features} from './study';
import {MULTI_SEPARATOR} from './core';

const examples = [
  {icon: Wallet, title: '연결한 기록으로 조건을 채웠어요', rows: [['출발지', '잠실역'], ['예산', '2~3만 원']]},
  {icon: MapPin, title: '강남역에서 만나면 어때요?', rows: [['가장 긴 이동 시간', '35분'], ['환승', '최대 1회']]},
  {icon: Users, title: '세 분의 조건을 모았어요', rows: [['선호 메뉴', '한식 · 일식'], ['피하고 싶은 것', '시끄러운 곳']]},
  {icon: Utensils, title: '이 식당을 추천하는 이유예요', rows: [['메뉴', '모두 좋아하는 한식'], ['분위기', '조용한 개별 룸']]},
  {icon: Bell, title: '이제 출발할 시간이에요', rows: [['출발', '오후 6시 25분'], ['약속', '오후 7시 · 강남역']]},
];

/** 카드 너비(트랙 너비의 82%)와 양 끝 여백(9%)입니다. 가운데 카드 양옆으로 이웃 카드가 조금 보입니다. */
const CARD = '82%';
const EDGE = '9%';

export default function FeatureVote({value, onChange}: {value: string; onChange: (value: string) => void}) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const selected = value ? value.split(MULTI_SEPARATOR) : [];
  // 카드 사이 간격까지 더한 한 칸의 길이입니다. 첫 카드 여백(9%) 덕분에 i번째 카드가 가운데 오는 위치는 i × 한 칸입니다.
  const stride = (el: HTMLElement) => {
    const [first, second] = el.children;
    return (second && first ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : 0) || el.clientWidth;
  };
  const move = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({left: stride(el) * i, behavior: reduced ? 'instant' : 'smooth'});
  };
  return (
    <VStack gap={3}>
      <VStack gap={2}>
        <HStack vAlign="center" hAlign="between">
          <Text weight="bold" aria-live="polite">기능 예시 {index + 1} / {features.length}</Text>
          <HStack gap={1}>
            {[-1, 1].map(step => (
              <Button key={step} size="sm" variant="ghost" isIconOnly label={step < 0 ? '이전 예시' : '다음 예시'}
                icon={<Icon icon={step < 0 ? ChevronLeft : ChevronRight} />}
                isDisabled={!features[index + step]} onClick={() => move(index + step)} />
            ))}
          </HStack>
        </HStack>
        {/*
          가로로만 넘깁니다. iPhone에서 카드 위를 대각선으로 끌면 세로 목록과 가로 카드가 함께 움직여 화면이 흔들렸습니다.
          touch-action: pan-x로 카드 위에서 시작한 끌기는 가로로만 받고, 세로 넘김은 카드 밖에서 합니다.
          overflowY: hidden은 overflowX: auto가 세로 넘김까지 켜는 것을 막습니다. 한 번 밀면 한 장씩 넘어갑니다(scrollSnapStop).
        */}
        <HStack gap={3} ref={track} role="region" aria-label="기능 예시" vAlign="stretch"
          style={{overflowX: 'auto', overflowY: 'hidden', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', touchAction: 'pan-x', overscrollBehaviorX: 'contain'}}
          onScroll={({currentTarget: el}) => setIndex(Math.max(0, Math.min(examples.length - 1, Math.round(el.scrollLeft / stride(el)))))}>
          {examples.map(({icon, title, rows}, i) => (
            <VStack key={title} gap={3} padding={4} aria-hidden={index !== i}
              style={{flex: `0 0 ${CARD}`, minWidth: 0, boxSizing: 'border-box', scrollSnapAlign: 'center', scrollSnapStop: 'always',
                marginInlineStart: i === 0 ? EDGE : undefined, marginInlineEnd: i === examples.length - 1 ? EDGE : undefined,
                background: 'var(--color-background-muted)', borderRadius: 'var(--pa-study-radius)'}}>
              <HStack gap={2} vAlign="center">
                <Icon icon={icon} color="accent" />
                <StatusChip label={features[i]} kind="done" />
              </HStack>
              <Text weight="bold" style={{wordBreak: 'keep-all'}}>{title}</Text>
              <VStack gap={2}>
                {rows.map(([label, text]) => <InfoRow key={label} label={label} value={text} size="sm" />)}
              </VStack>
            </VStack>
          ))}
        </HStack>
      </VStack>
      {/* 질문이 '모두 골라 주세요'라서 여러 개 고를 수 있다는 줄은 따로 두지 않습니다(iPhone SE 한 화면에 들어가도록). */}
      <ChoiceChips type="multiple" label="기억에 남는 기능" options={features.map(label => ({label, value: label}))}
        value={selected} onChange={next => onChange(next.join(MULTI_SEPARATOR))} />
    </VStack>
  );
}
