/**
 * 온보딩 화면입니다. 참가자마다 따로 진행하고, 지금 단계는 공유 상태(person.onboarding)에 저장합니다.
 * 그래서 진행자 화면에서 각 참가자가 어디까지 왔는지 볼 수 있습니다.
 *
 * - A01 서비스 진입(736:974, 모든 참가자): 인사와 추천 줄, 입력창. 입력한 글은 온보딩을 마친 뒤 대화로 보냅니다.
 *   수락자는 주최자가 초대하면 화면 아래쪽이 대화창으로 바뀌어 초대 메시지(InviteMessage)가 남습니다.
 *   메시지의 '초대 확인하기'로 온보딩을 시작합니다. 위에 뜨던 초대 알림은 2026-12-07 팀 요청으로 뺐습니다.
 * - A02 서비스 소개(736:1020): 화면 전체 배경 그림(2026-12-07 팀이 준 그림)과 '시작하기'
 * - A03 네이버 서비스 연결(736:1036): 서비스 6개를 고릅니다.
 * - A04-1 기본 정보 입력(736:1114): 출발 장소와 선택 칩 5줄
 * - A04-2 정리한 정보 확인(736:1201): 정리한 정보 6줄. 아래 '이전으로'를 누르면 A04-1로 돌아갑니다(연필은 2026-12-05 팀 요청으로 뺐습니다).
 *
 * 피그마 글 중 자리만 채운 글(A03 설명 '응애', A04-2 제목 둘째 줄 '000')은 넣지 않았습니다.
 */
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {VStack} from '@astryxdesign/core/Stack';
import {Slider} from '@astryxdesign/core/Slider';
import {Text} from '@astryxdesign/core/Text';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {History, House, X} from 'lucide-react';
import {naverServiceIcons, onboardingImages} from '../assets';
import {MeetingRows} from '../cards/InviteCards';
import {CardTitle} from '../components/cards';
import ChatInput from '../components/ChatInput';
import PlaceSheet from '../components/PlaceSheet';
import {Pressable} from '../components/Pressable';
import {ChoiceChips} from '../components/chips';
import {CardReveal, MotionEntry, MotionPart, TypedText} from '../components/chatMotion';
import {AgentMessage, AgentText} from '../components/messages';
import {cardRevealMs, typingMs} from '../components/useReveal';
import {OnboardingFrame, OnboardingTitle} from '../components/onboarding';
import SelectionMark from '../components/SelectionMark';
import type {Action} from '../shared/actions';
import {MEETING, PEOPLE, PROFILE_OPTIONS, PROFILE_SOURCES, budgetText, inferredProfile, isKnownFrom, josa, type Profile, type UserId} from '../shared/people';
import {fullNameOf, nameOf, type Person} from '../shared/room';
import {useChat} from '../state/room';

type StepProps = {me: UserId; person: Person; send: (action: Action) => void; isSending: boolean};

