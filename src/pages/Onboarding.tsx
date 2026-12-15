/** 참여 동의 → 연결 설정 → 연결 결과 → 시나리오와 첫 대화. 이후 조건은 채팅에서 받습니다. */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import {Switch} from '@astryxdesign/core/Switch';
import {Text} from '@astryxdesign/core/Text';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {Check} from 'lucide-react';
import {mascotMedia, onboardingImages} from '../assets';
import {MeetingRows} from '../cards/InviteCards';
import {CardTitle} from '../components/cards';
import ChatInput from '../components/ChatInput';
import PlaceSheet from '../components/PlaceSheet';
import {logEvent} from '../survey/log';
import {useScreenLog} from '../survey/useScreenLog';
import {Pressable} from '../components/Pressable';
import {ChoiceChips} from '../components/chips';
import {CardReveal, MotionEntry, MotionPart, TypedText} from '../components/chatMotion';
import {AgentMessage, AgentText} from '../components/messages';
import {cardRevealMs, typingMs} from '../components/useReveal';
import {CiteChip, OnboardingFrame, OnboardingTitle, ServiceIcon} from '../components/onboarding';
import {useStudy} from '../survey/studyContext';
import {
  CONNECT_BENEFITS,
  NAVER_SERVICES,
  SERVICE_BY_ID,
  SERVICE_IDS,
  type BenefitId,
  type NaverService,
  type ServiceId,
} from '../assets/services/naverServices';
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

const ENTRY_GRADIENT: CSSProperties = {
  position: 'absolute',
  insetInline: 0,
  insetBlockEnd: 0,
  height: '380px',
  backgroundImage: 'var(--pa-entry-gradient)',
  pointerEvents: 'none',
};
// 첫 화면의 입력창은 파란 그러데이션 위에 있어서 배경을 더 하얗게 합니다(입력창 Card가 읽는 --pa-composer-bg를 이 화면에서만 바꿈).
const ENTRY_BODY = {position: 'relative', flex: '1 1 0', minHeight: 0, '--pa-composer-bg': 'var(--pa-composer-bg-entry)'} as CSSProperties;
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
      <VStack style={ENTRY_GRADIENT} />
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center">
        <Text style={ENTRY_TITLE}>플레이스 에이전트</Text>
        <Button variant="outline" size="sm" label="시나리오" style={{borderRadius: 'var(--pa-radius-full)', background: 'var(--color-background-body)'}} onClick={study.showScenario} />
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
          <VStack hAlign="center" vAlign="center" style={{flex: '1 1 0'}}>
            <Text as="h1" weight="bold" justify="center" style={GREETING}>
              {/* 응답자의 기본 이름은 '나'라서 '나 님'이 되지 않게, 설문에서 적은 이름이 있을 때만 부릅니다. */}
              {greetingName ? `${greetingName} 님,` : '토요일 모임,'}
              <br />
              {greetingName ? '어떤 맛집을 찾으세요?' : '어디서 만날까요?'}
            </Text>
          </VStack>
          <VStack gap={6} paddingInline={4} paddingBlock={5}>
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

// 초대받은 뒤 첫 화면 아래쪽은 대화창이 됩니다. 팀 테마는 대화 목록 위에 떠 있는 헤더 자리(--pa-chat-top)를 비워 두는데,
// 이 화면의 헤더는 떠 있지 않으므로 그 자리를 좁힙니다.
const INVITED_BODY = {flex: '1 1 0', minHeight: 0, '--pa-chat-top': 'var(--spacing-8)'} as CSSProperties;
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
      <VStack paddingInline={6} style={{flex: '1 1 0', minHeight: 0, overflowY: 'auto'}}>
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
        </VStack>
      </VStack>
      <VStack gap={3} paddingInline={5} paddingBlockStart={3} style={{paddingBlockEnd: 'max(var(--spacing-4), env(safe-area-inset-bottom))', flexShrink: 0}}>
        {enabled && <Text weight="medium" style={{textAlign: 'center'}}>참여에 동의하시면 시작하기를 눌러 주세요.</Text>}
        <Button variant="primary" size="lg" label="시작하기" width="100%" isDisabled={isSending}
          style={{borderRadius: 'var(--pa-study-radius)'}} onClick={() => send({type: 'goOnboarding', step: 'connect'})} />
      </VStack>
    </VStack>
  );
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

