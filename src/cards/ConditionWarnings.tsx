/**
 * 후보가 누구의 어떤 조건과 맞지 않는지 보여 주는 회색 상자입니다.
 * - compact: 최종 투표 카드 안의 '미리 알아둘 점'(VoteCards)
 * - 기본: 추천 근거 시트의 '요청한 조건과 다른 점'(RecommendCards)
 *
 * 2026-12-16 팀 요청으로 아이콘을 토스페이스 이모지로 바꿨습니다. 한 줄에 이모지 하나, 조건 종류마다 하나를 고릅니다.
 * 빼고 싶은 것과 먹고 싶은 것은 항목(날것, 국물 등)마다 그 음식이나 상황을 보여 주는 이모지를 씁니다.
 */
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Tossface} from '../components/Tossface';
import type {Evidence} from '../shared/places';
import {nameOf} from '../shared/room';
import {useChat} from '../state/room';

// 이모지는 글자 코드로 적어 둡니다(파일 인코딩에 흔들리지 않게). 모두 tossface.css의 글꼴 묶음 안에 있습니다.
const EMOJI = {
  budget: '\u{1F4B8}', // 💸 돈
  foods: '\u{1F37D}\u{FE0F}', // 🍽️ 접시
  avoid: '\u{1F6AB}', // 🚫 금지
  parking: '\u{1F17F}\u{FE0F}', // 🅿️ 주차
  hidden: '\u{1F512}', // 🔒 공개하지 않은 조건
  start: '\u{1F4CD}', // 📍 출발지
  transport: '\u{1F687}', // 🚇 지하철
} as const;

/** 빼고 싶은 것(AVOID_OPTIONS)과 먹고 싶은 것(FOOD_OPTIONS)의 항목별 이모지입니다. 없는 항목은 종류 이모지를 씁니다. */
const ITEM_EMOJI: Record<string, string> = {
  날것: '\u{1F363}', // 🍣
  '매운 음식': '\u{1F336}\u{FE0F}', // 🌶️
  해산물: '\u{1F990}', // 🦐
  고기: '\u{1F969}', // 🥩
  '주차 불가': '\u{1F17F}\u{FE0F}', // 🅿️
  '시끄러운 곳': '\u{1F50A}', // 🔊
  회: '\u{1F363}', // 🍣
  국물: '\u{1F372}', // 🍲
  한식: '\u{1F35A}', // 🍚
  중식: '\u{1F95F}', // 🥟
  일식: '\u{1F371}', // 🍱
  양식: '\u{1F35D}', // 🍝
  면: '\u{1F35C}', // 🍜
  술자리: '\u{1F37B}', // 🍻
};

const HEAD_EMOJI = {
  notice: '\u{1F4A1}', // 💡 미리 알아둘 점
  warning: '\u{26A0}\u{FE0F}', // ⚠️ 요청한 조건과 다른 점
  ok: '\u{2705}', // ✅ 맞지 않는 조건이 없음
} as const;

function emojiOf(key: Evidence['key'], label: string): string {
  if (key === 'avoid') return ITEM_EMOJI[label.replace(/ 빼기$/, '')] ?? EMOJI.avoid;
  if (key === 'foods') return ITEM_EMOJI[label.split('·')[0]] ?? EMOJI.foods;
  return EMOJI[key];
}

const WRAP = {wordBreak: 'keep-all', overflowWrap: 'anywhere'} as const;

export function ConditionWarnings({evidence, compact = false}: {evidence: Evidence[]; compact?: boolean}) {
  const {room, me} = useChat();
  const groups = new Map<string, {emoji: string; label: string; names: Set<string>}>();
  for (const item of evidence) {
    if (item.fit === 'ok') continue;
    const key = item.hidden ? 'hidden' : item.key;
    const label = key === 'hidden' ? '비공개 조건' : item.label.replace(/ 빼기$/, ' 제외');
    const id = key + ':' + label;
    const group = groups.get(id) ?? {emoji: emojiOf(key, item.label), label, names: new Set<string>()};
    group.names.add(item.owner === me ? '나' : nameOf(room, item.owner));
    groups.set(id, group);
  }
  if (!groups.size && compact) return null;
  const head = groups.size ? (compact ? HEAD_EMOJI.notice : HEAD_EMOJI.warning) : HEAD_EMOJI.ok;
  return (
    <VStack gap={3} padding={4} style={{borderRadius: 'var(--pa-radius-notice)', background: 'var(--color-background-muted)'}}>
      <HStack gap={2} vAlign="center">
        <Tossface emoji={head} size="md" />
        <Text size={compact ? 'base' : 'lg'} weight="bold" style={{flex: 1, ...WRAP}}>
          {groups.size ? (compact ? '미리 알아둘 점' : '요청한 조건과 다른 점이 있어요') : '맞지 않는 조건이 없어요'}
        </Text>
      </HStack>
      {groups.size > 0 && (
        // 한 줄에 한 조건입니다. 흰 칸 안에 이모지, 조건, 누구의 조건인지를 둡니다. 좁은 화면에서도 줄이 섞이지 않게 칩 대신 목록으로 둡니다.
        <VStack as="ul" gap={2} style={{margin: 0, padding: 0, listStyle: 'none'}}>
          {[...groups].map(([id, group]) => (
            <HStack
              as="li"
              key={id}
              gap={2}
              vAlign="center"
              paddingInline={3}
              paddingBlock={2}
              style={{background: 'var(--color-background-body)', borderRadius: 'var(--pa-place-radius)'}}>
              <Tossface emoji={group.emoji} size="md" />
              <Text weight="medium" style={{flex: '1 1 0', minWidth: 0, ...WRAP}}>
                {group.label}
              </Text>
              <Text size="sm" color="secondary" style={{flexShrink: 0, maxWidth: '45%', textAlign: 'end', ...WRAP}}>
                {[...group.names].join(', ')}
              </Text>
            </HStack>
          ))}
        </VStack>
      )}
      {!compact && groups.size > 0 && (
        <Text size="sm" color="secondary" style={WRAP}>
          일부만 맞는 조건도 포함했어요. 비공개 조건은 내용을 표시하지 않아요.
        </Text>
      )}
    </VStack>
  );
}
