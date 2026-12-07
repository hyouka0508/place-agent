/**
 * 진행 막대와 그 아래 줄입니다(초대 현황 B04, 조건 취합 현황 D01).
 * 막대는 높이 6, 회색 바탕에 파란 막대이고, 아래 줄은 왼쪽 설명 14 회색과 오른쪽 'N / M' 14 Bold 파랑입니다.
 * 글자는 SEED의 입력 칸 설명 글(14/19, 굵기 400)과 같습니다(2026-12-07 팀 요청으로 12에서 바꿈).
 *
 * 막대의 높이와 색은 토큰 값을 인라인 스타일로 넣었습니다. Astryx ProgressBar는 높이와 바탕색을 바꾸는 속성이 없습니다.
 */
import type {CSSProperties} from 'react';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

const TRACK: CSSProperties = {
  height: '6px',
  borderRadius: '3px',
  backgroundColor: 'var(--color-border)',
  overflow: 'hidden',
};

export function ProgressSummary({label, text, value, max}: {label: string; text: string; value: number; max: number}) {
  const fill: CSSProperties = {
    width: `${max > 0 ? (value / max) * 100 : 0}%`,
    height: '100%',
    borderRadius: '3px',
    backgroundColor: 'var(--color-accent)',
  };
  return (
    <VStack gap={3}>
      <HStack style={TRACK} role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
        <HStack style={fill} />
      </HStack>
      <HStack hAlign="between" vAlign="center">
        <Text color="secondary">
          {text}
        </Text>
        <Text weight="bold" color="accent">
          {value} / {max}
        </Text>
      </HStack>
    </VStack>
  );
}
