/**
 * 조건을 한 줄에 하나씩 보여 주는 회색 상자입니다(조건 비교 시트, 최종 카드, 장소 선정 이유).
 * 흰 칸 안에 토스페이스 그림, 조건, 누구의 조건인지를 둡니다. 2026-12-16 사용자 요청으로 배포본의 모양을 되살렸습니다.
 * 빼고 싶은 것과 먹고 싶은 것은 항목(날것, 국물 등)마다 그 음식이나 상황을 보여 주는 그림을 씁니다.
 */
import type {ReactNode} from 'react';
import {Tossface} from '../components/Tossface';
import {Col, Row, SP, T} from '../design/parts';
import type {UserId} from '../shared/people';
import type {Evidence} from '../shared/places';
import {nameOf, type Room} from '../shared/room';
import {NoticeBox} from './pieces';

// 그림은 글자 코드로 적어 둡니다(파일 인코딩에 흔들리지 않게). 모두 tossface.css의 글꼴 묶음 안에 있습니다.
const EMOJI: Record<Evidence['key'] | 'hidden', string> = {
  budget: '\u{1F4B8}', // 💸 돈
  foods: '\u{1F37D}\u{FE0F}', // 🍽️ 접시
  avoid: '\u{1F6AB}', // 🚫 금지
  parking: '\u{1F17F}\u{FE0F}', // 🅿️ 주차
  hidden: '\u{1F512}', // 🔒 공개하지 않은 조건
  start: '\u{1F4CD}', // 📍 출발지
  transport: '\u{1F687}', // 🚇 지하철
};

/** 빼고 싶은 것(AVOID_OPTIONS)과 먹고 싶은 것(FOOD_OPTIONS)의 항목별 그림입니다. 없는 항목은 종류 그림을 씁니다. */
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

function emojiOf(item: Evidence): string {
  if (item.hidden) return EMOJI.hidden;
  if (item.key === 'avoid') return ITEM_EMOJI[item.label.replace(/ 빼기$/, '')] ?? EMOJI.avoid;
  if (item.key === 'foods') return ITEM_EMOJI[item.label.split('·')[0]] ?? EMOJI.foods;
  return EMOJI[item.key];
}

const labelOf = (item: Evidence) => (item.hidden ? '비공개 조건' : item.key === 'parking' ? (item.fit === 'ok' ? '주차 가능' : '주차') : item.label.replace(/ 빼기$/, ' 제외'));

/** 같은 조건은 한 줄로 모으고 누구의 조건인지 붙입니다. */
function groupsOf(room: Room, me: UserId, items: Evidence[]) {
  const groups = new Map<string, {emoji: string; label: string; names: Set<string>}>();
  for (const item of items) {
    const label = labelOf(item);
    const group = groups.get(label) ?? {emoji: emojiOf(item), label, names: new Set<string>()};
    group.names.add(item.owner === 'me' || item.owner === me ? '나' : nameOf(room, item.owner));
    groups.set(label, group);
  }
  return [...groups.values()];
}

/** 조건 줄 목록입니다. 회색 바탕 위에 놓습니다. */
function ConditionRows({room, me, items}: {room: Room; me: UserId; items: Evidence[]}) {
  return (
    <Col as="ul" gap="text" style={{margin: 0, padding: 0, listStyle: 'none'}}>
      {groupsOf(room, me, items).map((group) => (
        <Row as="li" key={group.label} gap="chips" style={{minHeight: 40, padding: `${SP.text} ${SP.component}`, borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--color-background-surface)'}}>
          <Tossface emoji={group.emoji} size="md" />
          <T weight="medium" isMultiline style={{flex: 1, minWidth: 0}}>{group.label}</T>
          <T role="caption" tone="secondary" style={{flexShrink: 0, maxWidth: '45%', textAlign: 'end'}}>{[...group.names].join(', ')}</T>
        </Row>
      ))}
    </Col>
  );
}

export function ConditionItems({room, me, items, head}: {room: Room; me: UserId; items: Evidence[]; head?: ReactNode}) {
  return (
    <NoticeBox gap="component">
      {head}
      {items.length > 0 && <ConditionRows room={room} me={me} items={items} />}
    </NoticeBox>
  );
}