/* ---------- 네이버 연동 한 화면(R5 CONNECT-SPEC) ---------- */

// 시연에서는 6개 모두 켜진 채 시작합니다(CONNECT-SPEC DEFAULT_ON = true).
const DEFAULT_ON = true;
const allServices = (isOn: boolean) => Object.fromEntries(SERVICE_IDS.map((id) => [id, isOn])) as Record<ServiceId, boolean>;

const ROW_TEXT: CSSProperties = {flex: '1 1 0', minWidth: 0};
const ROW_FLASH: CSSProperties = {backgroundColor: 'var(--color-background-muted)', transition: 'background-color var(--duration-fast) var(--ease-standard)'};
const EXAMPLE_BOX: CSSProperties = {borderRadius: 'var(--radius-inner)', backgroundColor: 'var(--color-background-muted)'};
// 펼친 내용은 아이콘(24)과 간격(12) 뒤, 서비스 이름과 같은 줄에서 시작합니다.
const DETAIL_INDENT: CSSProperties = {paddingInlineStart: 'calc(var(--spacing-8) + var(--spacing-3))'};
const STRIKE: CSSProperties = {textDecoration: 'line-through'};
const LIT: CSSProperties = {backgroundColor: 'var(--color-background-yellow)', borderRadius: 'var(--radius-inner)'};
const MASCOT: CSSProperties = {width: '32px', height: '32px', borderRadius: 'var(--pa-radius-full)', objectFit: 'cover', flexShrink: 0};

type LoadingState = {ids: ServiceId[]; done: number; isFinished: boolean};

