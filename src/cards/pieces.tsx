/**
 * 대화 카드가 함께 쓰는 조각입니다(화면 시안 G5~G10에서 옮김, 2026-12-16).
 * 후보 이유, 가게 한 줄 정보, 조건 요약 상자, 다음 할 일 줄처럼 여러 카드에 되풀이되는 모양을 한 곳에 둡니다.
 * 값은 모두 방 상태와 장소 자료에서 계산합니다. 자료에 없는 말은 만들지 않습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {HStack} from '@astryxdesign/core/Stack';
import {Pressable} from '../components/Pressable';
import {AppIcon, type AppIconName} from '../design';
import {Col, ConditionCount, Photo, RankDot, Row, SP, T, type Tone} from '../design/parts';
import {josa} from '../shared/people';
import {PLACES, budgetLabel, type Evidence, type PlaceId, type Ranked} from '../shared/places';
import {countWord, nameOf, type Room} from '../shared/room';
import {placePhoto} from './cardHelpers';

/** 끝의 지점 이름을 뺀 짧은 이름입니다. 예: 유성옥 돼지국밥 서초본점 → 유성옥 돼지국밥. 한 낱말 이름은 그대로 둡니다. */
export function shortPlaceName(place: PlaceId): string {
  const name = PLACES[place].name;
  return name.replace(/\s+\S*(본점|직영점|지점|점)$/, '') || name;
}

