/**
 * 2판 시작 화면입니다(계획 2판 §2 '시작 화면'). 혼자 하는 주최자에게 오늘 할 일을 한 장으로 보여 줍니다.
 *
 * - 예전 링크 화면(P1·P2·P3)과 역할 이해 확인 문항(SCN_CHECK)은 뺐습니다(사용자 2026-12-15 "다음 이해 확인은 없어도 될 것 같아").
 * - 세 사람을 앱 안과 같은 색·첫 글자(나·민·서)로 보여 줍니다.
 * - 친구가 미리 정한 대로 움직인다는 말과 시연이라는 말은 여기서 한 번만 합니다.
 * - 버튼은 '확인했어요' 하나입니다. 누르면 이 방(sid와 방 만든 시각)에서는 다시 보이지 않습니다(새로고침해도 이어짐).
 *
 * Participant가 온보딩 첫 단계(entry)에서 아직 확인하지 않았으면 이 화면을 먼저 보여 줍니다.
 * 확인했는지는 Participant가 이 방 기준으로 브라우저에 적어 둡니다. 설문 흐름(C6)의 시나리오 단계도 ScenarioStart를 그대로 쓸 수 있습니다.
 */
import {useEffect, useRef, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {OnboardingFrame, OnboardingTitle} from '../components/onboarding';
import PersonRow from '../components/PersonRow';
import {MEETING} from '../shared/people';
import {logEvent} from '../survey/log';

/** 번호 폭을 같게 해서 할 일 글자가 한 줄로 맞게 합니다. */
const STEP_NUMBER: CSSProperties = {fontVariantNumeric: 'tabular-nums', minWidth: 'var(--spacing-3)'};
const START_STEPS = ['내 조건 고르기', '만날 지역과 식당 정하기', '예약 신청까지 해 보기'];

const NOTICE: CSSProperties = {
  borderRadius: 'var(--pa-radius-notice)',
  backgroundColor: 'var(--color-background-muted)',
};

type ScenarioStartProps = {
  onConfirm: () => void;
  isSending?: boolean;
};

export function ScenarioStart({onConfirm, isSending = false}: ScenarioStartProps) {
  // 단계 화면 이름(onboarding:entry)은 SurveyGate가 남깁니다. 여기서는 시작 화면을 본 시간만 따로 남깁니다(LOG-SPEC §2).
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
    logEvent('scenario_start_shown');
  }, []);
  const confirm = () => {
    logEvent('scenario_confirmed', {ms: Date.now() - shownAt.current});
    onConfirm();
  };
  return (
    <OnboardingFrame
      section="플레이스 에이전트"
      footer={<Button variant="primary" size="lg" label="확인했어요" width="100%" isDisabled={isSending} onClick={confirm} />}>
      <OnboardingTitle title="토요일 모임 시작" description={`${MEETING.date} ${MEETING.time}, 세 명이 만날 곳을 정해요.`} />
      <VStack gap={4} paddingInline={4} paddingBlockEnd={4}>
        <Card width="100%">
          <VStack gap={4}>
            <VStack gap={1}>
              <Text weight="bold">오늘 해 볼 일</Text>
              <Text size="sm" color="secondary">
                모임을 연 사람은 나예요. 민지·서연 님은 이미 초대돼 들어와 있어요.
              </Text>
            </VStack>
            <VStack gap={3}>
              <PersonRow name="나" description="출발지·조건은 직접 골라요" color="blue" />
              <PersonRow name="민지" description="안양 출발 · 자동차" color="green" />
              <PersonRow name="서연" description="수유 출발 · 지하철" color="orange" />
            </VStack>
            <Divider />
            <VStack gap={3}>
              {START_STEPS.map((step, index) => (
                <HStack key={step} gap={3} vAlign="center">
                  <Text color="secondary" weight="medium" style={STEP_NUMBER}>
                    {index + 1}
                  </Text>
                  <Text weight="medium">{step}</Text>
                </HStack>
              ))}
            </VStack>
          </VStack>
        </Card>
        <VStack gap={1} padding={4} style={NOTICE}>
          <Text size="sm" color="secondary">
            민지·서연 님과 두 분의 에이전트는 미리 정한 대로 움직여요.
          </Text>
          <Text size="sm" color="secondary">
            시연용 화면이에요. 실제로 예약·결제되지 않아요.
          </Text>
        </VStack>
      </VStack>
    </OnboardingFrame>
  );
}

export default ScenarioStart;
