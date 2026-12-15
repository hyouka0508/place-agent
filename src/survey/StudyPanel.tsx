import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {motion, useReducedMotion} from 'motion/react';
import {Pressable} from '../components/Pressable';
import fold from '../assets/ui/fold.svg';
import type {SurveyItem} from './types';
import FeatureVote from './FeatureVote';
import {isValidAnswer, OPEN_MAX} from './core';
import {questions, sections, type Section} from './study';
import {logEvent, logScreen} from './log';

const Stack = motion.create(VStack);
const panel: CSSProperties = {
  position: 'relative',
  width: '100%',
  maxHeight: '100%',
  flexShrink: 1,
  borderRadius: 'var(--radius-page) var(--radius-page) 0 0',
  background: 'var(--color-background-body)',
  boxShadow: 'var(--pa-study-shadow)',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
};
const footer: CSSProperties = {borderRadius: 'var(--pa-radius-button-lg)', flex: '1 1 0', minWidth: 0};
const ease = [0.2, 0.8, 0.2, 1] as const;

type Props = {
  section: Exclude<Section, 'post'>;
  version: 3 | 4;
  open: boolean;
  setOpen: (open: boolean) => void;
  page: number;
  answers: Record<string, string>;
  onAdvance: (value: string) => void;
  onBack: (draft: string) => void;
  busy: boolean;
  error: boolean;
};

export default function StudyPanel({version, open, setOpen, section, page, answers, onAdvance, onBack, busy, error}: Props) {
  const reduced = useReducedMotion();
  const ms = reduced ? 0 : 0.28;
  const items = questions(section, version);
  const item = items[page];
  const [draft, setDraft] = useState<{id: string; value: string}>();
  const value = draft?.id === item.id ? draft.value : (answers[item.id] ?? '');
  const setValue = (next: string) => setDraft({id: item.id, value: next});
  const sheet = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const last = page === items.length - 1;
  const canAdvance = isValidAnswer(item, value.trim());
  const label = error
    ? '다시 제출하기'
    : !last
      ? '다음'
      : section === 'remind'
        ? '사후 설문 시작하기'
        : '완료';
  const title = sections[section] + ' 설문';

  useEffect(() => {
    const prev = document.activeElement;
    sheet.current?.scrollTo({top: 0});
    (toggle.current ?? sheet.current)?.focus({preventScroll: true});
    logScreen('survey:' + item.id);
    logEvent('seq_shown', {item: item.id});
    return () => {
      if (prev instanceof HTMLElement) prev.focus({preventScroll: true});
    };
  }, [item.id]);

  return (
    <Stack
      role="dialog"
      aria-modal={open}
      aria-label={title}
      vAlign="end"
      paddingInline={0}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: ms * 0.7}}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 20,
        pointerEvents: open ? 'auto' : 'none',
        paddingBlockStart: 'var(--spacing-3)',
        paddingBlockEnd: 0,
        overscrollBehavior: 'none',
      }}
    >
      <Stack
        aria-hidden
        onClick={() => setOpen(false)}
        initial={false}
        animate={{opacity: open ? 1 : 0}}
        transition={{duration: ms}}
        style={{position: 'absolute', inset: 0, background: 'var(--pa-color-photo-count-bg)', touchAction: 'none'}}
      />
      <Stack
        ref={sheet}
        tabIndex={-1}
        style={{...panel, paddingBlockEnd: 'max(var(--spacing-4), env(safe-area-inset-bottom))', outline: 'none', pointerEvents: 'auto'}}
        paddingInline={4}
        paddingBlock={4}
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
                <img alt="" src={fold} style={{transform: open ? 'rotate(-90deg)' : 'rotate(90deg)', transition: reduced ? 'none' : 'transform 180ms ease'}} />
              </HStack>
            </HStack>
          </HStack>
          <Stack
            key={item.id}
            initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : 5}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: ms, ease}}
          >
            <Text as="h2" size="lg" weight="bold" aria-live="polite" style={{wordBreak: 'keep-all', lineHeight: 1.5, textWrap: 'balance', overflowWrap: 'anywhere'}}>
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
            <VStack key={item.id} gap={4} paddingBlockStart={4} style={{flexShrink: 0, paddingInline: 'var(--spacing-0-5, 0.125rem)'}}>
              <AnswerField item={item} value={value} setValue={setValue} busy={busy} />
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
                  style={{...footer, ...(!canAdvance && {background: 'var(--pa-study-disabled)', opacity: 1})}}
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

