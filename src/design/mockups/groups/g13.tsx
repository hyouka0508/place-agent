/**
 * G13 진행자 화면(/admin) — 연구 진행자만 보는 화면. 명세 §4 G13, 추천 B.
 * 참가자는 이름 대신 응답자 번호(R001…)로만 보여 줍니다. 지금 화면에 있는 말('초기화', '전체 초기화',
 * '새로고침', '나가기', '전체 설문 CSV 내려받기')은 그대로 둡니다.
 * 진행자는 PC로 보지만 시안 틀은 묶음 단위로만 넓힐 수 있어 폰 크기로 그렸습니다(넓은 틀은 공용 Gallery 변경이 필요).
 */
import {AppIcon} from '../../index';
import {Btn, Col, Dot, Hairline, MockCard, Row, SP, T, Tag, type TallyItem} from '../_shared/parts';
import type {Group} from '../types';
import {InsetList, ListRow, Spinner} from './_polish';

const STAGES = ['연결', '조건', '지역', '식당', '투표', '예약', '설문'] as const;

type Slot = {code: string; round: string; at: number; state: 'going' | 'done' | 'stuck' | 'error'; note?: string; minutes?: number};
const SLOTS: Slot[] = [
  {code: 'R001', round: '1차', at: 7, state: 'done'},
  {code: 'R002', round: '1차', at: 7, state: 'done'},
  {code: 'R003', round: '1차', at: 4, state: 'stuck', minutes: 12},
  {code: 'R004', round: '1차', at: 3, state: 'going'},
  {code: 'R005', round: '1차', at: 1, state: 'error', note: '조건을 저장하지 못했어요'},
  {code: 'R006', round: '2차', at: 1, state: 'going'},
  {code: 'R007', round: '2차', at: 0, state: 'going'},
];
const COUNT = {
  going: SLOTS.filter((s) => s.state === 'going').length,
  done: SLOTS.filter((s) => s.state === 'done').length,
  check: SLOTS.filter((s) => s.state === 'stuck' || s.state === 'error').length,
};

/** 위 막대. 지금 화면의 '새로고침', '나가기'를 그대로 둡니다. */
function AdminTop({title = '참여 현황'}: {title?: string}) {
  return (
    <Row style={{justifyContent: 'space-between', padding: SP.gutter, paddingBottom: SP.chips}}>
      <T role="title" weight="bold" as="h1">{title}</T>
      <Row gap="tight">
        <IconBtn icon="refresh" label="새로고침" />
        <IconBtn icon="close" label="나가기" />
      </Row>
    </Row>
  );
}
const IconBtn = ({icon, label}: {icon: 'refresh' | 'close'; label: string}) => (
  <button type="button" aria-label={label} style={{width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 0, background: 'none', padding: 0}}>
    <AppIcon name={icon} size="md" tone="secondary" />
  </button>
);

/** 한 사람의 단계 줄. 점 7개(끝냄·지금·아직)에 단계 이름이 붙어 색만으로 뜻을 나르지 않게 합니다. */
function StageDots({slot}: {slot: Slot}) {
  return (
    <div role="img" aria-label={`${slot.code}, ${slot.state === 'done' ? '모두 끝냄' : `${STAGES[slot.at]} 단계`}`} style={{display: 'grid', gridTemplateColumns: `repeat(${STAGES.length}, 1fr)`, gap: 2}}>
      {STAGES.map((st, i) => {
        const isDone = slot.state === 'done' || i < slot.at;
        const isNow = slot.state !== 'done' && i === slot.at;
        const bad = isNow && (slot.state === 'stuck' || slot.state === 'error');
        return (
          <span key={st} aria-hidden style={{height: 8, borderRadius: 4, backgroundColor: bad ? 'var(--pa-color-critical)' : isNow ? 'var(--color-accent)' : isDone ? 'var(--pa-color-positive)' : 'var(--color-background-muted)'}} />
        );
      })}
    </div>
  );
}

/* ---------- B 추천: 숫자 셋 + 지금 손댈 것 + 사람×단계 표 ---------- */

function Numbers() {
  const items: {label: string; n: number; tone?: 'critical'}[] = [
    {label: '하는 중', n: COUNT.going},
    {label: '끝냄', n: COUNT.done},
    {label: '확인 필요', n: COUNT.check, tone: 'critical'},
  ];
  return (
    <Row gap="chips" style={{paddingInline: SP.gutter}}>
      {items.map((it) => (
        <MockCard key={it.label} style={{flex: 1}}>
          <Col gap="tight">
            <T role="caption" tone="secondary">{it.label}</T>
            <T role="title" weight="bold" tone={it.tone} style={{fontVariantNumeric: 'tabular-nums'}}>{it.n}명</T>
          </Col>
        </MockCard>
      ))}
    </Row>
  );
}

