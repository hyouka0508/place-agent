/**
 * G34 진행자 휴대폰 화면(AdminPage 비밀번호, ?user=admin&s=… 개별 화면) — G13을 휴대폰 폭으로 다시 그림.
 * 진행자가 참여자 옆에서 휴대폰으로 한 사람을 지켜보는 경우입니다. 참여자 번호·시각은 시안 값입니다.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {Btn, Col, MockCard, Row, SP, T, Tag, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {LargeText, Screen} from './_polish';
import {FailLine, WrapButton} from './_survey';
import {COLOR, ConfirmDialog, current, isSubmitted, LiveDot, PEOPLE, Progress, stageName, STAGES, STATUS, statusOf, StatusTag, TOTAL, who, type Person} from './_admin';

const R5 = PEOPLE.find((p) => p.rid === 'R005')!;
const R7 = PEOPLE.find((p) => p.rid === 'R007')!;
const R4 = PEOPLE.find((p) => p.rid === 'R004')!;

/* ---------- 비밀번호(세 안 공통으로 추천안 상태에만 둠) ---------- */

function Password({value = '', isWrong}: {value?: string; isWrong?: boolean}) {
  return (
    <Screen top={TOP} footer={<Btn label="들어가기" size="lg" isDisabled={!value} />}>
      <Row style={{minHeight: 56}}><T role="title" weight="bold" as="h1">진행자 화면</T></Row>
      <Col gap="block" style={{paddingTop: SP.component}}>
        <T role="body" tone="secondary">진행자 비밀번호를 넣어 주세요.</T>
        <Col gap="text">
          <T role="caption" weight="bold" tone="secondary">비밀번호</T>
          <Row style={{height: 'var(--pa-field-height)', borderRadius: 'var(--pa-radius-field)', border: `1px solid ${isWrong ? 'var(--pa-color-critical)' : value ? 'var(--color-accent)' : 'var(--color-border)'}`, paddingInline: SP.component}}>
            <T role="label" tone={value ? 'primary' : 'secondary'} style={{flex: 1, letterSpacing: value ? 4 : undefined}}>{value ? '•'.repeat(value.length) : '비밀번호'}</T>
          </Row>
          {isWrong && <Row gap="text"><AppIcon name="error" size="sm" tone="critical" /><T role="caption" tone="critical">비밀번호가 맞지 않아요. 다시 넣어 주세요.</T></Row>}
        </Col>
      </Col>
    </Screen>
  );
}

/** 휴대폰 머리: G4 A 헤더와 같은 높이(위 8 + 줄 56)에 제목 title 20 + '나가기', 아래 자동 갱신 한 줄. */
const TOP = 'var(--pa-space-between-chips)';
function Head({isLost}: {isLost?: boolean}) {
  return (
    <Col gap="tight" style={{paddingBottom: SP.block}}>
      <Row style={{minHeight: 56, justifyContent: 'space-between'}}>
        <T role="title" weight="bold" as="h1">진행자 화면</T>
        <div style={{width: 72}}><TextBtn label="나가기" tone="secondary" /></div>
      </Row>
      <LiveDot isLost={isLost} />
    </Col>
  );
}

/* ---------- A 지금 카드 두 장 다듬기 ---------- */

function SessionA({p = R5, overlay}: {p?: Person; overlay?: ReactNode}) {
  const s = current(p);
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Screen top={TOP}>
        <Head />
        <Col gap="component">
          <MockCard>
            <Col gap="component">
              <Row style={{justifyContent: 'space-between'}}>
                <T role="caption" weight="bold" tone="secondary">지금 참여자</T>
                <div style={{width: 88}}><TextBtn label="개별 초기화" tone="critical" /></div>
              </Row>
              <Col gap="tight">
                <T role="subtitle" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{who(p)}</T>
                <T role="caption" tone="secondary">{p.device}</T>
              </Col>
              <T role="body" isMultiline>{s ? `지금 ${stageName(s)} 설문에 답하고 있어요.` : '설문을 모두 제출했어요.'}</T>
              <Row style={{justifyContent: 'space-between'}}>
                {isSubmitted(p) ? <Tag label="제출 완료" tone="positive" /> : <Tag label="미제출" />}
                <Progress p={p} />
              </Row>
            </Col>
          </MockCard>
          <MockCard>
            <Col gap="component">
              <T role="label" weight="bold">다음 실험 준비</T>
              <T role="body" tone="secondary" isMultiline>참여자 화면을 시작 화면으로 되돌려요. 저장된 응답은 그대로 남아요.</T>
              <Btn label="처음으로 되돌리기" kind="secondary" />
            </Col>
          </MockCard>
        </Col>
      </Screen>
      {overlay}
    </div>
  );
}

