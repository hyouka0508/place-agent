/**
 * 대화 안 카드에 함께 쓰는 조각입니다. 카드 바탕은 Astryx Card를 그대로 씁니다.
 * (흰 배경, 선 1.5 #E5E7EB, 모서리 16, 안쪽 여백 16은 팀 테마에서 정합니다.)
 *
 * - CardTitle: 카드 제목 20 Bold와 설명 13 Medium 회색
 * - InfoRow: 왼쪽 이름 14 Medium 회색, 오른쪽 값 14 Bold (작은 줄은 13)
 * - ButtonRow: 같은 너비로 나란히 놓는 버튼 줄 (간격 8)
 * - NoticeBand: 알림 띠. 주황(warning)과 파랑(info)이 있습니다. 글자 12 Medium
 * - StatusBand: 회색 진행 상황 띠. 굵은 첫 줄과 회색 둘째 줄
 * - SectionLabel: 카드 안 작은 제목 (13 Bold 회색)
 * - BulletList: 점이 붙은 목록 (선택 근거, 나에게 맞는 점)
 */
import {Children, type CSSProperties, type ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

type CardTitleProps = {
  title: string;
  description?: string;
};

export function CardTitle({title, description}: CardTitleProps) {
  return (
    <VStack gap={1.5}>
      <Text as="h3" size="lg" weight="bold">
        {title}
      </Text>
      {description && (
        <Text type="supporting" weight="medium" color="secondary">
          {description}
        </Text>
      )}
    </VStack>
  );
}

type InfoRowProps = {
  label: string;
  value: string;
  /** sm은 글자 13입니다(지역 카드, 추천 근거 시트, 예약 완료 요약). */
  size?: 'sm' | 'md';
  /** B 화면(팀이 완성한 화면)은 값이 SemiBold입니다. */
  weight?: 'bold' | 'semibold';
  /** 값을 회색으로 씁니다. 예: 응답 뒤 계산 */
  isValueMuted?: boolean;
};

export function InfoRow({label, value, size = 'md', weight = 'bold', isValueMuted = false}: InfoRowProps) {
  const textSize = size === 'sm' ? 'supporting' : undefined;
  return (
    <HStack hAlign="between" vAlign="center" gap={3}>
      <Text type={textSize} weight="medium" color="secondary">
        {label}
      </Text>
      {/* supporting 글자는 기본 색이 회색이라 값의 색을 직접 정합니다. */}
      <Text type={textSize} weight={weight} color={isValueMuted ? 'secondary' : 'primary'} justify="end">
        {value}
      </Text>
    </HStack>
  );
}

/*
 * 화면 맨 아래 버튼 띠입니다. 휴대폰 틀 흐름의 마지막 줄로 두어 틀 바닥에 딱 붙고(창에 고정하지 않음),
 * 아래 여백은 --pa-cta-bottom 하나로 맞춥니다: 홈 막대가 없으면 16, 있으면 그 높이(아이폰 34)만큼만 띄웁니다.
 * 사파리에서 버튼이 바닥에서 떠 보이던 문제를 막으려고 모든 하단 버튼이 이 띠를 씁니다(2026-12-16 설문 전 정리 1).
 */
const BOTTOM_CTA: CSSProperties = {
  paddingInline: 'var(--pa-page-inset)',
  flexShrink: 0,
  paddingBlockEnd: 'var(--pa-cta-bottom)',
  backgroundColor: 'var(--color-background-body)',
};
const BOTTOM_CTA_DIVIDER: CSSProperties = {...BOTTOM_CTA, borderBlockStart: 'var(--border-width) solid var(--color-border)'};

/** 안에는 Button size="lg" width="100%"를 둡니다. hint는 버튼 위 한 줄 안내입니다. */
export function BottomCTA({children, hint, hasDivider = false}: {children: ReactNode; hint?: string; hasDivider?: boolean}) {
  return (
    <VStack gap={2} hAlign="center" paddingBlockStart={3} style={hasDivider ? BOTTOM_CTA_DIVIDER : BOTTOM_CTA}>
      {hint && (
        <Text size="sm" color="secondary">
          {hint}
        </Text>
      )}
      {children}
    </VStack>
  );
}

/**
 * 버튼마다 width="100%"를 주면 줄 안에서 같은 너비로 나뉩니다.
 * 전에는 가로로 넘기는 영역(overflowX auto)이라, 카드 안에서 버튼 줄만 옆으로 밀리는 일이 있어 뺐습니다(2026-12-16 설문 전 정리 2).
 * 좁은 화면(320)에서 '서울역으로 정하기'처럼 긴 버튼 글이 말줄임으로 잘려서(2026-12-16 검수), 두 버튼의 글이 한 줄에 다 들어가지 않으면
 * 버튼을 한 줄에 하나씩 놓습니다. 칸마다 글 길이(fit-content)보다 줄어들지 않고, 같은 줄에서는 같은 너비로 나뉩니다.
 */
const ROW_ITEM: CSSProperties = {flex: '1 1 0', minWidth: 'fit-content'};

export function ButtonRow({children, gap = 2}: {children: ReactNode; gap?: 2 | 3}) {
  return (
    <HStack gap={gap} vAlign="center" wrap="wrap">
      {Children.toArray(children).map((child, index) => (
        <HStack key={index} style={ROW_ITEM}>
          {child}
        </HStack>
      ))}
    </HStack>
  );
}

/** 알림 띠입니다. 예: '지원 님 조건이 아직 없어 두 분 조건으로 먼저 추천했어요.' */
export function NoticeBand({children, tone = 'warning'}: {children: string; tone?: 'warning' | 'info'}) {
  return (
    <Card variant={tone === 'info' ? 'noticeInfo' : 'notice'} width="100%">
      <Text color="inherit">
        {children}
      </Text>
    </Card>
  );
}

/** 회색 진행 상황 띠입니다. 예: '3명 중 2명이 조건을 보냈어요' / '지원 님의 응답을 기다리고 있어요.' */
export function StatusBand({title, description, end}: {title: string; description?: string; end?: string}) {
  if (end) {
    return (
      <Card variant="band" width="100%">
        <HStack hAlign="between" vAlign="center" gap={2} wrap="wrap" style={{wordBreak: 'keep-all'}}>
          <Text weight="bold" color="primary">
            {title}
          </Text>
          <Text color="secondary">
            {end}
          </Text>
        </HStack>
      </Card>
    );
  }
  return (
    <Card variant="band" width="100%">
      <VStack gap={1.5}>
        <Text weight="bold" color="inherit">
          {title}
        </Text>
        {description && <Text color="secondary">{description}</Text>}
      </VStack>
    </Card>
  );
}

/** 카드 안 작은 제목입니다. 예: 만남 맥락, 그대로인 후보 */
export function SectionLabel({children, size = 'md'}: {children: string; size?: 'sm' | 'md'}) {
  return size === 'sm' ? (
    <Text size="sm" weight="bold" color="secondary">
      {children}
    </Text>
  ) : (
    <Text type="supporting" weight="bold" color="secondary">
      {children}
    </Text>
  );
}

const BULLET_COLORS = {
  accent: 'var(--pa-color-selected-border)',
  fit: 'var(--pa-color-fit-text)',
  warning: 'var(--color-text-warning)',
} as const;

// 목록 앞 점(지름 5)입니다. Astryx에 점만 그리는 부품이 없어서 토큰 색으로 칠합니다.
function bulletStyle(color: keyof typeof BULLET_COLORS): CSSProperties {
  return {
    width: '5px',
    height: '5px',
    flexShrink: 0,
    marginBlockStart: '7px',
    borderRadius: 'var(--pa-radius-full)',
    backgroundColor: BULLET_COLORS[color],
  };
}

/** 점이 붙은 목록입니다. 제목 색은 점 색과 같습니다(선택 근거는 회색 제목에 파란 점). */
export function BulletList({
  title,
  items,
  color = 'accent',
  titleColor,
}: {
  title?: string;
  items: string[];
  color?: keyof typeof BULLET_COLORS;
  titleColor?: string;
}) {
  return (
    <VStack gap={1.5}>
      {title && (
        <Text size="sm" weight="bold" color={titleColor ? 'inherit' : 'secondary'} style={titleColor ? {color: titleColor} : undefined}>
          {title}
        </Text>
      )}
      {items.map((item) => (
        <HStack key={item} gap={2} vAlign="start">
          <VStack style={bulletStyle(color)} />
          <Text type="supporting" weight="medium">
            {item}
          </Text>
        </HStack>
      ))}
    </VStack>
  );
}
