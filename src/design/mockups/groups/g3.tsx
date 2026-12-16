/**
 * G3 조건 카드(src/cards/ConditionChat.tsx). 명세 §4 G3.
 * 값은 실제 흐름의 재원 님 조건입니다: 출발지는 기록에 없어 직접 고르고(잠실역), 이동 수단·예산·먹고 싶은 것·빼고 싶은 것은
 * 연결한 기록(src/shared/people.ts CONDITION_SOURCES)으로 채웁니다. 빼고 싶은 것(시끄러운 곳)은 나만 보기.
 * 2026-12-16 2차: 세 안을 구조부터 다르게 다시 그렸습니다. A 지금 틀 다듬기, B 친구에게 보이는 것 기준으로 묶기, C 확인형 입력 폼(보내면 기록 줄로 접힘).
 */
import type {ReactNode} from 'react';
import blogIcon from '../../../assets/services/blog.svg';
import cafeIcon from '../../../assets/services/cafe.webp';
import payIcon from '../../../assets/services/pay.svg';
import reservationIcon from '../../../assets/services/reservation.webp';
import {AppIcon, type AppIconName} from '../../index';
import {AgentProgressLine, AgentSays, Btn, Chip, Col, Hairline, InfoRow, MockCard, MySays, Row, SheetFrame, SP, StatusBand, T, Tag, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, LargeText, Turn} from './_polish';

const PH = '출발지나 원하는 조건을 말해 주세요';

/* ---------- 데이터 ---------- */

type Key = 'start' | 'transport' | 'budget' | 'foods' | 'avoid';
type Cond = {
  key: Key;
  icon: AppIconName;
  label: string;
  value: string;
  /** 연결한 기록의 서비스 로고(없으면 직접 고른 값). */
  logos: string[];
  /** 출처 한 줄(시트·폼에서 씀). */
  from?: string;
  isPrivate?: boolean;
  options: string[];
};

const C: Record<Key, Cond> = {
  start: {key: 'start', icon: 'pin', label: '출발지', value: '잠실역', logos: [], options: ['잠실역', '홍대입구역', '신림역', '왕십리역', '노원역', '판교역']},
  transport: {key: 'transport', icon: 'subway', label: '이동 수단', value: '대중교통', logos: [payIcon], from: '네이버페이 교통 결제', options: ['대중교통', '자동차']},
  budget: {key: 'budget', icon: 'won', label: '예산', value: '1인 2만~3만 원', logos: [reservationIcon, payIcon], from: '예약 3번 · 네이버페이 결제', isPrivate: true, options: ['1인 1만~2만 원', '1인 2만~3만 원', '1인 3만~5만 원', '상관없어요']},
  foods: {key: 'foods', icon: 'restaurant', label: '먹고 싶은 것', value: '한식·고기', logos: [blogIcon], from: '블로그 글 4개', isPrivate: true, options: ['회', '해산물', '국물', '고기', '한식', '중식', '일식', '양식', '면', '술자리']},
  avoid: {key: 'avoid', icon: 'close', label: '빼고 싶은 것', value: '시끄러운 곳', logos: [cafeIcon], from: '카페 글 1개', isPrivate: true, options: ['날것', '매운 음식', '해산물', '고기', '주차 불가', '시끄러운 곳']},
};
const ORDER: Key[] = ['start', 'transport', 'budget', 'foods', 'avoid'];

/* ---------- 이 묶음 안 작은 부품 ---------- */

/** 서비스 로고 16(겹쳐 놓기, 최대 2개). */
function Logos({srcs}: {srcs: string[]}) {
  if (!srcs.length) return null;
  return (
    <span aria-hidden style={{display: 'inline-flex', flexShrink: 0}}>
      {srcs.slice(0, 2).map((s, i) => (
        <img key={s} src={s} alt="" width={16} height={16} style={{borderRadius: 4, marginLeft: i ? -4 : 0, boxShadow: i ? '0 0 0 1.5px #fff' : undefined, backgroundColor: '#fff'}} />
      ))}
    </span>
  );
}

/** 자물쇠 16 선 모양(icons.ts lock = SEED IconLock). */
const Lock = ({label}: {label?: string}) => <AppIcon name="lock" size="sm" tone="secondary" isFilled={false} label={label} />;

/** iOS 모양 켜고 끄기(51×31, 누르는 영역 44). */
function Switch({isOn, label}: {isOn: boolean; label: string}) {
  return (
    <span role="switch" aria-checked={isOn} aria-label={label} className="mk-hit-self" style={{display: 'inline-block', width: 51, height: 31, borderRadius: 'var(--pa-radius-full)', flexShrink: 0, backgroundColor: isOn ? 'var(--color-accent)' : 'var(--color-background-muted)', boxShadow: isOn ? undefined : 'inset 0 0 0 1px var(--color-border)'}}>
      <span style={{position: 'absolute', top: 2, left: isOn ? 22 : 2, width: 27, height: 27, borderRadius: 27, backgroundColor: '#fff', boxShadow: 'var(--pa-shadow-1)'}} />
    </span>
  );
}

