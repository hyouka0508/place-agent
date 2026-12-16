/**
 * 조건 카드입니다(G3 C, 2026-12-16). 기록에서 찾은 값은 '맞아요' 칩으로 확인하고, 다르면 그 자리에서 다시 고릅니다.
 *
 * - 다섯 조건을 처음부터 펼쳐 둡니다. 꼭 골라야 하는데 비어 있는 것은 출발지 하나뿐인 때가 많아, 한 화면에서 고르고 보냅니다.
 * - 연결한 기록이 없는 칸은 선택지를 바로 보여 줍니다. 먹고 싶은 것과 빼고 싶은 것은 건너뛸 수 있어 접어 둡니다.
 * - 친구에게 알려 줄 것은 시트에서 켜고 끕니다.
 * - 입력창에 쓴 말은 같은 초안에 반영합니다. '조건 보내기'를 눌러야 모임에 전해집니다.
 */
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {motion, useReducedMotion} from 'motion/react';
import {
  changeDraft,
  conditionText,
  draftFromMessage,
  draftFromServices,
  draftToConditions,
  HIDEABLE_CONDITIONS,
  missingConditions,
  toggleHidden,
  type ConditionDraft,
} from '../assets/onboarding/conditionDraft';
import {isServiceId, SERVICE_BY_ID, type ServiceId} from '../assets/services/naverServices';
import {ActionChip, CardButton, SuggestionRow} from '../components/ActionChip';
import AppHeader, {ScenarioButton} from '../components/AppHeader';
import ChatInput from '../components/ChatInput';
import {ChoiceChips, type ChoiceOption} from '../components/chips';
import {ServiceLogo} from '../components/connect/ServiceAccordion';
import {SCROLL_EDGE} from '../components/conversationLayout';
import {AgentMessage, AgentText, UserMessage} from '../components/messages';
import PlaceSheet from '../components/PlaceSheet';
import {Pressable} from '../components/Pressable';
import {ManualScroll, endOf, glideTo, headerOverlap, scrollerOf} from '../components/smoothScroll';
import {AppIcon, type AppIconName} from '../design';
import {Expand} from '../design/motion';
import {Col, Hairline, Row, SP, Switch, T} from '../design/parts';
import type {Action} from '../shared/actions';
import {
  AVOID_OPTIONS,
  BUDGET_OPTIONS,
  CONDITION_KEYS,
  CONDITION_LABEL,
  CONDITION_SOURCES,
  FOOD_OPTIONS,
  FRIEND_IDS,
  TRANSPORT_LABEL,
  josa,
  wonText,
  type ConditionKey,
} from '../shared/people';
import {nameOf} from '../shared/room';
import {HOST_ORIGINS, ORIGINS, isOriginId} from '../shared/v2/travel';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {useStudy} from '../survey/studyContext';
import {TextButton} from './pieces';

const Stack = motion.create(VStack);
/** 조건마다 칸 이름 앞에 두는 아이콘입니다. */
const ICON: Record<ConditionKey, AppIconName> = {start: 'pin', transport: 'subway', budget: 'won', foods: 'restaurant', avoid: 'close'};
/** 이 조건 칸을 펼쳤는지 정하는 값입니다. */
const OTHER = 'other';
const NONE = 'none';

const LABEL: Record<ConditionKey, string> = {...CONDITION_LABEL, budget: '1인 예산'};
const optionsOf = (list: readonly string[]): ChoiceOption[] => list.map((value) => ({value, label: value}));
const budgetOptions = BUDGET_OPTIONS.map((value) => ({value, label: wonText(value)}));

/** 기록에서 찾은 값입니다. 칩 글에 씁니다. */
function foundText(key: ConditionKey, draft: ConditionDraft): string {
  if (key === 'budget') return wonText(draft.budget ?? '');
  if (key === 'foods' || key === 'avoid') return draft[key].join('·');
  return conditionText(key, draft);
}

const isSame = (key: ConditionKey, a: ConditionDraft, b: ConditionDraft) =>
  key === 'foods' || key === 'avoid' ? a[key].length === b[key].length && a[key].every((item) => b[key].includes(item)) : a[key] === b[key];

