import {useEffect, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChevronDown, ChevronUp, EyeOff} from 'lucide-react';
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
import {isServiceId, SERVICE_BY_ID} from '../assets/services/naverServices';
import AppHeader from '../components/AppHeader';
import ChatInput from '../components/ChatInput';
import {ChoiceChips} from '../components/chips';
import {AgentMessage, UserMessage} from '../components/messages';
import {ConditionPreview, ServiceIcon, SourceTag} from '../components/onboarding';
import PlaceSheet from '../components/PlaceSheet';
import {Pressable} from '../components/Pressable';
import {
  AVOID_OPTIONS,
  BUDGET_OPTIONS,
  CONDITION_KEYS,
  CONDITION_LABEL,
  CONDITION_SOURCES,
  FOOD_OPTIONS,
  TRANSPORT_LABEL,
  type ConditionKey,
} from '../shared/people';
import type {Action} from '../shared/actions';
import {HOST_ORIGINS, ORIGINS, isOriginId} from '../shared/v2/travel';
import {useChat} from '../state/room';
import {logEvent} from '../survey/log';
import {useStudy} from '../survey/studyContext';

const Stack = motion.create(VStack);
const options = (list: readonly string[]) => list.map((value) => ({value, label: value}));

function Choices({field, draft, onChange}: {field: ConditionKey; draft: ConditionDraft; onChange: (draft: ConditionDraft) => void}) {
  const set = (patch: Partial<ConditionDraft>) => onChange(changeDraft(draft, field, patch));
  const label = CONDITION_LABEL[field];
  switch (field) {
    case 'start':
      return (
        <ChoiceChips
          label={label}
          type="single"
          options={HOST_ORIGINS.map((id) => ({value: id, label: ORIGINS[id].name}))}
          value={draft.start}
          onChange={(start) => isOriginId(start) && set({start})}
        />
      );
    case 'transport':
      return (
        <ChoiceChips
          label={label}
          type="single"
          options={Object.entries(TRANSPORT_LABEL).map(([value, title]) => ({value, label: title}))}
          value={draft.transport}
          onChange={(transport) => (transport === 'transit' || transport === 'car') && set({transport})}
        />
      );
    case 'budget':
      return (
        <ChoiceChips
          label={label}
          type="single"
          options={options(BUDGET_OPTIONS)}
          value={draft.budget}
          onChange={(budget) => budget && set({budget})}
        />
      );
    default:
      return (
        <ChoiceChips
          label={label}
          type="multiple"
          options={options(field === 'foods' ? FOOD_OPTIONS : AVOID_OPTIONS)}
          value={draft[field]}
          onChange={(items) => set({[field]: items})}
        />
      );
  }
}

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
  const [draft, setDraft] = useState(() => draftFromMessage(draftFromServices(services), first));
  const [field, setField] = useState<ConditionKey | null>(() => missingConditions(draft)[0] ?? null);
  const [review, setReview] = useState(false);
  const [reply, setReply] = useState<{text: string; note: string}>();
  const end = useRef<HTMLDivElement>(null);
  const missing = missingConditions(draft);
  const current = services[index];
  const conditions = draftToConditions(draft);
  useEffect(() => {
    if (!checking) return;
    const timer = window.setTimeout(() => setIndex((i) => i + 1), 390);
    return () => window.clearTimeout(timer);
  }, [index, checking]);
  useEffect(() => {
    if (!checking) end.current?.scrollIntoView({block: 'nearest', behavior: reduced ? 'instant' : 'smooth'});
  }, [checking, field, reply, reduced]);

  const message = (text: string) => {
    const next = draftFromMessage(draft, text);
    const changed = CONDITION_KEYS.filter((key) => next[key] !== draft[key]);
    setDraft(next);
    setField(missingConditions(next)[0] ?? null);
    setReply({
      text,
      note: changed.length
        ? '말씀하신 조건을 반영했어요. 맞는지 확인해 주세요.'
        : '조건을 골라 주시거나 “잠실에서 지하철로, 예산은 2~3만 원”처럼 알려 주세요.',
    });
    logEvent('condition_message', {fields: changed});
  };
  return (
    <>
      <AppHeader
        mascotState={checking ? 'Thinking' : 'Talking'}
        endButton={<Button variant="ghost" size="sm" label="시나리오" onClick={showScenario} />}
      />
      <ChatLayout
        scrollButton={null}
        composer={<ChatInput onSubmit={message} isDisabled={checking || isSending} placeholder="출발지나 원하는 조건을 말해 주세요" />}
      >
        <ChatMessageList align="top" gap={4}>
          <UserMessage>{first}</UserMessage>
          {checking ? (
            <AgentMessage>
              <HStack gap={2} vAlign="center" role="status">
                <ServiceIcon id={current} size={24} />
                <Text color="secondary">{SERVICE_BY_ID[current].name} 기록을 확인하고 있어요</Text>
              </HStack>
            </AgentMessage>
          ) : (
            <>
              <AgentMessage text="토요일 저녁 7시, 세 분이 만날 식당을 찾아볼게요." />
              {reply && <UserMessage>{reply.text}</UserMessage>}
              <AgentMessage>
                <Stack width="100%" gap={3} initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 8}} animate={{opacity: 1, y: 0}}>
                  <Text size="lg" aria-live="polite">
                    {reply?.note ??
                      (draft.from.length
                        ? '연결한 기록으로 조건을 채워 봤어요. 다르면 바꿔 주세요.'
                        : missing.length
                          ? '출발지와 이동 수단, 예산을 알려 주세요.'
                          : '말씀하신 조건이 맞는지 확인해 주세요.')}
                  </Text>
                  <Card width="100%">
                    <VStack gap={3}>
                      <HStack hAlign="between" vAlign="center">
                        <Text size="lg" weight="bold">
                          내 약속 조건
                        </Text>
                        <Text size="sm" weight="bold" color="accent">
                          2 / 2
                        </Text>
                      </HStack>
                      <Divider />
                      {CONDITION_KEYS.map((key) => {
                        const selected = field === key;
                        const hidden = draft.hidden.includes(key);
                        const canHide = HIDEABLE_CONDITIONS.includes(key);
                        const label = CONDITION_LABEL[key];
                        const sources =
                          draft.from.includes(key) && !draft.edited.includes(key)
                            ? services.filter((id) => CONDITION_SOURCES[key].services.includes(id))
                            : [];
                        return (
                          <VStack key={key} gap={2}>
                            <Pressable
                              isRow
                              hAlign="between"
                              vAlign="center"
                              width="100%"
                              gap={2}
                              label={label + ' 변경'}
                              isPressed={selected}
                              onClick={() => setField(selected ? null : key)}
                              style={{minHeight: 'var(--pa-button-sm-height)'}}
                            >
                              <HStack gap={1.5} vAlign="center">
                                <Text color="secondary">{label}</Text>
                                {sources.map((id) => (
                                  <ServiceIcon key={id} id={id} size={14} tile={false} />
                                ))}
                              </HStack>
                              <HStack gap={1.5} vAlign="center" hAlign="end" style={{flex: '1 1 0', minWidth: 0}}>
                                {hidden && <Icon icon={EyeOff} size="sm" label="나만 봐요" color="secondary" />}
                                <Text
                                  weight="bold"
                                  color={missing.includes(key) ? 'accent' : 'primary'}
                                  justify="end"
                                  style={{wordBreak: 'keep-all'}}
                                >
                                  {missing.includes(key) ? '선택해 주세요' : conditionText(key, draft)}
                                </Text>
                                <Icon icon={selected ? ChevronUp : ChevronDown} size="sm" color="secondary" />
                              </HStack>
                            </Pressable>
                            {selected && (
                              <Stack gap={2} initial={{opacity: reduced ? 1 : 0}} animate={{opacity: 1}} paddingBlockEnd={2}>
                                {sources.length > 0 && (
                                  <HStack hAlign="start">
                                    <SourceTag
                                      conditionKey={key}
                                      draft={draft}
                                      services={services}
                                      onOpen={() => logEvent('condition_source_tap', {item: key})}
                                    />
                                  </HStack>
                                )}
                                <Choices
                                  field={key}
                                  draft={draft}
                                  onChange={(next) => {
                                    setDraft(next);
                                    if (key !== 'foods' && key !== 'avoid') setField(missingConditions(next)[0] ?? null);
                                    logEvent('condition_pick', {item: key, value: conditionText(key, next)});
                                  }}
                                />
                                {canHide && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    label={hidden ? '친구에게 공개하기' : '이 조건은 나만 보기'}
                                    onClick={() => {
                                      setDraft(toggleHidden(draft, key));
                                      logEvent('condition_visibility_toggle', {item: key, visible: hidden});
                                    }}
                                  />
                                )}
                              </Stack>
                            )}
                          </VStack>
                        );
                      })}
                      <Button
                        variant="primary"
                        label={missing.length && field !== missing[0] ? CONDITION_LABEL[missing[0]] + ' 선택하기' : '조건 확인하기'}
                        width="100%"
                        isDisabled={isSending || field === missing[0]}
                        onClick={() => {
                          if (missing.length) return setField(missing[0]);
                          setReview(true);
                          logEvent('conditions_review_open', {hidden: draft.hidden});
                        }}
                      />
                    </VStack>
                  </Card>
                </Stack>
              </AgentMessage>
            </>
          )}
          <VStack ref={end} aria-hidden />
        </ChatMessageList>
      </ChatLayout>
      <PlaceSheet
        isOpen={review}
        onOpenChange={setReview}
        title="친구들에게 이렇게 보여요"
        description="공개한 조건만 민지와 서연의 에이전트에게 전해요."
        footer={
          <HStack gap={2}>
            <Button variant="secondary" size="lg" label="고치기" width="100%" onClick={() => setReview(false)} />
            <Button
              variant="primary"
              size="lg"
              label="이대로 보내기"
              width="100%"
              isLoading={isSending}
              onClick={() =>
                conditions && send({type: 'setConditions', conditions: conditions as Extract<Action, {type: 'setConditions'}>['conditions']})
              }
            />
          </HStack>
        }
      >
        <ConditionPreview draft={draft} />
      </PlaceSheet>
    </>
  );
}
