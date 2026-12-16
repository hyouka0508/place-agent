/**
 * G33 진행자 현황판(넓은 화면 1280×800, AdminPage ?user=admin) — G13을 다시 그림.
 * 참여자·시각은 시안 값이고, 단계는 실제 설문 섹션 여섯 개(온보딩~사후, 20문항)를 그대로 씁니다.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {Btn, Chip, Col, MockCard, Row, SP, T, Tag, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Spinner} from './_polish';
import {FailLine} from './_survey';
import {answered, ConfirmDialog, ConfirmField, current, DangerButton, isSubmitted, LiveDot, needsLook, Numbers, PEOPLE, Progress, stageName, STAGES, StageCell, statusOf, StatusTag, who, type Person} from './_admin';

const inProgress = PEOPLE.filter((p) => !isSubmitted(p)).length;
const submitted = PEOPLE.length - inProgress;
const needs = PEOPLE.filter(needsLook);

/** 넓은 화면 틀(정한 것 13): 머리 72와 내용 모두 옆 32, 내용 위 32, 열 사이 20. 1280에서 내용 폭 1216. */
function Desk({children, isLost, overlay}: {children: ReactNode; isLost?: boolean; overlay?: ReactNode}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-muted)'}}>
      <Row style={{height: 72, paddingInline: SP.section, backgroundColor: 'var(--color-background-body, #fff)', borderBottom: '1px solid var(--color-border)', justifyContent: 'space-between'}}>
        <Row gap="component">
          <T role="title" weight="bold" as="h1">참여 현황</T>
          <T role="caption" tone="secondary">플레이스 에이전트 · 진행자</T>
        </Row>
        <Row gap="block">
          <LiveDot isLost={isLost} />
          <Row gap="chips">
            <Btn label="새로고침" kind="outline" icon="refresh" full={false} />
            <Btn label="나가기" kind="ghost" full={false} />
          </Row>
        </Row>
      </Row>
      <div style={{padding: SP.section, display: 'flex', flexDirection: 'column', gap: SP.block}}>
        {isLost && <FailLine what="최신 상태를 받지 못하고 있어요." kept="아래는 오후 5:02에 받은 기록이에요." how="연결을 확인하면 저절로 다시 받아요." />}
        {children}
      </div>
      {overlay}
    </div>
  );
}

const STATS = [
  {label: '전체', value: PEOPLE.length},
  {label: '답하는 중', value: inProgress, tone: 'accent' as const},
  {label: '제출 완료', value: submitted},
];
const Filters = ({pick = 0, isEmpty}: {pick?: number; isEmpty?: boolean}) => (
  <Row gap="chips">
    {(isEmpty ? ['전체 0', '답하는 중 0', '제출 완료 0'] : [`전체 ${PEOPLE.length}`, `답하는 중 ${inProgress}`, `제출 완료 ${submitted}`]).map((l, i) => <Chip key={l} label={l} isSelected={i === pick} />)}
  </Row>
);

/* ---------- A 지금 목록 구조 다듬기 ---------- */

function RowA({p, isLast}: {p: Person; isLast?: boolean}) {
  const s = current(p);
  return (
    <Row gap="block" style={{minHeight: 64, paddingInline: SP.gutter, borderBottom: isLast ? undefined : '1px solid var(--color-border)'}}>
      <T role="label" weight="bold" style={{width: 96, fontVariantNumeric: 'tabular-nums'}}>{`${p.rid} · ${p.attempt}차`}</T>
      <T role="body" tone="secondary" style={{width: 140}}>{p.device}</T>
      <T role="body" tone="secondary" style={{width: 120, fontVariantNumeric: 'tabular-nums'}}>{`${p.started} 시작`}</T>
      <div style={{width: 200}}><Progress p={p} /></div>
      <div style={{flex: 1}}>{s ? <Tag label={`${stageName(s)} 설문 중`} tone={p.isFailed ? 'neutral' : 'accent'} /> : <Tag label="제출 완료" tone="positive" />}</div>
      <div style={{width: 72}}><TextBtn label="초기화" tone="secondary" /></div>
    </Row>
  );
}

