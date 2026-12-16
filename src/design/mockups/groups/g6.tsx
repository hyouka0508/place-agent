/** G6 모인 조건 카드(AggregateCard)·추천 근거 시트(ConditionWarnings). 명세 §4 G6. 추천 B. 조건은 실제 흐름에서 세 사람이 보낸 값입니다. */
import {AppIcon, type AppIconName} from '../../index';
import {CANDIDATES, HUBS} from '../_fixtures/data';
import {josa} from '../_shared/candidate';
import {AgentSays, Avatar, Btn, ChatFrame, Col, Dot, Hairline, InfoRow, MockCard, PeopleTally, Row, SheetFrame, StatusBand, T, Tag, TextBtn, type Who} from '../_shared/parts';
import type {Group} from '../types';

const PH = '궁금한 걸 물어봐도 돼요';
const yu = CANDIDATES[0];

const people: {who: Who; name: string; letter: string}[] = [
  {who: 'me', name: '재원', letter: '재'},
  {who: 'minji', name: '민지', letter: '민'},
  {who: 'seoyeon', name: '서연', letter: '서'},
];

/* ---------- A 다듬기: 사람별 줄 ---------- */
function CardA({waiting}: {waiting?: boolean}) {
  const rows = [
    {name: '재원', value: '잠실역 · 지하철 · 1인 2~3만 원 · 한식·고기'},
    {name: '민지', value: '안양역 · 자동차 · 국물 · 날것 빼기'},
    {name: '서연', value: waiting ? '아직 고르고 있어요' : '수유역 · 지하철 · 회·해산물'},
  ];
  return (
    <MockCard>
      <Col gap="component">
        <StatusBand hasRule={false} result={waiting ? '3명 중 2명이 조건을 보냈어요' : '세 분 조건을 모았어요'} guide={waiting ? '서연 님 조건이 오면 바로 찾아 드릴게요' : '모두 맞는 곳을 교대에서 찾을게요'} />
        {rows.map((r) => <InfoRow key={r.name} label={r.name} value={r.value} valueTone={r.value.startsWith('아직') ? 'secondary' : 'primary'} />)}
        <Col gap="chips" style={{marginTop: 8}}>
          <Btn label={waiting ? '먼저 추천받기' : '교대 식당 추천받기'} />
          {waiting && <TextBtn label="기다리기" />}
        </Col>
      </Col>
    </MockCard>
  );
}

/* ---------- B 구조 재편(추천): 아바타 줄 + 조건별 묶음 ---------- */
function Avatars({waiting}: {waiting?: boolean}) {
  return (
    <Row gap="component">
      {people.map((p) => {
        const isWaiting = waiting && p.who === 'seoyeon';
        return (
          <Col key={p.who} gap="tight" style={{alignItems: 'center', width: 44}}>
            <Avatar who={p.who} letter={p.letter} isWaiting={isWaiting} isDone={!isWaiting} />
            <T role="micro" weight="bold" tone={isWaiting ? 'secondary' : 'primary'}>{p.name}</T>
            <T role="micro" tone="secondary">{isWaiting ? '대기' : '보냄'}</T>
          </Col>
        );
      })}
    </Row>
  );
}

function CondRow({icon, label, value, tail}: {icon: AppIconName; label: string; value: string; tail?: string}) {
  return <InfoRow icon={icon} label={label} value={<>{value}{tail && <span style={{color: 'var(--color-text-secondary)', fontWeight: 500}}> {tail}</span>}</>} isPressable={tail === '(사람마다 달라요)'} />;
}

function CardB({waiting}: {waiting?: boolean}) {
  return (
    <MockCard>
      <Col gap="block">
        <Avatars waiting={waiting} />
        <StatusBand
          result={waiting ? '3명 중 2명이 조건을 보냈어요' : '세 분 조건을 모았어요'}
          guide={waiting ? '서연 님 조건이 오면 바로 찾아 드릴게요' : '모두 맞는 곳을 교대에서 찾을게요'}
          isUrgent={waiting}
        />
        <Col gap="component">
          <CondRow icon="pin" label="출발" value={waiting ? '잠실역 · 안양역' : '잠실역 · 안양역 · 수유역'} />
          <CondRow icon="subway" label="이동" value={waiting ? '지하철 1명 · 자동차 1명' : '지하철 2명 · 자동차 1명'} />
          <CondRow icon="won" label="예산" value="1인 2~3만 원" tail="(재원)" />
          <CondRow icon="restaurant" label="먹고 싶은 것" value={waiting ? '한식·고기, 국물' : '한식·고기, 국물, 회·해산물'} tail="(사람마다 달라요)" />
          <CondRow icon="close" label="빼고 싶은 것" value="날것" tail="(민지)" />
          <Hairline />
          <Row gap="text">
            <AppIcon name="info" size="sm" tone="secondary" />
            <T role="body" tone="secondary">비공개 조건 {waiting ? 2 : 3}개 · 찾을 때만 써요</T>
          </Row>
        </Col>
        <Col gap="chips">
          <Btn label={waiting ? '지금 조건으로 찾기' : '교대 식당 추천받기'} />
          {waiting && <TextBtn label="서연 님 기다리기" />}
        </Col>
      </Col>
    </MockCard>
  );
}

