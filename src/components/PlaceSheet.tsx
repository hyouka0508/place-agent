/**
 * 바텀 시트입니다. 피그마 B02 '초대 시트'(736:1339)와 같은 모양입니다.
 * 위쪽 모서리 28과 데스크톱에서의 너비(402)는 팀 테마(bottom-sheet)에서 정합니다.
 * 손잡이 막대(40×4)는 Astryx 기본값을 씁니다. 색은 #E5E7EB로, 피그마(#D1D5DB)보다 조금 연합니다.
 *
 * - 제목 20 Bold와 설명 13이 위에 있고(좌우 20, 위아래 16), 그 아래에 내용이 옵니다.
 * - footer에는 높이 52 버튼을 넣습니다(위 16, 좌우 20, 아래 40).
 */
import type {ReactNode} from 'react';
import {BottomSheet} from '@astryxdesign/core/BottomSheet';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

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
  return (
    <BottomSheet isOpen={isOpen} onOpenChange={onOpenChange} label={title} height="hug" padding={0}>
      <VStack>
        <VStack gap={3} paddingInline={5} paddingBlock={4}>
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
          <VStack paddingInline={5} paddingBlockStart={4} paddingBlockEnd={10}>
            {footer}
          </VStack>
        )}
      </VStack>
    </BottomSheet>
  );
}