function DashA({overlay, isEmpty}: {overlay?: ReactNode; isEmpty?: boolean}) {
  return (
    <Desk overlay={overlay}>
      <Row style={{justifyContent: 'space-between'}} align="flex-end">
        <Numbers items={isEmpty ? STATS.map((s) => ({...s, value: 0})) : STATS} />
        <Filters isEmpty={isEmpty} />
      </Row>
      <MockCard padding={false}>
        {isEmpty ? (
          <Col gap="text" style={{alignItems: 'center', paddingBlock: 64}}>
            <T role="label" weight="bold">아직 참여한 분이 없어요</T>
            <T role="body" tone="secondary">참여자가 시작 화면을 열면 여기에 바로 보여요.</T>
          </Col>
        ) : PEOPLE.map((p, i) => <RowA key={p.rid} p={p} isLast={i === PEOPLE.length - 1} />)}
      </MockCard>
      <Row gap="component">
        <div style={{width: 240}}><Btn label="전체 설문 CSV 내려받기" kind="secondary" /></div>
        <T role="caption" tone="secondary" style={{flex: 1}}>중간·사후 설문을 시도별로 모은 파일이에요.</T>
        <div style={{width: 120}}><TextBtn label="전체 초기화" tone="critical" /></div>
      </Row>
    </Desk>
  );
}

/* ---------- B 지금 볼 것 + 사람×단계 표 ---------- */

function NeedsB() {
  return (
    <MockCard>
      <Col gap="component">
        <Row gap="text"><AppIcon name="warning" size="sm" tone="critical" /><T role="label" weight="bold">{`지금 볼 것 ${needs.length}`}</T></Row>
        {needs.map((p) => (
          <Row key={p.rid} gap="component" style={{minHeight: 'var(--pa-touch-target)'}}>
            <Col gap="tight" style={{flex: 1}}>
              <Row gap="chips"><T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{who(p)}</T><StatusTag p={p} /></Row>
              <T role="caption" tone="secondary" isMultiline>{p.note ?? ''}</T>
            </Col>
            <div style={{width: 64}}><Btn label="보기" kind="secondary" size="sm" /></div>
          </Row>
        ))}
      </Col>
    </MockCard>
  );
}

