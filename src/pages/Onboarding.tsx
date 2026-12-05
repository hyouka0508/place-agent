/**
 * 온보딩 화면입니다. 참가자마다 따로 진행하고, 지금 단계는 공유 상태(person.onboarding)에 저장합니다.
 * 그래서 진행자 화면에서 각 참가자가 어디까지 왔는지 볼 수 있습니다.
 *
 * - A01 서비스 진입(736:974, 주최자만): 인사와 추천 줄, 입력창. 입력한 글은 온보딩을 마친 뒤 대화로 보냅니다.
 * - 수락자의 첫 화면: A01 대신 에이전트의 요청 메시지입니다(RequestScreen).
 * - A02 서비스 소개(736:1020): 큰 그림과 '시작하기'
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
import {Text} from '@astryxdesign/core/Text';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {History, House, X} from 'lucide-react';
import {naverServiceIcons, onboardingImages} from '../assets';
import {MeetingRows} from '../cards/InviteCards';
import AppHeader from '../components/AppHeader';
import {CardTitle} from '../components/cards';
import ChatInput from '../components/ChatInput';
import {ChoiceChips} from '../components/chips';
import {AgentMessage} from '../components/messages';
import {OnboardingFrame, OnboardingTitle} from '../components/onboarding';
import SelectionMark from '../components/SelectionMark';
import StatusBar from '../components/StatusBar';
import type {Action} from '../shared/actions';
import {HOST, MEETING, PEOPLE, PROFILE_OPTIONS, budgetText, type Profile, type UserId} from '../shared/people';
import type {Person} from '../shared/room';

type StepProps = {me: UserId; person: Person; send: (action: Action) => void; isSending: boolean};

export default function Onboarding(props: StepProps) {
  switch (props.person.onboarding) {
    case 'entry':
      return props.me === HOST ? <EntryScreen {...props} /> : <RequestScreen {...props} />;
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
const ENTRY_BODY: CSSProperties = {position: 'relative', flex: '1 1 0', minHeight: 0};
const GREETING: CSSProperties = {fontSize: 'var(--pa-font-size-greeting)', lineHeight: 1.4};
// 추천 줄은 버튼이지만 피그마처럼 왼쪽 끝(좌우 여백 20)에 붙입니다.
const SUGGESTION: CSSProperties = {justifyContent: 'flex-start', paddingInline: 0, height: 'auto'};
const ENTRY_TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)', fontWeight: 800};

function EntryScreen({me, send, isSending}: StepProps) {
  const info = PEOPLE[me];
  const suggestions = [
    {icon: onboardingImages.mapPinIcon, text: '친구들과 만날 곳 함께 정하기'},
    {icon: onboardingImages.coffeeIcon, text: `${info.start.replace(/ 근처$/, '')} 주변 카페 찾기`},
  ];
  const start = (pendingText: string) => send({type: 'goOnboarding', step: 'intro', pendingText});

  return (
    <VStack height="100%" style={ENTRY_BODY}>
      <VStack style={ENTRY_GRADIENT} />
      <StatusBar />
      <HStack height={52} paddingInline={5} hAlign="between" vAlign="center">
        <Text style={ENTRY_TITLE}>AI 플레이스 에이전트</Text>
        <HStack gap={4} aria-hidden>
          <Icon icon={History} size="lg" />
          <Icon icon={X} size="lg" />
        </HStack>
      </HStack>
      <VStack hAlign="center" vAlign="center" style={{flex: '1 1 0'}}>
        <Text as="h1" weight="semibold" justify="center" style={GREETING}>
          {info.fullName} 님,
          <br />
          어떤 맛집을 찾으세요?
        </Text>
      </VStack>
      <VStack gap={6} padding={5}>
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
      <ChatInput onSubmit={start} isDisabled={isSending} />
    </VStack>
  );
}

/* ---------- 수락자의 첫 화면: 에이전트의 요청 메시지 ---------- */

// 아래 버튼 칸은 투표 버튼 칸(VoteFooter)과 같은 모양입니다.
const REQUEST_FOOTER: CSSProperties = {
  borderBlockStart: 'var(--border-width) solid var(--color-border)',
  backgroundColor: 'var(--color-background-surface)',
};

/**
 * 수락자(재연, 지원)는 A01 첫 화면 대신 에이전트가 보낸 요청 메시지로 시작합니다(2026-12-05 팀 요청).
 * 메시지의 버튼을 누르면 A02 소개부터 온보딩을 하고, 마치면 대화에서 초대 카드를 봅니다.
 * 주최자가 아직 초대하지 않았으면 기다리는 안내만 보여 줍니다.
 */