export default function Onboarding(props: StepProps) {
  switch (props.person.onboarding) {
    case 'entry':
      return <EntryScreen {...props} />;
    case 'intro':
      return <IntroScreen {...props} />;
    case 'connect':
      return <ConnectScreen {...props} />;
    case 'info':
      return <InfoScreen {...props} />;
    default:
      return <ReviewScreen {...props} />;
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

function EntryScreen({me, person, send, isSending}: StepProps) {
  const {room} = useChat();
  const info = PEOPLE[me];
  const isInvited = person.invite === 'pending';
  // 화면을 연 뒤에 초대가 오면 초대 메시지가 움직이며 나타나고, 글은 한 글자씩 써집니다. 처음부터 초대가 있었으면 그대로 보입니다.
  const [wasInvited] = useState(isInvited);
  const suggestions = [
    {icon: onboardingImages.mapPinIcon, text: '친구들과 만날 곳 함께 정하기'},
    {icon: onboardingImages.coffeeIcon, text: `${info.start.replace(/ 근처$/, '')} 주변 카페 찾기`},
  ];
  const start = (pendingText: string) => send({type: 'goOnboarding', step: 'intro', pendingText});
  const input = <ChatInput onSubmit={start} isDisabled={isSending} />;

  return (
    <VStack height="100%" style={ENTRY_BODY}>
      <VStack style={ENTRY_GRADIENT} />
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center">
        <Text style={ENTRY_TITLE}>AI 플레이스 에이전트</Text>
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
              {fullNameOf(room, me)} 님,
              <br />
              어떤 맛집을 찾으세요?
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

/* ---------- A03 네이버 서비스 연결 ---------- */

// 카페와 블로그 설명은 피그마에서 네이버 페이 설명을 복사해 둔 상태라, 그대로 옮겼습니다.
const SERVICES = [
  {id: 'calendar', name: '네이버 캘린더', description: '예정된 약속에 맞춰 만날 장소를 먼저 제안해요'},
  {id: 'contacts', name: '네이버 주소록', description: '함께 만날 친구를 연락처에서 쉽게 초대해요'},
  {id: 'reservation', name: '네이버 예약', description: '지난 예약을 참고해 자주 찾는 장소를 반영해요'},
  {id: 'pay', name: '네이버 페이', description: '장소를 정한 뒤 예약 결제까지 편하게 이어가요'},
  {id: 'cafe', name: '네이버 카페', description: '장소를 정한 뒤 예약 결제까지 편하게 이어가요'},
  {id: 'blog', name: '네이버 블로그', description: '장소를 정한 뒤 예약 결제까지 편하게 이어가요'},
] as const;

const SELECT_ALL: CSSProperties = {height: 'var(--pa-button-lg-height)', paddingInline: 'var(--spacing-6)', borderRadius: 'var(--pa-radius-button-lg)'};

function ConnectScreen({person, send, isSending}: StepProps) {
  const [selected, setSelected] = useState<string[]>(person.services);
  const toggle = (id: string, isOn: boolean) =>
    setSelected((prev) => (isOn ? [...prev, id] : prev.filter((item) => item !== id)));
  // 위의 '전체 선택'은 모두 고른 상태에서 누르면 모두 풀고, 아니면 모두 고릅니다(2026-12-07 팀 요청).
  const isAll = SERVICES.every((service) => selected.includes(service.id));
  const toggleAll = () => setSelected(isAll ? [] : SERVICES.map((service) => service.id));

  return (
    <OnboardingFrame
      step={1}
      onBack={() => send({type: 'goOnboarding', step: 'intro'})}
      footer={
        <Button
          variant="primary"
          size="lg"
          label={selected.length > 0 ? `${selected.length}개 서비스 연결하기` : '연결할 서비스를 골라 주세요'}
          width="100%"
          isDisabled={selected.length === 0 || isSending}
          onClick={() => send({type: 'saveServices', services: selected})}
        />
      }>
      <OnboardingTitle title="네이버 서비스를 연결하면 약속 준비가 더 간편해져요" />
      <VStack gap={4} paddingInline={4} paddingBlockEnd={4}>
        {/* 체크 표시는 아래 서비스 줄과 같은 오른쪽 자리에 둡니다(줄 안쪽 여백 24). */}
        <Pressable label="전체 선택" isPressed={isAll} onClick={toggleAll} isRow gap={4} vAlign="center" width="100%" style={SELECT_ALL}>
          <Text size="lg" weight="bold" color={isAll ? 'accent' : 'primary'} style={{flex: '1 1 0', textAlign: 'start'}}>
            전체 선택
          </Text>
          <SelectionMark isSelected={isAll} shape="check" />
        </Pressable>
        {SERVICES.map((service) => {
          const isSelected = selected.includes(service.id);
          return (
            <SelectableCard
              key={service.id}
              label={service.name}
              isSelected={isSelected}
              onChange={(isOn) => toggle(service.id, isOn)}
              padding={0}
              width="100%">
              <HStack gap={4} vAlign="center" height={64} paddingInline={6}>
                <img src={naverServiceIcons[service.id]} alt="" width={24} height={24} />
                {/* 제목과 설명 사이는 SEED 목록 줄과 같은 2입니다. */}
                <VStack gap={0.5} width="100%">
                  <Text size="lg" weight="bold" color={isSelected ? 'accent' : 'primary'}>
                    {service.name}
                  </Text>
                  <Text size="sm" weight="medium" color="secondary">
                    {service.description}
                  </Text>
                </VStack>
                <SelectionMark isSelected={isSelected} shape="check" />
              </HStack>
            </SelectableCard>
          );
        })}
      </VStack>
    </OnboardingFrame>
  );
}

/* ---------- A04-1 기본 정보 입력 ---------- */

const HOME_ICON: CSSProperties = {
  width: '26px',
  height: '26px',
  flexShrink: 0,
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-accent-muted)',
};

type Question =
  | {key: 'transport' | 'budget'; label: string; type: 'single'}
  | {key: 'cantEat' | 'avoid' | 'areas'; label: string; type: 'multiple'};

const QUESTIONS: Question[] = [
  {key: 'transport', label: '주로 어떻게 이동하시나요?', type: 'single'},
  {key: 'cantEat', label: '못 먹는 음식이 있으신가요?', type: 'multiple'},
  {key: 'avoid', label: '피하고 싶은 조건이 있으신가요?', type: 'multiple'},
  {key: 'budget', label: '예산은 어느 정도이신가요?', type: 'single'},
  {key: 'areas', label: '자주 가는 지역은 어디신가요?', type: 'multiple'},
];

function InfoScreen({me, person, send, isSending}: StepProps) {
  const [profile, setProfile] = useState<Profile>(person.profile);

  // '없음'을 고르면 다른 칸을 지우고, 다른 칸을 고르면 '없음'을 지웁니다.
  const setMultiple = (key: 'cantEat' | 'avoid' | 'areas', value: string[]) => {
    const previous = profile[key];
    let next = value;
    if (value.includes('없음') && !previous.includes('없음')) next = ['없음'];
    else if (value.length > 1) next = value.filter((item) => item !== '없음');
    setProfile({...profile, [key]: next});
  };

  // 연결한 서비스로 알 수 없는 질문은 비어 있습니다(2026-12-07 팀 요청). 이동 수단과 예산은 꼭 골라야 합니다.
  const missing = [!profile.transport && '이동 수단', !profile.budget && '예산'].filter(Boolean).join('과 ');

  return (
    <OnboardingFrame
      step={2}
      onBack={() => send({type: 'goOnboarding', step: 'connect'})}
      footer={
        <Button
          variant="primary"
          size="lg"
          label={missing ? `${josa(missing, '을', '를')} 골라 주세요` : '반영하기'}
          width="100%"
          isDisabled={isSending || missing !== ''}
          onClick={() => send({type: 'saveProfile', profile})}
        />
      }>
      <OnboardingTitle title="자주 바뀌지 않는 정보를 알려 주세요" description="한 번만 답하면 다음 만남부터 다시 묻지 않아요" />
      <VStack gap={2} paddingInline={4} paddingBlock={4}>
        <Text weight="bold" color="inherit" style={{color: 'var(--pa-color-text-mid)'}}>
          출발 장소
        </Text>
        <Card variant="muted" width="100%" padding={4}>
          <HStack gap={2} vAlign="center">
            <HStack hAlign="center" vAlign="center" style={HOME_ICON}>
              <Icon icon={House} size="sm" color="accent" />
            </HStack>
            <Text size="lg" weight="bold">
              {PEOPLE[me].start}
            </Text>
          </HStack>
        </Card>
      </VStack>
      <VStack paddingInline={4} paddingBlockEnd={4}>
        {QUESTIONS.map((question) => (
          <VStack key={question.key} gap={2} paddingBlock={4}>
            <Text weight="bold" color="inherit" style={{color: 'var(--pa-color-text-mid)'}}>
              {question.label}
            </Text>
            {question.key === 'budget' ? (
              <BudgetChips label={question.label} value={profile.budget} onChange={(budget) => setProfile({...profile, budget})} />
            ) : question.type === 'single' ? (
              <ChoiceChips
                label={question.label}
                type="single"
                options={PROFILE_OPTIONS[question.key].map((value) => ({value, label: value}))}
                value={profile[question.key]}
                onChange={(value) => value && setProfile({...profile, [question.key]: value})}
              />
            ) : (
              <ChoiceChips
                label={question.label}
                type="multiple"
                options={PROFILE_OPTIONS[question.key].map((value) => ({value, label: value}))}
                value={profile[question.key]}
                onChange={(value) => setMultiple(question.key, value)}
              />
            )}
          </VStack>
        ))}
      </VStack>
    </OnboardingFrame>
  );
}

/* ---------- A04-1 예산 직접 정하기 ---------- */

// 슬라이더 값은 천 원 단위입니다. 1인 1만 원부터 15만 원까지 5천 원씩 움직입니다.
const BUDGET_MIN = 10;
const BUDGET_MAX = 150;
const BUDGET_STEP = 5;
const BUDGET_DEFAULT: [number, number] = [20, 40];
const CUSTOM = 'custom';
const BUDGET_RANGE: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)'};

/** 천 원 단위 값을 '2.5만'처럼 씁니다. */
const manWon = (value: number) => `${value / 10}만`;
/** 직접 정한 금액대를 저장하는 글로 바꿉니다. 예: [20, 45] → '2~4.5만원'. 다른 예산 글과 같은 모양이라 budgetText가 그대로 읽습니다. */
const budgetValue = ([low, high]: [number, number]) => `${low / 10}~${high / 10}만원`;
/** 저장한 글에서 금액대를 읽습니다. 직접 정한 값이 아니면 기본값을 돌려줍니다. */
function budgetRange(budget: string): [number, number] {
  const match = /^([\d.]+)~([\d.]+)만원$/.exec(budget);
  if (!match) return BUDGET_DEFAULT;
  const low = Math.round(Number(match[1]) * 10);
  const high = Math.round(Number(match[2]) * 10);
  return low >= BUDGET_MIN && high <= BUDGET_MAX && low < high ? [low, high] : BUDGET_DEFAULT;
}

/**
 * 예산 칩입니다. 정해진 금액대 뒤에 '직접 정하기' 칩이 있습니다(2026-12-07 팀 요청).
 * '직접 정하기'를 누르면 바텀 시트의 슬라이더로 금액대를 정하고, 정한 뒤에는 그 칩에 금액대가 보입니다.
 */
function BudgetChips({label, value, onChange}: {label: string; value: string; onChange: (value: string) => void}) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const isCustom = value !== '' && !PROFILE_OPTIONS.budget.includes(value);
  const options = [
    ...PROFILE_OPTIONS.budget.map((item) => ({value: item, label: item})),
    {value: CUSTOM, label: isCustom ? value : '직접 정하기'},
  ];
  const select = (next: string | null) => {
    // 고른 칩을 다시 누르면 null이 옵니다. 직접 정한 칩이면 시트를 다시 열어 고칠 수 있게 합니다.
    if (next === CUSTOM || (next === null && isCustom)) setIsSheetOpen(true);
    else if (next) onChange(next);
  };
  return (
    <>
      <ChoiceChips label={label} type="single" options={options} value={isCustom ? CUSTOM : value} onChange={select} />
      <BudgetSheet
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        initial={budgetRange(value)}
        onConfirm={(range) => {
          onChange(budgetValue(range));
          setIsSheetOpen(false);
        }}
      />
    </>
  );
}

function BudgetSheet({
  isOpen,
  onOpenChange,
  initial,
  onConfirm,
}: {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  initial: [number, number];
  onConfirm: (range: [number, number]) => void;
}) {
  const [range, setRange] = useState(initial);
  // 시트를 열 때마다 저장한 값에서 시작합니다.
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) setRange(initial);
  }
  return (
    <PlaceSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      title="예산 직접 정하기"
      description="한 사람 기준으로 쓸 수 있는 금액대를 정해 주세요."
      footer={<Button variant="primary" size="lg" label="이 금액으로 정하기" width="100%" onClick={() => onConfirm(range)} />}>
      <VStack gap={4} paddingInline={4} paddingBlock={4}>
        <Text weight="bold" color="accent" style={BUDGET_RANGE} aria-live="polite">
          {`1인 ${manWon(range[0])} ~ ${manWon(range[1])} 원`}
        </Text>
        <Slider
          label="1인 예산 금액대"
          isLabelHidden
          value={range}
          onChange={(next: [number, number]) => setRange(next)}
          min={BUDGET_MIN}
          max={BUDGET_MAX}
          step={BUDGET_STEP}
          minStepsBetweenThumbs={1}
          formatValue={(next) => `${manWon(next)} 원`}
          valueDisplay="none"
          marks={[10, 50, 100, 150].map((mark) => ({value: mark, label: `${manWon(mark)}`}))}
          width="100%"
        />
      </VStack>
    </PlaceSheet>
  );
}

