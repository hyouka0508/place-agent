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
import {postPages, questions, sections, type Section} from './study';
import {logEvent, logScreen} from './log';
import {useBackClose} from '../components/useBackClose';
import {useKeyboardInset} from '../components/useKeyboardInset';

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
// 아래 버튼은 앱의 다른 아래 고정 버튼(Button size="lg")과 같은 모양입니다. 모서리, 글자, 누를 수 없을 때의 모양은 테마를 따르고, 나란히 놓을 때 너비만 나눕니다.
const footer: CSSProperties = {flex: '1 1 0', minWidth: 0};
// 질문 글자는 18/26입니다(2026-12-16 팀 요청 '중간 설문 시인성', 16에서 한 단계 키움). 18은 테마의 --pa-font-size-title-sm 값입니다.
const question: CSSProperties = {fontSize: 'var(--pa-font-size-title-sm)', lineHeight: 1.45, wordBreak: 'keep-all', overflowWrap: 'anywhere'};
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
  // 휴대폰 키보드가 뜨면 설문을 키보드 위로 올려 '다음' 버튼이 가려지지 않게 합니다.
  const keyboard = useKeyboardInset();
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
  // 뒤로 가기는 앱을 나가지 않고 설문을 접습니다(접기 버튼과 같음). 접힌 설문은 아래에 남아 있습니다.
  useBackClose(open, () => {
    logEvent('survey_fold', {item: item.id, folded: true, via: 'back'});
    setOpen(false);
  });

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
        inset: `0 0 ${keyboard}px 0`,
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
        data-pa-keyboard-scroll
        style={{...panel, paddingBlockEnd: keyboard ? 'var(--spacing-4)' : 'var(--pa-cta-bottom)', outline: 'none', pointerEvents: 'auto'}}
        paddingInline={4}
        paddingBlock={4}
        initial={{y: reduced ? 0 : 32}}
        animate={{y: 0}}
        exit={{y: reduced ? 0 : 24}}
        transition={{duration: ms, ease}}
      >
        <VStack style={{flexShrink: 0}}>
          <HStack vAlign="center" hAlign="between" style={{position: 'relative', marginBlockEnd: 'var(--spacing-4)'}}>
            <Text size="lg" color="accent" weight="medium">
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
            <Text as="h2" size="lg" weight="bold" aria-live="polite" textWrap="balance" style={question}>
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
            <VStack key={item.id} gap={5} paddingBlockStart={5} style={{flexShrink: 0, paddingInline: 'var(--spacing-0-5, 0.125rem)'}}>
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
                  style={footer}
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
      rows={4}
      htmlMaxLength={OPEN_MAX}
      value={value}
      onChange={setValue}
      placeholder="자유롭게 적어 주세요. 없다면 ‘없어요’라고 적어 주세요."
    />
  ) : (
    // 칸은 화면 너비를 나눠 채우고 높이 52(--size-element-lg), 사이 8입니다. 가운데에 작은 정사각형으로 모아 두니
    // 오밀조밀해 보인다는 의견이 있어(2026-12-16) 칸을 넓혔습니다. 양 끝 글은 첫 칸·끝 칸 아래에 옵니다.
    <VStack gap={2} width="100%">
      <HStack role="group" aria-label={item.ko} hAlign="between" gap={2}>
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
              style={{minWidth: 0, flex: '1 1 0', height: 'var(--size-element-lg)'}}
            >
              <HStack
                hAlign="center"
                vAlign="center"
                width="100%"
                height="100%"
                style={{
                  boxSizing: 'border-box',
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
      <HStack hAlign="between" gap={2}>
        {scale?.map((end) => (
          <Text key={end} type="supporting" color="secondary">
            {end}
          </Text>
        ))}
      </HStack>
    </VStack>
  );
}

type PostProps = Pick<Props, 'answers' | 'version' | 'busy' | 'error'> & {
  /** 0: 1번(기억에 남는 기능) 한 문항, 1: 2~5번 */
  page: number;
  onChange: (id: string, value: string) => void;
  onPage: (page: number) => void;
  onSubmit: () => void;
};

/**
 * 사후 설문 화면입니다. 위 제목 줄과 아래 버튼은 그대로 있고, 가운데 문항 목록만 넘어갑니다.
 * 목록은 overscroll-behavior: contain이라 끝에 닿아도 뒤 화면이 함께 움직이지 않습니다.
 */
export function PostSurvey({version, answers, busy, error, page, onChange, onPage, onSubmit}: PostProps) {
  const pages = postPages(version);
  const current = Math.min(Math.max(0, page), pages.length - 1);
  const shown = pages[current];
  const ids = shown.map(item => item.id).join(',');
  const start = pages.slice(0, current).reduce((sum, list) => sum + list.length, 0);
  const ready = shown.every(item => isValidAnswer(item, answers[item.id]?.trim() ?? ''));
  const last = current === pages.length - 1;
  const heading = useRef<HTMLElement>(null);
  const list = useRef<HTMLElement>(null);
  const keyboard = useKeyboardInset();
  // 사후 설문은 닫을 수 없으므로 뒤로 가기는 앞 쪽으로 돌아가고, 첫 쪽에서는 아무것도 하지 않습니다(앱이 닫히지 않게).
  useBackClose(true, () => {
    if (current > 0 && !busy) onPage(current - 1);
    return false;
  });
  useEffect(() => {
    list.current?.scrollTo({top: 0});
    heading.current?.focus({preventScroll: true});
    logScreen('survey:post:' + (current + 1));
    for (const id of ids.split(',')) logEvent('seq_shown', {item: id});
  }, [current, ids]);
  return (
    <VStack role="dialog" aria-modal aria-label="사후 설문"
      style={{position: 'absolute', inset: `0 0 ${keyboard}px 0`, zIndex: 20, background: 'var(--color-background-body)', overscrollBehavior: 'none',
        paddingBlockStart: 'env(safe-area-inset-top)'}}>
      <HStack ref={heading} tabIndex={-1} hAlign="between" vAlign="center" paddingInline={4} paddingBlockStart={4} paddingBlockEnd={3}
        style={{flexShrink: 0, outline: 'none', borderBlockEnd: 'thin solid var(--color-border)'}}>
        <Text as="h1" size="xl" weight="bold">사후 설문</Text>
        <Text size="lg" color="accent" weight="bold">{current + 1}/{pages.length}</Text>
      </HStack>
      <VStack ref={list} inert={busy} paddingInline={4} data-pa-keyboard-scroll
        style={{flex: '1 1 0', minHeight: 0, overflowY: 'auto', overflowX: 'hidden', overscrollBehavior: 'contain'}}>
        {shown.map((item, index) => (
          <VStack key={item.id} gap={3} paddingBlockStart={index ? 5 : 4} paddingBlockEnd={5} paddingInline={0.5}
            style={{flexShrink: 0, borderBlockStart: index ? 'thin solid var(--color-border)' : undefined}}>
            <Text as="h2" size="lg" weight="bold" textWrap="pretty" style={question}>
              {start + index + 1}. {item.ko}
            </Text>
            <AnswerField item={item} value={answers[item.id] ?? ''} busy={busy} setValue={value => onChange(item.id, value)} />
          </VStack>
        ))}
      </VStack>
      <VStack gap={2} paddingInline={4} paddingBlockStart={3}
        style={{flexShrink: 0, paddingBlockEnd: keyboard ? 'var(--spacing-3)' : 'var(--pa-cta-bottom)', background: 'var(--color-background-body)'}}>
        {error && <Text role="alert" color="secondary">답변을 저장하지 못했어요. 연결을 확인하고 다시 제출해 주세요.</Text>}
        {last ? (
          <HStack gap={2}>
            {current > 0 && <Button variant="secondary" size="lg" label="이전" isDisabled={busy} style={footer} onClick={() => onPage(current - 1)} />}
            <Button variant="primary" size="lg" label={error ? '다시 제출하기' : '설문 제출하기'} style={{...footer, flex: '2 1 0'}}
              isLoading={busy} isDisabled={busy || !ready} onClick={onSubmit} />
          </HStack>
        ) : (
          <Button variant="primary" size="lg" width="100%" label="다음 문항 보기" isDisabled={busy || !ready} onClick={() => onPage(current + 1)} />
        )}
      </VStack>
    </VStack>
  );
}