function RequestScreen({person, send, isSending}: StepProps) {
  const host = PEOPLE[HOST].name;
  const isInvited = person.invite !== 'none';

  return (
    <>
      <AppHeader mascotState={isInvited ? 'Noticing' : 'Default'} hasMenuButton={false} />
      <ChatLayout
        scrollButton={null}
        composer={
          <VStack paddingInline={2} paddingBlockStart={3} paddingBlockEnd={4} style={REQUEST_FOOTER}>
            <Button
              size="lg"
              variant="primary"
              label={isInvited ? '함께 정하러 가기' : '요청을 기다리고 있어요'}
              width="100%"
              isDisabled={!isInvited || isSending}
              onClick={() => send({type: 'goOnboarding', step: 'intro'})}
            />
          </VStack>
        }>
        <ChatMessageList align="top" gap={3}>
          {isInvited ? (
            <AgentMessage>
              <VStack gap={3} width="100%">
                <Text>
                  {`${host} 님이 ${MEETING.date} ${MEETING.purpose} 모임 장소를 함께 정하자고 요청했어요. 간단한 정보를 확인한 뒤 초대 내용을 보여 드릴게요.`}
                </Text>
                <Card width="100%">
                  <VStack gap={4}>
                    <CardTitle title={MEETING.title} />
                    <MeetingRows withHost />
                  </VStack>
                </Card>
              </VStack>
            </AgentMessage>
          ) : (
            <AgentMessage text="아직 받은 요청이 없어요. 요청이 오면 여기에 보여 드릴게요." />
          )}
        </ChatMessageList>
      </ChatLayout>
    </>
  );
}

/* ---------- A02 서비스 소개 ---------- */

const INTRO_IMAGE: CSSProperties = {
  position: 'absolute',
  insetInline: 0,
  insetBlockStart: '15px',
  width: '100%',
  height: 'calc(100% - 15px)',
  objectFit: 'cover',
  objectPosition: 'top',
  pointerEvents: 'none',
};
const INTRO_TITLE: CSSProperties = {fontSize: 'var(--pa-font-size-intro)', lineHeight: 1.4};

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
          <VStack gap={2} paddingInline={5} paddingBlock={4}>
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

function ConnectScreen({person, send, isSending}: StepProps) {
  const [selected, setSelected] = useState<string[]>(person.services);
  const toggle = (id: string, isOn: boolean) =>
    setSelected((prev) => (isOn ? [...prev, id] : prev.filter((item) => item !== id)));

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
      <VStack gap={4} paddingInline={5} paddingBlockEnd={4}>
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
                <VStack gap={2} width="100%">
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

  return (
    <OnboardingFrame
      step={2}
      onBack={() => send({type: 'goOnboarding', step: 'connect'})}
      footer={
        <Button
          variant="primary"
          size="lg"
          label="반영하기"
          width="100%"
          isDisabled={isSending}
          onClick={() => send({type: 'saveProfile', profile})}
        />
      }>
      <OnboardingTitle title="자주 바뀌지 않는 정보를 알려 주세요" description="한 번만 답하면 다음 만남부터 다시 묻지 않아요" />
      <VStack gap={2} paddingInline={5} paddingBlock={4}>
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
      <VStack paddingInline={5} paddingBlockEnd={4}>
        {QUESTIONS.map((question) => (
          <VStack key={question.key} gap={2} paddingBlock={4}>
            <Text weight="bold" color="inherit" style={{color: 'var(--pa-color-text-mid)'}}>
              {question.label}
            </Text>
            {question.type === 'single' ? (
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

/* ---------- A04-2 정리한 정보 확인 ---------- */

function ReviewScreen({me, person, send, isSending}: StepProps) {
  const {profile} = person;
  const list = (items: string[]) => items.filter((item) => item !== '없음').join(', ') || '없음';
  const rows = [
    {label: '이동 수단', value: profile.transport, source: '직접 입력'},
    {label: '못 먹는 음식', value: list(profile.cantEat), source: '키워드 리뷰 12건'},
    {label: '좋아하는 것', value: PEOPLE[me].likes.join(', '), source: '키워드 리뷰 12건'},
    {label: '자주 가는 지역', value: list(profile.areas), source: '저장한 장소 24곳'},
    {label: '예산', value: budgetText(profile.budget), source: '결제 내역 12건'},
    {label: '피하는 것', value: list(profile.avoid), source: '결제 내역 12건'},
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
      <VStack gap={4} paddingInline={5} paddingBlockEnd={4}>
        {rows.map((row) => (
          <Card key={row.label} variant="muted" width="100%" padding={4}>
            <HStack gap={3} vAlign="end">
              <VStack gap={2}>
                <Text size="sm" weight="medium" color="secondary">
                  {row.label}
                </Text>
                <Text size="lg" weight="bold">
                  {row.value}
                </Text>
              </VStack>
              <Text size="xsm" weight="medium" color="placeholder">
                출처: {row.source}
              </Text>
            </HStack>
          </Card>
        ))}
      </VStack>
    </OnboardingFrame>
  );
}