function ConnectScreen({person, send, isSending}: StepProps) {
  const {waitingForConnection} = useStudy();
  const saved = person.onboarding !== 'connect';
  const [on, setOn] = useState<Record<ServiceId, boolean>>(() => saved ? {...allServices(false), ...Object.fromEntries(person.services.map(id => [id,true]))} : allServices(DEFAULT_ON));
  const [openRow, setOpenRow] = useState<ServiceId | null>(null);
  const [isSourcesOpen, setIsSourcesOpen] = useState(true);
  const [flashRow, setFlashRow] = useState<ServiceId | null>(null);
  const [benefitId, setBenefitId] = useState<BenefitId>('proactive');
  const [openCite, setOpenCite] = useState<number | null>(null);
  const [loading, setLoading] = useState<LoadingState | null>(null);
  const timers = useRef<number[]>([]);
  // 연결 시트가 뜨면 시트로, 닫히면 연결 화면으로 돌아간 것으로 남깁니다. 단계 화면 이름은 SurveyGate와 같게 씁니다.
  useScreenLog(loading ? 'connect_done_sheet' : 'onboarding:connect');

  useEffect(() => {
    logEvent('connect_benefit_view', {benefit: 'proactive', via: 'default'});
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const onIds = SERVICE_IDS.filter((id) => on[id]);
  const count = onIds.length;
  const benefit = CONNECT_BENEFITS.find((item) => item.id === benefitId) ?? CONNECT_BENEFITS[0];

  const toggle = (id: ServiceId, isOn: boolean, via: 'row' | 'preview_link') => {
    setOn((prev) => ({...prev, [id]: isOn}));
    logEvent('connect_switch', {service: id, on: isOn, via});
  };
  const toggleAll = (isOn: boolean) => {
    setOn(allServices(isOn));
    logEvent('connect_switch', {service: 'all', on: isOn, via: 'master'});
  };
  const toggleRow = (id: ServiceId) => {
    const next = openRow === id ? null : id;
    setOpenRow(next);
    if (next) logEvent('service_info_opened', {service: next, via: 'row'});
  };
  const showRow = (id: ServiceId) => {
    setOpenCite(null);
    setIsSourcesOpen(true);
    setOpenRow(id);
    setFlashRow(id);
    timers.current.push(window.setTimeout(() => setFlashRow(null), 900));
    timers.current.push(
      window.setTimeout(() => document.getElementById(`connect-row-${id}`)?.scrollIntoView({behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center'}), 50),
    );
    logEvent('service_info_opened', {service: id, via: 'preview_link'});
  };
  const pickBenefit = (id: BenefitId) => {
    setBenefitId(id);
    setOpenCite(null);
    logEvent('connect_benefit_view', {benefit: id, via: 'chip'});
  };
  const openCiteAt = (index: number, service: ServiceId, isOpen: boolean) => {
    setOpenCite(isOpen ? index : null);
    if (isOpen) logEvent('connect_cite_tap', {benefit: benefitId, service});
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

    // 가져오는 모습을 보여 줍니다. 여러 서비스를 연결해도 반 초 안에 결과를 보여 줍니다. '동작 줄이기'면 바로 끝냅니다.
    const reduced = prefersReducedMotion();
    const first = window.setTimeout(() => setLoading({ids, done: reduced ? ids.length : 0, isFinished: reduced}), 0);
    if (reduced) return () => window.clearTimeout(first);
    timers.current.push(first);
    const step = Math.min(80, 360 / ids.length);
    ids.forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, done: index + 1}), 60 + step * (index + 1)));
    });
    timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, isFinished: true}), 60 + step * ids.length + 80));
    const running = timers.current;
    return () => running.forEach(id => window.clearTimeout(id));
  }, [saved, waitingForConnection, selected]);
  const skip = (via: 'later' | 'none') => {
    logEvent('connect_skip', {via});
    toggleAll(false);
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
        <OnboardingTitle title="내 네이버를 연결하면 약속 준비가 빨라져요" description={`${AGENT_NAME}가 아래 서비스에서 이번 약속에 필요한 기록만 찾아봐요.`} />
        <VStack gap={4} paddingInline={4} paddingBlockEnd={2}>
          <Card width="100%" padding={0}>
            <VStack>
              <HStack gap={3} vAlign="center" paddingInline={4} paddingBlock={3}>
                <VStack gap={0.5} style={ROW_TEXT}>
                  <Text weight="bold">네이버 계정 연결</Text>
                  <Text size="sm" color="secondary">
                    내 네이버 계정
                  </Text>
                </VStack>
                <Switch label="네이버 계정 연결" isLabelHidden value={count > 0} onChange={toggleAll} />
              </HStack>
              <Divider />
              <VStack paddingInline={4} paddingBlock={2}>
                <Collapsible
                  isOpen={isSourcesOpen}
                  onOpenChange={(isOpen) => {
                    setIsSourcesOpen(isOpen);
                    logEvent('connect_sources_toggle', {open: isOpen});
                  }}
                  trigger={
                    <HStack gap={2} vAlign="center" aria-label={count + '개 서비스 연결 설정'}>
                      <HStack gap={1} vAlign="center" aria-hidden>
                        {onIds.slice(0, 3).map((id) => (
                          <ServiceIcon key={id} id={id} size={24} />
                        ))}
                      </HStack>
                      {count > 3 && <Text size="sm" weight="bold">외 {count - 3}개</Text>}
                      {!count && <Text size="sm" color="secondary">연결할 서비스가 없어요</Text>}
                    </HStack>
                  }>
                  <VStack paddingBlockStart={1}>
                    {NAVER_SERVICES.map((service) => (
                      <ServiceRow
                        key={service.id}
                        service={service}
                        isOn={on[service.id]}
                        isOpen={openRow === service.id}
                        isFlashing={flashRow === service.id}
                        onToggle={(isOn) => toggle(service.id, isOn, 'row')}
                        onOpen={() => toggleRow(service.id)}
                      />
                    ))}
                  </VStack>
                </Collapsible>
              </VStack>
            </VStack>
          </Card>
        </VStack>
        <VStack gap={3} paddingInline={4} paddingBlock={5}>
          <Text as="h2" size="lg" weight="bold">
            연결하면 이렇게 달라져요
          </Text>
          <ChoiceChips
            label="연결하면 좋아지는 점"
            type="single"
            options={CONNECT_BENEFITS.map((item) => ({value: item.id, label: item.label}))}
            value={benefitId}
            onChange={(value) => value && pickBenefit(value as BenefitId)}
          />
          <Card width="100%">
            <VStack gap={3}>
              <HStack gap={2} vAlign="center">
                <img src={mascotMedia.Default.image} alt="" style={MASCOT} />
                <Text weight="bold">{AGENT_NAME}</Text>
              </HStack>
              <VStack gap={2}>
                {benefit.parts.map((part, index) => (
                  <HStack key={`${benefit.id}-${index}`} gap={1.5} vAlign="center" wrap="wrap">
                    <Text style={openCite === index ? LIT : undefined}>{part.text}</Text>
                    {part.service && (
                      <CiteChip
                        service={part.service}
                        isOn={on[part.service]}
                        isOpen={openCite === index}
                        onOpenChange={(isOpen) => openCiteAt(index, part.service as ServiceId, isOpen)}
                        onAction={() => {
                          const id = part.service as ServiceId;
                          if (on[id]) showRow(id);
                          else toggle(id, true, 'preview_link');
                        }}
                      />
                    )}
                  </HStack>
                ))}
              </VStack>
              <VStack gap={0.5} padding={3} style={EXAMPLE_BOX}>
                <Text size="xsm" weight="bold" color="secondary">
                  연결 안 하면
                </Text>
                <Text size="sm" color="secondary">
                  {benefit.without}
                </Text>
              </VStack>
            </VStack>
          </Card>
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
                  {SERVICE_BY_ID[id].takes.split(',')[0]}
                </Text>
              </VStack>
              {index < loading.done ? <Icon icon={Check} size="md" color="success" label="가져왔어요" /> : <Spinner size="sm" aria-label="가져오는 중" />}
            </HStack>
          ))}
        </VStack>
      </PlaceSheet>
    </>
  );
}

