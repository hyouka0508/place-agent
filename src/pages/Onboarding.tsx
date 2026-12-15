/**
 * 온보딩 화면입니다. 참가자마다 따로 진행하고, 지금 단계는 공유 상태(person.onboarding)에 저장합니다.
 * 그래서 진행자 화면에서 각 참가자가 어디까지 왔는지 볼 수 있습니다.
 *
 * 2판 흐름(C4): 시작 화면(StartPage의 ScenarioStart, Participant가 먼저 보여 줌) → A01 서비스 진입 → A02 서비스 소개
 * → 네이버 연동 한 화면(1 / 2) → 조건 입력(2 / 2) → 확인 시트 '친구들에게 이렇게 보여요' → 대화.
 *
 * - A01 서비스 진입(736:974): 인사와 추천 줄, 입력창. 입력한 글은 온보딩을 마친 뒤 대화로 보내고, 이 글로 모임이 만들어집니다.
 *   수락자는 주최자가 초대하면 화면 아래쪽이 대화창으로 바뀌어 초대 메시지(InviteMessage)가 남습니다(1판, 2판에서는 주최자만 씀).
 * - A02 서비스 소개(736:1020): 화면 전체 배경 그림(2026-12-07 팀이 준 그림)과 '시작하기'
 * - 네이버 연동(R5 CONNECT-SPEC, mock.html): 계정 줄과 전체 스위치, 서비스 6개 줄(펼치면 가져오는 것·안 가져오는 것),
 *   '연결하면 이렇게 달라져요' 예시 답과 근거 칩, 연결 중 시트. 6개는 처음에 모두 켜져 있습니다.
 * - 조건 입력: 출발지 → 이동수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것 순서이고 앞일수록 크게 보입니다.
 *   연결한 서비스로 채운 칸에는 출처 칩이 붙고, 바꾸면 '직접 고름'이 됩니다. 예산·먹고 싶은 것·빼고 싶은 것은 숨길 수 있습니다.
 *   '확인하기'를 누르면 보이는 것과 숨긴 것을 나눈 확인 시트가 뜨고, '이대로 보내기'로 setConditions와 finishOnboarding을 차례로 보냅니다.
 *
 * 화면 로그(screen_enter, service_toggle 등 CONNECT-SPEC §6)는 track 액션으로 남깁니다. 버튼이 잠기지 않도록 따로 보냅니다.
 */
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
import {Token} from '@astryxdesign/core/Token';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {Check, History, X} from 'lucide-react';
import {mascotMedia, onboardingImages} from '../assets';
import {MeetingRows} from '../cards/InviteCards';
import {CardTitle} from '../components/cards';
import ChatInput from '../components/ChatInput';
import PlaceSheet from '../components/PlaceSheet';
import {Pressable} from '../components/Pressable';
import {ChoiceChips} from '../components/chips';
import {CardReveal, MotionEntry, MotionPart, TypedText} from '../components/chatMotion';
import {AgentMessage, AgentText} from '../components/messages';
import {cardRevealMs, typingMs} from '../components/useReveal';
import {CiteChip, ConditionForm, ConditionPreview, OnboardingFrame, OnboardingTitle, ServiceIcon} from '../components/onboarding';
import {conditionText, draftFromServices, draftToConditions, missingConditions, type ConditionDraft} from '../assets/onboarding/conditionDraft';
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
import {AGENT_NAME, CONDITION_LABEL, MEETING, type ConditionKey, type UserId} from '../shared/people';
import {nameOf, type Person} from '../shared/room';
import {useChat} from '../state/room';

type SetConditions = Extract<Action, {type: 'setConditions'}>;

/** 로그에 남기는 값입니다(track 액션: 글 200자, 숫자, 참거짓, 빈 값). */
export type TrackData = Record<string, string | number | boolean | null>;

type StepProps = {
  me: UserId;
  person: Person;
  send: (action: Action) => void;
  /** 차례대로 보내야 할 때 씁니다(조건을 저장한 뒤 온보딩 마치기). 실패하면 거부됩니다. */
  sendAsync: (action: Action) => Promise<unknown>;
  isSending: boolean;
  /** 화면 로그입니다. 보내는 동안에도 버튼을 잠그지 않습니다. */
  track: (event: string, data?: TrackData) => void;
};