const intro = (
  <Turn>
    <MySays>토요일 저녁 7시에 민지, 서연이랑 밥 먹을 곳 찾아 줘</MySays>
  </Turn>
);
const agent = <AgentSays>토요일 저녁 7시, 세 분이 만날 식당을 찾아볼게요.</AgentSays>;
const after = <Turn><AgentSays>민지·서연 님 조건이 오면 만날 지역부터 골라 드릴게요.</AgentSays></Turn>;

/* ======================================================================
 * A 지금 틀 다듬기: '내 약속 조건' 카드 + 다섯 줄 + 줄 안에서 펼쳐 고르기
 * ==================================================================== */

function LineA({c, isOpen, isMissing}: {c: Cond; isOpen?: boolean; isMissing?: boolean}) {
  return (
    <Col>
      <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)'}}>
        <AppIcon name={c.icon} size="sm" tone="secondary" />
        <T role="body" tone="secondary" style={{flexShrink: 0}}>{c.label}</T>
        <span style={{flex: 1}} />
        {!isMissing && <Logos srcs={c.logos} />}
        <T role="body" weight="bold" tone={isMissing ? 'accent' : 'primary'} style={{textAlign: 'right'}}>{isMissing ? '골라 주세요' : c.value}</T>
        {c.isPrivate && !isMissing && <Lock label="나만 보기" />}
        <AppIcon name="chevronDown" size="sm" tone="secondary" style={{transform: isOpen ? 'rotate(180deg)' : undefined}} />
      </Row>
      {isOpen && (
        <Col gap="component" style={{paddingInlineStart: 24, paddingBottom: SP.component}}>
          <Row gap="chips" style={{flexWrap: 'wrap'}}>{c.options.map((o) => <Chip key={o} label={o} isSelected={o === c.value} />)}</Row>
          {c.from && <Row gap="text"><Logos srcs={c.logos} /><T role="caption" tone="secondary">{c.from}에서 가져왔어요</T></Row>}
        </Col>
      )}
    </Col>
  );
}

function CardA({missing}: {missing?: boolean}) {
  return (
    <MockCard>
      <Col gap="component">
        <Col gap="tight">
          <Row gap="chips" style={{justifyContent: 'space-between'}}>
            <T role="label" weight="bold" as="h3">내 약속 조건</T>
            {missing ? <Tag label="1개 남음" tone="accent" /> : <Tag label="다 채웠어요" tone="positive" />}
          </Row>
          <T role="caption" tone="secondary" as="p">네이버 기록으로 채웠어요. 누르면 바꿀 수 있어요.</T>
        </Col>
        <Hairline />
        <Col>{ORDER.map((k) => <LineA key={k} c={C[k]} isMissing={missing && k === 'start'} isOpen={!missing && k === 'budget'} />)}</Col>
        <Row gap="text">
          <Lock />
          <T role="caption" tone="secondary">자물쇠 표시는 추천에만 쓰고 친구에게 보이지 않아요</T>
        </Row>
        <Btn label={missing ? '출발지 고르기' : '조건 보내기'} />
      </Col>
    </MockCard>
  );
}

/* ======================================================================
 * B 구조 바꾸기: 물어볼 것 → 친구에게 보여요 → 나만 알아요 → 보내기
 * ==================================================================== */

function LineB({c, isEdited}: {c: Cond; isEdited?: boolean}) {
  return (
    <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)'}}>
      <AppIcon name={c.icon} size="sm" tone="secondary" />
      <T role="body" tone="secondary" style={{flexShrink: 0}}>{c.label}</T>
      <span style={{flex: 1}} />
      {isEdited ? <Tag label="방금 바꿈" tone="accent" /> : <Logos srcs={c.logos} />}
      <T role="body" weight="bold" isMultiline style={{textAlign: 'right'}}>{c.value}</T>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </Row>
  );
}

function Question({q, options, picked, dashed}: {q: string; options: string[]; picked?: string; dashed?: string}) {
  return (
    <Col gap="chips">
      <T role="label" weight="bold" as="p">{q}</T>
      <Row gap="chips" style={{flexWrap: 'wrap'}}>
        {options.map((o) => <Chip key={o} label={o} isSelected={o === picked} />)}
        {dashed && <Chip label={dashed} isDashed />}
      </Row>
    </Col>
  );
}

function SectionHead({icon, children}: {icon: ReactNode; children: ReactNode}) {
  return (
    <Row gap="text">
      {icon}
      <T role="caption" weight="bold" tone="secondary">{children}</T>
    </Row>
  );
}

type BState = 'ask' | 'ready' | 'manual' | 'edited';

