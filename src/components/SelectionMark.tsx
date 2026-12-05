/**
 * 고를 수 있는 카드 오른쪽의 선택 표시입니다.
 * - circle: 지름 22 동그라미. 고르면 파란 원에 흰 체크, 고르지 않으면 회색 선만 있습니다(조건 조정, 다시 투표, 예약 완료).
 * - check: 체크 표시만 있습니다. 고르면 파랑, 고르지 않으면 연한 회색입니다(서비스 연결).
 *
 * 동그라미의 크기와 색은 토큰 값으로 인라인 스타일에 넣었습니다. Astryx에는 이런 표시만 그리는 부품이 없습니다.
 */
import type {CSSProperties} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {Check} from 'lucide-react';

const CIRCLE_ON: CSSProperties = {
  width: '22px',
  height: '22px',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent)',
};

const CIRCLE_OFF: CSSProperties = {
  ...CIRCLE_ON,
  backgroundColor: 'var(--color-background-surface)',
  border: 'var(--border-width) solid var(--pa-color-radio-border)',
};

export default function SelectionMark({isSelected, shape = 'circle'}: {isSelected: boolean; shape?: 'circle' | 'check'}) {
  if (shape === 'check') {
    return (
      <Check
        aria-hidden
        size={17}
        strokeWidth={3}
        color={isSelected ? 'var(--pa-color-selected-border)' : 'var(--color-border)'}
      />
    );
  }
  return (
    <HStack hAlign="center" vAlign="center" style={isSelected ? CIRCLE_ON : CIRCLE_OFF}>
      {isSelected && <Check aria-hidden size={13} strokeWidth={3} color="var(--color-on-accent)" />}
    </HStack>
  );
}