type ServiceRowProps = {
  service: NaverService;
  isOn: boolean;
  isOpen: boolean;
  isFlashing: boolean;
  onToggle: (isOn: boolean) => void;
  onOpen: () => void;
};

/** 서비스 한 줄입니다. 글을 누르면 펼쳐서 가져오는 것과 안 가져오는 것을 보여 주고, 오른쪽 스위치로 켜고 끕니다. 한 번에 한 줄만 펼칩니다. */
function ServiceRow({service, isOn, isOpen, isFlashing, onToggle, onOpen}: ServiceRowProps) {
  return (
    <VStack id={`connect-row-${service.id}`} gap={3} paddingBlock={3} style={isFlashing ? ROW_FLASH : undefined}>
      <HStack gap={3} vAlign="center">
        <ServiceIcon id={service.id} isOff={!isOn} />
        <Pressable onClick={onOpen} gap={0.5} style={ROW_TEXT}>
          <Text weight="bold" color={isOn ? 'primary' : 'secondary'}>
            {service.name}
          </Text>
          <Text size="sm" color="secondary">
            {service.line}
          </Text>
        </Pressable>
        <Switch size="sm" label={`${service.name} 연결`} isLabelHidden value={isOn} onChange={onToggle} />
      </HStack>
      {isOpen && (
        <VStack gap={2} style={DETAIL_INDENT}>
          <DetailLine label="가져오는 것" value={service.takes} />
          <DetailLine label="안 가져오는 것" value={service.skips} isStruck />
          <DetailLine label="이렇게 써요" value={service.use} />
          <DetailLine label="연결 안 하면" value={service.without} />
          <VStack gap={0.5} padding={3} style={EXAMPLE_BOX}>
            <HStack gap={2} vAlign="center">
              <Text size="sm" weight="bold">
                {service.example.title}
              </Text>
            </HStack>
            <Text size="sm" color="secondary">
              {service.example.detail}
            </Text>
          </VStack>
        </VStack>
      )}
    </VStack>
  );
}

function DetailLine({label, value, isStruck = false}: {label: string; value: string; isStruck?: boolean}) {
  return (
    <VStack gap={0.5}>
      <Text size="xsm" weight="bold" color="secondary">
        {label}
      </Text>
      <Text size="sm" style={isStruck ? STRIKE : undefined} color={isStruck ? 'secondary' : 'primary'}>
        {value}
      </Text>
    </VStack>
  );
}
