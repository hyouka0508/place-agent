/**
 * 대화 기록 하나를 화면 전체로 보여 줍니다(햄버거 서랍에서 대화를 눌렀을 때).
 *
 * - 친구와의 대화: 시간순. 내가 전한 말과 그린이가 내 대신 알린 말은 오른쪽, 친구가 보낸 말은 왼쪽입니다.
 *   아래에는 '친구에게 전할 말은 모임 방에서 그린이에게 말해 주세요' 안내와 '모임 방으로' 버튼이 있습니다.
 * - 에이전트끼리 나눈 대화: 단계(조건 모으기, 친구 요청, 투표, 장소 결정, 예약)마다 구분선을 두고 시간순으로 보여 줍니다.
 *   그린이 말은 오른쪽, 친구 에이전트 말은 왼쪽입니다. 아래에 '보기만 할 수 있어요'를 씁니다(피클의 지켜보기 화면과 같은 뜻).
 * - 같은 사람이 이어서 말하면 이름과 아바타를 한 번만 씁니다.
 * - 처음 열 때: 전에 본 적이 있고 그 뒤 새 기록이 있으면 '여기부터 새 기록' 줄을 두고 그 자리로 내립니다(앞 단계도 위로 올려 볼 수 있게).
 *   새 기록이 없으면 맨 아래, 처음 여는 대화면 맨 위부터 보여 줍니다(2026-12-15 흐름 검수 4번).
 * - 열려 있는 동안 새 기록이 오면 맨 아래로 부드럽게 내리고, 읽은 것으로 칩니다.
 */
import {Fragment, useEffect, useRef, useState, type CSSProperties, type Ref} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {motion, type Transition} from 'motion/react';
import {AppIcon} from '../../design';
import {glassSurfaceStyle} from '../../design/glassStyle';
import {useReducedTransparency} from '../../design/useReducedTransparency';
import {PEOPLE} from '../../shared/people';
import type {Room} from '../../shared/room';
import {agentGroups, clockText, friendMessages, type HistoryMessage, type HistoryThreadId} from './model';
import {HistoryLine} from './parts';

const MotionStack = motion.create(VStack);

const VIEW: CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 3,
  backgroundColor: 'var(--color-background-body)',
  paddingBlockStart: 'var(--pa-header-top)',
};
const HEADER: CSSProperties = {
  flexShrink: 0,
  height: 56,
  paddingInline: 'var(--pa-page-inset)',
  borderBlockEnd: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-background-body)',
};
const ICON_BTN: CSSProperties = {
  width: 'var(--pa-touch-target)',
  height: 'var(--pa-touch-target)',
  flexShrink: 0,
};
const TITLE_COL: CSSProperties = {minWidth: 0, flex: 1};
const SCROLL: CSSProperties = {
  overflowY: 'auto',
  flex: 1,
  minHeight: 0,
  paddingInline: 'var(--pa-page-inset)',
  paddingBlock: 'var(--spacing-5)',
  backgroundColor: 'var(--color-background-body)',
};
// '여기부터 새 기록' 줄로 내릴 때 헤더 바로 아래가 아니라 조금 띄워서 멈춥니다.
const MARK: CSSProperties = {scrollMarginBlockStart: 'var(--spacing-4)'};
const TURN_NEW: CSSProperties = {marginBlockStart: 'var(--spacing-3)'};
const TURN_SAME: CSSProperties = {marginBlockStart: 'var(--spacing-1-5)'};
const EMPTY_TEXT: CSSProperties = {
  fontSize: 'var(--pa-text-article-size)',
  lineHeight: 'var(--pa-text-article-leading)',
  wordBreak: 'keep-all',
};
const FOOTER: CSSProperties = {
  flexShrink: 0,
  borderBlockStart: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-background-body)',
  // 16에 안전 영역을 더하면 아이폰에서 50이 되어 떠 보였습니다. 화면 하단 버튼과 같은 값으로 맞춥니다(2026-12-16 설문 전 정리 1).
  paddingBlockEnd: 'var(--pa-cta-bottom)',
};
const FOOTER_NOTE: CSSProperties = {wordBreak: 'keep-all'};

