/** 참여 동의 → 연결 설정 → 연결 결과 → 시나리오와 첫 대화. 이후 조건은 채팅에서 받습니다. */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {ConversationSky} from '../components/ConversationSky';
import {ScenarioButton} from '../components/AppHeader';
import {Card} from '@astryxdesign/core/Card';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {motion} from 'motion/react';
import {Check} from 'lucide-react';
import {onboardingImages} from '../assets';
import {MeetingRows} from '../cards/InviteCards';
import {CardTitle} from '../components/cards';
import ChatInput from '../components/ChatInput';
import PlaceSheet from '../components/PlaceSheet';
import {logEvent} from '../survey/log';
import {useScreenLog} from '../survey/useScreenLog';
import {CardReveal, MotionEntry, MotionPart, TypedText} from '../components/chatMotion';
import {AgentMessage, AgentText} from '../components/messages';
import {cardRevealMs, typingMs} from '../components/useReveal';
import {OnboardingFrame, OnboardingTitle, ServiceIcon} from '../components/onboarding';
import {ServiceAccordion} from '../components/connect/ServiceAccordion';
import {useStudy} from '../survey/studyContext';
import {NAVER_SERVICES, SERVICE_BY_ID, SERVICE_IDS, type ServiceId} from '../assets/services/naverServices';
import type {Action} from '../shared/actions';
import {AGENT_NAME, MEETING, type UserId} from '../shared/people';
import {nameOf, type Person} from '../shared/room';
import {useChat} from '../state/room';

type StepProps = {
  me: UserId;
  person: Person;
  send: (action: Action) => void;
  isSending: boolean;
};

export default function Onboarding(props: StepProps) {
  switch (props.person.onboarding) {
    case 'done':
      return <EntryScreen {...props} />;
    case 'entry':
    case 'intro':
      return <IntroScreen {...props} />;
    default:
      return <ConnectScreen key={props.person.onboarding} {...props} />;
  }
}

/* ---------- A01 서비스 진입 ---------- */

const ENTRY_BODY: CSSProperties = {position: 'relative', flex: '1 1 0', minHeight: 0};
const GREETING: CSSProperties = {fontSize: 'var(--pa-font-size-greeting)', lineHeight: 'var(--pa-line-height-greeting)'};
// 추천 줄은 버튼이지만 피그마처럼 왼쪽 끝(좌우 여백 20)에 붙입니다.
const SUGGESTION: CSSProperties = {justifyContent: 'flex-start', paddingInline: 0, height: 'auto'};
const ENTRY_TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)', fontWeight: 'var(--font-weight-bold)'};

function EntryScreen({person, send, isSending}: StepProps) {
  const study = useStudy();
  const isInvited = person.invite === 'pending';
  // 화면을 연 뒤에 초대가 오면 초대 메시지가 움직이며 나타나고, 글은 한 글자씩 써집니다. 처음부터 초대가 있었으면 그대로 보입니다.
  const [wasInvited] = useState(isInvited);
  const suggestions = [
    {icon: onboardingImages.mapPinIcon, text: '친구들과 만날 곳 함께 정하기'},
    // 2판은 출발지를 조건 화면에서 고르므로, 출발지에 기대던 '잠실역 주변 카페 찾기' 대신 시나리오에 맞는 줄을 둡니다.
    {icon: onboardingImages.coffeeIcon, text: '토요일 저녁 식당 예약하기'},
  ];
  const greetingName = person.name?.trim();
  const start = (text: string) => send({type: 'say', text});
  const input = <ChatInput onSubmit={start} isDisabled={isSending} placeholder={`${AGENT_NAME}에게 물어보세요`} />;

  return (
    <VStack height="100%" style={ENTRY_BODY}>
      <ConversationSky />
      <HStack height={60} hAlign="between" vAlign="center" style={{position: 'relative', paddingInline: 'var(--pa-page-inset)', paddingBlockStart: 'env(safe-area-inset-top, 0px)', boxSizing: 'content-box'}}>
        <Text style={ENTRY_TITLE}>플레이스 에이전트</Text>
        <ScenarioButton onClick={study.showScenario} />
      </HStack>
      {isInvited ? (
        <VStack style={INVITED_BODY}>
          <ChatLayout scrollButton={null} composer={input}>
            <ChatMessageList align="top" gap={3}>
              <InviteMessage send={send} isSending={isSending} isNew={!wasInvited} />
            </ChatMessageList>
          </ChatLayout>
        </VStack>
      ) : (
        <>
          <VStack hAlign="center" vAlign="center" style={{position: 'relative', flex: '1 1 0', paddingInline: 'var(--pa-page-inset)'}}>
            <Text as="h1" weight="bold" justify="center" style={GREETING}>
              {/* 응답자의 기본 이름은 '나'라서 '나 님'이 되지 않게, 설문에서 적은 이름이 있을 때만 부릅니다. */}
              {greetingName ? `${greetingName} 님,` : '토요일 모임,'}
              <br />
              {greetingName ? '어떤 맛집을 찾으세요?' : '어디서 만날까요?'}
            </Text>
          </VStack>
          <VStack gap={6} style={{paddingInline: 'var(--pa-page-inset)'}} paddingBlock={5}>
            {suggestions.map((item) => (
              <Button
                key={item.text}
                variant="ghost"
                label={item.text}
                onClick={() => start(item.text)}
                isDisabled={isSending}
                style={SUGGESTION}>
                <HStack gap={4} vAlign="center" width="100%">
                  <img src={item.icon} alt="" width={24} height={24} />
                  <Text size="lg" weight="medium" color="secondary">
                    {item.text}
                  </Text>
                </HStack>
              </Button>
            ))}
          </VStack>
          <VStack paddingInline={3} paddingBlockEnd={3}>
            {input}
          </VStack>
        </>
      )}
    </VStack>
  );
}