/* ---------- A04-2 정리한 정보 확인 ---------- */

function ReviewScreen({me, person, send, isSending}: StepProps) {
  const {profile} = person;
  const list = (items: string[]) => items.filter((item) => item !== '없음').join(', ') || '없음';
  // 연결한 서비스에서 가져온 값을 그대로 두었으면 그 출처를, 사람이 고르거나 바꿨으면 '직접 입력'을 씁니다.
  const inferred = inferredProfile(me, person.services);
  const source = (key: keyof Profile) =>
    isKnownFrom(key, person.services) && String(profile[key]) === String(inferred[key]) ? PROFILE_SOURCES[key].source : '직접 입력';
  const rows = [
    {label: '이동 수단', value: profile.transport, source: source('transport')},
    {label: '못 먹는 음식', value: list(profile.cantEat), source: source('cantEat')},
    {label: '좋아하는 것', value: PEOPLE[me].likes.join(', '), source: '키워드 리뷰 12건'},
    {label: '자주 가는 지역', value: list(profile.areas), source: source('areas')},
    {label: '예산', value: budgetText(profile.budget), source: source('budget')},
    {label: '피하는 것', value: list(profile.avoid), source: source('avoid')},
  ];
  const edit = () => send({type: 'goOnboarding', step: 'info'});

  return (
    <OnboardingFrame
      step={3}
      onBack={edit}
      footer={
        <HStack gap={2}>
          <Button variant="secondary" size="lg" label="이전으로" width="100%" isDisabled={isSending} onClick={edit} />
          <Button
            variant="primary"
            size="lg"
            label="문제없어요"
            width="100%"
            isDisabled={isSending}
            onClick={() => send({type: 'finishOnboarding'})}
          />
        </HStack>
      }>
      <OnboardingTitle title="이렇게 정리했어요" description="틀린 내용이 있으면 '이전으로'를 눌러 고칠 수 있어요" />
      <VStack gap={4} paddingInline={4} paddingBlockEnd={4}>
        {rows.map((row) => (
          <Card key={row.label} variant="muted" width="100%" padding={4}>
            <VStack gap={1.5}>
              <Text size="sm" weight="medium" color="secondary">
                {row.label}
              </Text>
              {/* 출처는 값 바로 옆에 둡니다. 항목 이름이 길어도 값과 출처 사이가 벌어지지 않습니다. */}
              <HStack gap={2} vAlign="end">
                <Text size="lg" weight="bold">
                  {row.value}
                </Text>
                <Text size="xsm" weight="medium" color="placeholder">
                  출처: {row.source}
                </Text>
              </HStack>
            </VStack>
          </Card>
        ))}
      </VStack>
    </OnboardingFrame>
  );
}
