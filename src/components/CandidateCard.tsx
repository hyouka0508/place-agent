/**
 * 음식점 후보 카드입니다.
 * 피그마 D03 '후보 구구당 강남본점'(737:1409), D04 '후보 자매수산'(737:1484)과 같은 모양입니다.
 *
 * - 왼쪽에 사진 120×120(모서리 12), 오른쪽에 순위 칩과 분류, 이름 16 Bold, 이유 12, 조건 충족 칩이 있습니다.
 * - 아래에 버튼 줄(높이 36 작은 버튼 두 개)이 있습니다. 화면마다 버튼이 달라서 actions로 받습니다.
 * - 투표한 카드는 연한 파랑 바탕에 파란 선으로 바뀝니다(isVoted).
 * - 사진이 없는 후보(할머니의 부뚜막 강남역점, 재탐색 새 후보)는 피그마처럼 회색 칸에 '사진'이라고 씁니다.
 *
 * 사진의 모서리와 자르는 방식은 인라인 스타일로 넣었습니다. Astryx에는 사진만 보여 주는 부품이 없습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {StatusChip} from './chips';

const PHOTO: CSSProperties = {
  width: 'var(--pa-photo-size)',
  height: 'var(--pa-photo-size)',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-photo)',
  objectFit: 'cover',
};

const EMPTY_PHOTO: CSSProperties = {
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-photo)',
  backgroundColor: 'var(--pa-color-photo-empty)',
};

const CHANGE_CHIPS = {
  up: {label: '순위 올라감', kind: 'rankSoft'},
  down: {label: '순위 내려감', kind: 'rankDown'},
  new: {label: '새 후보', kind: 'rankSoft'},
} as const;

type CandidateCardProps = {
  name: string;
  /** 음식 분류입니다. 예: 퓨전음식, 수산물 */
  category: string;
  /** 추천 이유 한 줄입니다. 예: 조용하고 웨이팅이 짧아요. */
  reason: string;
  /** 조건 충족 칩의 글입니다. 예: 조건 4개 중 4개 충족 */
  conditionText: string;
  /** 사진 주소입니다. 없으면 회색 칸을 보여 줍니다. */
  photo?: string;
  /** 순위입니다. 1순위는 파란 칩, 나머지는 연한 파란 칩입니다. */
  rank?: number;
  /** 순위가 바뀌었을 때 오른쪽 위에 칩을 붙입니다. */
  change?: keyof typeof CHANGE_CHIPS;
  /** 투표한 후보인지 정합니다. */
  isVoted?: boolean;
  /** 아래 버튼 줄에 넣을 버튼입니다. 버튼마다 width="100%"를 주면 같은 너비로 나뉩니다. */
  actions?: ReactNode;
};

export default function CandidateCard({
  name,
  category,
  reason,
  conditionText,
  photo,
  rank,
  change,
  isVoted = false,
  actions,
}: CandidateCardProps) {
  const changeChip = change ? CHANGE_CHIPS[change] : null;

  return (
    <Card variant={isVoted ? 'voted' : 'candidate'} width="100%">
      <VStack gap={4}>
        <HStack gap={3} vAlign="start">
          {photo ? (
            <img src={photo} alt={`${name} 사진`} style={PHOTO} />
          ) : (
            <VStack
              width="var(--pa-photo-size)"
              height="var(--pa-photo-size)"
              hAlign="center"
              vAlign="center"
              style={EMPTY_PHOTO}>
              <Text size="sm" color="secondary">
                사진
              </Text>
            </VStack>
          )}
          <VStack gap={2} width="100%">
            <HStack gap={1.5} vAlign="center" hAlign="between">
              <HStack gap={1.5} vAlign="center">
                {rank !== undefined && <StatusChip label={`${rank}순위`} kind={rank === 1 ? 'rank' : 'rankSoft'} />}
                <Text size="sm" weight="medium" color="secondary" maxLines={1}>
                  {category}
                </Text>
              </HStack>
              {changeChip && <StatusChip label={changeChip.label} kind={changeChip.kind} />}
            </HStack>
            {/* 이름과 추천 이유는 한 묶음입니다. 사이는 SEED 목록 줄의 제목과 설명처럼 2입니다. */}
            <VStack gap={0.5}>
              <Text size="lg" weight="bold">
                {name}
              </Text>
              <Text size="sm" weight="medium" color="secondary">
                {reason}
              </Text>
            </VStack>
            <HStack>
              <StatusChip label={conditionText} kind="condition" />
            </HStack>
          </VStack>
        </HStack>
        {actions && (
          <HStack gap={2} vAlign="center">
            {actions}
          </HStack>
        )}
      </VStack>
    </Card>
  );
}
