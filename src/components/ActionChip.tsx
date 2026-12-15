/**
 * 대화 안의 버튼과 칩을 두 가지로 나눕니다(2026-12-16 설문 준비, 사용자 요청 4번).
 *
 * - CardButton: 카드 안에서 그 카드의 내용에 대해 하는 일(정하기, 예약하기, 동의하기, 상세보기)입니다.
 *   네이버 버튼처럼 모서리 8, 카드 안 큰 버튼은 높이 40(md), 후보 카드처럼 좁은 줄은 높이 36(sm)입니다. 글자 14 Bold.
 *   기본 너비는 카드 너비(100%)이고, 두 개를 나란히 둘 때는 ButtonRow(간격 8)로 감쌉니다.
 * - ActionChip: 대화를 이어 가는 선택(추가 후보 받기, 추천 문장)입니다. 카드 밖, 말 아래에 알약 모양으로 놓습니다.
 *   높이 34, 흰 바탕에 1px 선, 글자 14 Medium(팀 테마 button 'size:sm+variant:suggest'). 줄이 넘치면 옆으로 넘깁니다(SuggestionRow).
 *
 * 접근성 이름과 키보드 동작은 Astryx Button이 처리합니다.
 */
import type {ComponentProps, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';

type ButtonProps = ComponentProps<typeof Button>;

/** 카드 안 버튼입니다. 크기를 적지 않으면 md(40), 너비를 적지 않으면 카드 너비입니다. */
export function CardButton({size = 'md', width = '100%', ...props}: ButtonProps) {
  return <Button {...props} size={size} width={width} />;
}

/** 카드 밖 제안 칩입니다. 글자 길이만큼의 너비이고, 늘 한 줄로 씁니다. */
export function ActionChip({style, ...props}: Omit<ButtonProps, 'variant' | 'size' | 'width'>) {
  return <Button {...props} variant="suggest" size="sm" width="fit-content" style={{flexShrink: 0, whiteSpace: 'nowrap', ...style}} />;
}

// 칩 줄은 말과 같은 왼쪽 끝에서 시작하고, 넘치면 옆으로 넘깁니다. 누를 때 작아지는 칩이 잘리지 않게 위아래 2를 둡니다.
const ROW = {overflowX: 'auto', scrollbarWidth: 'none', paddingBlock: 'var(--spacing-0-5)'} as const;

/** 말 아래 제안 칩 줄입니다. */
export function SuggestionRow({label, children}: {label: string; children: ReactNode}) {
  return (
    <HStack gap={2} role="group" aria-label={label} style={ROW}>
      {children}
    </HStack>
  );
}