/** 펼친 선택지가 헤더와 입력창 사이에 다 보이는 자리입니다. 이미 보이면 움직이지 않습니다. */
function openTop(node: HTMLElement, key: ConditionKey): number {
  const open = node.querySelector(`[data-condition="${key}"]`);
  if (!open) return node.scrollTop;
  const view = node.getBoundingClientRect();
  const box = open.getBoundingClientRect();
  const dock = node.lastElementChild?.getBoundingClientRect().height ?? 0;
  const below = box.bottom + 16 - (view.bottom - dock);
  const above = box.top - (view.top + headerOverlap(node) + 12);
  return below > 0 ? node.scrollTop + Math.min(below, Math.max(0, above)) : node.scrollTop;
}

/** 조건 한 칸입니다. 이름은 왼쪽에 또렷하게, 찾은 기록의 로고나 '골라 주세요'는 오른쪽 끝에 둡니다. */
function Field({field, logos = [], isMissing, children}: {field: ConditionKey; logos?: ServiceId[]; isMissing?: boolean; children: ReactNode}) {
  return (
    <Col gap="chips" data-condition={field}>
      <Row gap="text">
        <AppIcon name={ICON[field]} size="sm" tone="secondary" isFilled={false} />
        <T weight="bold" as="h3" style={{flex: 1}}>{LABEL[field]}</T>
        {isMissing && <T role="caption" weight="bold" tone="accent">골라 주세요</T>}
        {logos.length > 0 && (
          <Row role="img" aria-label={`${logos.map((id) => SERVICE_BY_ID[id].name).join(', ')} 기록에서 찾음`} gap="tight">
            {logos.map((id) => <ServiceLogo key={id} id={id} size={16} />)}
          </Row>
        )}
      </Row>
      {children}
    </Col>
  );
}

/** 이어서 고르는 선택지입니다. 왼쪽 선으로 위 칩에 딸린 것을 보여 줍니다. */
function More({isOpen, children}: {isOpen: boolean; children: ReactNode}) {
  return (
    <Expand open={isOpen}>
      <VStack style={{paddingInlineStart: SP.component, borderInlineStart: '2px solid var(--color-border)'}}>{children}</VStack>
    </Expand>
  );
}

type FieldProps = {field: ConditionKey; draft: ConditionDraft; found: ConditionDraft; isOpen: boolean; services: ServiceId[]; onChange: (draft: ConditionDraft) => void; onOpen: (isOpen: boolean) => void};

/** 선택지 전체입니다. 기록이 없는 칸과 '다르게 할래요'를 누른 칸에 씁니다. */
function Choices({field, draft, onChange}: Pick<FieldProps, 'field' | 'draft' | 'onChange'>) {
  const set = (patch: Partial<ConditionDraft>) => onChange(changeDraft(draft, field, patch));
  const label = LABEL[field];
  if (field === 'transport')
    return <ChoiceChips label={label} type="single" options={Object.entries(TRANSPORT_LABEL).map(([value, title]) => ({value, label: title}))} value={draft.transport} onChange={(value) => (value === 'transit' || value === 'car') && set({transport: value})} />;
  if (field === 'budget')
    return <ChoiceChips label={label} type="single" options={budgetOptions} value={draft.budget} onChange={(budget) => budget && set({budget})} />;
  if (field === 'start') return null;
  return <ChoiceChips label={label} type="multiple" options={optionsOf(field === 'foods' ? FOOD_OPTIONS : AVOID_OPTIONS)} value={draft[field]} onChange={(items) => set({[field]: items})} />;
}

/** 출발지입니다. 역 여섯 곳을 처음부터 모두 보여 줍니다. */
function StartField({draft, onChange}: Pick<FieldProps, 'draft' | 'onChange'>) {
  return (
    <Field field="start" isMissing={!draft.start}>
      <ChoiceChips label={LABEL.start} type="single" options={HOST_ORIGINS.map((id) => ({value: id, label: ORIGINS[id].name}))} value={draft.start ?? null}
        onChange={(value) => value && isOriginId(value) && onChange(changeDraft(draft, 'start', {start: value}))} />
    </Field>
  );
}