/* ---------- 수락자가 초대받았을 때: 초대 메시지 ---------- */

const INVITED_BODY: CSSProperties = {flex: '1 1 0', minHeight: 0};
type InviteProps = Pick<StepProps, 'send' | 'isSending'> & {isNew: boolean};
const openInvite = (send: StepProps['send']) => send({type: 'goOnboarding', step: 'intro'});

/**
 * 초대받은 수락자의 첫 화면 대화창에 남는 에이전트의 초대 메시지입니다.
 * '초대 확인하기'를 누르면 A02 소개부터 온보딩을 하고, 마치면 대화에서 초대 카드(수락하기, 거절하기)를 봅니다.
 */
function InviteMessage({send, isSending, isNew}: InviteProps) {
  const {room, host: hostId} = useChat();
  const host = nameOf(room, hostId);
  const text = `${host} 님이 ${MEETING.date} ${MEETING.purpose} 모임 장소를 함께 정하자고 초대했어요. 간단한 정보를 확인한 뒤 초대 내용을 보여 드릴게요.`;
  return (
    <MotionEntry isNew={isNew}>
      <AgentMessage>
        <VStack gap={3} width="100%">
          <MotionPart>
            <AgentText>
              <TypedText text={text} isAnimated={isNew} />
            </AgentText>
          </MotionPart>
          <MotionPart>
            <CardReveal isNew={isNew} revealMs={cardRevealMs(typingMs(text))}>
              <Card width="100%">
                <VStack gap={5}>
                  <CardTitle title={MEETING.title} />
                  <MeetingRows withHost />
                  <Button variant="primary" label="초대 확인하기" width="100%" isDisabled={isSending} onClick={() => openInvite(send)} />
                </VStack>
              </Card>
            </CardReveal>
          </MotionPart>
        </VStack>
      </AgentMessage>
    </MotionEntry>
  );
}

/* ---------- A02 서비스 소개 ---------- */