type ThreadViewProps = {
  room: Room;
  thread: HistoryThreadId;
  onBack: () => void;
  onClose: () => void;
  onSeen: (id: number) => void;
  /** 이 대화를 열기 전에 어디까지 봤는지(기록 번호)입니다. 처음 여는 대화면 0입니다. */
  seenBefore: number;
  /** 사이드바와 같은 빠르기로 들어오고 나갑니다. */
  enter: Transition;
  leave: Transition;
};

export default function ThreadView({room, thread, onBack, onClose, onSeen, seenBefore, enter, leave}: ThreadViewProps) {
  const opaque = useReducedTransparency();
  const glassBtn: CSSProperties = {...glassSurfaceStyle({shape: 'circle'}, opaque), ...ICON_BTN};
  const isAgents = thread === 'agents';
  const groups = isAgents ? agentGroups(room) : [{label: '', messages: friendMessages(room, thread)}];
  const lastId = groups.at(-1)?.messages.at(-1)?.id ?? 0;
  const scrollRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const newMarkRef = useRef<HTMLDivElement>(null);
  // 열 때 본 위치를 그대로 둡니다. 읽은 것으로 친 뒤에도 '여기부터 새 기록' 줄이 사라지지 않게 합니다.
  const [{mark, isFirstVisit}] = useState(() => {
    const all = groups.flatMap((group) => group.messages);
    const firstNew = all.find((message) => message.id > seenBefore);
    return {
      mark: seenBefore > 0 && firstNew && all[0].id <= seenBefore ? firstNew.id : 0,
      isFirstVisit: seenBefore === 0,
    };
  });

  useEffect(() => {
    backRef.current?.focus({preventScroll: true});
  }, []);
  // 새 기록이 오면 읽은 것으로 치고 맨 아래로 내립니다. 처음 열 때는 바로, 그 뒤에는 부드럽게 내립니다.
  const shownId = useRef(0);
  const onSeenRef = useRef(onSeen);
  useEffect(() => {
    onSeenRef.current = onSeen;
  });
  useEffect(() => {
    onSeenRef.current(lastId);
    const box = scrollRef.current;
    const isFirst = shownId.current === 0;
    shownId.current = lastId;
    if (!box) return;
    if (isFirst && mark) {
      // scrollIntoView는 서랍 바깥 틀까지 밀어 올릴 수 있어(CLAUDE.md) 이 목록만 '새 기록' 줄까지 내립니다(2026-12-16 설문 전 정리 2).
      const markTop = newMarkRef.current?.getBoundingClientRect().top;
      if (markTop !== undefined) {
        box.scrollTo({top: Math.max(0, box.scrollTop + markTop - box.getBoundingClientRect().top - 16), behavior: 'instant'});
      }
      return;
    }
    // 처음 여는 대화는 맨 위부터 읽습니다.
    if (isFirst && isFirstVisit) return;
    box.scrollTo({top: box.scrollHeight, behavior: isFirst ? 'instant' : 'smooth'});
  }, [lastId, mark, isFirstVisit]);

  const title = isAgents ? '에이전트끼리 나눈 대화' : PEOPLE[thread].name;
  const subtitle = isAgents ? '그린이와 민지·서연 님 에이전트' : `${PEOPLE[thread].name} 님과 나눈 말`;
  const isEmpty = lastId === 0;

  return (
    <MotionStack
      role="dialog"
      aria-modal="true"
      aria-label={`${title} 대화 기록`}
      style={VIEW}
      initial={{x: '100%'}}
      animate={{x: 0, transition: enter}}
      exit={{x: '100%', transition: leave}}>
      <HStack gap={2} vAlign="center" style={HEADER}>
        <Button
          ref={backRef}
          variant="ghost"
          isIconOnly
          label="대화 목록"
          icon={<AppIcon name="back" size="lg" tone="primary" />}
          onClick={onBack}
          style={glassBtn}
        />
        <VStack gap={0} hAlign="center" style={TITLE_COL}>
          <Text as="h2" size="lg" weight="bold" maxLines={1}>
            {title}
          </Text>
          <Text type="supporting" size="xsm" maxLines={1}>
            {subtitle}
          </Text>
        </VStack>
        <Button
          variant="ghost"
          isIconOnly
          label="대화 기록 닫기"
          icon={<AppIcon name="close" size="lg" tone="primary" />}
          onClick={onClose}
          style={glassBtn}
        />
      </HStack>

      <VStack ref={scrollRef} gap={5} style={SCROLL} aria-live="polite">
        {isEmpty ? (
          <VStack hAlign="center" paddingBlock={10}>
            <Text type="supporting" justify="center" style={EMPTY_TEXT}>
              {isAgents ? '아직 에이전트끼리 주고받은 말이 없어요.' : `아직 ${PEOPLE[thread].name} 님과 나눈 말이 없어요.`}
            </Text>
          </VStack>
        ) : (
          groups.map((group, index) => (
            <Fragment key={`${index}-${group.messages[0]?.id}`}>
              {group.label && <Divider label={<StageLabel label={group.label} at={group.messages[0].at} />} />}
              <Lines messages={group.messages} mark={mark} markRef={newMarkRef} />
            </Fragment>
          ))
        )}
      </VStack>

      <VStack gap={3} paddingBlockStart={3} hAlign="center" style={{...FOOTER, paddingInline: 'var(--pa-page-inset)'}}>
        {isAgents ? (
          <Text type="supporting" size="xsm" justify="center" style={FOOTER_NOTE}>
            에이전트끼리 나눈 대화예요 · 보기만 할 수 있어요
          </Text>
        ) : (
          <>
            <Text type="supporting" size="xsm" justify="center" textWrap="pretty" style={FOOTER_NOTE}>
              {PEOPLE[thread].name} 님에게 전할 말은 모임 방에서 그린이에게 말해 주세요.
            </Text>
            <Button variant="secondary" size="lg" label="그린이에게 말하러 가기" onClick={onClose} width="100%" />
          </>
        )}
      </VStack>
    </MotionStack>
  );
}

