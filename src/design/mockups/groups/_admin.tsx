/**
 * 진행자 화면 묶음(G33 넓은 화면, G34 휴대폰)이 같이 쓰는 가짜 참여자와 작은 부품입니다(design/mockups-survey).
 * 단계 이름은 실제 설문 섹션(src/survey/study.ts sections)을 그대로 씁니다. 참여자 번호·시각은 시안 값입니다.
 */
import type {ReactNode} from 'react';
import {sections, sequence, type Section} from '../../../survey/study';
import {AppIcon, type AppIconName} from '../../index';
import {Swap} from '../_shared/motion';
import {Btn, Col, Row, SP, T} from '../_shared/parts';
import {COLOR_TR, WIDTH_TR} from './_survey';

export const TOTAL: Record<Section, number> = {connect: 3, region: 3, merge: 3, picks: 3, remind: 3, post: 5};
export const STAGES = sequence;
export const stageName = (s: Section) => (s === 'post' ? '사후' : sections[s]);

export type Person = {rid: string; attempt: number; device: string; started: string; last: string; done: Partial<Record<Section, number>>; note?: string; isStuck?: boolean; isFailed?: boolean};
export const PEOPLE: Person[] = [
  {rid: 'R007', attempt: 1, device: 'iPhone · Safari', started: '오후 5:01', last: '방금', done: {connect: 3, region: 1}},
  {rid: 'R006', attempt: 1, device: 'Galaxy · Chrome', started: '오후 4:38', last: '14분 전', done: {connect: 3, region: 3, merge: 2}, isStuck: true, note: '14분째 조건 취합 설문 3번에 머물러 있어요'},
  {rid: 'R005', attempt: 2, device: 'PC · Chrome', started: '오후 4:20', last: '2분 전', done: {connect: 3, region: 3, merge: 3, picks: 3, remind: 1}, isFailed: true, note: '출발 알림 설문 2번을 저장하지 못했어요'},
  {rid: 'R004', attempt: 1, device: 'iPhone · Safari', started: '오후 3:52', last: '오후 4:14', done: {connect: 3, region: 3, merge: 3, picks: 3, remind: 3, post: 5}},
  {rid: 'R003', attempt: 1, device: 'iPhone · Chrome', started: '오후 3:10', last: '오후 3:33', done: {connect: 3, region: 3, merge: 3, picks: 3, remind: 3, post: 5}},
  {rid: 'R002', attempt: 1, device: 'PC · Safari', started: '오후 2:41', last: '오후 3:02', done: {connect: 3, region: 3, merge: 3, picks: 3, remind: 3, post: 5}},
  {rid: 'R001', attempt: 1, device: 'Galaxy · Samsung', started: '오후 2:05', last: '오후 2:18', done: {connect: 3, region: 3, merge: 1}},
];
export const answered = (p: Person) => STAGES.reduce((n, s) => n + (p.done[s] ?? 0), 0);
export const isSubmitted = (p: Person) => answered(p) === 20;
/** 지금 단계: 다 마치지 않은 첫 섹션. */
export const current = (p: Person): Section | undefined => STAGES.find((s) => (p.done[s] ?? 0) < TOTAL[s]);

/**
 * 사람 상태 네 가지(현황판 G33·휴대폰 G34가 같은 이름·색·아이콘을 씁니다).
 * 빨강은 진행자가 손을 써야 하는 두 가지에만. 노랑 토큰이 없어 '멈춤'도 빨강이고, 아이콘(timer/error)과 글로 나눕니다.
 */
export type Status = 'now' | 'stuck' | 'failed' | 'done';
export const STATUS: Record<Status, {name: string; tone: 'accent' | 'critical' | 'positive'; icon: AppIconName}> = {
  /* icon은 '지금 볼 것' 같은 큰 자리에서만 씁니다. */
  now: {name: '답하는 중', tone: 'accent', icon: 'edit'},
  stuck: {name: '멈춤', tone: 'critical', icon: 'timer'},
  failed: {name: '저장 실패', tone: 'critical', icon: 'error'},
  done: {name: '제출 완료', tone: 'positive', icon: 'checkCircle'},
};
export const statusOf = (p: Person): Status => (isSubmitted(p) ? 'done' : p.isFailed ? 'failed' : p.isStuck ? 'stuck' : 'now');
export const needsLook = (p: Person) => STATUS[statusOf(p)].tone === 'critical';
export const COLOR = {accent: 'var(--color-accent)', critical: 'var(--pa-color-critical)', positive: 'var(--pa-color-positive)'} as const;
/** 사람 이름표: "R005 · 2차"(현황판과 휴대폰이 같은 표기). */
export const who = (p: Person) => `${p.rid} · ${p.attempt}차`;

/** 상태 표: 점 8 + caption 13 B(자동 갱신 줄 LiveDot과 같은 짜임), 색은 STATUS 그대로. 채운 아이콘을 쓰지 않아 표의 선 아이콘과 부딪히지 않아요. */
export function StatusTag({p}: {p: Person}) {
  const st = STATUS[statusOf(p)];
  return (
    <Row gap="text" style={{whiteSpace: 'nowrap'}}>
      <span aria-hidden style={{width: 8, height: 8, borderRadius: 8, flexShrink: 0, backgroundColor: COLOR[st.tone], transition: COLOR_TR}} />
      <T role="caption" weight="bold" tone={st.tone}><Swap k={st.name}>{st.name}</Swap></T>
    </Row>
  );
}