/* ---------- B 지금 하는 일을 크게 + 단계 목록 + 아래 버튼 ---------- */

function StepRow({p, s, isLast}: {p: Person; s: (typeof STAGES)[number]; isLast?: boolean}) {
  const n = p.done[s] ?? 0;
  const isDone = n === TOTAL[s];
  const isNow = current(p) === s;
  const tone = STATUS[statusOf(p)].tone;
  return (
    <Row gap="component" style={{minHeight: 48, borderBottom: isLast ? undefined : '1px solid var(--color-border)'}}>
      {isDone ? <AppIcon name="checkCircle" size="md" tone="accent" /> : <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, border: `2px solid ${isNow ? COLOR[tone] : 'var(--color-border)'}`, flexShrink: 0}} />}
      <T role="label" weight={isNow ? 'bold' : 'normal'} tone={isDone || isNow ? 'primary' : 'secondary'} style={{flex: 1}}>{`${stageName(s)} 설문`}</T>
      <T role="caption" weight={isNow ? 'bold' : 'normal'} tone={isNow ? tone : 'secondary'} style={{fontVariantNumeric: 'tabular-nums'}}>{`${n}/${TOTAL[s]}`}</T>
    </Row>
  );
}

function SessionB({p = R5, overlay, isLost, isLarge}: {p?: Person; overlay?: ReactNode; isLost?: boolean; isLarge?: boolean}) {
  const s = current(p);
  const done = isSubmitted(p);
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Screen top={TOP} footer={
        <>
          {isLarge ? <WrapButton label="처음으로 되돌리기" kind={done ? 'primary' : 'secondary'} /> : <Btn label="처음으로 되돌리기" kind={done ? 'primary' : 'secondary'} size="lg" />}
          <TextBtn label="개별 초기화" tone="critical" />
        </>
      }>
        <Head isLost={isLost} />
        <Col gap="block">
          {isLost && <FailLine what="최신 상태를 받지 못하고 있어요." kept="아래는 오후 5:02에 받은 기록이에요." how="연결을 확인하면 저절로 다시 받아요." />}
          <Col gap="text">
            <StatusTag p={p} />
            <T role="title" weight="bold" as="h2" isMultiline>{done ? '설문을 모두 제출했어요' : `${stageName(s!)} 설문 ${(p.done[s!] ?? 0) + 1}번 문항`}</T>
            <T role="caption" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`${who(p)} · ${p.device} · ${p.started} 시작`}</T>
            <div style={{paddingTop: SP.tight}}><Progress p={p} width={160} /></div>
          </Col>
          {p.note && !done && <FailLine what={p.note} kept="고른 답은 참여자 화면에 그대로 있어요." how="참여자에게 다시 제출하기를 눌러 달라고 해 주세요." />}
          <div>{STAGES.map((st, i) => <StepRow key={st} p={p} s={st} isLast={i === STAGES.length - 1} />)}</div>
        </Col>
      </Screen>
      {overlay}
    </div>
  );
}

/* ---------- C 시간 순 기록(무슨 일이 언제 있었나) ---------- */

const LOG: [string, string, 'done' | 'now' | 'bad'][] = [
  ['오후 4:20', '시작 화면을 열었어요', 'done'],
  ['오후 4:23', '온보딩 설문 3문항을 보냈어요', 'done'],
  ['오후 4:29', '중간 장소 설문 3문항을 보냈어요', 'done'],
  ['오후 4:36', '조건 취합 설문 3문항을 보냈어요', 'done'],
  ['오후 4:44', '식당 추천 설문 3문항을 보냈어요', 'done'],
  ['오후 4:58', '출발 알림 설문 1번을 보냈어요', 'done'],
  ['오후 5:00', '출발 알림 설문 2번을 저장하지 못했어요', 'bad'],
];

