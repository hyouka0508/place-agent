/** 후보 카드와 줄(명세 G7 B). G7 후보, G8 투표, G9 최종이 같은 모양을 씁니다. */
import type {ReactNode} from 'react';
import {GlassIconButton} from '../../index';
import {photo, total, type Candidate} from '../_fixtures/data';
import {Col, Mark, Photo, RankDot, Row, T, Tag} from './parts';

/** 메타 줄은 늘 같은 순서: 역에서 걷는 시간 → 1인 가격 → 자리. */
export const meta = (c: Candidate) => `교대역 ${c.exit} ${c.walk}분 · ${c.price}`;

/** 이유 한 줄(이름 위, 강조 글색). */
export const Reason = ({c}: {c: Candidate}) => <T role="caption" weight="medium" tone="accent">{c.reason}</T>;

/** 건수 미리보기: 맞아요 n · 확인 필요 n · 안 맞아요 n (0은 숨김). */
export function fitText(c: Candidate) {
  return [c.ok && `맞아요 ${c.ok}`, c.check && `확인 필요 ${c.check}`, c.no && `안 맞아요 ${c.no}`].filter(Boolean).join(' · ');
}

/** 1순위 큰 카드. */
export function BigCandidate({c, rank = 1, footer, noPhoto}: {c: Candidate; rank?: number; footer?: ReactNode; noPhoto?: boolean}) {
  return (
    <Col gap="component">
      <Photo src={noPhoto ? undefined : photo(c.id)} alt={`${c.name} 사진`}>
        <RankDot n={rank} style={{position: 'absolute', left: 12, top: 12}} />
        <div style={{position: 'absolute', right: 8, top: 8}}>
          <GlassIconButton icon="bookmark" label="저장" tone="strong" iconSize="sm" />
        </div>
      </Photo>
      <Col gap="tight">
        <Reason c={c} />
        <Row gap="text" align="baseline">
          <T role="subtitle" weight="bold" as="h3">{c.name}</T>
        </Row>
        <T role="caption" tone="secondary">{c.category}</T>
      </Col>
      <T role="body" tone="secondary">{meta(c)}</T>
      {footer}
    </Col>
  );
}

/** 2순위 아래 작은 줄(사진 72). isPicked면 고른 모양(투표). */
export function SmallCandidate({c, rank, mark, isPicked, photoSize = 72, noPhoto, badge}: {c: Candidate; rank?: number; mark?: boolean; isPicked?: boolean; photoSize?: number; noPhoto?: boolean; badge?: ReactNode}) {
  return (
    <Row
      gap="component"
      align="center"
      style={{minHeight: 96, padding: 'var(--pa-space-between-chips)', margin: 'calc(var(--pa-space-between-chips) * -1)', borderRadius: 12, backgroundColor: isPicked ? 'var(--color-background-muted)' : undefined}}
    >
      <Photo src={noPhoto ? undefined : photo(c.id)} alt={`${c.name} 사진`} size={photoSize} radius="12px">
        {rank && <RankDot n={rank} style={{position: 'absolute', left: 4, top: 4}} />}
      </Photo>
      <Col gap="tight" style={{flex: 1}}>
        <Row gap="text">{badge}<Reason c={c} /></Row>
        <T role="label" weight="bold">{c.name}</T>
        <T role="caption" tone="secondary">{meta(c)}</T>
      </Col>
      {mark !== undefined && <Mark isOn={Boolean(isPicked)} />}
    </Row>
  );
}

export const NewTag = () => <Tag label="새로 찾은 곳" tone="accent" />;
export {total};

/** 받침에 따라 조사를 고릅니다(이/가, 과/와, 으로/로, 을/를). 'ㄹ' 받침 + 으로는 로. */
export function josa(word: string, withBatchim: string, without: string) {
  const code = word.charCodeAt(word.length - 1) - 0xac00;
  if (code < 0 || code > 11171) return without;
  const last = code % 28;
  if (withBatchim === '으로' && last === 8) return without;
  return last ? withBatchim : without;
}