export default function Onboarding(props: StepProps) {
  switch (props.person.onboarding) {
    case 'entry':
      return <EntryScreen {...props} />;
    case 'intro':
      return <IntroScreen {...props} />;
    case 'connect':
      return <ConnectScreen {...props} />;
    default:
      // 'conditions'입니다. 1판 단계('info', 'review')에 머문 방도 2판 조건 화면으로 보냅니다.
      return <ConditionsScreen {...props} />;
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
  const isInvited = person.invite === 'pending';
  // 화면을 연 뒤에 초대가 오면 초대 메시지가 움직이며 나타나고, 글은 한 글자씩 써집니다. 처음부터 초대가 있었으면 그대로 보입니다.
  const [wasInvited] = useState(isInvited);
  const suggestions = [
    {icon: onboardingImages.mapPinIcon, text: '친구들과 만날 곳 함께 정하기'},
    // 2판은 출발지를 조건 화면에서 고르므로, 출발지에 기대던 '잠실역 주변 카페 찾기' 대신 시나리오에 맞는 줄을 둡니다.
    {icon: onboardingImages.coffeeIcon, text: '토요일 저녁 식당 예약하기'},
  ];
  const greetingName = person.name?.trim();
  const start = (pendingText: string) => send({type: 'goOnboarding', step: 'intro', pendingText});
  const input = <ChatInput onSubmit={start} isDisabled={isSending} />;

  return (
    <VStack height="100%" style={ENTRY_BODY}>
      <VStack style={ENTRY_GRADIENT} />
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center">
        <Text style={ENTRY_TITLE}>플레이스 에이전트</Text>
        <HStack gap={4} aria-hidden>
          <Icon icon={History} size="lg" />
          <Icon icon={X} size="lg" />
        </HStack>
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
            <Text as="h1" weight="semibold" justify="center" style={GREETING}>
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
          {/* 대화 화면에서는 ChatLayout이 입력창 둘레에 12를 더 넣습니다. 첫 화면도 같은 자리(좌우 16, 아래 40)에 오도록 같은 값을 넣습니다. */}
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

// 2026-12-07에 팀이 준 그림(403×874)은 화면 전체 크기의 배경이라 맨 위부터 꽉 채웁니다.
const INTRO_IMAGE: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
  pointerEvents: 'none',
};
const INTRO_TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-intro)', lineHeight: 'var(--pa-line-height-intro)'};

function IntroScreen({send, isSending}: StepProps) {
  return (
    <VStack height="100%" style={{position: 'relative'}}>
      <img src={onboardingImages.intro} alt="" style={INTRO_IMAGE} />
      <VStack height="100%" style={{position: 'relative'}}>
        <OnboardingFrame
          onBack={() => send({type: 'goOnboarding', step: 'entry'})}
          footer={
            <Button
              variant="primary"
              size="lg"
              label="시작하기"
              width="100%"
              isDisabled={isSending}
              onClick={() => send({type: 'goOnboarding', step: 'connect'})}
            />
          }>
          <VStack gap={1.5} paddingInline={4} paddingBlock={4}>
            <Text as="h1" weight="bold" style={INTRO_TITLE}>
              어디서 만날지 고민될 때,
              <br />
              모두의 취향을 모아드려요
            </Text>
            <Text size="lg" color="secondary">
              나와 친구들의 취향을 함께 살펴
              <br />
              만날 장소 추천부터 예약까지 도와드려요
            </Text>
          </VStack>
        </OnboardingFrame>
      </VStack>
    </VStack>
  );
}

/* ---------- 화면 로그 ---------- */

/** 화면에 들어오고 나갈 때 로그를 남깁니다(screen_enter, screen_leave와 머문 시간 ms). */
function useScreenLog(track: StepProps['track'], screen: string) {
  const trackRef = useRef(track);
  useEffect(() => {
    trackRef.current = track;
  });
  useEffect(() => {
    const enteredAt = Date.now();
    trackRef.current('screen_enter', {screen});
    return () => trackRef.current('screen_leave', {screen, ms: Date.now() - enteredAt});
  }, [screen]);
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;
}

/* ---------- 네이버 연동 한 화면(R5 CONNECT-SPEC) ---------- */

// 시연에서는 6개 모두 켜진 채 시작합니다(CONNECT-SPEC DEFAULT_ON = true).
const DEFAULT_ON = true;
const allServices = (isOn: boolean) => Object.fromEntries(SERVICE_IDS.map((id) => [id, isOn])) as Record<ServiceId, boolean>;

const NOTICE: CSSProperties = {borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'};
const ACCOUNT_MARK: CSSProperties = {
  width: 'var(--pa-header-button-size)',
  height: 'var(--pa-header-button-size)',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--pa-place-green)',
  color: 'var(--color-background-card)',
};
const ROW_TEXT: CSSProperties = {flex: '1 1 0', minWidth: 0};
const ROW_FLASH: CSSProperties = {backgroundColor: 'var(--color-background-muted)', transition: 'background-color var(--duration-fast) var(--ease-standard)'};
const ICON_STACK_ITEM: CSSProperties = {marginInlineStart: 'calc(var(--spacing-1-5) * -1)', borderRadius: 'var(--radius-inner)', boxShadow: '0 0 0 2px var(--color-background-card)'};
const EXAMPLE_BOX: CSSProperties = {borderRadius: 'var(--radius-inner)', backgroundColor: 'var(--color-background-muted)'};
// 펼친 내용은 아이콘(24)과 간격(12) 뒤, 서비스 이름과 같은 줄에서 시작합니다.
const DETAIL_INDENT: CSSProperties = {paddingInlineStart: 'calc(var(--spacing-6) + var(--spacing-3))'};
const STRIKE: CSSProperties = {textDecoration: 'line-through'};
const LIT: CSSProperties = {backgroundColor: 'var(--color-background-yellow)', borderRadius: 'var(--radius-inner)'};
const MASCOT: CSSProperties = {width: '32px', height: '32px', borderRadius: 'var(--pa-radius-full)', objectFit: 'cover', flexShrink: 0};

type LoadingState = {ids: ServiceId[]; done: number; isFinished: boolean};

function ConnectScreen({send, isSending, track}: StepProps) {
  const [on, setOn] = useState<Record<ServiceId, boolean>>(() => allServices(DEFAULT_ON));
  const [openRow, setOpenRow] = useState<ServiceId | null>(null);
  const [isSourcesOpen, setIsSourcesOpen] = useState(true);
  const [flashRow, setFlashRow] = useState<ServiceId | null>(null);
  const [benefitId, setBenefitId] = useState<BenefitId>('proactive');
  const [openCite, setOpenCite] = useState<number | null>(null);
  const [loading, setLoading] = useState<LoadingState | null>(null);
  const timers = useRef<number[]>([]);
  useScreenLog(track, 'connect');

  const trackRef = useRef(track);
  useEffect(() => {
    trackRef.current('connect_benefit_view', {benefit: 'proactive', via: 'default'});
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const onIds = SERVICE_IDS.filter((id) => on[id]);
  const count = onIds.length;
  const benefit = CONNECT_BENEFITS.find((item) => item.id === benefitId) ?? CONNECT_BENEFITS[0];

  const toggle = (id: ServiceId, isOn: boolean, via: 'row' | 'preview_link') => {
    setOn((prev) => ({...prev, [id]: isOn}));
    track('service_toggle', {service: id, on: isOn, via});
  };
  const toggleAll = (isOn: boolean) => {
    setOn(allServices(isOn));
    track('service_toggle', {service: 'all', on: isOn, via: 'master'});
  };
  const toggleRow = (id: ServiceId) => {
    const next = openRow === id ? null : id;
    setOpenRow(next);
    if (next) track('service_info_opened', {service: next, via: 'row'});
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
    track('service_info_opened', {service: id, via: 'preview_link'});
  };
  const pickBenefit = (id: BenefitId) => {
    setBenefitId(id);
    setOpenCite(null);
    track('connect_benefit_view', {benefit: id, via: 'chip'});
  };
  const openCiteAt = (index: number, service: ServiceId, isOpen: boolean) => {
    setOpenCite(isOpen ? index : null);
    if (isOpen) track('connect_cite_tap', {benefit: benefitId, service});
  };

  const connect = () => {
    const ids = onIds;
    track('services_connected', {services: ids.join(','), count: ids.length, skipped: false});
    // 가져오는 모습을 보여 줍니다. 0.25초 간격, 모두 1.5초 안에 끝나고 0.4초 뒤에 결과를 보여 줍니다. '동작 줄이기'면 바로 끝냅니다.
    if (prefersReducedMotion()) {
      setLoading({ids, done: ids.length, isFinished: true});
      return;
    }
    setLoading({ids, done: 0, isFinished: false});
    const step = Math.min(250, 1500 / ids.length);
    ids.forEach((_, index) => {
      timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, done: index + 1}), 300 + step * (index + 1)));
    });
    timers.current.push(window.setTimeout(() => setLoading((prev) => prev && {...prev, isFinished: true}), 300 + step * ids.length + 400));
  };
  const skip = (via: 'later' | 'none') => {
    track('services_connected', {services: '', count: 0, skipped: true, via});
    send({type: 'saveServices', services: []});
  };

  return (
    <>
      <OnboardingFrame
        step={1}
        total={2}
        onBack={() => send({type: 'goOnboarding', step: 'intro'})}
        footer={
          <VStack gap={1}>
            {count > 0 ? (
              <Button variant="primary" size="lg" label={`${count}개 서비스 연결하기`} width="100%" isDisabled={isSending || loading !== null} onClick={connect} />
            ) : (
              <Button variant="secondary" size="lg" label="연결 없이 계속하기" width="100%" isDisabled={isSending} onClick={() => skip('none')} />
            )}
            {count > 0 && <Button variant="ghost" label="나중에 할게요" width="100%" isDisabled={isSending || loading !== null} onClick={() => skip('later')} />}
          </VStack>
        }>
        <OnboardingTitle title="내 네이버를 연결하면 약속 준비가 빨라져요" description={`${AGENT_NAME}가 아래 서비스에서 이번 약속에 필요한 기록만 찾아봐요.`} />
        <VStack gap={4} paddingInline={4} paddingBlockEnd={2}>
          <VStack padding={3} style={NOTICE}>
            <Text size="sm" color="secondary">
              시연이라 실제 네이버 계정에는 접속하지 않아요. 아래 기록은 모두 예시예요.
            </Text>
          </VStack>
          <Card width="100%" padding={0}>
            <VStack>
              <HStack gap={3} vAlign="center" paddingInline={4} paddingBlock={3}>
                <HStack hAlign="center" vAlign="center" style={ACCOUNT_MARK} aria-hidden>
                  <Text weight="bold" color="inherit">
                    N
                  </Text>
                </HStack>
                <VStack gap={0.5} style={ROW_TEXT}>
                  <Text weight="bold">네이버 계정 연결</Text>
                  <Text size="xsm" color="secondary">
                    실험용 예시 계정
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
                    track('connect_sources_toggle', {open: isOpen});
                  }}
                  trigger={
                    <HStack gap={3} vAlign="center">
                      <HStack vAlign="center" paddingInlineStart={1.5} aria-hidden>
                        {SERVICE_IDS.map((id) => (
                          <HStack key={id} style={ICON_STACK_ITEM}>
                            <ServiceIcon id={id} size={20} isOff={!on[id]} />
                          </HStack>
                        ))}
                      </HStack>
                      <Text size="sm" weight="semibold">
                        {count > 0 ? `${count}개 서비스에서 가져와요` : '연결할 서비스가 없어요'}
                      </Text>
                      <Text size="xsm" color="secondary">
                        {isSourcesOpen ? '접기' : '펼치기'}
                      </Text>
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
                <Token label="예시" size="sm" />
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
          // 가져오는 동안에는 닫히지 않습니다. 다 가져온 뒤 닫으면 연결 화면에 남습니다.
          if (!isOpen && loading?.isFinished) setLoading(null);
        }}
        title={loading?.isFinished ? `${loading.ids.length}개 서비스를 연결했어요` : '내 네이버에서 가져오고 있어요'}
        description={loading?.isFinished ? '가져온 기록 24건(예시)으로 다음 화면의 조건을 채워 둘게요.' : undefined}
        footer={
          loading?.isFinished ? (
            <Button
              variant="primary"
              size="lg"
              label="조건 확인하기"
              width="100%"
              isDisabled={isSending}
              onClick={() => send({type: 'saveServices', services: loading.ids})}
            />
          ) : undefined
        }>
        <VStack gap={3} paddingInline={4} paddingBlockEnd={4}>
          {loading?.ids.map((id, index) => (
            <HStack key={id} gap={3} vAlign="center">
              <ServiceIcon id={id} size={24} />
              <VStack gap={0.5} style={ROW_TEXT}>
                <Text size="sm" weight="bold">
                  {SERVICE_BY_ID[id].name}
                </Text>
                <Text size="xsm" color="secondary">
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
          <Text size="xsm" color="secondary">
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
              <Token label="예시" size="sm" />
            </HStack>
            <Text size="xsm" color="secondary">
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

/* ---------- 조건 입력(2 / 2)과 확인 시트 ---------- */

function ConditionsScreen({person, send, sendAsync, isSending, track}: StepProps) {
  const [draft, setDraft] = useState<ConditionDraft>(() => draftFromServices(person.services));
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  useScreenLog(track, 'conditions');

  const missing = missingConditions(draft);
  const onChange = (next: ConditionDraft, key: ConditionKey) => {
    setDraft(next);
    track('condition_change', {item: key, value: conditionText(key, next), from_record: draft.from.includes(key) && !draft.edited.includes(key)});
  };
  const onToggleHidden = (next: ConditionDraft, key: ConditionKey) => {
    setDraft(next);
    track('condition_visibility', {item: key, visible: !next.hidden.includes(key)});
  };
  const openSheet = () => {
    setIsSheetOpen(true);
    track('conditions_review_open', {hidden: draft.hidden.join(','), from_record: draft.from.filter((key) => !draft.edited.includes(key)).join(',')});
  };
  const submit = async () => {
    const conditions = draftToConditions(draft);
    if (!conditions) return;
    setIsSubmitting(true);
    try {
      // 조건을 먼저 저장해야 온보딩을 마칠 때 대화에서 조건 카드를 다시 묻지 않습니다(reducer startMeeting).
      // 초안의 값은 모두 people.ts 선택지에서 고른 것이라 액션 스키마의 선택지와 같습니다.
      await sendAsync({type: 'setConditions', conditions: conditions as SetConditions['conditions']});
      await sendAsync({type: 'finishOnboarding'});
    } catch {
      // 실패 알림은 Participant의 '보내지 못했어요'가 보여 줍니다. 다시 누를 수 있게 풉니다.
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <OnboardingFrame
        step={2}
        total={2}
        onBack={() => send({type: 'goOnboarding', step: 'connect'})}
        footer={
          <VStack gap={2}>
            {missing.length > 0 && (
              <Text size="sm" color="secondary" justify="center">
                {missing.map((key) => CONDITION_LABEL[key]).join('·')}만 고르면 돼요
              </Text>
            )}
            <Button variant="primary" size="lg" label="확인하기" width="100%" isDisabled={missing.length > 0 || isSending} onClick={openSheet} />
          </VStack>
        }>
        <OnboardingTitle
          title={`${MEETING.title} 조건을 골라요`}
          description={draft.from.length > 0 ? '연결한 기록으로 채워 둔 칸이 있어요. 다르면 바꾸시면 돼요.' : '출발지부터 차례로 골라 주세요.'}
        />
        <ConditionForm
          draft={draft}
          services={person.services}
          onChange={onChange}
          onToggleHidden={onToggleHidden}
          onSourceOpen={(key) => track('condition_source_tap', {item: key})}
        />
      </OnboardingFrame>
      <PlaceSheet
        isOpen={isSheetOpen}
        onOpenChange={(isOpen) => !isSubmitting && setIsSheetOpen(isOpen)}
        title="친구들에게 이렇게 보여요"
        description={`${AGENT_NAME}가 민지·서연 님 에이전트에게 이대로 전해요.`}
        footer={
          <HStack gap={2}>
            <Button
              variant="secondary"
              size="lg"
              label="고치기"
              width="100%"
              isDisabled={isSubmitting}
              onClick={() => {
                setIsSheetOpen(false);
                track('conditions_review_edit');
              }}
            />
            <Button variant="primary" size="lg" label="이대로 보내기" width="100%" isLoading={isSubmitting} onClick={submit} />
          </HStack>
        }>
        <ConditionPreview draft={draft} />
      </PlaceSheet>
    </>
  );
}