function NeedsYou() {
  const rows = SLOTS.filter((s) => s.state === 'stuck' || s.state === 'error');
  return (
    <Col gap="chips">
      <T role="label" weight="bold" as="h2" style={{paddingInline: SP.gutter}}>지금 손댈 것</T>
      <div style={{paddingInline: SP.gutter}}><InsetList>
        {rows.map((s, i) => (
          <ListRow
            key={s.code}
            lead={<AppIcon name={s.state === 'error' ? 'error' : 'timer'} size="md" tone="critical" />}
            title={`${s.code} · ${s.round}`}
            sub={s.state === 'error' ? `오류가 났어요: ${s.note}` : `${STAGES[s.at]} 단계에서 ${s.minutes}분째 멈춰 있어요`}
            trail={<Btn label="보기" kind="secondary" size="sm" full={false} />}
            isLast={i === rows.length - 1}
          />
        ))}
      </InsetList></div>
    </Col>
  );
}

function Table() {
  return (
    <Col gap="chips">
      <Row style={{paddingInline: SP.gutter, justifyContent: 'space-between'}}>
        <T role="label" weight="bold" as="h2">모든 응답자</T>
        <Legend />
      </Row>
      <MockCard style={{marginInline: SP.gutter}}>
        <Col gap="component">
          <div style={{display: 'grid', gridTemplateColumns: `72px repeat(${STAGES.length}, 1fr)`, gap: 2}}>
            <span />
            {STAGES.map((s) => <T key={s} role="caption" tone="secondary" style={{textAlign: 'center', fontSize: 11}}>{s}</T>)}
          </div>
          {SLOTS.map((s) => (
            <div key={s.code} style={{display: 'grid', gridTemplateColumns: '72px 1fr', alignItems: 'center', minHeight: 28}}>
              <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{s.code}</T>
              <StageDots slot={s} />
            </div>
          ))}
        </Col>
      </MockCard>
    </Col>
  );
}
function Legend() {
  const items: [TallyItem['tone'] | 'now', string][] = [['good', '끝냄'], ['now', '지금'], ['bad', '멈춤']];
  return (
    <Row gap="component">
      {items.map(([tone, label]) => (
        <Row key={label} gap="tight">
          {tone === 'now' ? <span aria-hidden style={{width: 8, height: 8, borderRadius: 8, backgroundColor: 'var(--color-accent)'}} /> : <Dot tone={tone} />}
          <T role="caption" tone="secondary">{label}</T>
        </Row>
      ))}
    </Row>
  );
}

function CsvBar({state, isEmpty}: {state?: 'busy' | 'failed'; isEmpty?: boolean}) {
  return (
    <div style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-body, #fff)'}}>
      {state === 'busy' ? (
        <div aria-label="CSV를 만들고 있어요" style={{height: 52, borderRadius: 'var(--pa-radius-button-lg)', backgroundColor: 'var(--color-background-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8}}>
          <Spinner size={18} /><T role="label" weight="bold" tone="secondary">CSV를 만들고 있어요</T>
        </div>
      ) : (
        <Btn label="전체 설문 CSV 내려받기" kind="secondary" size="lg" icon="attach" isDisabled={isEmpty} />
      )}
    </div>
  );
}

function DashboardB({empty, dialog, csv}: {empty?: boolean; dialog?: boolean; csv?: 'busy' | 'failed'}) {
  return (
    <div style={{position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <AdminTop />
      {empty ? (
        <Col gap="text" style={{flex: 1, alignItems: 'center', justifyContent: 'center', padding: SP.gutter}}>
          <AppIcon name="people" size="lg" tone="secondary" />
          <T role="label" weight="bold">아직 응답자가 없어요.</T>
          <T role="body" tone="secondary" isMultiline style={{textAlign: 'center'}}>참가자가 링크로 들어오면 여기에 바로 보여요.</T>
        </Col>
      ) : (
        <Col gap="section" style={{flex: 1, overflow: 'hidden', paddingTop: SP.chips}}>
          <Numbers />
          <NeedsYou />
          <Table />
        </Col>
      )}
      <CsvBar state={csv === 'busy' ? 'busy' : undefined} isEmpty={empty} />
      {csv === 'failed' && (
        <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 100, zIndex: 6}}>
          <MockCard>
            <Row gap="component">
              <AppIcon name="error" size="md" tone="critical" />
              <T role="body" isMultiline style={{flex: 1}}>CSV를 만들지 못했어요. 다시 만들어 주세요.</T>
              <Btn label="다시 만들기" kind="secondary" size="sm" full={false} />
            </Row>
          </MockCard>
        </div>
      )}
      {dialog && <ResetDialog code="R005" />}
    </div>
  );
}

function ResetDialog({code}: {code: string}) {
  return (
    <>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.4)', zIndex: 7}} />
      <div role="alertdialog" aria-modal aria-labelledby="g13-reset" style={{position: 'absolute', insetInline: 24, top: '34%', zIndex: 8, borderRadius: 20, backgroundColor: 'var(--color-background-body, #fff)', padding: SP.block, boxShadow: 'var(--pa-shadow-3)'}}>
        <Col gap="block">
          <Col gap="text">
            <T role="subtitle" weight="bold" as="h2"><span id="g13-reset">{code} 기록을 초기화할까요?</span></T>
            <T role="body" tone="secondary" isMultiline as="p">대화와 설문 답이 모두 지워져요. 되돌릴 수 없어요.</T>
          </Col>
          <Row gap="chips">
            <div style={{flex: 1}}><Btn label="닫기" kind="secondary" /></div>
            <div style={{flex: 1}}><Btn label="초기화하기" kind="primary" /></div>
          </Row>
        </Col>
      </div>
    </>
  );
}

/* ---------- A 다듬기: 지금 목록을 줄 높이·정렬만 정리 ---------- */

function ListA() {
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <AdminTop />
      <div style={{flex: 1, overflow: 'hidden', paddingInline: SP.gutter}}><InsetList>
        {SLOTS.map((s, i) => (
          <ListRow
            key={s.code}
            minHeight={64}
            title={`${s.code} · ${s.round}`}
            sub={s.state === 'done' ? '모두 끝냄' : s.state === 'error' ? `오류: ${s.note}` : `${STAGES[s.at]} 단계${s.minutes ? ` · ${s.minutes}분째` : ''}`}
            trail={<Row gap="chips">{(s.state === 'stuck' || s.state === 'error') && <Tag label="확인" tone="accent" />}<Btn label="초기화" kind="ghost" size="sm" full={false} /></Row>}
            isLast={i === SLOTS.length - 1}
          />
        ))}
      </InsetList>
      <div style={{paddingBlock: SP.chips}}><Btn label="전체 초기화" kind="ghost" /></div></div>
      <CsvBar />
    </div>
  );
}