function SessionC() {
  return (
    <Screen top={TOP} footer={<Btn label="처음으로 되돌리기" kind="secondary" size="lg" />}>
      <Head />
      <Col gap="block">
        <Row gap="component">
          <Col gap="tight" style={{flex: 1}}>
            <T role="subtitle" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{who(R5)}</T>
            <T role="caption" tone="secondary">{R5.device}</T>
          </Col>
          <Progress p={R5} width={64} />
        </Row>
        <div role="list" aria-label="진행 기록">
          {[...LOG].reverse().map(([t, text, k], i) => (
            <Row key={t + text} gap="component" align="flex-start" style={{position: 'relative', paddingBottom: SP.block}}>
              {i < LOG.length - 1 && <span aria-hidden style={{position: 'absolute', left: 5, top: 16, bottom: 0, width: 2, backgroundColor: 'var(--color-border)'}} />}
              <span aria-hidden style={{width: 12, height: 12, borderRadius: 12, marginTop: 4, flexShrink: 0, backgroundColor: k === 'bad' ? 'var(--pa-color-critical)' : i === 1 ? 'var(--color-accent)' : 'var(--color-border)'}} />
              <Col gap="tight" style={{flex: 1}}>
                <T role="body" weight={i < 2 ? 'bold' : 'normal'} tone={k === 'bad' ? 'critical' : 'primary'} isMultiline>{text}</T>
                <T role="micro" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{t}</T>
              </Col>
            </Row>
          ))}
        </div>
      </Col>
    </Screen>
  );
}

const resetOne = <ConfirmDialog title={`${who(R5)}를 초기화할까요?`} body="이 참여자의 화면만 시작 화면으로 돌아가요. 저장된 응답은 이전 시도로 남아요." confirm="초기화하기" />;