function FileB({state, isEmpty}: {state?: 'busy' | 'failed'; isEmpty?: boolean}) {
  return (
    <MockCard>
      <Col gap="component">
        <Col gap="tight">
          <T role="label" weight="bold">결과 파일</T>
          <T role="caption" tone="secondary" isMultiline>{isEmpty ? '아직 저장된 응답이 없어요.' : `응답 ${PEOPLE.reduce((n, p) => n + answered(p), 0)}개 · 제출 완료 ${submitted}명. 중간·사후 설문을 시도별로 모았어요.`}</T>
        </Col>
        {state === 'failed' && <FailLine what="CSV를 만들지 못했어요." kept="저장된 응답은 그대로예요." how="다시 눌러 주세요." />}
        {state === 'busy' ? (
          <div role="status" aria-label="파일 만드는 중" style={{height: 'var(--pa-button-md-height)', borderRadius: 'var(--pa-radius-button-md)', backgroundColor: 'var(--color-background-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SP.chips}}>
            <Spinner /><T role="body" weight="bold" tone="secondary">파일을 만들고 있어요</T>
          </div>
        ) : (
          <Btn label={state === 'failed' ? '다시 내려받기' : '전체 설문 CSV 내려받기'} kind="secondary" isDisabled={isEmpty} />
        )}
        <TextBtn label="전체 초기화" tone="critical" />
      </Col>
    </MockCard>
  );
}

function TableB({rows = PEOPLE, picked}: {rows?: Person[]; picked?: string}) {
  const cols = '120px 104px repeat(6, 1fr) 104px 80px';
  return (
    <MockCard padding={false}>
      <div role="table" aria-label="참여자별 설문 진행">
        <div role="row" style={{display: 'grid', gridTemplateColumns: cols, alignItems: 'center', minHeight: 40, paddingInline: SP.gutter, borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-surface, #fff)'}}>
          {['참여자', '상태', ...STAGES.map(stageName), '마지막 활동', ''].map((h, i) => (
            <span key={i} role="columnheader" style={{textAlign: i > 1 && i < 8 ? 'center' : 'left'}}><T role="micro" weight="bold" tone="secondary">{h}</T></span>
          ))}
        </div>
        {rows.map((p, r) => (
          <div key={p.rid} role="row" style={{display: 'grid', gridTemplateColumns: cols, alignItems: 'center', minHeight: 56, paddingInline: SP.gutter, borderBottom: r === rows.length - 1 ? undefined : '1px solid var(--color-border)', backgroundColor: picked === p.rid ? 'var(--color-accent-muted)' : undefined, boxShadow: needsLook(p) ? 'inset 3px 0 0 var(--pa-color-critical)' : undefined}}>
            <span role="cell"><Col gap="tight"><T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{who(p)}</T><T role="micro" tone="secondary">{p.device}</T></Col></span>
            <span role="cell"><StatusTag p={p} /></span>
            {STAGES.map((s) => <span key={s} role="cell" style={{display: 'flex', justifyContent: 'center'}}><StageCell p={p} s={s} /></span>)}
            <span role="cell"><T role="caption" tone={statusOf(p) === 'stuck' ? 'critical' : 'secondary'} style={{fontVariantNumeric: 'tabular-nums'}}>{p.last}</T></span>
            <span role="cell" style={{display: 'flex', justifyContent: 'flex-end'}}><div style={{width: 72}}><Btn label="초기화" kind="ghost" size="sm" /></div></span>
          </div>
        ))}
      </div>
    </MockCard>
  );
}

function DashB({overlay, file, isLost, isEmpty}: {overlay?: ReactNode; file?: 'busy' | 'failed'; isLost?: boolean; isEmpty?: boolean}) {
  return (
    <Desk overlay={overlay} isLost={isLost}>
      <div style={{display: 'grid', gridTemplateColumns: '1fr 320px', gap: SP.block, alignItems: 'start'}}>
        <Col gap="block">
          <Row style={{justifyContent: 'space-between'}} align="flex-end">
            <Numbers items={isEmpty ? STATS.map((s) => ({...s, value: 0})) : STATS} />
            <Filters isEmpty={isEmpty} />
          </Row>
          {isEmpty ? (
            <MockCard>
              <Col gap="text" style={{alignItems: 'center', paddingBlock: 48}}>
                <T role="label" weight="bold">아직 참여한 분이 없어요</T>
                <T role="body" tone="secondary">참여자가 시작 화면을 열면 여기에 바로 보여요.</T>
              </Col>
            </MockCard>
          ) : <TableB />}
        </Col>
        <Col gap="block">
          {!isEmpty && <NeedsB />}
          <FileB state={file} isEmpty={isEmpty} />
        </Col>
      </div>
    </Desk>
  );
}

/* ---------- C 왼쪽 목록 + 오른쪽 한 사람 자세히 ---------- */

function DetailC({p}: {p: Person}) {
  const s = current(p);
  return (
    <Col gap="block" style={{flex: 1, padding: 32, backgroundColor: 'var(--color-background-body, #fff)', borderRadius: 'var(--radius-page, 16px)', border: '1px solid var(--color-border)'}}>
      <Row style={{justifyContent: 'space-between'}} align="flex-start">
        <Col gap="text">
          <T role="display" weight="bold" as="h2" style={{fontVariantNumeric: 'tabular-nums'}}>{`${p.rid} · ${p.attempt}차`}</T>
          <T role="body" tone="secondary">{`${p.device} · ${p.started} 시작 · 마지막 활동 ${p.last}`}</T>
        </Col>
        <div style={{width: 140}}><DangerButton label="개별 초기화" size="md" /></div>
      </Row>
      {p.note && <FailLine what={p.note} kept="저장된 답은 그대로 있어요." how="참여자 화면에서 다시 제출하도록 안내해 주세요." />}
      <Col gap="text">
        <T role="label" weight="bold">{s ? `지금 ${stageName(s)} 설문 중이에요` : '설문을 모두 제출했어요'}</T>
        <Progress p={p} width={240} />
      </Col>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: SP.component}}>
        {STAGES.map((st) => (
          <Row key={st} gap="component" style={{minHeight: 64, paddingInline: SP.gutter, borderRadius: 'var(--pa-radius-field)', backgroundColor: 'var(--color-background-muted)'}}>
            <T role="body" weight="bold" style={{flex: 1}}>{`${stageName(st)} 설문`}</T>
            <StageCell p={p} s={st} />
          </Row>
        ))}
      </div>
    </Col>
  );
}

function DashC({pick = 'R005', overlay}: {pick?: string; overlay?: ReactNode}) {
  const p = PEOPLE.find((x) => x.rid === pick)!;
  return (
    <Desk overlay={overlay}>
      <Row gap="block" align="stretch" style={{height: 640}}>
        <Col gap="component" style={{width: 360, flexShrink: 0}}>
          <Filters />
          <MockCard padding={false} style={{flex: 1}}>
            {PEOPLE.map((x, i) => (
              <Row key={x.rid} gap="component" style={{minHeight: 64, paddingInline: SP.gutter, borderBottom: i === PEOPLE.length - 1 ? undefined : '1px solid var(--color-border)', backgroundColor: x.rid === pick ? 'var(--color-accent-muted)' : undefined}}>
                <Col gap="tight" style={{flex: 1}}>
                  <Row gap="chips">
                    <T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${x.rid} · ${x.attempt}차`}</T>
                    {needsLook(x) && <StatusTag p={x} />}
                  </Row>
                  <Progress p={x} width={64} />
                </Col>
                <T role="caption" tone="secondary">{x.last}</T>
              </Row>
            ))}
          </MockCard>
        </Col>
        <DetailC p={p} />
      </Row>
    </Desk>
  );
}

const resetOne = <ConfirmDialog title="R006 · 1차를 초기화할까요?" body="이 참여자의 화면만 시작 화면으로 돌아가요. 저장된 응답은 이전 시도로 남아요." confirm="초기화하기" />;
const resetAll = (
  <ConfirmDialog title="모든 참여자를 초기화할까요?" body="모든 참여자의 화면이 시작 화면으로 돌아가고, 지금까지 모은 설문 결과와 기록이 모두 지워져요. 지운 결과는 되돌릴 수 없어서 필요한 결과는 먼저 CSV로 내려받아 주세요." confirm="초기화하고 결과 지우기" isDisabled width={480}>
    <ConfirmField value="" />
    <T role="caption" tone="secondary">계속하려면 ‘전체 초기화’를 입력해 주세요.</T>
  </ConfirmDialog>
);

export const group: Group = {
  id: 'g33',
  title: '진행자 현황판(넓은 화면)',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  wide: true,
  why: '진행자가 가장 먼저 알아야 하는 건 "누가 막혀 있나"예요. B는 오른쪽 위 "지금 볼 것"에 멈춘 사람과 저장 실패를 먼저 올리고, 가운데 표로 여섯 설문 단계를 한눈에 보여 줘요. 지우는 일은 빨간 글로 떼어 실수를 막아요.',
  now: ['g33-password-wide', 'g33-session-wide', 'g33-reset-wide'],
  nowNote: '지금 넓은 화면은 휴대폰 화면을 그대로 늘린 모양이에요. 참여 현황 목록 사진은 비밀번호 화면에 막혀 찍지 못했고, 개별 화면(?s=…)과 초기화 창을 찍었어요.',
  variants: [
    {
      key: 'A',
      idea: '지금 한 줄 목록 구조 그대로: 숫자 셋은 카드 없이 한 줄, 줄마다 참여자·기기·시작·20문항 막대·지금 단계, CSV와 전체 초기화는 아래로',
      refs: 'README §12 토스 홈 숫자(26 B + 13 라벨), 카카오 필터 칩, HIG destructive',
      risk: '멈춘 사람을 찾으려면 줄을 하나씩 읽어야 해요.',
      render: () => <DashA />,
      states: [
        {label: '아무도 없을 때', render: () => <DashA isEmpty />},
        {label: '전체 초기화 확인', render: () => <DashA overlay={resetAll} />},
      ],
    },
    {
      key: 'B',
      idea: '가운데 사람×단계 표(온보딩~사후 여섯 칸, 다 마침은 파랑 체크, 하는 중은 1/3), 오른쪽에 "지금 볼 것"과 결과 파일',
      refs: 'Momo 현황판 진행 막대, 배민 모아보기 판, README §12 "지금 손대야 할 것"·"사람×단계 표"',
      risk: '열이 아홉 개라 1024px보다 좁은 창에서는 표를 옆으로 넘겨야 해요. 멈춤 기준(예: 10분)은 팀이 정해야 해요.',
      render: () => <DashB />,
      states: [
        {label: '개별 초기화 확인', render: () => <DashB overlay={resetOne} />},
        {label: '전체 초기화 확인', render: () => <DashB overlay={resetAll} />},
        {label: 'CSV 만드는 중', render: () => <DashB file="busy" />},
        {label: 'CSV 실패', render: () => <DashB file="failed" />},
        {label: '연결 끊김', render: () => <DashB isLost />},
        {label: '아무도 없을 때', render: () => <DashB isEmpty />},
      ],
    },
    {
      key: 'C',
      idea: '왼쪽에 참여자 목록, 오른쪽에 고른 한 사람의 단계별 진행과 문제, 개별 초기화를 크게(메일 앱처럼 두 칸)',
      refs: 'iPad 메일·설정 두 칸 구조, 네이버 버드 프로필 세그먼트',
      risk: '한 번에 한 사람만 자세히 보여 전체 흐름을 비교하기 어려워요. 개별 초기화가 눈에 띄어 잘못 누를 수 있어 확인 창이 꼭 있어야 해요.',
      render: () => <DashC />,
      states: [
        {label: '다른 사람을 고름', render: () => <DashC pick="R006" />},
        {label: '개별 초기화 확인', render: () => <DashC overlay={resetOne} />},
      ],
    },
  ],
  details: [
    '[움직임] 자동 갱신: 숫자·"n/20문항"은 위로 바뀜 200ms(Swap), 진행 막대 길이 250ms, 상태 점·글 색 150ms(답하는 중→멈춤 등). 줄 높이가 고정이라 표가 튀지 않음',
    '[움직임] 줄을 누르면 0.985배, 상세 열림은 같은 판 안에서 200ms 겹쳐 바뀜. 초기화 확인 창은 투명도 200ms로 나타나고 사라짐(가운데 창 규칙이 15에 없어 small로 둠)',
    '[2차] 상태 이름·색을 휴대폰(G34)과 하나로: 답하는 중(파랑) · 멈춤(빨강) · 저장 실패(빨강) · 제출 완료(초록), 점 8 + caption 13 B. 표에 "상태" 칸을 더하고, "지금 볼 것"에도 같은 표를 붙임',
    '[2차] "진행 중" → "답하는 중"(숫자·거르기 칩·상태 표가 같은 말), 하는 중 칸 "2/3"과 20문항 막대도 사람 상태 색을 따름(멈춤도 빨강)',
    '[2차] 옆 마진 40·내용 최대 1200 가운데 → 머리와 내용 모두 옆 32, 내용 위 32, 열 사이 20(정한 것 13, 1280에서 내용 폭 1216)',
    '넓은 화면: 휴대폰 폭 카드를 늘린 모양 → 머리 72(제목 title 20/27 B + "플레이스 에이전트 · 진행자" caption 회색) + 내용 최대 1200, 가장자리 40',
    '서비스 이름 "플레이스 에이전트 · 플로우 A"(파랑 micro) → 회색 caption, 파랑은 고른 것·하는 중에만',
    '상태: 파랑 알약 "자동 갱신 중" + "마지막 확인 5시 2분 37초" → 초록 점 8 + "자동 갱신 중" + "오후 5:02 기준"(정보 줄 시간 표기)',
    '숫자 셋: 카드 세 장 → 카드 없이 한 줄, 라벨 caption 13 회색 위 + 숫자 display 26/35 B 아래, "진행 중"만 파랑',
    '단계 머리(G13 시안): fontSize 11 → micro 12/16 B 회색(글자 역할, 날 fontSize 없음)',
    '"보기" 버튼: 36 → 보이는 크기 sm 36 그대로, 누르는 영역 44(mk-hit)',
    '표 줄 높이 56, 멈춤·실패 줄은 왼쪽 빨간 선 3(바탕은 그대로), 마지막 활동이 오래된 칸은 빨강 caption',
    '단계 칸: 다 마침 checkCircle 20 파랑, 하는 중 "1/3" caption B(사람 상태 색), 아직 "-" 회색',
    '"지금 볼 것" 판: warning 16 빨강 + "지금 볼 것 2" + 사람마다 "R006 · 1차" B + "14분째 조건 취합 설문 3번에 머물러 있어요" caption + "보기"',
    'CSV: 파랑 꽉 찬 버튼 → 회색 버튼(한 화면 파랑 하나 규칙), 만드는 중엔 진행 원 + "파일을 만들고 있어요", 실패는 세 마디 안내 + "다시 내려받기"',
    '전체 초기화: 카드 머리 오른쪽 회색 버튼 → 결과 파일 판 맨 아래 빨간 글 버튼(누르는 영역 44)',
    '초기화 확인 창: "취소"/"초기화하기"(파랑) → "닫기"(회색) / "초기화하기"(빨간 글, 회색 바탕), 둘 다 52. 전체 초기화는 경고 띠를 본문 한 덩어리로 줄이고 확인 문구 칸 48',
    '연결 끊김: 노란 띠 "최신 상태를 확인할 수 없어요" → 세 마디 "최신 상태를 받지 못하고 있어요." "아래는 오후 5:02에 받은 기록이에요." "연결을 확인하면 저절로 다시 받아요."',
    '아무도 없을 때: "표시할 참여자가 없어요." → "아직 참여한 분이 없어요" B + "참여자가 시작 화면을 열면 여기에 바로 보여요."',
  ],
  remaining: [
    '노랑(주의) 색 토큰이 없어 "멈춤"도 빨강이에요. 둘을 색으로 나누려면 토큰을 먼저 정해야 해요(공통).',
    '숫자 셋(7명·4명·3명)은 display 26이에요. 정한 것 13의 "display는 소개·설문 끝 제목만"과 다르지만, 진행자만 보는 넓은 화면의 숫자판이라 그대로 두었어요. 맞추려면 title 20으로 내리면 돼요.',
    '멈춤 기준(몇 분 동안 같은 문항이면 "지금 볼 것"에 올릴지)과 저장 실패 기록은 지금 서버가 따로 주지 않아요. 새로 모아야 해요.',
    '설문 문항별 응답 분포(지금 개별 화면의 "전체 문항별 응답 분포")는 이 현황판에서 빼고 결과 파일로 넘겼어요. 화면에서 꼭 봐야 하면 따로 그려야 해요.',
    '1판 단계(만남 만들기·투표·예약 등) 이름은 2판에서 쓰지 않아 표에 넣지 않았어요.',
    '표가 1024px보다 좁아질 때 접는 법(옆 넘김 / 단계 칸을 막대 하나로)은 팀이 정할 것이에요.',
  ],
};