function IntroScreen({send, isSending}: StepProps) {
  const {enabled} = useStudy();
  const notes = [
    {
      title: '약속 정하기',
      body: enabled
        ? '만날 지역과 식당을 고르면서 간단한 설문에 답해 주세요.'
        : '친구들과 만날 지역과 식당을 고르고 예약까지 해 보세요.',
    },
    {
      title: '가상 예약 안내',
      body: '네이버 기록과 친구들의 답변은 가상이에요. 실제 예약은 진행되지 않아요.',
    },
    ...(enabled ? [{
      title: '개인정보 보호',
      body: '설문 답변과 이용 기록은 연구에만 사용해요. 개인을 식별할 수 있는 정보는 공개하지 않아요.',
    }] : []),
  ];
  return (
    <VStack height="100%" style={{wordBreak: 'keep-all', overflowWrap: 'anywhere'}}>
      <VStack style={{paddingInline: 'var(--pa-page-inset)', flex: '1 1 0', minHeight: 0, overflowY: 'auto'}}>
        <VStack gap={6} style={{marginBlock: 'auto', paddingBlock: 'clamp(var(--spacing-4), 4dvh, var(--spacing-8))', flexShrink: 0}}>
          <VStack gap={3}>
            <Text color="accent" weight="bold">플레이스 에이전트{enabled && ' 사용성 조사'}</Text>
            <Text as="h1" weight="bold" style={{fontSize: 'clamp(1.625rem, 8vw, var(--pa-font-size-intro))', lineHeight: 1.3}}>
              친구들과 만날 곳을<br />함께 정해 보세요
            </Text>
            {enabled && (
              <Text size="lg" color="secondary" style={{lineHeight: 1.55, textWrap: 'balance'}}>
                국민대학교 테크노디자인전문대학원에서 플레이스 에이전트로 약속을 정하는 과정을 연구하고 있어요.
              </Text>
            )}
          </VStack>
          <Divider />
          <VStack gap={5}>
            {notes.map(({title, body}, index) => (
              <HStack key={title} gap={3} vAlign="start">
                <VStack width="2rem" height="2rem" hAlign="center" vAlign="center"
                  style={{flexShrink: 0, backgroundColor: 'var(--color-accent-muted)', borderRadius: 'var(--pa-radius-full)'}}>
                  <Text color="accent" weight="bold">{index + 1}</Text>
                </VStack>
                <VStack gap={1} style={{flex: 1, minWidth: 0}}>
                  <Text as="h2" size="xl" weight="bold">{title}</Text>
                  <Text size="lg" color="secondary" style={{lineHeight: 1.55, textWrap: 'balance'}}>{body}</Text>
                </VStack>
              </HStack>
            ))}
          </VStack>
          {/* 토스페이스 출처 문구는 2026-12-16 팀 요청으로 첫 화면에서 뺐습니다. */}
        </VStack>
      </VStack>
      {/* 아래 고정 버튼은 다른 화면과 같게 좌우 16, Button lg 모양 그대로 둡니다(전에는 모서리 16, 좌우 20으로 따로 정했음). */}
      <VStack gap={3} paddingBlockStart={3} style={{paddingInline: 'var(--pa-page-inset)', paddingBlockEnd: 'var(--pa-cta-bottom)', flexShrink: 0}}>
        {enabled && <Text weight="medium" style={{textAlign: 'center'}}>참여에 동의하시면 시작하기를 눌러 주세요.</Text>}
        <Button variant="primary" size="lg" label="시작하기" width="100%" isDisabled={isSending}
          onClick={() => send({type: 'goOnboarding', step: 'connect'})} />
      </VStack>
    </VStack>
  );
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

/* ---------- 네이버 연동 한 화면(피그마 907:336) ---------- */

// 시연에서는 6개 모두 켜진 채 시작합니다(CONNECT-SPEC DEFAULT_ON = true).
const DEFAULT_ON = true;
const allServices = (isOn: boolean) => Object.fromEntries(SERVICE_IDS.map((id) => [id, isOn])) as Record<ServiceId, boolean>;
/**
 * 처음에 펼쳐 둘 줄입니다. 2026-12-16 팀 피드백("열리는 건 줄 몰랐어")으로, 첫 줄을 펼쳐 둬서 줄마다 펼칠 수 있다는 것을
 * 보여 줍니다. 펼친 첫 줄은 가져와요·이렇게 써요·보지 않아요의 예시이기도 합니다. 처음 펼친 것은 기록(service_info_opened)에 남기지 않습니다.
 */
const FIRST_OPEN: ServiceId = SERVICE_IDS[0];

const ROW_TEXT: CSSProperties = {flex: '1 1 0', minWidth: 0};
// 전체 선택 버튼의 글자를 카드 오른쪽 끝과 맞춥니다(작은 버튼의 좌우 여백만큼 당김).
const SELECT_ALL: CSSProperties = {marginInlineEnd: 'calc(-1 * var(--pa-button-sm-padding))'};

type LoadingState = {ids: ServiceId[]; done: number; isFinished: boolean};

const CheckPop = motion.create(HStack);

function ServiceRowStatus({isDone}: {isDone: boolean}) {
  if (!isDone) return <Spinner size="sm" aria-label="가져오는 중" />;
  return (
    <CheckPop
      hAlign="center"
      vAlign="center"
      initial={{scale: 0.55, opacity: 0}}
      animate={{scale: 1, opacity: 1}}
      transition={{type: 'spring', bounce: 0.35, duration: 0.32}}
      style={{
        width: '24px',
        height: '24px',
        borderRadius: 'var(--pa-radius-full)',
        backgroundColor: 'var(--pa-color-positive)',
        color: '#FFFFFF',
        flexShrink: 0,
      }}>
      <Icon icon={Check} size="sm" color="inherit" label="가져왔어요" />
    </CheckPop>
  );
}

function ConnectScreen({person, send, isSending}: StepProps) {
  const {waitingForConnection} = useStudy();
  const saved = person.onboarding !== 'connect';
  const [on, setOn] = useState<Record<ServiceId, boolean>>(() => saved ? {...allServices(false), ...Object.fromEntries(person.services.map(id => [id,true]))} : allServices(DEFAULT_ON));
  const [openRow, setOpenRow] = useState<ServiceId | null>(FIRST_OPEN);
  const [loading, setLoading] = useState<LoadingState | null>(null);
  const timers = useRef<number[]>([]);
  // 연결 시트가 뜨면 시트로, 닫히면 연결 화면으로 돌아간 것으로 남깁니다. 단계 화면 이름은 SurveyGate와 같게 씁니다.
  useScreenLog(loading ? 'connect_done_sheet' : 'onboarding:connect');

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const onIds = SERVICE_IDS.filter((id) => on[id]);
  const count = onIds.length;
  const isAll = count === SERVICE_IDS.length;

  const toggle = (id: ServiceId, isOn: boolean) => {
    setOn((prev) => ({...prev, [id]: isOn}));
    logEvent('connect_switch', {service: id, on: isOn, via: 'row'});
  };
  const toggleAll = (isOn: boolean, via: 'select_all' | 'skip') => {
    setOn(allServices(isOn));
    logEvent('connect_switch', {service: 'all', on: isOn, via});
  };
  // 한 번에 한 줄만 펼칩니다. 다른 줄을 펼치면 앞 줄은 접힙니다.
  const openChange = (id: ServiceId, isOpen: boolean) => {
    setOpenRow(isOpen ? id : null);
    if (isOpen) logEvent('service_info_opened', {service: id, via: 'row'});
  };

  const connect = () => {
    logEvent('connect_submit', {services: onIds, count});
    send({type:'saveServices', services: onIds});
  };
  const selected = person.services.join(',');
  useEffect(() => {
    if (!saved || waitingForConnection) return;
    const ids = SERVICE_IDS.filter(id => selected.split(',').includes(id));
    if (!ids.length) return;

    // 로딩 스피너가 충분히 보인 뒤 서비스마다 차례로 체크로 바뀌도록 리듬을 둡니다. '동작 줄이기'면 바로 끝냅니다.
    const reduced = prefersReducedMotion();
    const first = window.setTimeout(() => setLoading({ids, done: reduced ? ids.length : 0, isFinished: reduced}), 0);
    if (reduced) return () => window.clearTimeout(first);
    timers.current.push(first);
    const initialSpinMs = 450;
    const stepMs = Math.max(280, Math.min(420, Math.round(1600 / ids.length)));
    ids.forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, done: index + 1}), initialSpinMs + stepMs * (index + 1)));
    });
    timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, isFinished: true}), initialSpinMs + stepMs * ids.length + 380));
    const running = timers.current;
    return () => running.forEach(id => window.clearTimeout(id));
  }, [saved, waitingForConnection, selected]);
  const skip = (via: 'later' | 'none') => {
    logEvent('connect_skip', {via});
    toggleAll(false, 'skip');
    send({type: 'saveServices', services: []});
  };

  if (saved && !selected && !waitingForConnection) {
    return (
      <OnboardingFrame step={1} total={2} onBack={() => send({type:'goOnboarding', step:'connect'})}
        footer={<Button variant="primary" size="lg" label="채팅에서 직접 입력하기" width="100%" isDisabled={isSending} onClick={() => send({type:'finishOnboarding'})} />}>
        <OnboardingTitle title="내 조건을 직접 알려 주세요" description="네이버 기록을 가져오지 않아요. 채팅에서 출발지와 이동 수단, 예산을 입력하거나 선택할 수 있어요." />
      </OnboardingFrame>
    );
  }

  return (
    <>
      <OnboardingFrame
        step={1}
        total={2}
        onBack={() => send({type: 'goOnboarding', step: 'entry'})}
        footer={
          <VStack gap={1} style={{visibility: waitingForConnection ? 'hidden' : 'visible'}}>
            {saved ? (
              <Button variant="primary" size="lg" label={count ? '연결 완료' : '채팅에서 직접 입력하기'} width="100%" isDisabled={isSending} onClick={() => send({type:'finishOnboarding'})} />
            ) : count > 0 ? (
              <Button variant="primary" size="lg" label={`${count}개 서비스 연결하기`} width="100%" isDisabled={isSending || loading !== null} onClick={connect} />
            ) : (
              <Button variant="secondary" size="lg" label="연결 없이 계속하기" width="100%" isDisabled={isSending} onClick={() => skip('none')} />
            )}
            {!saved && count > 0 && <Button variant="ghost" label="나중에 할게요" width="100%" isDisabled={isSending || loading !== null} onClick={() => skip('later')} />}
          </VStack>
        }>
        {/* 피그마 부제('아래 연동은 가상 연동이에요. 실제 연동과는 관련 없어요.')는 같은 뜻을 더 짧게 썼습니다. */}
        <OnboardingTitle title="가져올 기록을 확인해 주세요" description="체험용 가상 연결이에요. 실제 네이버 기록은 가져오지 않아요." />
        <VStack gap={2} style={{paddingInline: 'var(--pa-page-inset)'}} paddingBlockEnd={6}>
          {/* 2026-12-07 팀이 정한 '전체 선택' 줄입니다. 피그마에는 없지만 모두 끈 뒤 다시 켜는 길이 필요해서 목록 위에 작게 둡니다. */}
          <HStack gap={2} hAlign="between" vAlign="center">
            <Text type="supporting" aria-live="polite">
              {count ? `${SERVICE_IDS.length}개 중 ${count}개를 가져와요` : '가져올 기록을 골라 주세요'}
            </Text>
            {!saved && (
              <Button variant="ghost" size="sm" label={isAll ? '전체 해제' : '전체 선택'} style={SELECT_ALL} onClick={() => toggleAll(!isAll, 'select_all')} />
            )}
          </HStack>
          <ServiceAccordion services={NAVER_SERVICES} on={on} openId={openRow} onToggle={toggle} onOpenChange={openChange} isLocked={saved} />
        </VStack>
      </OnboardingFrame>
      <PlaceSheet
        isOpen={loading !== null}
        onOpenChange={(isOpen) => {
          // 연결이 끝난 뒤 닫으면 시나리오로 넘어갑니다.
          if (!isOpen && loading?.isFinished && !isSending) send({type:'finishOnboarding'});
        }}
        title={loading?.isFinished ? `${loading.ids.length}개 서비스를 연결했어요` : '내 네이버에서 가져오고 있어요'}
        description={loading?.isFinished ? '연결한 기록으로 채팅에서 약속 조건을 제안할게요.' : undefined}
        footer={
          loading?.isFinished ? (
            <Button
              variant="primary"
              size="lg"
              label="채팅 시작하기"
              width="100%"
              isDisabled={isSending}
              onClick={() => send({type: 'finishOnboarding'})}
            />
          ) : undefined
        }>
        <VStack gap={3} paddingInline={4} paddingBlockEnd={4}>
          {loading?.ids.map((id, index) => (
            <HStack key={id} gap={3} vAlign="center">
              <ServiceIcon id={id} size={32} />
              <VStack gap={0.5} style={ROW_TEXT}>
                <Text size="sm" weight="bold">
                  {SERVICE_BY_ID[id].name}
                </Text>
                <Text size="sm" color="secondary">
                  {SERVICE_BY_ID[id].takes[0]}
                </Text>
              </VStack>
              <ServiceRowStatus isDone={index < loading.done} />
            </HStack>
          ))}
        </VStack>
      </PlaceSheet>
    </>
  );
}