type AnswerProps = {item: SurveyItem; value: string; setValue: (value: string) => void; busy: boolean};

function AnswerField({item, value, setValue, busy}: AnswerProps) {
  const points = item.type === 'likert5' ? 5 : 7;
  const scale = item.options?.map(option => option.slice(2));
  return item.type === 'multi' ? <FeatureVote value={value} onChange={setValue} /> : item.type === 'open' ? (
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
    <VStack gap={2} width="100%" style={{maxWidth: 'calc(9 * var(--size-element-md))', marginInline: 'auto'}}>
      <HStack role="group" aria-label={item.ko} hAlign="between" gap={1}>
        {Array.from({length: points}, (_, i) => i + 1).map((number) => {
          const chosen = value === String(number);
          return (
            <Pressable
              key={number}
              isPressed={chosen}
              isDisabled={busy}
              label={number + '점' + (number === 1 ? ' ' + scale?.[0] : number === points ? ' ' + scale?.[1] : '')}
              onClick={() => setValue(String(number))}
              hAlign="center"
              vAlign="center"
              style={{minWidth: 0, flex: '1 1 0', maxWidth: 'var(--size-element-md)', aspectRatio: '1', alignSelf: 'center'}}
            >
              <HStack
                hAlign="center"
                vAlign="center"
                width="100%"
                height="100%"
                style={{
                  boxSizing: 'border-box', aspectRatio: '1',
                  borderRadius: 'var(--pa-radius-button-sm)',
                  border: 'thin solid',
                  borderColor: chosen ? 'var(--pa-color-selected-border)' : 'var(--pa-color-outline-border)',
                  background: chosen ? 'var(--color-accent-muted)' : 'var(--color-background-body)',
                }}
              >
                <Text size="base" weight={chosen ? 'bold' : 'medium'} color={chosen ? 'accent' : 'primary'}>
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
  );
}

type PostProps = Pick<Props, 'answers' | 'version' | 'busy' | 'error'> & {
  onChange: (id: string, value: string) => void;
  onSubmit: () => void;
};

export function PostSurvey({version, answers, busy, error, onChange, onSubmit}: PostProps) {
  const items = questions('post', version);
  const count = items.filter(item => isValidAnswer(item, answers[item.id]?.trim() ?? '')).length;
  const heading = useRef<HTMLElement>(null);
  useEffect(() => {
    heading.current?.focus({preventScroll: true});
    logScreen('survey:post');
    for (const item of questions('post', version)) logEvent('seq_shown', {item: item.id});
  }, [version]);
  return (
    <VStack role="dialog" aria-modal aria-label="사후 설문" paddingInline={5}
      style={{position: 'absolute', inset: 0, zIndex: 20, background: 'var(--color-background-body)',
        paddingBlockStart: 'max(var(--spacing-4), env(safe-area-inset-top))', paddingBlockEnd: 'max(var(--spacing-2), env(safe-area-inset-bottom))'}}>
      <HStack ref={heading} tabIndex={-1} hAlign="between" vAlign="center" paddingBlockEnd={3} style={{outline: 'none'}}>
        <Text as="h1" size="xl" weight="bold">사후 설문</Text>
        <Text color="accent" weight="bold" aria-live="polite">{count}/{items.length} 응답</Text>
      </HStack>
      <VStack inert={busy} style={{flex: 1, minHeight: 0, overflowY: 'auto', overscrollBehavior: 'contain'}}>
        {items.map((item, index) => (
          <VStack key={item.id} gap={3} paddingBlock={4} paddingInline={0.5}
            style={{flexShrink: 0, borderBlockStart: 'thin solid var(--color-border)'}}>
            <Text as="h2" size="lg" weight="bold" style={{wordBreak: 'keep-all', lineHeight: 1.5, textWrap: 'pretty'}}>
              {index + 1}. {item.ko}
            </Text>
            <AnswerField item={item} value={answers[item.id] ?? ''} busy={busy} setValue={value => onChange(item.id, value)} />
          </VStack>
        ))}
      </VStack>
      <VStack gap={2} paddingBlockStart={3} style={{flexShrink: 0}}>
        {error && <Text role="alert">답변을 저장하지 못했어요. 연결을 확인하고 다시 제출해 주세요.</Text>}
        <Button variant="primary" size="lg" width="100%" label={error ? '다시 제출하기' : '설문 제출하기'}
          isLoading={busy} isDisabled={busy || count !== items.length} onClick={onSubmit} />
      </VStack>
    </VStack>
  );
}