/** 기록에서 찾은 값을 확인하는 칸입니다. */
function FoundField({field, draft, found, isOpen, services, onChange, onOpen}: FieldProps) {
  const isKept = isSame(field, draft, found);
  const isNone = field === 'avoid' && !draft.avoid.length;
  const logos = CONDITION_SOURCES[field].services.filter((id): id is ServiceId => isServiceId(id) && services.includes(id));
  const text = foundText(field, found);
  const restore = () => onChange({...draft, [field]: found[field], edited: draft.edited.filter((key) => key !== field)});
  if (field === 'transport') {
    const other = found.transport === 'car' ? 'transit' : 'car';
    return (
      <Field field={field} logos={logos}>
        <ChoiceChips label={LABEL[field]} type="single" value={isKept ? 'found' : OTHER}
          options={[{value: 'found', label: `${josa(text, '이', '가')} 맞아요`}, {value: OTHER, label: other === 'car' ? '자동차예요' : '대중교통이에요'}]}
          onChange={(value) => (value === 'found' ? restore() : value === OTHER && onChange(changeDraft(draft, field, {transport: other})))} />
      </Field>
    );
  }
  const isOther = isOpen || (!isKept && !isNone);
  return (
    <Field field={field} logos={logos}>
      <ChoiceChips label={LABEL[field]} type="single" value={isOther ? OTHER : isNone ? NONE : 'found'}
        options={[{value: 'found', label: `${josa(text, '이', '가')} 맞아요`}, ...(field === 'avoid' ? [{value: NONE, label: '없어요'}] : []), {value: OTHER, label: '다르게 할래요'}]}
        onChange={(value) => {
          if (value === OTHER) return onOpen(true);
          if (!value) return;
          onOpen(false);
          if (value === NONE) onChange(changeDraft(draft, field, {avoid: []}));
          else restore();
        }} />
      <More isOpen={isOther}>
        <Choices field={field} draft={draft} onChange={onChange} />
      </More>
    </Field>
  );
}

/* ---------- 친구에게 알려 줄 것 ---------- */

const SHARE_NOTE: Partial<Record<ConditionKey, string>> = {budget: '켜도 금액 범위만 보내요', foods: '켜도 음식 종류만 보내요', avoid: '켜도 무엇을 뺄지만 보내요'};

function ShareSheet({isOpen, draft, friends, onOpenChange, onToggle}: {isOpen: boolean; draft: ConditionDraft; friends: string; onOpenChange: (isOpen: boolean) => void; onToggle: (key: ConditionKey) => void}) {
  return (
    <PlaceSheet isOpen={isOpen} onOpenChange={onOpenChange} title="친구에게 알려 줄 것"
      description={`켠 것만 ${friends} 님에게 보여요. 출발지와 이동 수단은 만날 곳을 정하는 데 필요해서 늘 보여요.`}
      footer={<Button size="lg" variant="primary" label="확인했어요" width="100%" onClick={() => onOpenChange(false)} />}>
      <Col gap="chips" style={{paddingInline: SP.gutter}}>
        <Col>
          {HIDEABLE_CONDITIONS.map((key, index) => (
            <Col key={key}>
              {index > 0 && <Hairline />}
              <Row gap="component" style={{minHeight: 64, paddingBlock: SP.chips}}>
                <Col gap="tight" style={{flex: 1}}>
                  <T role="label" weight="bold">{`${LABEL[key]} · ${key === 'budget' ? wonText(draft.budget ?? '') || '아직 안 골랐어요' : conditionText(key, draft)}`}</T>
                  <T role="caption" tone="secondary">{SHARE_NOTE[key]}</T>
                </Col>
                <Switch isOn={!draft.hidden.includes(key)} label={`${LABEL[key]} 친구에게 알려 주기`} onChange={() => onToggle(key)} />
              </Row>
            </Col>
          ))}
        </Col>
        <T role="caption" tone="secondary" isMultiline as="p">끈 조건은 추천에만 써요. 결제·예약 내역과 블로그·카페 글은 누구에게도 보내지 않아요.</T>
      </Col>
    </PlaceSheet>
  );
}

/* ---------- 화면 ---------- */

const EXAMPLES = ['예산은 1~2만 원', '국물이 먹고 싶어', '매운 음식은 빼 줘'];