/* ---------- 추천 근거 시트(B) ---------- */
function ReasonSheet({mine}: {mine?: boolean}) {
  const c = yu;
  return (
    <SheetFrame
      title={`${c.short}${josa(c.short, '을', '를')} 추천한 이유`}
      height="74%"
      isGlass
      footer={<><Btn label="확인했어요" size="lg" /><TextBtn label="이 후보 빼기" tone="secondary" /></>}
    >
      <Row gap="chips" style={{justifyContent: 'space-between'}}>
        <PeopleTally unit="" items={mine ? [{label: '맞아요', count: 3, tone: 'good'}] : [{label: '맞아요', count: c.ok, tone: 'good'}, {label: '확인 필요', count: c.check, tone: 'check'}, {label: '안 맞아요', count: c.no, tone: 'bad'}]} />
        <div role="radiogroup" aria-label="누구 기준으로 볼지" style={{display: 'flex', padding: 2, borderRadius: 999, backgroundColor: 'var(--color-background-muted)'}}>
          {['세 분 모두', '나'].map((l) => {
            const on = (l === '나') === Boolean(mine);
            return <span key={l} role="radio" aria-checked={on} style={{height: 32, paddingInline: 12, borderRadius: 999, display: 'inline-flex', alignItems: 'center', fontSize: 'var(--pa-text-caption-size)', fontWeight: 700, backgroundColor: on ? 'var(--color-background-surface, #fff)' : undefined, boxShadow: on ? 'var(--pa-shadow-1)' : undefined}}>{l}</span>;
          })}
        </div>
      </Row>
      {!mine && (
        <Col gap="component">
          <T role="label" weight="bold" as="h3">확인해 보세요</T>
          {c.diffs.map((d, i) => (
            <Row key={d} gap="chips" align="flex-start">
              <span style={{marginTop: 7}}><Dot tone={i === 0 ? 'bad' : 'check'} /></span>
              <T role="body" isMultiline>{d}</T>
            </Row>
          ))}
        </Col>
      )}
      <Hairline />
      <Col gap="component">
        <T role="label" weight="bold" as="h3">잘 맞아요</T>
        {mine ? (
          ['한식·고기', '1인 2~3만 원', '시끄러운 곳 빼기(나만 보기)'].map((l) => <InfoRow key={l} lead={<Dot tone="good" />} label={l} value="" />)
        ) : (
          <TextBtn label={`맞는 조건 ${c.ok}개 보기`} center={false} icon="chevronDown" />
        )}
      </Col>
    </SheetFrame>
  );
}

/* ---------- C 대담: 지역 카드에 한 줄로 합침 ---------- */
function CardC() {
  const hub = HUBS[0];
  return (
    <MockCard>
      <Col gap="component">
        <T role="subtitle" weight="bold" as="h3">{hub.station} 근처</T>
        <T role="article">세 분 모두 {hub.longest}분 안에 와요</T>
        <Hairline />
        <InfoRow icon="checkCircle" label="세 분 조건" value="모두 반영했어요" isPressable />
        <Row gap="text"><Tag label="비공개 3개" /><Tag label="먹고 싶은 것이 달라요" /></Row>
        <Btn label="교대로 정하고 식당 찾기" />
      </Col>
    </MockCard>
  );
}

export const group: Group = {
  id: 'g6',
  title: '모인 조건 카드·추천 근거 시트',
  pick: 'B',
  why: '사람별 나열 대신 조건별로 묶어 짧아지고, 근거 시트는 다른 점을 먼저 보여 판단이 빨라져요.',
  now: ['g6-aggregate'],
  variants: [
    {key: 'A', idea: '결과·가이드 띠 + 사람별 라벨·값 줄 + 버튼', refs: 'R28 R30', risk: '거의 없음. 겹치는 조건은 여전히 반복돼요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>교대에서 식당을 찾기 전에 세 사람의 조건을 모아 봤어요.</AgentSays><CardA waiting /></ChatFrame>},
    {
      key: 'B',
      idea: '아바타 줄(보냄·대기) + 결과·가이드 띠 + 조건별 줄(같으면 한 줄, 다르면 "사람마다 달라요") + 비공개 개수',
      refs: 'R28 R22 H01 H02 W02',
      risk: '누가 무엇을 원하는지는 줄을 눌러야 보여요',
      render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.</AgentSays><CardB waiting /></ChatFrame>,
      states: [
        {label: '세 분 모두 모임', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>세 분의 조건이 모두 모였어요.</AgentSays><CardB /></ChatFrame>},
        {label: '추천 근거 시트(세 분 모두)', render: () => <ChatFrame title="토요일 모임" overlay={<ReasonSheet />}><CardB /></ChatFrame>},
        {label: '추천 근거 시트(나 기준)', render: () => <ChatFrame title="토요일 모임" overlay={<ReasonSheet mine />}><CardB /></ChatFrame>},
      ],
    },
    {key: 'C', idea: '모인 조건 카드를 없애고 지역 카드 아래 한 줄로 합침', refs: 'R08 H08', risk: '설문 merge 섹션이 이 카드에 붙어 있어 오늘은 불가', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>교대역 근처는 어때요? 세 분 조건도 함께 봤어요.</AgentSays><CardC /></ChatFrame>},
  ],
};