function CardB({state, conds = C}: {state: BState; conds?: Record<Key, Cond>}) {
  const asks: Key[] = state === 'ask' ? ['start'] : state === 'manual' ? ['start', 'transport', 'budget'] : [];
  // 처음 값: 출발지·이동 수단만 보이고 나머지는 꺼 둡니다(12월 16일 결정).
  const pub = (['start', 'transport'] as Key[]).filter((k) => !asks.includes(k));
  const priv = (['budget', 'foods', 'avoid'] as Key[]).filter((k) => !asks.includes(k) && !(state === 'manual' && k !== 'budget'));
  const canSend = asks.length === 0;
  const result = state === 'manual' ? '조건 세 가지를 알려 주세요' : asks.length ? '네이버 기록으로 4개를 채웠어요' : '조건 5개를 모두 채웠어요';
  const guide = state === 'manual' ? '먹고 싶은 것과 빼고 싶은 것은 건너뛰어도 돼요' : asks.length ? '출발지만 고르면 보낼 수 있어요' : '친구에게 보일 내용을 확인하고 보내 주세요';
  return (
    <MockCard>
      <Col gap="block">
        <StatusBand hasRule={false} result={result} guide={guide} isUrgent={!canSend} />
        {asks.length > 0 && (
          <Col gap="block">
            {asks.includes('start') && <Question q="어디서 출발해요?" options={C.start.options.slice(0, 4)} dashed="다른 역" />}
            {asks.includes('transport') && <Question q="무엇을 타고 와요?" options={C.transport.options} />}
            {asks.includes('budget') && <Question q="1인 예산은 얼마까지 괜찮아요?" options={C.budget.options} />}
          </Col>
        )}
        {pub.length > 0 && (
          <Col gap="tight">
            {asks.length > 0 && <Hairline style={{marginBottom: SP.component}} />}
            <SectionHead icon={<AppIcon name="people" size="sm" tone="secondary" />}>민지·서연 님에게 보여요</SectionHead>
            {pub.map((k) => <LineB key={k} c={conds[k]} isEdited={state === 'edited' && k === 'budget'} />)}
          </Col>
        )}
        {priv.length > 0 && (
          <Col gap="tight">
            <SectionHead icon={<Lock />}>나만 알아요 · 추천에만 써요</SectionHead>
            {priv.map((k) => <LineB key={k} c={conds[k]} isEdited={state === 'edited' && k === 'budget'} />)}
          </Col>
        )}
        {state === 'manual' && <TextBtn label="먹고 싶은 것·빼고 싶은 것 더하기" icon="plus" center={false} />}
        <Col gap="chips">
          <T role="caption" tone="secondary" as="p" style={{textAlign: 'center'}}>
            {canSend ? '보낸 뒤에도 이 대화에서 바꿀 수 있어요' : '결제·예약 내역과 글 내용은 보내지 않아요'}
          </T>
          <Btn label="조건 보내기" isDisabled={!canSend} />
        </Col>
      </Col>
    </MockCard>
  );
}

