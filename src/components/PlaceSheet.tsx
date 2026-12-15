/**
 * 바텀 시트입니다. 피그마 B02 '초대 시트'(736:1339)와 같은 모양입니다.
 * 위쪽 모서리 24와 데스크톱에서의 너비(화면 틀 너비)는 팀 테마(bottom-sheet)에서 정합니다.
 * 손잡이 막대(40×4)는 Astryx 기본값을 씁니다. 색은 #E5E7EB로, 피그마(#D1D5DB)보다 조금 연합니다.
 *
 * - 제목 20 Bold와 설명 13이 위에 있고(좌우 16, 위아래 16, 제목과 설명 사이 8), 그 아래에 내용이 옵니다.
 * - footer에는 높이 52 버튼을 넣습니다(위 12, 좌우 16, 아래는 휴대폰 안전 영역 확보).
 * - 여백은 2026-12-07 간격 QA에서 SEED Bottom Sheet에 맞췄습니다(피그마는 좌우 20, 아래 버튼 영역 위 16 · 아래 40).
 */
import type {CSSProperties, ReactNode} from 'react';
import {BottomSheet} from '@astryxdesign/core/BottomSheet';
import {useBackClose} from './useBackClose';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

const FOOTER: CSSProperties = {
  position: 'sticky', bottom: 0, zIndex: 1, flexShrink: 0,
  background: 'var(--color-background-body)',
  // 시트 버튼도 화면 하단 버튼과 같은 아래 여백을 씁니다(2026-12-16 설문 전 정리 1).
  paddingBlockEnd: 'var(--pa-cta-bottom)',
};

type PlaceSheetProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** 시트 아래에 고정할 버튼입니다. 예: <Button size="lg" label="2명 초대하기" /> */
  footer?: ReactNode;
};

export default function PlaceSheet({isOpen, onOpenChange, title, description, children, footer}: PlaceSheetProps) {
  // 뒤로 가기는 시트 밖을 누른 것처럼 닫습니다.
  useBackClose(isOpen, () => onOpenChange(false));
  return (
    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label={title} height="hug" padding={0}>
      <VStack>
        <VStack gap={2} paddingInline={4} paddingBlock={4}>
          <Text as="h2" size="xl" weight="bold">
            {title}
          </Text>
          {description && (
            <Text type="supporting" weight="medium" color="secondary">
              {description}
            </Text>
          )}
        </VStack>
        {children}
        {footer && (
          <VStack paddingInline={4} paddingBlockStart={3} style={FOOTER}>
            {footer}
          </VStack>
        )}
      </VStack>
    </BottomSheet>
  );
}
