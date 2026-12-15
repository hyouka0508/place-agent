/**
 * 참가자 한 사람의 줄입니다. 피그마 D01 '조건 취합 현황' 카드의 '사람' 줄(737:1264)과 같은 모양입니다.
 * 아바타(지름 36, 이름 첫 글자) · 이름 14 Bold · 설명 11 · 오른쪽 칩이나 버튼 순서입니다.
 *
 * 아바타 색은 사람마다 다릅니다(유아라 파랑, 심재연 초록, 유지원 주황).
 * Astryx Avatar에는 색을 고르는 속성이 없어서, 감싼 칸에서 팀 테마가 읽는 색 토큰(--pa-avatar-bg, --pa-avatar-text)을
 * 인라인 스타일로 바꿉니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Avatar} from '@astryxdesign/core/Avatar';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

// 오른쪽 칩이나 버튼은 이름 칸이 넓어도 줄어들지 않게 합니다.
const END: CSSProperties = {flexShrink: 0};
// 설명이 두 줄이 될 때 '매운 음/식'처럼 낱말 가운데서 끊지 않습니다. 아주 긴 낱말만 어디서든 끊습니다(2026-12-16 검수).
const KEEP_WORDS: CSSProperties = {wordBreak: 'keep-all', overflowWrap: 'anywhere'};

export type PersonColor = 'blue' | 'green' | 'orange';

type PersonRowProps = {
  name: string;
  /** 이름 아래 작은 글입니다. 예: 주최자 · 조건 5개 */
  description: string;
  color: PersonColor;
  /** 오른쪽 끝에 놓을 칩이나 버튼입니다. */
  end?: ReactNode;
};

function avatarColors(color: PersonColor): CSSProperties {
  return {
    '--pa-avatar-bg': `var(--pa-color-person-${color}-bg)`,
    '--pa-avatar-text': `var(--pa-color-person-${color}-text)`,
  } as CSSProperties;
}

/** 사람 색 아바타만 그립니다(친구가 보낸 말 카드). */
export function PersonAvatar({name, color, size = 'md'}: {name: string; color: PersonColor; size?: 'sm' | 'md'}) {
  return (
    <HStack style={{...avatarColors(color), flexShrink: 0}}>
      <Avatar name={name} size={size} tooltip={false} />
    </HStack>
  );
}

export default function PersonRow({name, description, color, end}: PersonRowProps) {
  return (
    <HStack gap={3} vAlign="center">
      <PersonAvatar name={name} color={color} />
      <VStack gap={0.5} width="100%">
        <Text weight="bold">{name}</Text>
        <Text size="xsm" weight="medium" color="secondary" style={KEEP_WORDS}>
          {description}
        </Text>
      </VStack>
      {end && <HStack style={END}>{end}</HStack>}
    </HStack>
  );
}
