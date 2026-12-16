/**
 * G6 모인 조건 카드(src/cards/RecommendCards.tsx AggregateCard)와 추천 이유 시트(ReasonsSheet·ConditionWarnings). 명세 §4 G6.
 * 조건은 실제 흐름에서 세 사람이 보낸 값입니다(재원 잠실역·대중교통·1인 2만~3만 원·한식·고기·시끄러운 곳은 나만 보기,
 * 민지 안양역·자동차·국물·날것 빼기·비공개 1개, 서연 수유역·대중교통·회·해산물·비공개 1개).
 * 2026-12-16 2차: A 사람별 줄 다듬기, B 조건별 표(누가 무엇을 골랐는지 작은 얼굴로), C 에이전트가 한 문단으로 정리(결론 → 항목 → 그래서 → 한계).
 */
import type {ReactNode} from 'react';
import {AppIcon, LiquidGlass, type AppIconName} from '../../index';
import {CANDIDATES} from '../_fixtures/data';
import {josa} from '../_shared/candidate';
import {AgentSays, Avatar, Btn, Col, ConditionCount, Face, Hairline, InfoRow, MockCard, Row, SheetFrame, SP, StatusBand, T, Tag, TextBtn, type Who} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, IconLine, LargeText, Turn} from './_polish';

const PH = '궁금한 걸 물어봐도 돼요';
const yu = CANDIDATES[0];

const NAME: Record<Who, string> = {me: '재원', minji: '민지', seoyeon: '서연'};
const LETTER: Record<Who, string> = {me: '재', minji: '민', seoyeon: '서'};
const WHO: Who[] = ['me', 'minji', 'seoyeon'];

/** 자물쇠 16 선 모양(icons.ts lock = SEED IconLock). */
const Lock = () => <AppIcon name="lock" size="sm" tone="secondary" isFilled={false} />;

/** 두 개를 나란히 반씩(버드처럼 회색 보조 + 파랑 주 행동). */
const Pair = ({left, right}: {left: ReactNode; right: ReactNode}) => (
  <Row gap="chips" align="stretch"><span style={{flex: 1, minWidth: 0}}>{left}</span><span style={{flex: 1, minWidth: 0}}>{right}</span></Row>
);

/* ---------- 데이터 ---------- */

type Item = {v: string; who: Who[]};
type CondRow = {icon: AppIconName; label: string; items: Item[]; isDiff?: boolean};

function rows(all: boolean, long?: boolean): CondRow[] {
  const s = (w: Who[]) => (all ? w : w.filter((x) => x !== 'seoyeon'));
  const keep = (items: Item[]) => items.map((i) => ({...i, who: s(i.who)})).filter((i) => i.who.length);
  return [
    {icon: 'pin', label: '출발지', items: keep([{v: '잠실역', who: ['me']}, {v: '안양역', who: ['minji']}, {v: '수유역', who: ['seoyeon']}])},
    {icon: 'subway', label: '이동 수단', items: keep([{v: '대중교통', who: ['me', 'seoyeon']}, {v: '자동차', who: ['minji']}])},
    {icon: 'won', label: '예산', items: keep([{v: '1인 2만~3만 원', who: ['me']}])},
    {
      icon: 'restaurant',
      label: '먹고 싶은 것',
      isDiff: all,
      items: keep(long
        ? [{v: '한식·고기·국물·면', who: ['me']}, {v: '국물·중식·술자리', who: ['minji']}, {v: '회·해산물·일식', who: ['seoyeon']}]
        : [{v: '한식·고기', who: ['me']}, {v: '국물', who: ['minji']}, {v: '회·해산물', who: ['seoyeon']}]),
    },
    {icon: 'close', label: '빼고 싶은 것', items: keep([{v: '날것', who: ['minji']}])},
  ];
}

/* ======================================================================
 * A 지금 틀 다듬기: 사람별 줄
 * ==================================================================== */

