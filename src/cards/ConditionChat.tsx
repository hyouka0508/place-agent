import {useEffect, useRef, useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {ChatLayout, ChatMessageList} from '@astryxdesign/core/Chat';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ChevronDown, EyeOff, Users} from 'lucide-react';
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
import {SCROLL_EDGE} from '../components/conversationLayout';
import AppHeader, {ScenarioButton} from '../components/AppHeader';
import ChatInput from '../components/ChatInput';
import {ChoiceChips} from '../components/chips';
import {AgentMessage, AgentText, UserMessage} from '../components/messages';
import {ServiceIcon, SourceTag} from '../components/onboarding';
import {CardButton} from '../components/ActionChip';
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
import {josa} from '../shared/people';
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

  // 입력창에 쓴 말과 그 답을 차례로 쌓아 조건 카드 아래에 보여 줍니다. 예전에는 마지막 말 하나만 카드 위에 바꿔 끼워서,
  // 두 번째 말부터는 새로 보이지 않고 답도 같아 '답이 안 온다'고 보였습니다(2026-12-16 사용자 제보).
  const [talk, setTalk] = useState<{id: number; text: string; note: string}[]>([]);
  const isFirstLayout = useRef(true);
  const end = useRef<HTMLDivElement>(null);
  const missing = missingConditions(draft);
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
    // 가장 가까운 넘기는 영역만 맨 아래로 내립니다(2026-12-16 설문 전 정리 2).
    let node = end.current?.parentElement ?? null;
    while (node && !['auto', 'scroll'].includes(getComputedStyle(node).overflowY)) node = node.parentElement;
    if (!node) return;
    if (!talk.length && isFirstLayout.current) {
      // 첫 화면이 끝으로 이동하지 않도록, 목록이 처음 높이를 잰 뒤에 질문 시작점을 맞춥니다.
      const list = node;
      const reset = () => { isFirstLayout.current = false; list.scrollTop = 0; };
      let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(reset); });
      return () => cancelAnimationFrame(frame);
    }
    node.scrollTo({top: node.scrollHeight, behavior: reduced ? 'instant' : 'smooth'});
  }, [checking, field, talk.length, reduced]);

  const message = (text: string) => {
    const next = draftFromMessage(draft, text);
    const changed = CONDITION_KEYS.filter((key) => next[key] !== draft[key]);
    setDraft(next);
    setField(missingConditions(next)[0] ?? null);
    const names = changed.map((key) => CONDITION_LABEL[key]).join(', ');
    const left = missingConditions(next);
    const note = changed.length
      ? `조건 카드의 ${josa(names, '을', '를')} 말씀하신 대로 바꿨어요. ${left.length ? `${CONDITION_LABEL[left[0]]}도 알려 주시면 조건을 보낼 수 있어요.` : '맞는지 확인하고 공개 조건 보내기를 눌러 주세요.'}`
      : '이 단계에서는 약속 조건만 알아들을 수 있어요. 출발지, 이동 수단, 예산, 먹고 싶은 것, 빼고 싶은 것을 “잠실에서 지하철로, 예산은 2~3만 원”처럼 알려 주시거나 위 카드에서 골라 주세요.';
    setTalk((list) => [...list, {id: list.length + 1, text, note}]);
    logEvent('condition_message', {fields: changed});
  };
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
        <ChatMessageList align="top" gap={3}>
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
              <AgentMessage>
                <Stack width="100%" gap={3} initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 8}} animate={{opacity: 1, y: 0}}>
                  <AgentText>
                    <Text size="lg" aria-live="polite">
                      토요일 저녁 7시, 세 분이 만날 식당을 찾아볼게요.{' '}
                      {(draft.from.length
                        ? '연결한 기록으로 조건을 채워 봤어요. 다르면 바꿔 주세요.'
                        : missing.length
                          ? '출발지와 이동 수단, 예산을 알려 주세요.'
                          : '말씀하신 조건이 맞는지 확인해 주세요.')}
                    </Text>
                  </AgentText>
                  <Card width="100%">
                    <VStack gap={2}>
                      <HStack hAlign="between" vAlign="center">
                        <Text size="lg" weight="bold">
                          내 약속 조건
                        </Text>
                        <HStack
                          vAlign="center"
                          paddingBlock={0.5}
                          paddingInline={2}
                          style={{
                            borderRadius: 'var(--pa-radius-full)',
                            backgroundColor: missing.length ? 'var(--color-accent-muted)' : 'var(--pa-color-person-green-bg)',
                          }}>
                          <Text
                            size="xsm"
                            weight="bold"
                            style={{color: missing.length ? 'var(--color-text-accent)' : 'var(--pa-color-positive)'}}>
                            {missing.length ? `${missing.length}개 남음` : '입력 완료'}
                          </Text>
                        </HStack>
                      </HStack>
                      <Text size="sm" color="secondary" style={{wordBreak: 'keep-all'}}>
                        {draft.from.length > 0 && '아이콘이 있는 항목은 연결한 네이버 기록에서 가져왔어요. 항목을 눌러 출처를 확인하거나 수정할 수 있어요. '}
                        나만 보기로 설정한 조건은 추천에만 반영하고 친구들에게는 공개하지 않아요.
                      </Text>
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
                                {sources.slice(0, 3).map((id) => (
                                  <ServiceIcon key={id} id={id} size={14} tile={false} />
                                ))}
                                {sources.length > 3 && <Text size="xsm" color="secondary">외 {sources.length - 3}개</Text>}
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
                                <Icon icon={ChevronDown} style={{transform: selected ? 'rotate(180deg)' : 'none', transition: reduced ? 'none' : 'transform 180ms ease'}} size="sm" color="secondary" />
                              </HStack>
                            </Pressable>
                            {selected && (
                              <Stack gap={2} initial={{opacity: reduced ? 1 : 0}} animate={{opacity: 1}} paddingBlockEnd={1}>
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
                                    variant={hidden ? 'soft' : 'outline'}
                                    aria-pressed={hidden}
                                    icon={<Icon icon={EyeOff} size="sm" />}
                                    size="sm"
                                    label={hidden ? '나만 보기 설정됨 · 해제' : '이 조건은 나만 보기'}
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
                      <HStack
                        hAlign="between"
                        vAlign="center"
                        paddingBlock={2}
                        paddingInline={3}
                        style={{borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
                        <HStack gap={1.5} vAlign="center">
                          <Icon icon={Users} size="sm" color="secondary" />
                          <Text size="sm" weight="medium" color="secondary">
                            친구에게 알려 줄 것
                          </Text>
                        </HStack>
                        <Text size="sm" weight="bold">
                          {`공개 ${CONDITION_KEYS.length - draft.hidden.length}개 · 나만 ${draft.hidden.length}개`}
                        </Text>
                      </HStack>
                      <CardButton
                        variant="primary"
                        label={missing.length && field !== missing[0] ? CONDITION_LABEL[missing[0]] + ' 선택하기' : '공개 조건 보내기'}
                        width="100%"
                        isDisabled={isSending || (missing.length > 0 && field === missing[0])}
                        onClick={() => {
                          if (missing.length) return setField(missing[0]);
                          if (conditions) send({type: 'setConditions', conditions: conditions as Extract<Action, {type: 'setConditions'}>['conditions']});
                        }}
                      />
                    </VStack>
                  </Card>
                </Stack>
              </AgentMessage>
              {talk.map((turn) => (
                <Stack key={turn.id} gap={4} width="100%" initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 8}} animate={{opacity: 1, y: 0}}>
                  <UserMessage>{turn.text}</UserMessage>
                  <AgentMessage>
                    <AgentText><Text size="lg" aria-live="polite">{turn.note}</Text></AgentText>
                  </AgentMessage>
                </Stack>
              ))}
            </>
          )}
          <VStack ref={end} aria-hidden />
        </ChatMessageList>
      </ChatLayout>
    </>
  );
}
