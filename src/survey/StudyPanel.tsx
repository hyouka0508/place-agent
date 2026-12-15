import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {motion, useReducedMotion} from 'motion/react';
import {Pressable} from '../components/Pressable';
import fold from '../assets/ui/fold.svg';
import expand from '../assets/ui/expand.svg';
import {isValidAnswer, OPEN_MAX} from './core';
import {questions, sections, type Section} from './study';
import {logEvent, logScreen} from './log';

const Stack = motion.create(VStack);
const panel: CSSProperties = {
  position: 'relative',
  width: '100%',
  maxHeight: '100%',
  flexShrink: 1,
  borderRadius: 'var(--pa-study-radius)',
  background: 'var(--color-background-body)',
  boxShadow: 'var(--pa-study-shadow)',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
};
const footer: CSSProperties = {borderRadius: 'var(--pa-study-radius)', fontSize: 'var(--font-size-lg)'};
const ease = [0.2, 0.8, 0.2, 1] as const;

type Props = {
  section: Section;
  page: number;
  answers: Record<string, string>;
  onAdvance: (value: string) => void;
  onBack: (draft: string) => void;
  busy: boolean;
  error: boolean;
};

export default function StudyPanel({section, page, answers, onAdvance, onBack, busy, error}: Props) {
  const [open, setOpen] = useState(true);
  const reduced = useReducedMotion();
  const ms = reduced ? 0 : 0.28;
  const items = questions(section);
  const item = items[page];
  const [draft, setDraft] = useState<{id: string; value: string}>();
  const value = draft?.id === item.id ? draft.value : (answers[item.id] ?? '');
  const setValue = (next: string) => setDraft({id: item.id, value: next});
  const toggle = useRef<HTMLButtonElement>(null);
  const last = page === items.length - 1;
  const canAdvance = isValidAnswer(item, value.trim());
  const label = error
    ? '다시 제출하기'
    : !last
      ? '다음'
      : section === 'post'
        ? '설문 제출하기'
        : section === 'remind'
          ? '사후 설문 시작하기'
          : '완료';
  const title = sections[section] + ' 설문';
  const scale = item.options?.map((option) => option.slice(2));

  useEffect(() => {
    const prev = document.activeElement;
    toggle.current?.focus({preventScroll: true});
    logScreen('survey:' + item.id);
    logEvent('seq_shown', {item: item.id});
    return () => {
      if (prev instanceof HTMLElement) prev.focus({preventScroll: true});
    };
  }, [item.id]);

  return (
    <Stack
      role="dialog"
      aria-modal="true"
      aria-label={title}
      vAlign="end"
      paddingInline={4}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: ms * 0.7}}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        paddingBlockStart: 'var(--spacing-4)',
        paddingBlockEnd: 'max(var(--spacing-6), min(5dvh, var(--spacing-12)), env(safe-area-inset-bottom))',
        overscrollBehavior: 'none',
      }}
    >
      <Stack
        aria-hidden
        initial={false}
        animate={{opacity: open ? 1 : 0}}
        transition={{duration: ms}}
        style={{position: 'absolute', inset: 0, background: 'var(--pa-color-photo-count-bg)', touchAction: 'none'}}
      />
      <Stack
        style={panel}
        paddingInline={5}
        paddingBlock={6}
        initial={{y: reduced ? 0 : 32}}
        animate={{y: 0}}
        exit={{y: reduced ? 0 : 24}}
        transition={{duration: ms, ease}}
      >
        <VStack style={{flexShrink: 0}}>
          <HStack vAlign="center" hAlign="between" style={{position: 'relative', marginBlockEnd: 'var(--spacing-3)'}}>
            <Text color="accent" weight="medium">
              {title} {page + 1}/{items.length}
            </Text>
            <HStack
              as="button"
              ref={toggle}
              aria-expanded={open}
              aria-label={open ? '설문 접기' : '설문 펼치기'}
              onClick={() => {
                logEvent('survey_fold', {item: item.id, folded: open});
                setOpen(!open);
              }}
              hAlign="center"
              vAlign="center"
              width="100%"
              style={{
                position: 'absolute',
                insetInline: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                height: 'var(--size-element-md)',
                background: 'transparent',
                border: 0,
                padding: 0,
                cursor: 'pointer',
                justifyContent: 'flex-end',
              }}
            >
              <HStack width="var(--spacing-10)" hAlign="center">
                <img alt="" src={open ? fold : expand} style={{transform: 'rotate(-90deg)'}} />
              </HStack>
            </HStack>
          </HStack>
          <Stack
            key={item.id}
            initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 5}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: ms, ease}}
          >
            <Text as="h2" size="xl" weight="bold" aria-live="polite" style={{wordBreak: 'keep-all', lineHeight: 1.5, textWrap: 'pretty'}}>
              {item.ko}
            </Text>
          </Stack>
          <Stack
            initial={false}
            animate={{height: open ? 'auto' : 0, opacity: open ? 1 : 0}}
            transition={{duration: ms, ease}}
            inert={!open}
            aria-hidden={!open}
            style={{overflow: 'hidden'}}
          >
            <VStack key={item.id} gap={6} paddingBlockStart={6} style={{flexShrink: 0, paddingInline: 'var(--spacing-0-5, 0.125rem)'}}>
              {item.type === 'open' ? (
                <TextArea
                  label={item.ko}
                  isLabelHidden
                  rows={3}
                  htmlMaxLength={OPEN_MAX}
                  value={value}
                  onChange={setValue}
                  placeholder="자유롭게 적어 주세요. 없다면 ‘없어요’라고 적어 주세요."
                />
              ) : (
                <VStack gap={3}>
                  <HStack role="group" aria-label={item.ko} hAlign="between" gap={1}>
                    {[1, 2, 3, 4, 5, 6, 7].map((number) => {
                      const chosen = value === String(number);
                      return (
                        <Pressable
                          key={number}
                          isPressed={chosen}
                          isDisabled={busy}
                          label={number + '점' + (number === 1 ? ' ' + scale?.[0] : number === 7 ? ' ' + scale?.[1] : '')}
                          onClick={() => setValue(String(number))}
                          hAlign="center"
                          vAlign="center"
                          style={{minWidth: 0, flex: '1 1 0', maxWidth: 'var(--size-element-md)', height: 'var(--size-element-md)'}}
                        >
                          <HStack
                            hAlign="center"
                            vAlign="center"
                            width="100%"
                            height="var(--pa-button-sm-height)"
                            style={{
                              maxWidth: 'var(--pa-button-sm-height)',
                              borderRadius: 'var(--pa-radius-button-sm)',
                              border: 'thin solid',
                              borderColor: chosen ? 'var(--pa-color-selected-border)' : 'var(--pa-color-outline-border)',
                              background: chosen ? 'var(--color-accent-muted)' : 'var(--color-background-body)',
                            }}
                          >
                            <Text size="lg" weight={chosen ? 'bold' : 'medium'} color={chosen ? 'accent' : 'primary'}>
                              {number}
                            </Text>
                          </HStack>
                        </Pressable>
                      );
                    })}
                  </HStack>
                  <HStack hAlign="between">
                    {scale?.map((end) => (
                      <Text key={end} size="xsm" color="secondary">
                        {end}
                      </Text>
                    ))}
                  </HStack>
                </VStack>
              )}
              {error && (
                <Text role="alert" color="secondary">
                  답변을 저장하지 못했어요. 연결을 확인하고 다시 제출해 주세요.
                </Text>
              )}
              <HStack gap={2}>
                {page > 0 && (
                  <Button size="lg" variant="secondary" label="이전" isDisabled={busy} style={footer} onClick={() => onBack(value)} />
                )}
                <Button
                  size="lg"
                  variant="primary"
                  label={label}
                  isDisabled={!canAdvance || busy}
                  isLoading={busy}
                  style={{...footer, flex: '1 1 0', ...(!canAdvance && {background: 'var(--pa-study-disabled)', opacity: 1})}}
                  onClick={() => onAdvance(value.trim())}
                />
              </HStack>
            </VStack>
          </Stack>
        </VStack>
      </Stack>
    </Stack>
  );
}