/* ---------- C 대담: 단계 흐름 지도 ---------- */

function FlowC() {
  const per = STAGES.map((_, i) => SLOTS.filter((s) => s.state !== 'done' && s.at === i));
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <AdminTop title="단계 흐름" />
      <Col gap="tight" style={{paddingInline: SP.gutter, flex: 1}}>
        {STAGES.map((st, i) => {
          const here = per[i];
          const bad = here.some((s) => s.state !== 'going');
          return (
            <Col key={st} gap="tight">
              <MockCard style={{borderColor: bad ? 'var(--pa-color-critical)' : undefined}}>
                <Row style={{justifyContent: 'space-between'}}>
                  <T role="label" weight="bold">{st}</T>
                  <Row gap="chips">
                    {here.map((s) => <Tag key={s.code} label={s.code} tone={s.state === 'going' ? 'neutral' : 'accent'} />)}
                    <T role="caption" tone="secondary" style={{minWidth: 28, textAlign: 'right'}}>{here.length}명</T>
                  </Row>
                </Row>
              </MockCard>
              {i < STAGES.length - 1 && <div aria-hidden style={{alignSelf: 'center', width: 2, height: 8, backgroundColor: 'var(--color-border)'}} />}
            </Col>
          );
        })}
        <Hairline style={{marginBlock: SP.chips}} />
        <T role="label" weight="bold">끝냄 {COUNT.done}명</T>
      </Col>
    </div>
  );
}

export const group: Group = {
  id: 'g13',
  title: '진행자 화면',
  pick: 'B',
  why: '진행자가 매번 줄을 하나씩 열어 보지 않아도 "누가 어디서 멈췄는지"가 맨 위에 모여요. 숫자 셋, 손댈 것 목록, 사람×단계 표 순서라 위에서부터 읽으면 돼요.',
  now: ['g13-admin'],
  caution: '진행자는 PC로 보지만 시안은 폰 크기로 그렸어요. 넓은 틀로 보려면 공용 시안 틀(Gallery)에 화면마다 넓이를 고르는 기능이 필요해요. 응답자 번호만 쓰고 이름은 보이지 않게 했어요.',
  variants: [
    {
      key: 'A',
      idea: '지금 목록 그대로, 줄 64·단계 이름·"확인" 표시만 더함',
      refs: 'R40',
      risk: '멈춘 사람을 찾으려면 여전히 목록을 훑어야 해요',
      render: () => <ListA />,
    },
    {
      key: 'B',
      idea: '숫자 셋(하는 중·끝냄·확인 필요) + 지금 손댈 것 + 사람×단계 표',
      refs: 'R40, R41',
      risk: '사람이 20명을 넘으면 표가 길어져 접기가 필요해요',
      render: () => <DashboardB />,
      states: [
        {label: '응답자 0명', render: () => <DashboardB empty />},
        {label: '초기화 확인', render: () => <DashboardB dialog />},
        {label: 'CSV 만드는 중', render: () => <DashboardB csv="busy" />},
        {label: 'CSV 실패', render: () => <DashboardB csv="failed" />},
      ],
    },
    {
      key: 'C',
      idea: '단계 상자를 위에서 아래로 잇고 상자마다 사람 수',
      refs: 'R41',
      risk: '한 사람의 흐름(어디까지 했는지)은 안 보여요',
      render: () => <FlowC />,
    },
  ],
};