function StageLabel({label, at}: {label: string; at: number}) {
  return (
    <Text type="supporting" size="xsm" weight="medium" hasTabularNumbers>
      {label} · {clockText(at)}
    </Text>
  );
}

/** 같은 사람이 이어서 말하면 이름과 아바타는 처음에만 씁니다. 3분 넘게 떨어지거나 '새 기록' 줄 뒤면 다시 씁니다. */
function Lines({messages, mark, markRef}: {messages: HistoryMessage[]; mark: number; markRef: Ref<HTMLDivElement>}) {
  return (
    <VStack gap={0}>
      {messages.map((message, index) => {
        const prev = messages[index - 1];
        const isMark = message.id === mark;
        const isSame =
          !isMark && prev && prev.from === message.from && prev.caption === message.caption && message.at - prev.at < 3 * 60_000;
        const turnStyle = index === 0 ? undefined : isSame ? TURN_SAME : TURN_NEW;
        return (
          <Fragment key={message.id}>
            {isMark && (
              <VStack ref={markRef} paddingBlock={2} style={MARK}>
                <Divider
                  label={
                    <Text size="xsm" weight="bold" color="accent">
                      여기부터 새 기록
                    </Text>
                  }
                />
              </VStack>
            )}
            <VStack style={turnStyle}>
              <HistoryLine message={message} showHead={!isSame} />
            </VStack>
          </Fragment>
        );
      })}
    </VStack>
  );
}
