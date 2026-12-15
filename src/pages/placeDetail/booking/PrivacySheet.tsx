/**
 * 예약 확인 카드(B2)의 개인정보 안내 시트입니다(BOOKING-SPEC S1, 2026-12-15 C5).
 * '개인정보 수집 및 이용 안내'와 '개인정보 제3자 제공 동의'를 같은 모양으로 보여 줍니다. 제3자 시트만 '제공받는 곳'이 있습니다.
 * 읽기만 하는 시트라 동의 여부는 바꾸지 않습니다. 동의는 카드의 '네, 동의합니다'로 합니다.
 */
import type {CSSProperties} from 'react';
import {BottomSheet} from '@astryxdesign/core/BottomSheet';
import {useBackClose} from '../../../components/useBackClose';
import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';

export type PrivacyKind = 'collect' | 'thirdParty';

const TITLES: Record<PrivacyKind, string> = {
  collect: '개인정보 수집 및 이용 안내',
  thirdParty: '개인정보 제3자 제공 동의',
};

const LABEL: CSSProperties = {width: '84px', flexShrink: 0};

function Row({label, value}: {label: string; value: string}) {
  return (
    <HStack gap={3} vAlign="start">
      <Text type="supporting" color="secondary" style={LABEL}>
        {label}
      </Text>
      <Text type="supporting" color="primary">
        {value}
      </Text>
    </HStack>
  );
}

export function PrivacySheet({kind, placeName, onClose}: {kind: PrivacyKind | null; placeName: string; onClose: () => void}) {
  useBackClose(kind !== null, onClose);
  return (
    <BottomSheet isOpen={kind !== null} onOpenChange={(open) => !open && onClose()} label={kind ? TITLES[kind] : '개인정보 안내'} height="hug" padding={0}>
      <VStack gap={5} padding={5}>
        <Text size="lg" weight="bold">
          {kind ? TITLES[kind] : ''}
        </Text>
        <VStack gap={3}>
          {kind === 'thirdParty' && <Row label="제공받는 곳" value={placeName} />}
          <Row label="수집 항목" value="예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항" />
          <Row label="이용 목적" value="예약 확인과 안내" />
          <Row label="보관 기간" value="예약 이용이 끝난 뒤 바로 파기" />
        </VStack>
        <Button size="lg" variant="primary" label="확인" width="100%" onClick={onClose} />
      </VStack>
    </BottomSheet>
  );
}
