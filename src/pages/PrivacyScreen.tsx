/**
 * 개인정보 제공 동의 내용 화면입니다. 예약 확인 카드에서 화살표를 누르면 열립니다(2026-12-16 사용자 요청: "보기 대신에 화살표로만 해서 따로 화면 넘어가게").
 * 아래 버튼으로 동의하고 대화로 돌아갑니다. 이미 동의했거나 신청한 뒤에는 '확인했어요'로 닫기만 합니다.
 */
import type {CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {VStack} from '@astryxdesign/core/Stack';
import {BottomCTA} from '../components/cards';
import {GlassIconButton} from '../design';
import {Col, Hairline, Row, SP, T} from '../design/parts';
import {PLACES} from '../shared/places';
import {useChat} from '../state/room';

const TOP: CSSProperties = {flexShrink: 0, padding: `var(--pa-header-top) ${SP.gutter} ${SP.chips}`};
const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto', padding: `${SP.component} ${SP.gutter} ${SP.section}`};

// 무엇을 누구에게 보내는지 먼저 보이도록 '제공받는 곳'을 맨 위에 둡니다. 내용은 줄이지 않습니다.
const ITEMS = '예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항';
const PURPOSE = '예약 확인과 안내';
const KEEP = '예약 이용이 끝난 뒤 바로 파기';
const privacyOf = (shop: string): {title: string; rows: [string, string][]}[] => [
  {title: '개인정보 제3자 제공', rows: [['제공받는 곳', shop], ['제공 항목', ITEMS], ['이용 목적', PURPOSE], ['보관 기간', KEEP]]},
  {title: '개인정보 수집 및 이용', rows: [['수집 항목', ITEMS], ['이용 목적', PURPOSE], ['보관 기간', KEEP]]},
];

export default function PrivacyScreen({onClose}: {onClose: () => void}) {
  const {room, isConsented, setConsented} = useChat();
  const place = room.finalPlace;
  if (!place) return null;
  const canConsent = !isConsented && room.reservation?.status === 'draft';
  return (
    <VStack height="100%">
      <Row style={TOP}><GlassIconButton icon="back" label="대화로 돌아가기" tone="strong" onClick={onClose} /></Row>
      <Col gap="block" style={SCROLL}>
        <T role="title" weight="bold" as="h1">개인정보 제공 동의</T>
        {privacyOf(PLACES[place].name).map((part, index) => (
          <Col key={part.title} gap="block">
            {index > 0 && <Hairline />}
            <Col gap="component">
              <T role="label" weight="bold" as="h2">{part.title}</T>
              {part.rows.map(([label, value]) => (
                <Row key={label} gap="component" align="flex-start">
                  <T tone="secondary" style={{width: 76, flexShrink: 0}}>{label}</T>
                  <T weight={label === '제공받는 곳' ? 'bold' : undefined} isMultiline style={{flex: 1, minWidth: 0}}>{value}</T>
                </Row>
              ))}
            </Col>
          </Col>
        ))}
      </Col>
      <BottomCTA>
        <Button size="lg" variant="primary" width="100%" label={canConsent ? '동의하기' : '확인했어요'}
          onClick={() => {
            if (canConsent) setConsented(true);
            onClose();
          }} />
      </BottomCTA>
    </VStack>
  );
}