/** B 줄을 누르면 여는 시트(예산). 출처는 회색 상자에, 공개 범위는 켜고 끄기로. */
function EditSheetB() {
  return (
    <SheetFrame title="예산" height="66%" footer={<Btn label="1인 3만~5만 원으로 바꾸기" size="lg" />}>
      <Col gap="block">
        <Col gap="chips">
          <T role="body" tone="secondary">1인 기준이에요</T>
          <Row gap="chips" style={{flexWrap: 'wrap'}}>{C.budget.options.map((o) => <Chip key={o} label={o} isSelected={o === '1인 3만~5만 원'} />)}</Row>
        </Col>
        <Col gap="text" style={{padding: SP.gutter, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
          <Row gap="chips"><Logos srcs={C.budget.logos} /><T role="body" weight="bold">예약 3번 · 네이버페이 결제</T></Row>
          <T role="body" tone="secondary" isMultiline as="p">최근 예약이 1인 2만~3만 원대 한식이었어요. 금액 범위만 쓰고 결제 내역은 보내지 않아요.</T>
        </Col>
        <Row gap="component" style={{minHeight: 'var(--pa-touch-target)'}}>
          <Col gap="tight" style={{flex: 1}}>
            <T role="label" weight="bold">친구에게 알려 주기</T>
            <T role="caption" tone="secondary" isMultiline as="p">꺼 두면 추천에만 써요. 켜면 민지·서연 님에게 금액 범위가 보여요</T>
          </Col>
          <Switch isOn={false} label="예산을 친구에게 알려 주기" />
        </Row>
      </Col>
    </SheetFrame>
  );
}

/** 기록을 확인하는 동안(값 자리만 회색). */
function Loading() {
  return (
    <MockCard>
      <Col gap="block">
        <AgentProgressLine text="네이버페이 기록을 확인하고 있어요" />
        <Col gap="tight">
          {ORDER.map((k) => (
            <Row key={k} gap="chips" style={{minHeight: 'var(--pa-touch-target)'}}>
              <AppIcon name={C[k].icon} size="sm" tone="secondary" />
              <T role="body" tone="secondary">{C[k].label}</T>
              <span style={{flex: 1}} />
              <span aria-hidden className="mk-shimmer" style={{width: k === 'start' ? 56 : 88, height: 14, borderRadius: 7, backgroundColor: 'var(--color-background-muted)'}} />
            </Row>
          ))}
        </Col>
        <Btn label="조건 보내기" isDisabled />
      </Col>
    </MockCard>
  );
}

/** 기록을 못 가져왔을 때: 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법. */
function Failed() {
  return (
    <MockCard>
      <Col gap="block">
        <StatusBand hasRule={false} icon="error" result="네이버 기록을 가져오지 못했어요" guide="조건은 비어 있는 그대로예요. 다시 불러오거나 아래에서 직접 골라 주세요." />
        <Btn label="기록 다시 불러오기" kind="secondary" icon="refresh" />
        <Hairline />
        <FieldC label="출발지">{['잠실역', '홍대입구역', '신림역'].map((o) => <Chip key={o} label={o} />)}<Chip label="다른 역" isDashed /></FieldC>
        <FieldC label="이동 수단">{C.transport.options.map((o) => <Chip key={o} label={o} />)}</FieldC>
        <FieldC label="1인 예산">{C.budget.options.map((o) => <Chip key={o} label={o.replace('1인 ', '')} />)}</FieldC>
        <Btn label="조건 보내기" isDisabled />
      </Col>
    </MockCard>
  );
}

const LONG: Record<Key, Cond> = {...C, start: {...C.start, value: '서울대입구역'}, foods: {...C.foods, value: '한식·고기·국물·면 외 2개'}};

/* ======================================================================
 * C 확인형 입력 폼: 질문 + 라벨 + '맞아요' 칩 → 보내면 회색 기록 줄로 접힘
 * ==================================================================== */

function FieldC({label, children, note}: {label: string; children: ReactNode; note?: ReactNode}) {
  return (
    <Col gap="chips">
      <T role="caption" weight="bold" tone="secondary">{label}</T>
      <Row gap="chips" style={{flexWrap: 'wrap'}}>{children}</Row>
      {note}
    </Col>
  );
}

function ShareRow({hidden}: {hidden: number}) {
  return (
    <div role="button" style={{display: 'flex', alignItems: 'center', gap: SP.chips, minHeight: 'var(--pa-touch-target)', paddingInline: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
      <AppIcon name="people" size="md" tone="secondary" isFilled={false} />
      <T role="body" style={{flex: 1}}>친구에게 알려 줄 것</T>
      <T role="body" tone="secondary">{hidden ? `${5 - hidden}개 · 나만 ${hidden}개` : '5개 모두'}</T>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </div>
  );
}

function FormC({picked, other, manual, sending, failed, otherStation, budget = '2만~3만 원'}: {picked?: boolean; other?: boolean; manual?: boolean; sending?: boolean; failed?: boolean; otherStation?: boolean; budget?: string}) {
  return (
    <MockCard>
      <Col gap="block">
        {failed && <StatusBand hasRule={false} icon="error" result="조건을 보내지 못했어요" guide="고른 값은 그대로예요. 다시 보내 주세요." />}
        <T role="article" isMultiline as="p">
          {manual ? '세 가지만 알려 주시면 보낼 수 있어요. 나머지는 건너뛰어도 괜찮아요.' : '기록에서 찾은 조건이 맞는지 골라 주세요. 출발지만 새로 알려 주시면 돼요.'}
        </T>
        <FieldC label="출발지">
          {['잠실역', '홍대입구역', '신림역'].map((o) => <Chip key={o} label={o} isSelected={picked && o === '잠실역'} />)}
          <Chip label="다른 역" isDashed={!otherStation} isSelected={otherStation} />
        </FieldC>
        {otherStation && (
          <div role="textbox" aria-label="출발할 역 이름" style={{display: 'flex', alignItems: 'center', gap: SP.chips, height: 48, paddingInline: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
            <AppIcon name="search" size="md" tone="secondary" isFilled={false} />
            <T role="body" tone="secondary">역 이름을 입력해 주세요</T>
          </div>
        )}
        {manual ? (
          <>
            <FieldC label="이동 수단">{C.transport.options.map((o) => <Chip key={o} label={o} />)}</FieldC>
            <FieldC label="1인 예산">{C.budget.options.map((o) => <Chip key={o} label={o.replace('1인 ', '')} />)}</FieldC>
          </>
        ) : (
          <>
            <FieldC label="이동 수단"><Chip label="대중교통이 맞아요" isSelected /><Chip label="자동차예요" /></FieldC>
            <FieldC
              label="1인 예산"
              note={other || budget !== '2만~3만 원' ? undefined : <Row gap="text"><Logos srcs={C.budget.logos} /><T role="caption" tone="secondary">예약 3번 · 네이버페이 결제에서 찾았어요</T></Row>}
            >
              <Chip label={`${budget}이 맞아요`} isSelected={!other} />
              <Chip label="다르게 할래요" isSelected={other} />
            </FieldC>
            {other && (
              <Row gap="chips" style={{flexWrap: 'wrap', paddingInlineStart: SP.component, borderInlineStart: '2px solid var(--color-border)'}}>
                {C.budget.options.filter((o) => o !== '1인 2만~3만 원').map((o) => <Chip key={o} label={o.replace('1인 ', '')} />)}
              </Row>
            )}
            <FieldC label="먹고 싶은 것"><Chip label="한식·고기가 맞아요" isSelected /><Chip label="다르게 할래요" /></FieldC>
            <FieldC label="빼고 싶은 것"><Chip label="시끄러운 곳이 맞아요" isSelected /><Chip label="없어요" /><Chip label="다르게 할래요" /></FieldC>
          </>
        )}
        {!manual && <ShareRow hidden={3} />}
        <Btn label={failed ? '다시 보내기' : '조건 보내기'} isDisabled={!picked || sending} />
      </Col>
    </MockCard>
  );
}

/** 나만 보기 값: 값 뒤에 자물쇠 16. */
const Private = ({children}: {children: ReactNode}) => <span style={{display: 'inline-flex', alignItems: 'center', gap: SP.text}}>{children}<Lock label="나만 보기" /></span>;

type SentRow = {label: string; value: ReactNode};
const SENT_ROWS: SentRow[] = [
  {label: '출발지', value: '잠실역'},
  {label: '이동 수단', value: '대중교통'},
  {label: '1인 예산', value: '2만~3만 원'},
  {label: '먹고 싶은 것', value: '한식·고기'},
  {label: '빼고 싶은 것', value: <Private>시끄러운 곳</Private>},
];

/** C 보낸 뒤: G4 '보낸 뒤 정보 줄'과 같은 모양(체크 16 + 굵은 한 줄 + 고치기, 아래 InfoRow). */
function SubmittedC({rows = SENT_ROWS, title = '조건을 보냈어요'}: {rows?: SentRow[]; title?: string}) {
  return (
    <MockCard>
      <Col gap="component">
        <Row gap="chips">
          <AppIcon name="checkCircle" size="md" tone="positive" isFilled />
          <T role="label" weight="bold" style={{flex: 1}}>{title}</T>
          <TextBtn label="고치기" tone="secondary" center={false} />
        </Row>
        <Col gap="chips">{rows.map((r) => <InfoRow key={r.label} label={r.label} value={r.value} />)}</Col>
      </Col>
    </MockCard>
  );
}

/** C '친구에게 알려 줄 것' 시트: 켜 두면 보내고, 끄면 추천에만 씁니다. 절대 보내지 않는 것을 맨 아래에. */
function ShareSheetC() {
  const rows: {k: Key; desc: string; on: boolean}[] = [
    {k: 'budget', desc: '켜도 금액 범위만 보내요', on: false},
    {k: 'foods', desc: '켜도 음식 종류만 보내요', on: false},
    {k: 'avoid', desc: '켜도 무엇을 뺄지만 보내요', on: false},
  ];
  return (
    <SheetFrame title="친구에게 알려 줄 것" height="72%" closeLabel="완료">
      <Col gap="block">
        <T role="body" tone="secondary" isMultiline as="p">처음엔 모두 꺼져 있어요. 켠 것만 민지·서연 님에게 보여요. 출발지와 이동 수단은 만날 곳을 정하는 데 필요해서 늘 보여요.</T>
        <Col>
          {rows.map((r, i) => (
            <Col key={r.k}>
              {i > 0 && <Hairline />}
              <Row gap="component" style={{minHeight: 64, paddingBlock: SP.component}}>
                <Col gap="tight" style={{flex: 1}}>
                  <T role="label" weight="bold">{C[r.k].label} · {C[r.k].value}</T>
                  <T role="caption" tone="secondary" isMultiline as="p">{r.desc}</T>
                </Col>
                <Switch isOn={r.on} label={`${C[r.k].label} 친구에게 알려 주기`} />
              </Row>
            </Col>
          ))}
        </Col>
        <T role="caption" tone="secondary" isMultiline as="p">결제·예약 내역, 블로그·카페 글, 정확한 위치는 누구에게도 보내지 않아요.</T>
      </Col>
    </SheetFrame>
  );
}

/* ---------- 묶음 ---------- */

export const group: Group = {
  id: 'g3',
  title: '조건 카드',
  pick: 'C',
  chosen: 'C',
  chosenNote: '추천대로(재원 님).',
  why: '기록으로 채운 값은 다시 고르게 하지 않고 "맞아요"만 누르게 해 탭이 줄어요. 보내면 회색 기록 줄로 접혀 대화가 짧아지고, 친구에게 무엇이 보이는지는 시트 한 곳에서 켜고 꺼요. 설문 패널·말로 바꾸기와 같은 "묻고 고르는" 모양이라 새로 배울 게 없어요.',
  now: ['g3-conditions'],
  nowNote:
    '지금 사진은 조건 앞의 설문 문턱이에요. 실제 조건 카드(src/cards/ConditionChat.tsx)는 제목 "내 약속 조건"과 "N개 남음", 회색 설명 세 문장(아이콘 출처·눌러서 수정·나만 보기), 다섯 줄(라벨 + 출처 아이콘 14 + 값 + 아래 화살표), 줄을 펼치면 칩과 "이 조건은 나만 보기" 버튼, 맨 아래 "공개 조건 보내기"예요. 보낸 뒤에도 카드가 같은 모양으로 남아요.',
  variants: [
    {
      key: 'A',
      idea: '지금 카드 그대로: 제목 옆 남은 개수 이름표, 설명은 한 줄, 다섯 줄 안에서 펼쳐 고르기, 나만 보기는 자물쇠 16',
      refs: 'R15 R17 K01',
      risk: '거의 없음. 맞는 값과 확인할 값이 같은 무게라 다섯 줄을 다 읽어야 해요',
      render: () => <Chat placeholder={PH}>{intro}<Turn>{agent}<CardA missing /></Turn></Chat>,
      states: [{label: '다 채움 + 예산 펼침', render: () => <Chat placeholder={PH}><Turn>{agent}<CardA /></Turn></Chat>}],
    },
    {
      key: 'B',
      idea: '결과·가이드 띠 → 물어볼 것(칩) → "민지·서연 님에게 보여요" 줄 → "나만 알아요" 줄 → 안내 한 줄 + 비활성 보내기. 줄을 누르면 시트에서 바꿔요',
      refs: 'R09 R10 R28 K01 W04 버드 27',
      risk: '줄을 누를 때마다 시트가 열려 바꾸는 데 한 번 더 눌러야 해요',
      render: () => <Chat placeholder={PH}>{intro}<Turn>{agent}<CardB state="ask" /></Turn></Chat>,
      states: [
        {label: '모두 채움', render: () => <Chat placeholder={PH}><Turn>{agent}<CardB state="ready" /></Turn></Chat>},
        {label: '줄을 눌러 바꾸기(시트)', render: () => <Chat placeholder={PH} overlay={<EditSheetB />}><Turn>{agent}<CardB state="ready" /></Turn></Chat>},
        {label: '연결 없이 직접 입력', render: () => <Chat placeholder={PH}><Turn>{agent}<CardB state="manual" /></Turn></Chat>},
        {label: '말로 바꾼 줄 표시', render: () => <Chat placeholder={PH}><Turn><CardB state="edited" conds={{...C, budget: {...C.budget, value: '1인 3만~5만 원'}}} /></Turn></Chat>},
      ],
    },
    {
      key: 'C',
      idea: '대화 속 입력 폼: 질문 한 줄 + 라벨 + 칩. 기록으로 채운 값은 "○○이 맞아요 / 다르게 할래요"로 확인만, 보내면 회색 기록 줄로 접혀요. 공개 범위는 "친구에게 알려 줄 것" 시트 한 곳',
      refs: 'R09 R37 W04 버드 27·29·30',
      risk: '칩 문구가 길어 320px에서 두 줄로 내려가요. 채팅 버튼 문구(chatButtons.ts)와 에이전트 안내를 함께 바꿔야 해요',
      render: () => <Chat placeholder={PH}><Turn><FormC /></Turn></Chat>,
      states: [
        {label: '출발지 고름 → 보내기 켜짐', render: () => <Chat placeholder={PH}><Turn><FormC picked /></Turn></Chat>},
        {label: '"다른 역"을 누름', render: () => <Chat placeholder={PH}><Turn><FormC otherStation /></Turn></Chat>},
        {label: '"다르게 할래요"를 누름', render: () => <Chat placeholder={PH}><Turn><FormC picked other /></Turn></Chat>},
        {
          label: '보내기 전에 말로 바꿈',
          render: () => (
            <Chat placeholder={PH}>
              <Turn><MySays>예산은 3만 원 넘어도 괜찮아</MySays></Turn>
              <Turn><AgentSays>조건 카드의 예산을 말씀하신 대로 바꿨어요. 맞는지 확인하고 조건 보내기를 눌러 주세요.</AgentSays><FormC picked budget="3만~5만 원" /></Turn>
            </Chat>
          ),
        },
        {label: '친구에게 알려 줄 것(시트)', render: () => <Chat placeholder={PH} overlay={<ShareSheetC />}><Turn><FormC picked /></Turn></Chat>},
        {label: '보낸 뒤(예산·먹고 싶은 것을 켠 경우)', render: () => <Chat placeholder={PH}>{intro}<Turn>{agent}<SubmittedC /></Turn>{after}</Chat>},
        {
          label: '말로 바꿈',
          render: () => (
            <Chat placeholder={PH}>
              <Turn><SubmittedC /></Turn>
              <Turn><MySays>예산은 3만 원 넘어도 괜찮아</MySays></Turn>
              <Turn><SubmittedC title="예산을 바꿨어요" rows={[{label: '1인 예산', value: '3만~5만 원'}]} /><AgentSays>예산을 1인 3만~5만 원으로 바꿨어요. 다른 조건은 그대로예요.</AgentSays></Turn>
            </Chat>
          ),
        },
        {
          label: '조건이 아닌 말',
          render: () => (
            <Chat placeholder={PH}>
              <Turn><SubmittedC /></Turn>
              <Turn><MySays>근데 서연이 요즘 다이어트 한다던데 괜찮을까</MySays></Turn>
              <Turn>
                <AgentSays>지금은 내 조건만 바꿀 수 있어요. 이렇게 말해 보세요.</AgentSays>
                <Row gap="chips" style={{flexWrap: 'wrap'}}><Chip label="가벼운 음식이 좋아" /><Chip label="1인 2만 원까지" /><Chip label="매운 음식은 빼 줘" /></Row>
              </Turn>
            </Chat>
          ),
        },
        {label: '기록 확인 중', render: () => <Chat placeholder={PH}>{intro}<Turn>{agent}<Loading /></Turn></Chat>},
        {label: '기록을 못 가져옴', render: () => <Chat placeholder={PH}><Turn>{agent}<Failed /></Turn></Chat>},
        {label: '연결 없이 직접 입력', render: () => <Chat placeholder={PH}><Turn>{agent}<FormC manual /></Turn></Chat>},
        {label: '값이 길 때', render: () => <Chat placeholder={PH}><Turn><SubmittedC rows={[{label: '출발지', value: LONG.start.value}, ...SENT_ROWS.slice(1, 3), {label: '먹고 싶은 것', value: '한식·고기·국물·면·중식·술자리'}, {label: '빼고 싶은 것', value: <Private>시끄러운 곳, 매운 음식, 주차 불가</Private>}]} /></Turn>{after}</Chat>},
        {label: '보내는 중', render: () => <Chat placeholder={PH}><Turn><FormC picked sending /><AgentProgressLine text="조건을 보내고 있어요" /></Turn></Chat>},
        {label: '보내지 못함', render: () => <Chat placeholder={PH}><Turn><FormC picked failed /></Turn></Chat>},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: SP.gutter}}><SubmittedC /></div></LargeText>},
      ],
    },
  ],
  details: [
    '구조(지금 → C): 고정 카드(제목·설명 3문장·5줄·펼침) → 대화 속 입력 폼(질문 한 줄 + 라벨 + 칩 + 보내기). 보내면 같은 자리가 G4 "보낸 뒤 정보 줄"과 같은 모양으로 접혀요',
    '기록으로 채운 값: 줄을 펼쳐 칩 2~10개 중 다시 고르기 → "대중교통이 맞아요 / 자동차예요", "2만~3만 원이 맞아요 / 다르게 할래요" 두 칩으로 확인만. "다르게 할래요"를 누를 때만 나머지 칩이 왼쪽 선(2px) 안에 펼쳐져요',
    '설명 3문장(아이콘 출처·눌러서 수정·나만 보기) → 질문 한 줄 "기록에서 찾은 조건이 맞는지 골라 주세요. 출발지만 새로 알려 주시면 돼요."(article 16/24). 말과 카드에 같은 설명이 두 번 나오지 않아요',
    '라벨: 줄 왼쪽 body 14 → 칩 위 caption 13/18 굵게 secondary("출발지", "1인 예산"). 예산 칩은 라벨이 "1인"을 말해 "2만~3만 원"만',
    '출처: 줄 끝 서비스 아이콘 14 최대 3개 → 칩 아래 caption 한 줄 + 로고 16 최대 2개 겹침("예약 3번 · 네이버페이 결제에서 찾았어요")',
    '출발지 "다른 역": 점선 칩을 누르면 칩이 선택되고 아래에 입력칸(높이 48, 모서리 12, 회색 면, 돋보기 20 + "역 이름을 입력해 주세요")이 열려요',
    '친구에게 알려 줄 것: 줄마다 "이 조건은 나만 보기" 버튼 → 회색 줄 하나(사람 아이콘 20 + "친구에게 알려 줄 것" + "2개 · 나만 3개", 높이 44, 모서리 12) → 시트에서 켜고 끄기(51×31). 처음엔 예산·먹고 싶은 것·빼고 싶은 것 모두 꺼짐, 출발지·이동 수단만 늘 보여요(12월 16일 재원 님 결정). 시트 맨 아래 "결제·예약 내역, 블로그·카페 글, 정확한 위치는 누구에게도 보내지 않아요"',
    '나만 보기 표시: EyeOff 아이콘 → 자물쇠 16 선 모양(AppIcon lock) + 읽어 주는 이름 "나만 보기"',
    '보내기: "공개 조건 보내기"/"<빠진 것> 선택하기" → "조건 보내기" 하나(카드 안이라 md). 빠진 게 있으면 비활성, 무엇이 빠졌는지는 질문 문장이 말해요',
    '보낸 뒤: 같은 카드가 그대로 남음 → G4 보낸 뒤 줄과 같은 모양: 체크 20(초록, 채움) + "조건을 보냈어요"(label 16 굵게) + "고치기"(글 버튼) 아래 값 줄 다섯 개(InfoRow, 이름 왼쪽·값 오른쪽 굵게, 줄 사이 8). 나만 보기 값 뒤에 자물쇠 16',
    '보내기 전에 말로 바꿈(새로): 그린이 말 "…맞는지 확인하고 공개 조건 보내기를 눌러 주세요" → "…맞는지 확인하고 조건 보내기를 눌러 주세요"(버튼 이름만 바꿈, 12월 16일 문구 결정). 카드의 예산 칩이 "3만~5만 원이 맞아요"로 바뀌고 출처 줄은 숨겨요',
    '말로 바꿈: 카드 위 문단 "조건 카드의 …을 말씀하신 대로 바꿨어요" → 같은 보낸 뒤 줄("예산을 바꿨어요" + 1인 예산 3만~5만 원) + 말 한 줄 "예산을 1인 3만~5만 원으로 바꿨어요. 다른 조건은 그대로예요."(G4와 같은 말투)',
    '조건이 아닌 말: 3문장 안내(조건 다섯 개 나열 + 예시 따옴표) → "지금은 내 조건만 바꿀 수 있어요. 이렇게 말해 보세요." + 예시 칩 3개',
    '보내는 중(새로): 보내기 버튼 비활성 + 카드 아래 진행 줄 "조건을 보내고 있어요". 보내지 못함(새로): 카드 맨 위 띠 "조건을 보내지 못했어요 / 고른 값은 그대로예요. 다시 보내 주세요." + 버튼 "다시 보내기"',
    '기록 확인 중: 서비스마다 말 한 줄씩 쌓기 → 진행 줄 하나를 고쳐 쓰기(AgentProgressLine) + 값 자리 회색 막대',
    '기록 실패: 안내 없음 → "네이버 기록을 가져오지 못했어요 / 조건은 비어 있는 그대로예요. 다시 불러오거나 아래에서 직접 골라 주세요." + "기록 다시 불러오기"(secondary) + 직접 고르는 칩',
    '이동 수단 값은 앱 값 그대로 "대중교통"',
    '간격(정한 것 13): 카드 안 여백 16, 묶음 사이 20, 라벨과 칩 8, 칩 사이 8, 같은 사람의 말과 카드 12. 아이콘은 caption 옆 16, body·값 줄 옆 20',
    '200% 글자(새로): 보낸 뒤 줄이 넘침 없이 두 줄로 내려가요(320·375·402·430 점검 지적 0)',
    '움직임(정한 것 15, motion.tsx 값만): 카드는 에이전트 말과 같이 아래에서 10px 올라오며 나타나요(chatMotion 그대로). 칩 누름 → Press button 0.97, 고름은 바탕·선 색 150ms(quick)',
    '움직임: "다르게 할래요"·"다른 역"을 누르면 나머지 칩·입력칸이 Expand(높이 250, 글 50ms 늦게 200), 다시 누르면 200으로 접힘. 기록에서 찾은 출처 줄은 같은 Expand로 접혀요',
    '움직임: "친구에게 알려 줄 것" 줄 → Press card 0.985 → MotionSheet(아래에서 300 expressive, 닫힘 200 exit, 끌어서 닫기). 켜고 끄기는 손잡이 위치·바탕 150ms, "2개 · 나만 3개"는 Swap(위로 200)',
    '움직임: "조건 보내기" → Press button 0.97 → 보내는 동안 버튼 40%로 흐려지고 다시 못 눌러요. 300ms 안에 끝나면 진행 줄이 안 보이고(useWaitStage), 넘으면 "조건을 보내고 있어요" + Dots',
    '움직임: 보낸 뒤 폼이 보낸 뒤 줄로 겹쳐 바뀜(200, 같은 자리 상태 바뀜), 체크 20은 CheckPop(positive, 0.6배에서 bounce 0.2). 실패 띠와 "다시 보내기"는 150ms로 나타나요',
    '움직임: 말로 바꾸면 내 말풍선 pop → 새 "예산을 바꿨어요" 줄이 에이전트 말과 같이 올라오고 체크 CheckPop. "고치기" 글 버튼 → Press button 0.97. 기록 확인 중 회색 막대는 기다림 동안만 반짝이고, 움직임 줄이기에서는 멈춰요',
  ],
  remaining: [
    '문구 결정(12월 16일, 모두 추천대로): 보내기 버튼 "조건 보내기", 기록 값 확인 칩 "대중교통이 맞아요", 입력창 "출발지나 원하는 조건을 말해 주세요"(지금 앱 글). 앱에 반영하려면 ConditionChat.tsx 버튼(273줄)과 그린이 말(139줄 "공개 조건 보내기를 눌러 주세요"), server/agent-prompt.ts의 BUTTON.sendConditions와 조건 단계 안내(384줄, "나만 보기" 버튼 대신 "친구에게 알려 줄 것")를 같이 바꿔야 해요',
    '"친구에게 알려 줄 것"의 처음 값은 모두 끔(12월 16일 결정). 지금 앱은 모두 공개가 기본이라 ConditionChat의 기본값과 서버의 공개 조건 처리를 같이 바꿔야 해요',
    '"보낸 뒤" 상태는 재원 님이 예산·먹고 싶은 것을 켠 경우예요(G6에서 재원 님 예산·음식이 표에 보이는 흐름과 맞춤). 모두 꺼 둔 채 보내면 세 줄에 자물쇠가 붙어요',
    '금액은 "2만~3만 원"(12월 16일 결정). 앱 BUDGET_OPTIONS 값("2~3만원")과 서버 문구를 같이 바꿔야 해요',
    '입력창 자리 글은 앱 글 "출발지나 원하는 조건을 말해 주세요"로 정했어요. G4 시안은 아직 "출발지나 예산을 말해 주세요"라 통합 때 같이 맞춰야 해요',
    '켜고 끄기(Switch)는 이 파일에만 있어요. 다른 묶음에서도 쓰면 _shared로 옮겨요(통합 담당과 정함)',
    '출발지 칩은 HOST_ORIGINS 여섯 곳 중 셋 + "다른 역"만 보여요. 어떤 셋을 보일지(최근 출발지, 가까운 역)는 정해야 해요',
    'C 칩이 320px에서 두 줄로 내려가요(빼고 싶은 것 세 칩). 넘침은 없지만 줄바꿈 자리는 UT로 봐야 해요',
  ],
};
