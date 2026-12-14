/**
 * 온보딩 화면(A02~A04-2)이 함께 쓰는 틀입니다.
 *
 * - OnboardingFrame: 위에서부터 상태 표시줄, 뒤로 가기 줄, 내용(위아래로 넘기기), 아래 고정 버튼 순서입니다.
 * - StepBar: 진행 막대(높이 4, 회색 바탕에 파란 막대)입니다. 단계마다 3분의 1씩 찹니다.
 * - OnboardingTitle: 제목 24 Bold와 설명 14 회색입니다.
 *
 * 내용 칸이 남은 높이를 채우고 넘치면 위아래로 넘기도록 인라인 스타일을 넣었습니다.
 * Astryx Stack에는 넘기기를 정하는 속성이 없습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChevronLeft} from 'lucide-react';

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto'};
const TRACK: CSSProperties = {
  height: '4px',
  borderRadius: '2px',
  backgroundColor: 'var(--color-border-emphasized)',
  overflow: 'hidden',
};

type OnboardingFrameProps = {
  /** 뒤로 가기를 누르면 부릅니다. 없으면 버튼을 숨깁니다. */
  onBack?: () => void;
  /** 오른쪽 위의 단계 글입니다. 예: 1 / 3 */
  step?: number;
  section?: string;
  children: ReactNode;
  /** 아래에 고정할 버튼입니다(높이 52). */
  footer: ReactNode;
};

export function OnboardingFrame({onBack, step, section, children, footer}: OnboardingFrameProps) {
  return (
    <VStack height="100%">
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center">
        {onBack ? (
          <Button
            variant="ghost"
            isIconOnly
            label="뒤로 가기"
            icon={<Icon icon={ChevronLeft} size="lg" />}
            onClick={onBack}
          />
        ) : (
          section ? <Text weight="bold" color="accent">{section}</Text> : <HStack />
        )}
        {step !== undefined && (
          <Text weight="bold" color="secondary">
            {step} / 3
          </Text>
        )}
      </HStack>
      {step !== undefined && <StepBar step={step} />}
      <VStack style={SCROLL}>{children}</VStack>
      <VStack paddingInline={4} paddingBlockStart={4} paddingBlockEnd={10}>
        {footer}
      </VStack>
    </VStack>
  );
}

export function StepBar({step}: {step: number}) {
  const fill: CSSProperties = {
    width: `${(step / 3) * 100}%`,
    height: '100%',
    borderRadius: '2px',
    backgroundColor: 'var(--pa-color-selected-border)',
  };
  return (
    <VStack paddingInline={4} paddingBlock={2}>
      <HStack style={TRACK} role="progressbar" aria-valuenow={step} aria-valuemin={0} aria-valuemax={3} aria-label="온보딩 단계">
        <HStack style={fill} />
      </HStack>
    </VStack>
  );
}

export function OnboardingTitle({title, description}: {title: string; description?: string}) {
  return (
    <VStack gap={1.5} paddingInline={4} paddingBlock={5}>
      <Text as="h1" size="2xl" weight="bold">
        {title}
      </Text>
      {description && <Text color="secondary">{description}</Text>}
    </VStack>
  );
}