function PersonRow({who, line, sub, isWaiting}: {who: Who; line: string; sub?: string; isWaiting?: boolean}) {
  return (
    <Row gap="component" align="flex-start" style={{paddingBlock: SP.text}}>
      <Avatar who={who} letter={LETTER[who]} isWaiting={isWaiting} />
      <Col gap="tight" style={{flex: 1}}>
        <Row gap="text">
          <T role="body" weight="bold">{who === 'me' ? '나' : `${NAME[who]} 님`}</T>
          {isWaiting ? <Tag label="고르는 중" /> : <Tag label="보냄" tone="positive" />}
        </Row>
        <T role="body" tone="secondary" isMultiline as="p">{line}</T>
        {sub && <Row gap="text"><Lock /><T role="caption" tone="secondary">{sub}</T></Row>}
      </Col>
    </Row>
  );
}

function CardA({waiting}: {waiting?: boolean}) {
  return (
    <MockCard>
      <Col gap="component">
        <Row gap="chips" style={{justifyContent: 'space-between'}}>
          <T role="label" weight="bold" as="h3">모인 조건</T>
          <T role="caption" tone="secondary">{waiting ? '3명 중 2명' : '3명 모두'}</T>
        </Row>
        <Hairline />
        <Col>
          <PersonRow who="me" line="잠실역 · 대중교통 · 1인 2만~3만 원 · 한식·고기" sub="나만 보기 1개" />
          <PersonRow who="minji" line="안양역 · 자동차 · 국물 · 날것 빼고" sub="비공개 1개" />
          {waiting ? <PersonRow who="seoyeon" line="조건을 고르고 있어요 · 보통 1분 안에 와요" isWaiting /> : <PersonRow who="seoyeon" line="수유역 · 대중교통 · 회·해산물" sub="비공개 1개" />}
        </Col>
        {waiting ? <Pair left={<Btn label="기다리기" kind="secondary" />} right={<Btn label="먼저 추천받기" />} /> : <Btn label="추천받기" />}
      </Col>
    </MockCard>
  );
}

