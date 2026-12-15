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

export default function FeatureVote({value, onChange}: {value: string; onChange: (value: string) => void}) {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const selected = value ? value.split(MULTI_SEPARATOR) : [];
  const stride = (el: HTMLElement) => {
    const [first, second] = el.children;
    return second.getBoundingClientRect().left - first.getBoundingClientRect().left || el.clientWidth;
  };
  const move = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({left: stride(el) * i, behavior: reduced ? 'instant' : 'smooth'});
  };
  return (
    <VStack gap={2}>
      <HStack vAlign="center" hAlign="between">
        <Text size="sm" weight="bold" aria-live="polite">기능 예시 {index + 1} / {features.length}</Text>
        <HStack gap={1}>
          {[-1, 1].map(step => (
            <Button key={step} size="sm" variant="ghost" isIconOnly label={step < 0 ? '이전 예시' : '다음 예시'}
              icon={<Icon icon={step < 0 ? ChevronLeft : ChevronRight} />}
              isDisabled={!features[index + step]} onClick={() => move(index + step)} />
          ))}
        </HStack>
      </HStack>
      <HStack gap={3} ref={track} role="region" aria-label="기능 예시" style={{overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none'}}
        onScroll={({currentTarget: el}) => setIndex(Math.max(0, Math.min(features.length - 1, Math.round(el.scrollLeft / stride(el)))))}>
        {examples.map(({icon, title, rows}, i) => (
          <VStack key={title} gap={3} padding={3} aria-hidden={index !== i}
            style={{flex: '0 0 82%', minWidth: 0, scrollSnapAlign: 'center',
              marginInlineStart: i === 0 ? '9%' : undefined, marginInlineEnd: i === examples.length - 1 ? '9%' : undefined, background: 'var(--color-background-muted)', borderRadius: 'var(--pa-study-radius)'}}>
            <HStack gap={2} vAlign="center">
              <Icon icon={icon} color="accent" />
              <StatusChip label={features[i]} kind="done" />
            </HStack>
            <Text weight="bold" style={{wordBreak: 'keep-all'}}>{title}</Text>
            {rows.map(([label, text]) => <InfoRow key={label} label={label} value={text} size="sm" />)}
          </VStack>
        ))}
      </HStack>
      <Text size="sm" color="secondary" aria-live="polite">복수 선택 가능 · {selected.length}개 선택</Text>
      <ChoiceChips type="multiple" label="기억에 남는 기능" options={features.map(label => ({label, value: label}))}
        value={selected} onChange={next => onChange(next.join(MULTI_SEPARATOR))} />
    </VStack>
  );
}