/** 단계 칸 하나: 다 마침(파랑 체크), 하는 중(n/3, 사람 상태 색), 아직(회색 줄표). */
export function StageCell({p, s}: {p: Person; s: Section}) {
  const n = p.done[s] ?? 0;
  if (n === TOTAL[s]) return <span role="img" aria-label={`${stageName(s)} 마침`} style={{display: 'inline-flex'}}><AppIcon name="checkCircle" size="md" tone="accent" /></span>;
  if (current(p) === s) return <T role="caption" weight="bold" tone={STATUS[statusOf(p)].tone} style={{fontVariantNumeric: 'tabular-nums'}}>{`${n}/${TOTAL[s]}`}</T>;
  return <T role="caption" tone="secondary">-</T>;
}

/** 진행 막대(20문항 중 몇 개). */
export function Progress({p, width = 96}: {p: Person; width?: number}) {
  const n = answered(p);
  return (
    <Row gap="chips" style={{flexWrap: 'wrap', rowGap: 'var(--pa-space-tight)'}}>
      <span aria-hidden style={{width, maxWidth: '100%', height: 4, borderRadius: 4, backgroundColor: 'var(--color-background-muted)', overflow: 'hidden', flexShrink: 1}}>
        <span style={{display: 'block', width: `${(n / 20) * 100}%`, height: '100%', backgroundColor: COLOR[STATUS[statusOf(p)].tone], transition: `${WIDTH_TR}, ${COLOR_TR}`}} />
      </span>
      <T role="caption" tone="secondary" style={{fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}><Swap k={n}>{`${n}/20문항`}</Swap></T>
    </Row>
  );
}

/** 상태 점 + 글(자동 갱신 중 / 연결이 끊겼어요). */
export function LiveDot({isLost, time = '오후 5:02'}: {isLost?: boolean; time?: string}) {
  return (
    <Row gap="text">
      <span aria-hidden style={{width: 8, height: 8, borderRadius: 8, backgroundColor: isLost ? 'var(--pa-color-critical)' : 'var(--pa-color-positive)'}} />
      <T role="caption" weight="bold" tone={isLost ? 'critical' : 'secondary'}>{isLost ? '연결이 끊겼어요' : '자동 갱신 중'}</T>
      <T role="caption" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`${time} 기준`}</T>
    </Row>
  );
}

/** 숫자 셋 한 줄(카드 없이): 26 굵은 숫자 + 13 라벨. */
export function Numbers({items}: {items: {label: string; value: number; tone?: 'accent' | 'critical'}[]}) {
  return (
    <Row gap="section" align="flex-end">
      {items.map((i) => (
        <Col key={i.label} gap="tight">
          <T role="caption" tone="secondary">{i.label}</T>
          <T role="display" weight="bold" tone={i.tone ?? 'primary'} style={{fontVariantNumeric: 'tabular-nums'}}><Swap k={i.value}>{`${i.value}명`}</Swap></T>
        </Col>
      ))}
    </Row>
  );
}

/** 위험한 일 확인 창(가운데). 위험 버튼은 빨강 글의 회색 버튼, 닫기는 회색. */
export function ConfirmDialog({title, body, confirm, children, isDisabled, width = 400}: {title: string; body: string; confirm: string; children?: ReactNode; isDisabled?: boolean; width?: number}) {
  return (
    <>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 8}} />
      <div role="alertdialog" aria-label={title} style={{position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width, maxWidth: 'calc(100% - 32px)', zIndex: 9, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', padding: SP.block, display: 'flex', flexDirection: 'column', gap: SP.component}}>
        <T role="title" weight="bold" as="h2" isMultiline>{title}</T>
        <T role="body" tone="secondary" isMultiline as="p">{body}</T>
        {children}
        <Row gap="chips" style={{marginTop: SP.chips}}>
          <div style={{flex: 1}}><Btn label="닫기" kind="secondary" size="lg" /></div>
          <div style={{flex: 1}}><DangerButton label={confirm} isDisabled={isDisabled} /></div>
        </Row>
      </div>
    </>
  );
}

/** 지우는 버튼: 파랑 주 버튼이 아니라 빨간 글(HIG destructive). 높이 52. */
export function DangerButton({label, isDisabled, size = 'lg'}: {label: string; isDisabled?: boolean; size?: 'md' | 'lg'}) {
  return (
    <button type="button" disabled={isDisabled} style={{width: '100%', height: size === 'lg' ? 'var(--pa-button-lg-height)' : 'var(--pa-button-md-height)', borderRadius: size === 'lg' ? 'var(--pa-radius-button-lg)' : 'var(--pa-radius-button-md)', border: 0, backgroundColor: 'var(--color-background-muted)', color: 'var(--pa-color-critical)', opacity: isDisabled ? 0.4 : 1, fontSize: 'var(--pa-text-label-size)', lineHeight: 'var(--pa-text-label-leading)', fontWeight: 700}}>
      {label}
    </button>
  );
}

/** 확인 문구 입력칸(전체 초기화). */
export function ConfirmField({value}: {value: string}) {
  return (
    <Col gap="text">
      <T role="caption" weight="bold" tone="secondary">확인 문구</T>
      <div style={{height: 'var(--pa-field-height)', borderRadius: 'var(--pa-radius-field)', border: '1px solid var(--color-border)', paddingInline: SP.component, display: 'flex', alignItems: 'center'}}>
        {value ? <T role="label">{value}</T> : <T role="label" tone="secondary">전체 초기화</T>}
      </div>
    </Col>
  );
}