/** A의 추천 이유 시트: 지금 회색 상자 그대로, 팀이 정한 Tossface 그림(조건마다 하나)을 칸에 맞춰 둠. */
function ReasonSheetA() {
  return (
    <SheetFrame title={`${yu.short} · 조건 비교`} height="62%" footer={<Pair left={<Btn label="이 후보 빼기" kind="secondary" size="lg" />} right={<Btn label="확인했어요" size="lg" />} />}>
      <Col gap="component" style={{padding: SP.gutter, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
        <Row gap="chips"><Face emoji={'⚠️'} size={20} /><T role="label" weight="bold">요청한 조건과 다른 점이 있어요</T></Row>
        <Row gap="chips"><Face emoji={'\u{1F363}'} size={20} /><T role="body" style={{flex: 1}}>회·해산물</T><T role="body" tone="secondary">서연</T></Row>
        <Row gap="chips"><Face emoji={'\u{1F512}'} size={20} /><T role="body" style={{flex: 1}}>비공개 조건</T><T role="body" tone="secondary">서연</T></Row>
      </Col>
      <T role="caption" tone="secondary" isMultiline as="p">일부만 맞는 조건도 넣었어요. 비공개 조건은 내용을 보여 주지 않아요.</T>
    </SheetFrame>
  );
}

/* ======================================================================
 * B 조건별 표: 줄마다 값 + 고른 사람의 작은 얼굴(같은 값은 한 번만)
 * ==================================================================== */

function Value({item}: {item: Item}) {
  return (
    <span style={{display: 'inline-flex', alignItems: 'center', gap: SP.text, minHeight: 24}}>
      <span style={{display: 'inline-flex'}} aria-label={item.who.map((w) => NAME[w]).join(', ')} role="img">
        {item.who.map((w, i) => <span key={w} style={{marginLeft: i ? -4 : 0, borderRadius: 20, boxShadow: i ? '0 0 0 2px #fff' : undefined, display: 'inline-flex'}}><Avatar who={w} letter={LETTER[w]} size={20} /></span>)}
      </span>
      <T role="label" weight="bold">{item.v}</T>
    </span>
  );
}

function Matrix({data}: {data: CondRow[]}) {
  return (
    <Col gap="component">
      {data.map((r) => (
        <Row key={r.label} gap="component" align="flex-start" style={{flexWrap: 'wrap', rowGap: SP.text}}>
          <Row gap="text" style={{width: 100, flexShrink: 0, minHeight: 24}}>
            {/* 서로 다른 줄은 주황 느낌표 16(정한 것 14). 파랑은 고름·누르는 것에만 써요. */}
            {r.isDiff ? <AppIcon name="warning" size="sm" tone="caution" label="서로 달라요" /> : <AppIcon name={r.icon} size="sm" tone="secondary" isFilled={false} />}
            <T role="caption" weight={r.isDiff ? 'bold' : undefined} tone={r.isDiff ? 'caution' : 'secondary'}>{r.label}</T>
          </Row>
          {/* 좁거나 글자가 크면 값 줄이 이름 아래로 내려가요(넘침 없이). */}
          <Row gap="chips" style={{flex: '1 1 168px', minWidth: 0, flexWrap: 'wrap', rowGap: SP.text}}>
            {r.items.map((i) => <Value key={i.v} item={i} />)}
          </Row>
        </Row>
      ))}
    </Col>
  );
}

function Legend({waiting}: {waiting?: boolean}) {
  return (
    <Row gap="block" style={{flexWrap: 'wrap', rowGap: SP.chips}}>
      {WHO.map((w) => {
        const isWaiting = waiting && w === 'seoyeon';
        return (
          <Row key={w} gap="text">
            <span style={{position: 'relative', display: 'inline-flex'}}>
              <Avatar who={w} letter={LETTER[w]} isWaiting={isWaiting} />
              {/* 보냄은 초록 체크(정한 것 14). 공통 Avatar의 isDone은 아직 파랑이라 여기서만 따로 그려요. */}
              {!isWaiting && (
                <span style={{position: 'absolute', right: -3, bottom: -3, width: 14, height: 14, borderRadius: 14, backgroundColor: 'var(--pa-color-positive)', border: '2px solid var(--color-background-surface, #fff)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <AppIcon name="check" size="xs" tone="onAccent" isFilled label="조건 보냄" />
                </span>
              )}
            </span>
            <T role="caption" weight="bold" tone={isWaiting ? 'secondary' : 'primary'} style={{whiteSpace: 'nowrap'}}>{w === 'me' ? '나' : NAME[w]}</T>
          </Row>
        );
      })}
    </Row>
  );
}

function CardB({waiting, long}: {waiting?: boolean; long?: boolean}) {
  return (
    <MockCard>
      <Col gap="block">
        <Col gap="component">
          <Legend waiting={waiting} />
          <Row gap="chips" align="flex-start">
            {!waiting && <AppIcon name="warning" size="sm" tone="caution" style={{marginTop: 3}} />}
            <Col gap="tight" style={{flex: 1}}>
              <T role="label" weight="bold" tone={waiting ? 'primary' : 'caution'} as="p">{waiting ? '두 분 조건으로 먼저 볼 수 있어요' : '먹고 싶은 것만 서로 달라요'}</T>
              <T role="body" tone="secondary" isMultiline as="p">{waiting ? '서연 님 조건이 오면 이 표에 더해져요' : '세 분 조건으로 만날 지역부터 골라 드릴게요'}</T>
            </Col>
          </Row>
        </Col>
        <Hairline />
        <Matrix data={rows(!waiting, long)} />
        <Row gap="chips" align="flex-start"><span style={{marginTop: 3, display: 'inline-flex'}}><Lock /></span><T role="body" tone="secondary" isMultiline as="p">비공개 조건 {waiting ? 2 : 3}개는 내용 없이 추천에만 써요.</T></Row>
        {waiting ? <Pair left={<Btn label="기다리기" kind="secondary" />} right={<Btn label="먼저 추천받기" />} /> : <Btn label="추천받기" />}
      </Col>
    </MockCard>
  );
}

function Failed() {
  return (
    <MockCard>
      <Col gap="block">
        <StatusBand hasRule={false} icon="error" result="모인 조건을 불러오지 못했어요" guide="보낸 조건은 그대로예요. 다시 불러오면 이어서 볼 수 있어요." />
        <Btn label="다시 불러오기" kind="secondary" icon="refresh" />
      </Col>
    </MockCard>
  );
}

/* ---------- B 추천 이유 시트 ---------- */

/** 누구 기준으로 볼지(두 칸, 높이 40 + 누르는 영역 44, 글자 caption 13/18). */
function Segmented({mine}: {mine?: boolean}) {
  return (
    <div role="radiogroup" aria-label="누구 조건으로 볼지" style={{display: 'flex', padding: 2, borderRadius: 'var(--pa-radius-full)', backgroundColor: 'var(--color-background-muted)'}}>
      {['세 분 모두', '내 조건만'].map((l) => {
        const on = (l === '내 조건만') === Boolean(mine);
        return (
          <span key={l} role="radio" aria-checked={on} className="mk-hit-self" style={{flex: 1, height: 40, borderRadius: 'var(--pa-radius-full)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--pa-text-caption-size)', lineHeight: 'var(--pa-text-caption-leading)', fontWeight: 700, color: on ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', backgroundColor: on ? 'var(--color-background-surface, #fff)' : undefined, boxShadow: on ? 'var(--pa-shadow-1)' : undefined}}>
            {l}
          </span>
        );
      })}
    </div>
  );
}

const sheetFooter = (
  <Col gap="chips">
    <T role="caption" tone="secondary" as="p" style={{textAlign: 'center'}}>빼도 대화에서 바로 되돌릴 수 있어요</T>
    <Pair left={<Btn label="이 후보 빼기" kind="secondary" size="lg" />} right={<Btn label="확인했어요" size="lg" />} />
  </Col>
);

function ReasonSheetB({mine}: {mine?: boolean}) {
  const total = yu.ok + yu.check + yu.no;
  return (
    <SheetFrame title={`${yu.short} · 조건 비교`} height="68%" footer={sheetFooter}>
      <Col gap="block">
        <Segmented mine={mine} />
        {mine ? (
          <Col gap="component">
            <ConditionCount ok={3} total={3} />
            <Col gap="chips">
              <InfoRow icon="won" label="예산" value="1인 2만~3만 원" />
              <InfoRow icon="restaurant" label="먹고 싶은 것" value="한식·고기" />
              <InfoRow icon="close" label="빼고 싶은 것" value={<span style={{display: 'inline-flex', alignItems: 'center', gap: SP.text}}>시끄러운 곳<Lock /></span>} />
            </Col>
          </Col>
        ) : (
          <>
            <Col gap="component">
              <ConditionCount ok={yu.ok} total={total} notes={yu.diffs.length} />
              {yu.diffs.map((d) => <IconLine key={d} icon="info" tone="primary">{d}</IconLine>)}
            </Col>
            <Hairline />
            <TextBtn label={`충족한 조건 ${yu.ok}개 보기`} icon="chevronDown" center={false} tone="secondary" />
          </>
        )}
      </Col>
    </SheetFrame>
  );
}

/** 후보를 뺀 뒤 되돌리기(떠 있는 알약이라 유리, 흰 유리 + 검정 글 + 파랑 되돌리기로 대비 확보). */
function UndoBar() {
  return (
    <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 'calc(var(--pa-space-gutter) + 24px + 48px + var(--pa-space-component))', zIndex: 6}}>
      <LiquidGlass tone="strong" shape="pill" elevation="floating" isRow vAlign="center" gap={2} paddingInline={4} height={48}>
        <AppIcon name="checkCircle" size="sm" tone="positive" />
        <T role="body" weight="bold" style={{flex: 1}}>{yu.short}{josa(yu.short, '을', '를')} 후보에서 뺐어요</T>
        <button type="button" style={{minHeight: 'var(--pa-touch-target)', background: 'none', border: 0, padding: 0, color: 'var(--color-text-accent)', fontSize: 'var(--pa-text-body-size)', lineHeight: 'var(--pa-text-body-leading)', fontWeight: 700}}>되돌리기</button>
      </LiquidGlass>
    </div>
  );
}

/* ======================================================================
 * C 에이전트가 정리: 결론 한 줄 → 항목 → 그래서 → 한계. 사람별 값은 시트로
 * ==================================================================== */

function SummaryC() {
  const line = (label: string, text: ReactNode) => (
    <Row gap="component" align="flex-start">
      <T role="body" tone="secondary" style={{width: 84, flexShrink: 0}}>{label}</T>
      <T role="body" isMultiline style={{flex: 1}}>{text}</T>
    </Row>
  );
  return (
    <Turn>
      <T role="article" weight="bold" as="p">세 분 조건이 모였어요. 먹고 싶은 것만 서로 달라요.</T>
      <Col gap="chips" style={{padding: SP.gutter, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
        {line('출발지', '잠실역 · 안양역 · 수유역')}
        {line('예산', '1인 2만~3만 원(재원 님만 정함)')}
        {line('먹고 싶은 것', '한식·고기, 국물, 회·해산물')}
        {line('부딪히는 것', '민지 님은 날것을 빼고, 서연 님은 회를 원해요')}
      </Col>
      <AgentSays><B>그래서 국물 있는 한식과 익힌 해산물 위주로 찾을게요.</B> 다르게 찾고 싶으면 말씀해 주세요.</AgentSays>
      <Row gap="text"><Lock /><T role="caption" tone="secondary">비공개 조건 3개도 함께 봤어요. 내용은 보이지 않아요.</T></Row>
      <Pair left={<Btn label="사람별로 보기" kind="secondary" />} right={<Btn label="이대로 찾기" />} />
    </Turn>
  );
}
const B = ({children}: {children: ReactNode}) => <strong style={{fontWeight: 700}}>{children}</strong>;

function PeopleSheetC() {
  const data: {who: Who; lines: [string, string][]; hidden: number}[] = [
    {who: 'me', lines: [['출발지', '잠실역 · 대중교통'], ['예산', '1인 2만~3만 원'], ['먹고 싶은 것', '한식·고기']], hidden: 1},
    {who: 'minji', lines: [['출발지', '안양역 · 자동차'], ['먹고 싶은 것', '국물'], ['빼고 싶은 것', '날것']], hidden: 1},
    {who: 'seoyeon', lines: [['출발지', '수유역 · 대중교통'], ['먹고 싶은 것', '회·해산물']], hidden: 1},
  ];
  return (
    <SheetFrame title="사람별 조건" height="78%" closeLabel="완료">
      <Col gap="block">
        {data.map((p, i) => (
          <Col key={p.who} gap="component">
            {i > 0 && <Hairline />}
            <Row gap="chips"><Avatar who={p.who} letter={LETTER[p.who]} /><T role="label" weight="bold">{p.who === 'me' ? '나' : `${NAME[p.who]} 님`}</T></Row>
            {p.lines.map(([l, v]) => (
              <Row key={l} gap="component"><T role="body" tone="secondary" style={{width: 84, flexShrink: 0}}>{l}</T><T role="body" weight="bold">{v}</T></Row>
            ))}
            <Row gap="text"><Lock /><T role="caption" tone="secondary">{p.who === 'me' ? '나만 보기' : '비공개'} {p.hidden}개</T></Row>
          </Col>
        ))}
      </Col>
    </SheetFrame>
  );
}

/* ---------- 묶음 ---------- */

const say2 = <AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 고르고 있어요.</AgentSays>;
const say3 = <AgentSays>세 분의 조건이 모두 모였어요.</AgentSays>;

export const group: Group = {
  id: 'g6',
  title: '모인 조건 카드·추천 이유 시트',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '사람별 줄을 조건별 표로 바꿔 누가 무엇을 골랐는지 작은 얼굴로 한눈에 보여요(같은 값은 한 번만). 추천 이유 시트는 다른 점을 먼저, 맞는 점은 접어 두어 판단이 빨라요. 숫자와 값을 그대로 보여 주니 에이전트 해석(C)보다 틀릴 일이 적어요.',
  now: ['g6-aggregate'],
  nowNote: '추천 이유 시트(ReasonsSheet)는 지금 사진이 없어요. 제목 "<가게> · 조건 비교", 회색 상자에 Tossface 그림 + 조건 + 이름, 아래 "확인했어요"(lg)와 글 버튼 "이 후보 빼기"예요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 사람별 줄(얼굴 28 + 이름 + 보냄/고르는 중 이름표 + 값 한 줄 + 비공개 개수), 버튼은 회색 "기다리기" + 파랑 "먼저 추천받기" 반씩',
      refs: 'R28 R30 버드 10',
      risk: '거의 없음. 겹치는 조건(대중교통 등)이 사람마다 되풀이돼요',
      render: () => <Chat placeholder={PH}><Turn>{say2}<CardA waiting /></Turn></Chat>,
      states: [{label: '추천 이유 시트(지금 회색 상자, Tossface 그림)', render: () => <Chat placeholder={PH} overlay={<ReasonSheetA />}><Turn>{say3}<CardA /></Turn></Chat>}],
    },
    {
      key: 'B',
      idea: '얼굴 줄(범례) + 결과·가이드 띠 → 조건별 표(값 앞에 고른 사람 얼굴 20, 같은 값은 한 번) → 비공개 개수 한 줄 → 버튼 두 개',
      refs: 'R28 R22 H01 H02 W02 버드 10',
      risk: '얼굴 글자(재·민·서)를 범례와 맞춰 읽어야 해요. 다섯 사람 넘으면 얼굴이 겹쳐요',
      render: () => <Chat placeholder={PH}><Turn>{say2}<CardB waiting /></Turn></Chat>,
      states: [
        {label: '세 분 모두 모임', render: () => <Chat placeholder={PH}><Turn>{say3}<CardB /></Turn></Chat>},
        {label: '조건 비교 시트(세 분 모두)', render: () => <Chat placeholder={PH} overlay={<ReasonSheetB />}><Turn><CardB /></Turn></Chat>},
        {label: '조건 비교 시트(내 조건만)', render: () => <Chat placeholder={PH} overlay={<ReasonSheetB mine />}><Turn><CardB /></Turn></Chat>},
        {label: '후보를 뺀 뒤 되돌리기', render: () => <Chat placeholder={PH} overlay={<UndoBar />}><Turn>{say3}<CardB /></Turn><Turn><AgentSays>{yu.short}{josa(yu.short, '을', '를')} 빼고 남은 후보로 다시 볼게요.</AgentSays></Turn><div style={{height: 60}} /></Chat>},
        {label: '불러오지 못함', render: () => <Chat placeholder={PH}><Turn><Failed /></Turn></Chat>},
        {label: '조건이 길 때', render: () => <Chat placeholder={PH}><Turn><CardB long /></Turn></Chat>},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: SP.gutter}}><CardB /></div></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '카드 대신 에이전트가 한 번에 정리: 굵은 결론 한 줄 → 회색 항목 상자 → "그래서 …로 찾을게요" → 비공개 한계 한 줄 → "사람별로 보기"(시트)·"이대로 찾기"',
      refs: 'R08 H08 버드 33',
      risk: '에이전트의 해석(익힌 해산물로 대신 등)이 틀리면 믿음이 깨져요. 서버 프롬프트와 정리 규칙을 새로 만들어야 해요',
      render: () => <Chat placeholder={PH}><SummaryC /></Chat>,
      states: [{label: '사람별로 보기(시트)', render: () => <Chat placeholder={PH} overlay={<PeopleSheetC />}><SummaryC /></Chat>}],
    },
  ],
  details: [
    '구조(지금 → B): 사람별 줄(얼굴 + 이름 + 값을 " · "로 이은 한 줄) → 조건별 표(왼쪽 아이콘 16 + 이름 caption 13 칸 100, 오른쪽 값 label 16 굵게, 값마다 고른 사람 얼굴 20). 같은 값은 얼굴 두 개를 겹쳐(흰 테두리 2) 한 번만 보여요. 좁거나 글자가 크면 값이 이름 아래 줄로 내려가요',
    '맨 위: 제목 "모인 조건" + "3명 중 2명이 조건을 보냈어요" → 얼굴 28 세 개 범례(보냄은 초록 체크, 고르는 중은 점선 원) + 결과 줄 + 가이드 줄. 서로 다른 점이 있으면 결과 줄 앞에 주황 느낌표 16 + 주황 굵은 글 "먹고 싶은 것만 서로 달라요", 표의 그 줄 이름도 주황 느낌표 16 + 주황 굵게(정한 것 14, 파랑은 고름·누르는 것에만). 기다리는 중의 파란 점은 뺐어요',
    '결과 줄: 그린이 말("세 분의 조건이 모두 모였어요.", 앱 글)을 카드가 되풀이하던 것 → 카드는 새 정보 "먹고 싶은 것만 서로 달라요" / "세 분 조건으로 만날 지역부터 골라 드릴게요". 기다리는 중은 "두 분 조건으로 먼저 볼 수 있어요" / "서연 님 조건이 오면 이 표에 더해져요"',
    '상태 칩 "완료/대기" → 얼굴 아래 체크와 점선으로 대신',
    '비공개: 사람 줄마다 "비공개 1개" → 표 아래 안내 줄 하나(자물쇠 16 선 모양 + body "비공개 조건 3개는 내용 없이 추천에만 써요.")',
    '버튼: secondary "기다리기" + primary "먼저 추천받기"(지금과 같은 말) → 같은 너비 두 칸(간격 8). 모두 모이면 "추천받기" 하나',
    '조건 비교 시트(제목은 앱 그대로 "유성옥 · 조건 비교"): 회색 상자 한 덩어리 → 누구 기준 두 칸 → 공통 ConditionCount(초록 "조건 7/9" · 주황 느낌표 "미리 알아둘 점 2개", G9 최종 카드와 같은 표기·색) → 알아둘 점 줄 두 개 → 충족한 조건 7개는 접어 둠',
    '미리 알아둘 점 줄: Tossface 그림 + 조건 + 이름 / 1차 시안의 회색 타일·점·"안 맞아요/확인 필요" → G9와 같은 안내 줄(정보 아이콘 16 + body "서연 님은 회·해산물을 원했어요. 이곳은 돼지국밥집이에요.", "서연 님 비공개 조건 1개는 확인이 필요해요."). 맞아요·확인 필요·안 맞아요 점 세 개는 없앴어요',
    '누구 기준 두 칸: 높이 32·글자 13/17.6 → 칸 높이 40 + 누르는 영역 44, 글자 caption 13/18, "세 분 모두 | 내 조건만"',
    '내 조건만: "맞지 않는 조건이 없어요" → ConditionCount "조건 3/3"(모두 충족, 초록 체크) + 값 줄 세 개(InfoRow, 나만 보기 값 뒤 자물쇠)',
    '시트 아래 버튼: "확인했어요"(lg) + 글 버튼 "이 후보 빼기" → 같은 너비 두 칸 lg(회색 "이 후보 빼기" + 파랑 "확인했어요") + 위에 caption "빼도 대화에서 바로 되돌릴 수 있어요"',
    '후보를 뺀 뒤: 안내 없음 → 흰 유리 알약(높이 48, 입력창 위 12) + 체크 16 "유성옥을 후보에서 뺐어요" + "되돌리기"(누르는 영역 44)',
    '불러오지 못함: 안내 없음 → "모인 조건을 불러오지 못했어요 / 보낸 조건은 그대로예요. 다시 불러오면 이어서 볼 수 있어요." + "다시 불러오기"',
    '시트 바탕: 반쯤 열린 유리 → 흰 불투명(정한 것 10)',
    '간격(정한 것 13): 카드 안 여백 16, 묶음 20, 표 줄 사이 12, 값 사이 8, 값이 두 줄로 내려가면 6',
    '200% 글자(새로): 표 값이 이름 아래로 내려가 넘침이 없어요(320·375·402·430 점검 지적 0)',
    '움직임(정한 것 15, motion.tsx 값만): 카드는 에이전트 말과 같이 아래에서 10px 올라오며 나타나요. 서연 님 조건이 오면 범례 얼굴이 점선 원에서 채운 원으로 150ms, 초록 체크는 CheckPop(positive), 표에 새 값이 200ms로 겹쳐 나타나고 결과 줄 글은 Swap(위로 200)',
    '움직임: "먼저 추천받기"·"기다리기"·"추천받기" → Press button 0.97. 후보 카드의 "조건 비교"를 누르면 MotionSheet(300 expressive 등장, 200 exit 닫힘, 끌어서 닫기)',
    '움직임: 시트의 "세 분 모두 / 내 조건만"은 흰 칸이 150ms로 옮겨 가고, ConditionCount 숫자와 아래 줄은 Swap(200)으로 바뀌어요. "충족한 조건 7개 보기" → Expand(250) + Chevron(180도 200)',
    '움직임: "이 후보 빼기" → 시트가 200 exit로 닫히고 후보 카드가 200으로 사라진 뒤, 되돌리기 알림이 MotionToast(입력창 위 12px, 250 등장, 5초 뒤 200으로 사라짐)',
  ],
  remaining: [
    '조건 비교 시트의 "미리 알아둘 점"은 Tossface 그림 대신 SEED 정보 아이콘으로 G9와 맞췄어요. 앱 ConditionWarnings는 팀이 정한 Tossface 그림을 쓰고 있어 둘 중 하나로 정해야 해요(A에 Tossface 그대로를 남김)',
    '"이 후보 빼기"는 지금 누르면 바로 서버에 보내요(excludePlace). 되돌리기 알약과 시트 위 안내 한 줄은 되돌리는 처리가 생겨야 쓸 수 있어요',
    '"충족한 조건 7개 보기"를 펼친 모습은 그리지 않았어요. 펼치면 InfoRow 일곱 줄(조건 이름 · 누구 · 값)로 두려고 해요',
    '얼굴 글자(재·민·서)는 이름 첫 글자라 같은 글자로 시작하는 사람이 있으면 헷갈려요. 범례로 이름을 함께 보여요',
    '이 흐름에서 재원 님은 예산·먹고 싶은 것을 친구에게 켜 두었다고 봤어요(G3 "보낸 뒤"와 같음). 모두 꺼 두면 표에 재원 님 값은 출발지·이동 수단만 남아요',
    '공통 안내 줄(IconLine)과 값 줄(InfoRow)의 아이콘이 16·채움이에요. 정한 것 13(body 옆 20, 선 모양 기본)에 맞추려면 공통 부품을 바꿔야 해요(통합 담당에게 요청)',
    '카드 결과 줄 "먹고 싶은 것만 서로 달라요"는 모인 값을 비교해 만들어야 해요(지금 앱에 없음). 다른 게 없으면 "세 분 조건이 잘 맞아요", 여럿이면 "출발지와 먹고 싶은 것이 서로 달라요"처럼 써요',
    'C의 "그래서 …로 찾을게요" 문장은 지금 서버가 만들지 않아요',
    '범례의 보냄 체크는 이 파일에서 초록으로 따로 그렸어요. 공통 Avatar의 isDone이 아직 파랑(--color-accent)이라, 공통을 초록으로 바꾸면 여기 따로 그린 것을 지워요(통합 담당에게 요청)',
    '시트 제목은 앱 글 "유성옥 · 조건 비교" 그대로 정했어요(12월 16일, 재원 님 "모두 추천대로")',
  ],
};