/** 첫 메시지와 선택한 서비스의 기록을 같은 초안에 반영한다. 전송할 때만 모임에 공개한다. */
export default function ConditionChat() {
  const {room, me, send, isSending} = useChat();
  const {showScenario} = useStudy();
  const person = room.people[me];
  const first = person.feed.find((entry) => entry.from === 'user')?.text ?? '';
  const services = person.services.filter(isServiceId);
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(reduced ? services.length : 0);
  const checking = index < services.length;
  const [found] = useState(() => draftFromServices(services));
  const [draft, setDraft] = useState(() => draftFromMessage(found, first));
  const [open, setOpen] = useState<ConditionKey[]>([]);
  const [lastOpen, setLastOpen] = useState<ConditionKey | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [hasExtra, setHasExtra] = useState(false);

  // 입력창에 쓴 말과 그 답을 차례로 쌓아 조건 카드 아래에 보여 줍니다. 예전에는 마지막 말 하나만 카드 위에 바꿔 끼워서,
  // 두 번째 말부터는 새로 보이지 않고 답도 같아 '답이 안 온다'고 보였습니다(2026-12-16 사용자 제보).
  const [talk, setTalk] = useState<{id: number; text: string; note: string; isUnknown: boolean}[]>([]);
  const isFirstLayout = useRef(true);
  const seenTalk = useRef(0);
  const wasMissing = useRef(true);
  const end = useRef<HTMLDivElement>(null);
  const missing = missingConditions(draft);
  const isReady = missing.length === 0;
  const current = services[index];
  const conditions = draftToConditions(draft);
  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => setIndex((i) => i + 1), 55);
    return () => window.clearTimeout(timer);
  }, [index, checking]);
  useEffect(() => {
    if (checking) return;
    // scrollIntoView는 바깥 틀(overflow hidden인 휴대폰 틀)까지 밀어 올려 화면 전체가 위로 밀릴 수 있습니다(CLAUDE.md).
    const node = scrollerOf(end.current);
    if (!node) return;
    if (!talk.length && isFirstLayout.current) {
      // 첫 화면이 끝으로 이동하지 않도록, 목록이 처음 높이를 잰 뒤에 질문 시작점을 맞춥니다.
      const reset = () => { isFirstLayout.current = false; node.scrollTop = 0; };
      let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(reset); });
      return () => cancelAnimationFrame(frame);
    }
    const isNewTalk = talk.length !== seenTalk.current;
    seenTalk.current = talk.length;
    // 마지막 빈칸을 채우면 '조건 보내기'가 보이게 내립니다.
    const isJustReady = isReady && wasMissing.current;
    wasMissing.current = !isReady;
    if (isNewTalk || isJustReady) glideTo(node, endOf(node), !!reduced);
    else if (lastOpen) glideTo(node, () => openTop(node, lastOpen), !!reduced);
  }, [checking, lastOpen, talk.length, isReady, reduced]);

  const message = (text: string) => {
    const next = draftFromMessage(draft, text);
    const changed = CONDITION_KEYS.filter((key) => next[key] !== draft[key]);
    setDraft(next);
    if (changed.includes('foods') || changed.includes('avoid')) setHasExtra(true);
    const names = changed.map((key) => CONDITION_LABEL[key]).join(', ');
    const left = missingConditions(next);
    const note = changed.length
      ? `${josa(names, '을', '를')} 말씀하신 대로 바꿨어요. ${left.length ? `${CONDITION_LABEL[left[0]]}도 알려 주시면 조건을 보낼 수 있어요.` : '맞으면 조건 보내기를 눌러 주세요.'}`
      : '지금은 내 조건만 바꿀 수 있어요. 이렇게 말해 보세요.';
    setTalk((list) => [...list, {id: list.length + 1, text, note, isUnknown: !changed.length}]);
    logEvent('condition_message', {fields: changed});
  };

  const hasFound = found.from.length > 0;
  const guide = hasFound
    ? `네이버 기록으로 채웠어요. ${missing.length === 1 && missing[0] === 'start' ? '출발지만 골라 주세요.' : missing.length ? '빈칸만 골라 주세요.' : '맞으면 보내 주세요.'}`
    : '세 가지만 알려 주시면 보낼 수 있어요. 나머지는 건너뛰어도 괜찮아요.';
  const isFound = (key: ConditionKey) => found.from.includes(key);
  const fieldOf = (key: ConditionKey) => {
    const props: FieldProps = {
      field: key, draft, found, services, isOpen: open.includes(key),
      onChange: (next) => {
        setDraft(next);
        logEvent('condition_pick', {item: key, value: conditionText(key, next)});
      },
      onOpen: (isOpen) => {
        setOpen((list) => (isOpen ? [...list.filter((item) => item !== key), key] : list.filter((item) => item !== key)));
        setLastOpen(isOpen ? key : null);
      },
    };
    if (key === 'start') return <StartField key={key} draft={draft} onChange={props.onChange} />;
    if (isFound(key)) return <FoundField key={key} {...props} />;
    return <Field key={key} field={key} isMissing={missing.includes(key)}><Choices field={key} draft={draft} onChange={props.onChange} /></Field>;
  };
  // 꼭 고르지 않아도 되는 칸은 기록이 없을 때 접어 둡니다.
  const optional = (['foods', 'avoid'] as ConditionKey[]).filter((key) => !isFound(key));
  const friends = FRIEND_IDS.map((id) => nameOf(room, id)).join('·');

  return (
    <>
      <AppHeader
        isWorking={checking}
        mascotState={checking ? 'Thinking' : 'Talking'}
        statusText={checking ? '네이버 기록을 확인하고 있어요' : undefined}
        endButton={<ScenarioButton onClick={showScenario} />}
      />
      <ChatLayout style={SCROLL_EDGE}
        scrollButton={null}
        composer={<ChatInput onSubmit={message} isDisabled={checking || isSending} placeholder="출발지나 원하는 조건을 말해 주세요" />}
      >
        <ChatMessageList align="top" gap={4}>
          {first && <UserMessage>{first}</UserMessage>}
          {checking ? (
            <AgentMessage>
              <HStack gap={2} vAlign="center" role="status">
                <ServiceLogo id={current} size={24} />
                <Text color="secondary">{SERVICE_BY_ID[current].name} 기록을 확인하고 있어요</Text>
              </HStack>
            </AgentMessage>
          ) : (
            <>
              <AgentMessage>
                <Stack width="100%" gap={3} initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 8}} animate={{opacity: 1, y: 0}}>
                  <AgentText>
                    <Text size="lg" aria-live="polite">토요일 저녁 7시, 세 분이 만날 식당을 찾아볼게요.</Text>
                  </AgentText>
                  <Card width="100%">
                    <Col gap="block">
                      <Col gap="tight">
                        <T role="subtitle" weight="bold" as="h2">내 약속 조건</T>
                        <T tone="secondary" isMultiline as="p">{guide}</T>
                      </Col>
                      {CONDITION_KEYS.filter((key) => !optional.includes(key)).map(fieldOf)}
                      {optional.length > 0 && (
                        <Col>
                          {!hasExtra && <TextButton label={`${optional.map((key) => LABEL[key]).join('·')} 더하기`} icon="plus" isCentered={false} onClick={() => { setHasExtra(true); setLastOpen(optional[optional.length - 1]); }} />}
                          <Expand open={hasExtra}><Col gap="block">{optional.map(fieldOf)}</Col></Expand>
                        </Col>
                      )}
                      <Col gap="component">
                        <Pressable isRow hAlign="between" vAlign="center" width="100%" onClick={() => setIsShareOpen(true)}
                          style={{gap: SP.chips, minHeight: 'var(--pa-touch-target)', paddingInline: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
                          <Row gap="chips">
                            <AppIcon name="people" size="md" tone="secondary" />
                            <T weight="medium">친구에게 알려 줄 것</T>
                          </Row>
                          <Row style={{gap: 'var(--pa-icon-gap-sm)', flexShrink: 0}}>
                            <T tone="secondary">{draft.hidden.length ? `${CONDITION_KEYS.length - draft.hidden.length}개 · 나만 ${draft.hidden.length}개` : `${CONDITION_KEYS.length}개 모두`}</T>
                            <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
                          </Row>
                        </Pressable>
                        <CardButton
                          variant="primary"
                          label="조건 보내기"
                          width="100%"
                          isDisabled={isSending || missing.length > 0}
                          onClick={() => conditions && send({type: 'setConditions', conditions: conditions as Extract<Action, {type: 'setConditions'}>['conditions']})}
                        />
                      </Col>
                    </Col>
                  </Card>
                </Stack>
              </AgentMessage>
              {talk.map((turn, at) => (
                <Stack key={turn.id} gap={4} width="100%" initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 8}} animate={{opacity: 1, y: 0}}>
                  <UserMessage>{turn.text}</UserMessage>
                  <AgentMessage>
                    <VStack gap={3} width="100%">
                      <AgentText><Text size="lg" aria-live="polite">{turn.note}</Text></AgentText>
                      {turn.isUnknown && at === talk.length - 1 && (
                        <SuggestionRow label="이렇게 말해 보세요">
                          {EXAMPLES.map((text) => <ActionChip key={text} label={text} onClick={() => message(text)} />)}
                        </SuggestionRow>
                      )}
                    </VStack>
                  </AgentMessage>
                </Stack>
              ))}
            </>
          )}
          <VStack ref={end} aria-hidden />
        </ChatMessageList>
        <ManualScroll />
      </ChatLayout>
      <ShareSheet isOpen={isShareOpen} draft={draft} friends={friends} onOpenChange={setIsShareOpen}
        onToggle={(key) => {
          logEvent('condition_visibility_toggle', {item: key, visible: draft.hidden.includes(key)});
          setDraft(toggleHidden(draft, key));
        }} />
    </>
  );
}