export const group: Group = {
  id: 'g34',
  title: '진행자 휴대폰 화면',
  pick: 'B',
  chosenNote: '따로 고르지 않아 추천안 B로 다듬어요(현황판 B와 같은 흐름).',
  why: '진행자는 참여자 옆에서 휴대폰을 힐끗 봐요. B는 "지금 무엇을 하는 중인지"를 26 글씨 한 줄로 먼저 보여 주고, 여섯 설문 단계를 체크 목록으로 이어 붙여 한 번 훑으면 끝나요. 다음 사람을 받는 버튼은 엄지 자리에 고정해요.',
  now: ['g34-password'],
  nowNote: '지금 개별 화면은 넓은 화면 사진(G33)과 같은 카드 구조예요. 휴대폰 폭에서는 비밀번호 화면만 찍었어요.',
  variants: [
    {
      key: 'A',
      idea: '지금 카드 두 장 그대로: "지금 참여자"(번호·기기·상태 문장·제출 표시·20문항 막대) + "다음 실험 준비"(처음으로 되돌리기)',
      refs: 'README §12 토스 홈 묶음, 지금 AdminBody 카드',
      risk: '상태 문장이 본문 크기라 한눈에 안 들어와요. 개별 초기화가 카드 머리 오른쪽 작은 글이라 잘못 누를 수 있어요.',
      render: () => <SessionA />,
      states: [
        {label: '제출 완료', render: () => <SessionA p={R4} />},
        {label: '개별 초기화 확인', render: () => <SessionA overlay={resetOne} />},
      ],
    },
    {
      key: 'B',
      idea: '맨 위에 "출발 알림 설문 2번에 답하는 중"을 26으로, 아래에 여섯 단계 체크 목록, 맨 아래 고정 "처음으로 되돌리기"와 빨간 글 "개별 초기화"',
      refs: '토스 배송 조회 단계 목록, 네이버 버드 프로필(아이콘·토글 카드), HIG destructive',
      risk: '한 사람만 보여요. 여러 명을 함께 보려면 넓은 화면(G33)을 써야 해요.',
      render: () => <SessionB />,
      states: [
        {label: '방금 시작', render: () => <SessionB p={R7} />},
        {label: '제출 완료(되돌리기가 파랑)', render: () => <SessionB p={R4} />},
        {label: '개별 초기화 확인', render: () => <SessionB overlay={resetOne} />},
        {label: '연결 끊김', render: () => <SessionB p={R7} isLost />},
        {label: '비밀번호', render: () => <Password />},
        {label: '비밀번호 넣는 중', render: () => <Password value="place26" />},
        {label: '비밀번호 틀림', render: () => <Password value="place2" isWrong />},
        {label: '글자 크게(200%)', render: () => <LargeText><SessionB p={R7} isLarge /></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '상태 대신 시간 순 기록: 언제 무엇을 보냈고 어디서 막혔는지 최신이 위로(진행 기록)',
      refs: 'GitHub Actions 실행 기록, 배민 주문 상태 기록',
      risk: '기록이 쌓이면 지금 상태를 찾으려면 위 두 줄을 읽어야 해요. 서버가 사건마다 시각을 남겨야 해요(지금은 마지막 저장 시각만 있어요).',
      render: () => <SessionC />,
    },
  ],
  details: [
    '[움직임] 비밀번호가 맞으면 진행 화면으로 200ms 겹쳐 바뀜. 틀리면 칸 선과 안내만 빨강 150ms(흔들림 없음)',
    '[움직임] 참여자를 누르면 상세가 오른쪽에서 300ms(push), 뒤로 250ms(back). 갱신 숫자·막대·상태 색은 G33과 같고, 초기화 확인 창도 G33과 같음',
    '[2차] 머리: 위 20 → G4 A 헤더와 같은 자리(위 8 + 줄 56)에 "진행자 화면" title 20 + "나가기". 비밀번호 화면도 같은 자리에 제목(display 26, 위 96 → title 20, 위 8)',
    '[2차] 상태: 현황판(G33)과 같은 상태 표(점 8 + caption 13 B: 답하는 중·멈춤·저장 실패·제출 완료)를 제목 위에. 제목은 display 26 "출발 알림 설문 2번에 답하는 중" → title 20 "출발 알림 설문 2번 문항"(같은 말 반복을 빼고 위치만)',
    '[2차] 사람 표기 "R005 · 2번째 진행" → "R005 · 2차"(현황판과 같게), 단계 목록의 지금 원·숫자와 20문항 막대도 상태 색을 따름',
    '비밀번호 화면 제목 "플레이스 관리자" 20 → "진행자 화면" display 26/35 B(참여자에게 보이는 이름과 맞춤), 설명 body 회색 그대로',
    '비밀번호 칸: 높이 40·라벨 13 → 48(--pa-field-height), 라벨 caption 13/18 B 회색 위 6, 넣는 중 파랑 선, 틀리면 빨간 선 + error 16 + "비밀번호가 맞지 않아요. 다시 넣어 주세요."',
    '"들어가기": 칸 바로 아래 40 → 화면 아래 고정 52(엄지 자리, 키보드 위로 올라감), 빈 칸이면 흐리게',
    '머리: "플레이스 에이전트 · 플로우 A"(파랑 micro) + "플레이스 관리자" → "진행자 화면" title 20 + 초록 점 "자동 갱신 중 · 오후 5:02 기준" + "나가기"(글 버튼 44)',
    '"현재 참여자" 카드 머리 → B에서는 카드 없이 caption "R005 · 2번째 진행 · PC · Chrome" + display 26 "출발 알림 설문 2번에 답하는 중" + 20문항 막대 160',
    '상태 문장 "채팅에서 약속을 정하고 있어요." 같은 1판 문장 → 2판 설문 단계 이름으로("지금 출발 알림 설문에 답하고 있어요")',
    '제출 표시 "미제출 · n/20문항" → 막대 + "13/20문항"(고정폭 숫자), 다 마치면 초록 막대',
    '단계 목록(B): 줄 48, 마침 checkCircle 20 파랑, 지금 빈 원 20 파랑 테두리(실패면 빨강), 아직 회색 테두리. 오른쪽 "1/3" caption',
    '"처음으로 되돌리기": 카드 안 회색 버튼 → 아래 고정 52, 제출을 마치면 파랑(다음 사람 받을 때)',
    '"개별 초기화": 카드 머리 회색 버튼 → 빨간 글 버튼(누르는 영역 44), 확인 창은 "닫기"/"초기화하기"(빨간 글)',
  ],
  remaining: [
    '비밀번호 보기 버튼은 SEED에 눈 모양 아이콘이 없어 그리지 않았어요. 넣으려면 아이콘을 먼저 정해야 해요.',
    'C의 시간 순 기록은 서버가 사건마다 시각을 남겨야 해서 지금 데이터로는 못 만들어요.',
    '진행자가 휴대폰으로 여러 참여자 목록을 볼 일은 적다고 보고 그리지 않았어요. 필요하면 G33 B 표를 세로 목록으로 접어야 해요.',
    '글자 크게(200%)에서는 버튼을 세로로 쌓고(주 버튼 위) 글이 두 줄로 늘어나게 그렸어요. 운영 Button(Astryx)은 한 줄 말줄임이라 "두 줄 허용"을 더해야 같은 모양이 나와요. 점검표의 아이콘 32·40 표시는 확대 때문에 생긴 것이라 실제 크기는 16·20이에요.',
  ],
};