/** 두 줄에서 자르는 이름입니다. */
export const CLAMP_2: CSSProperties = {display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', whiteSpace: 'normal'};

/* ---------- 조건 ---------- */

/** 조건을 낸 사람 이름입니다. 나는 '내', 친구는 '서연 님'입니다. */
function ownerText(room: Room, owner: Evidence['owner']): string {
  return owner === 'me' ? '내' : `${nameOf(room, owner)} 님`;
}

function conditionName(item: Evidence): string {
  if (item.hidden) return '비공개 조건';
  if (item.key === 'budget') return `예산(${item.label})`;
  if (item.key === 'parking') return '주차';
  return item.label.replace(/ 빼기$/, ' 제외');
}

/** 맞지 않거나 확인이 필요한 조건을 한 문장으로 씁니다. 예: 서연 님 회·해산물 조건이 달라요 */
export function noteText(room: Room, item: Evidence): string {
  const name = conditionName(item);
  const owner = ownerText(room, item.owner);
  if (item.fit === 'partial') return `${owner} ${josa(name, '은', '는')} 확인이 필요해요`;
  return item.hidden ? `${owner} ${name}이 달라요` : `${owner} ${name} 조건이 달라요`;
}

export type Fits = {ok: number; total: number; notes: Evidence[]};
export function fitsOf(evidence: Evidence[] = []): Fits {
  const notes = evidence.filter((item) => item.fit !== 'ok').sort((a, b) => Number(a.fit === 'partial') - Number(b.fit === 'partial'));
  return {ok: evidence.length - notes.length, total: evidence.length, notes};
}

/** 후보 이름 위 한 줄입니다. 그림 없이 작은 글씨의 색으로만 나눕니다. 다른 점은 주황, 모두 맞으면 초록입니다(2026-12-16 사용자 요청). */
export function reasonOf(room: Room, item: Ranked): {text: string; kind: 'diff' | 'fit'} | undefined {
  const {total, notes} = fitsOf(item.evidence);
  if (!total) return undefined;
  if (notes.length) return {text: noteText(room, notes[0]), kind: 'diff'};
  const people = new Set(item.evidence?.map((e) => e.owner)).size;
  return {text: `${countWord(people)} 분 조건에 모두 맞아요`, kind: 'fit'};
}

export function ReasonLine({room, item}: {room: Room; item: Ranked}) {
  const reason = reasonOf(room, item);
  if (!reason) return null;
  return <T role="micro" weight="medium" tone={reason.kind === 'diff' ? 'caution' : 'positive'}>{reason.text}</T>;
}

export function FitLine({evidence, size = 'sm'}: {evidence?: Evidence[]; size?: 'sm' | 'md'}) {
  const {ok, total, notes} = fitsOf(evidence);
  if (!total) return null;
  return <ConditionCount ok={ok} total={total} notes={notes.length} size={size} />;
}

/* ---------- 가게 한 줄 정보 ---------- */

/** 가게 위치와 가격입니다. isShort는 투표 줄처럼 좁은 자리에 씁니다(출구는 상세에서 봅니다). 출구나 걷는 시간을 모르는 가게는 아는 것만 씁니다. */
export function metaParts(place: PlaceId, {hasCategory = false, hasPrice = true, isShort = false} = {}): string[] {
  const {record, category} = PLACES[place];
  const {name, exit, walkMinutes} = record.station;
  const where = walkMinutes === undefined ? `${exit ? `${name} ${exit}` : name} 근처` : isShort ? `역에서 ${walkMinutes}분` : `${exit ?? name}에서 걸어서 ${walkMinutes}분`;
  return [...(hasCategory ? [category] : []), where, ...(hasPrice && record.budget ? [budgetLabel(record.budget)] : [])];
}

/** 가운뎃점으로 나눈 조각입니다. 줄이 넘치면 조각 사이에서만 줄을 바꿉니다. */
export function Meta({parts, role = 'caption'}: {parts: string[]; role?: 'caption' | 'body'}) {
  return (
    <T role={role} tone="secondary">
      {parts.map((part, index) => (
        <span key={part}>
          <span style={{display: 'inline-block', maxWidth: '100%'}}>{index < parts.length - 1 ? `${part} ·` : part}</span>
          {index < parts.length - 1 && ' '}
        </span>
      ))}
    </T>
  );
}

/** 작은 사진입니다. 64 이하는 모서리 8입니다(정한 것 13). 순위를 주면 왼쪽 위에 원을 붙입니다. */
export function Thumb({place, rank, size = 64}: {place: PlaceId; rank?: number; size?: number}) {
  return (
    <Photo src={placePhoto(place)} alt={`${PLACES[place].name} 사진`} size={size} radius="var(--pa-place-radius)">
      {rank !== undefined && <RankDot n={rank} style={{position: 'absolute', left: 4, top: 4}} />}
    </Photo>
  );
}

/** 정한 가게 머리: 사진 64, 이름, 위치입니다(최종 카드, 예약 카드, 예약 내역). */
export function PlaceHead({place, eyebrow, children}: {place: PlaceId; eyebrow?: string; children?: ReactNode}) {
  return (
    <Row gap="component" style={{flexWrap: 'wrap', rowGap: SP.component}}>
      <Thumb place={place} />
      <Col gap="tight" style={{flex: '1 1 140px'}}>
        {eyebrow && <T role="caption" weight="bold" tone="accent">{eyebrow}</T>}
        <T role="subtitle" weight="bold" as="h3" style={CLAMP_2}>{PLACES[place].name}</T>
        <Meta parts={metaParts(place, {hasCategory: true, hasPrice: false})} />
        {children}
      </Col>
    </Row>
  );
}

/* ---------- 상자와 줄 ---------- */

const BOX: CSSProperties = {padding: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'};

/** 카드 안 회색 안내 상자입니다(모서리 12, 안쪽 12). */
export function NoticeBox({children, gap = 'chips', style}: {children: ReactNode; gap?: keyof typeof SP; style?: CSSProperties}) {
  return <Col gap={gap} style={{...BOX, ...style}}>{children}</Col>;
}

/** 아이콘 16과 글 한 줄입니다. 글이 두 줄이 되어도 아이콘은 첫 줄에 맞습니다. */
export function IconLine({icon, children, tone = 'secondary', iconTone = 'secondary'}: {icon: AppIconName; children: ReactNode; tone?: Tone; iconTone?: 'secondary' | 'accent' | 'caution' | 'positive'}) {
  return (
    <Row gap="chips" align="flex-start">
      <HStack vAlign="center" style={{height: 'var(--pa-text-note-leading)', flexShrink: 0}}>
        <AppIcon name={icon} size="sm" tone={iconTone} />
      </HStack>
      <T tone={tone} isMultiline as="p" style={{flex: 1, minWidth: 0}}>{children}</T>
    </Row>
  );
}

/** 다음 할 일 한 줄입니다. 지금 할 일만 파란 번호와 굵은 글로 씁니다. */
export function NextLine({n, title, sub, isNow}: {n: number; title: string; sub?: string; isNow?: boolean}) {
  return (
    <Row gap="component" align="flex-start" aria-current={isNow ? 'step' : undefined}>
      <HStack hAlign="center" vAlign="center" aria-hidden style={{width: 20, height: 20, marginBlockStart: 1, flexShrink: 0, borderRadius: 'var(--pa-radius-full)', backgroundColor: isNow ? 'var(--color-accent)' : 'var(--color-background-muted)'}}>
        <T role="micro" weight="bold" tone={isNow ? 'onAccent' : 'secondary'}>{n}</T>
      </HStack>
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight={isNow ? 'bold' : 'medium'} tone={isNow ? 'primary' : 'secondary'}>{title}</T>
        {sub && <T role="caption" tone="secondary">{sub}</T>}
      </Col>
    </Row>
  );
}

/** 이름과 값 한 줄입니다. */
export function ValueRow({icon, label, value}: {icon?: AppIconName; label: string; value: ReactNode}) {
  return (
    <Row gap="component" align="flex-start">
      <Row gap="text" style={{flexShrink: 0}}>
        {icon && <AppIcon name={icon} size="sm" tone="secondary" />}
        <T tone="secondary" isMultiline>{label}</T>
      </Row>
      <T weight="bold" isMultiline style={{flex: 1, minWidth: 0, textAlign: 'end', fontVariantNumeric: 'tabular-nums'}}>{value}</T>
    </Row>
  );
}

/** 글만 있는 두 번째 버튼입니다(높이 44). */
export function TextButton({label, onClick, isDisabled, tone = 'secondary', icon, isCentered = true, end}: {label: string; onClick: () => void; isDisabled?: boolean; tone?: Tone; icon?: AppIconName; isCentered?: boolean; end?: ReactNode}) {
  return (
    <Pressable isRow hAlign={isCentered ? 'center' : 'start'} vAlign="center" width={isCentered ? '100%' : undefined} isDisabled={isDisabled} onClick={onClick}
      style={{minHeight: 'var(--pa-touch-target)', gap: 'var(--pa-icon-gap-sm)', alignSelf: isCentered ? undefined : 'flex-start', opacity: isDisabled ? 0.5 : undefined}}>
      {icon && <AppIcon name={icon} size="sm" tone="secondary" />}
      <T weight="bold" tone={tone}>{label}</T>
      {end}
    </Pressable>
  );
}
