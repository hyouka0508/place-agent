/** G3 조건 대화 카드(ConditionChat). 명세 §4 G3. 추천 B. 값은 실제 흐름의 재원 님 조건(잠실역·대중교통·1인 2~3만 원·한식·고기·시끄러운 곳 빼기는 나만 보기). */
import cafeIcon from '../../../assets/services/cafe.webp';
import payIcon from '../../../assets/services/pay.svg';
import reservationIcon from '../../../assets/services/reservation.webp';
import {AppIcon, type AppIconName} from '../../index';
import {AgentSays, Btn, ChatFrame, Chip, Col, Hairline, InfoRow, MockCard, MySays, Row, StatusBand, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';

const PH = '출발지나 예산을 말해 주세요';
const Src = ({src}: {src: string}) => <img src={src} alt="" aria-hidden width={16} height={16} style={{borderRadius: 4, flexShrink: 0}} />;
const intro = <AgentSays>토요일 저녁 7시, 민지·서연 님과 만날 때 쓸 조건이에요.</AgentSays>;

type Cond = {icon: AppIconName; label: string; value: string; src?: string; isPrivate?: boolean};
const FILLED: Cond[] = [
  {icon: 'won', label: '예산', value: '1인 2~3만 원', src: payIcon},
  {icon: 'restaurant', label: '먹고 싶은 것', value: '한식·고기', src: reservationIcon},
  {icon: 'close', label: '빼고 싶은 것', value: '시끄러운 곳', src: cafeIcon, isPrivate: true},
];
const ALL: Cond[] = [{icon: 'pin', label: '출발지', value: '잠실역'}, {icon: 'subway', label: '이동 수단', value: '지하철·버스'}, ...FILLED];

const PrivateChip = () => <span style={{marginLeft: 6, padding: '0 6px', borderRadius: 999, backgroundColor: 'var(--color-background-muted)', fontSize: 'var(--pa-text-micro-size)', lineHeight: '18px', fontWeight: 700, color: 'var(--pa-color-text-tag)'}}>나만 보기</span>;

/* ---------- A 다듬기 ---------- */
function CardA() {
  return (
    <MockCard>
      <Col gap="component">
        {ALL.map((c) => (
          <InfoRow key={c.label} icon={c.icon} label={c.label} isPressable value={<Row gap="text" style={{justifyContent: 'flex-end'}}>{c.src && <Src src={c.src} />}{c.value}{c.isPrivate && <PrivateChip />}</Row>} />
        ))}
        <T role="body" tone="secondary" isMultiline as="p">네이버 기록으로 채웠어요. 다르면 눌러서 바꿔 주세요.</T>
        <Btn label="조건 보내기" />
      </Col>
    </MockCard>
  );
}

/* ---------- B 구조 재편(추천) ---------- */
function Question({q, chips, picked}: {q: string; chips: string[]; picked?: string}) {
  return (
    <Col gap="chips">
      <T role="label" weight="bold" as="p">{q}</T>
      <Row gap="chips" style={{flexWrap: 'wrap'}}>{chips.map((c) => <Chip key={c} label={c} isSelected={c === picked} />)}</Row>
    </Col>
  );
}

function Preview({open, hidden = 1}: {open?: boolean; hidden?: number}) {
  return (
    <Col gap="chips">
      <Row gap="text" style={{justifyContent: 'space-between', minHeight: 44}}>
        <T role="body" weight="bold">민지·서연 님에게는 이렇게 보여요</T>
        <AppIcon name={open ? 'chevronDown' : 'chevronRightSmall'} size="sm" tone="secondary" />
      </Row>
      {open && (
        <Col gap="tight" style={{padding: 12, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
          <T role="body" isMultiline as="p">재원 님 조건: 잠실역 출발 · 지하철 · 1인 2~3만 원까지 · 한식·고기 좋아요</T>
          <T role="caption" tone="secondary" as="p">비공개 조건 {hidden}개</T>
        </Col>
      )}
    </Col>
  );
}

function CardB({state}: {state: 'missing' | 'filled' | 'manual' | 'sent'}) {
  const ask = state === 'missing' ? ['출발지', '이동 수단'] : state === 'manual' ? ['출발지', '이동 수단', '예산', '먹고 싶은 것', '빼고 싶은 것'] : [];
  const filled = ALL.filter((c) => !ask.includes(c.label));
  const result = state === 'sent' ? '조건을 보냈어요' : state === 'manual' ? '조건을 알려 주세요' : ask.length ? `조건 5개 중 ${5 - ask.length}개를 채웠어요` : '조건 5개를 모두 채웠어요';
  const guide = state === 'sent' ? '민지·서연 님 조건이 오면 지역을 골라 드릴게요' : ask.length ? '출발지와 이동 수단만 정하면 보낼 수 있어요' : '맞으면 보내 주세요';
  return (
    <MockCard>
      <Col gap="block">
        <StatusBand hasRule={false} result={result} guide={state === 'manual' ? '다섯 가지를 고르면 바로 보낼 수 있어요' : guide} isUrgent={ask.length > 0} />
        {ask.length > 0 && (
          <Col gap="block">
            <T role="caption" weight="bold" tone="secondary">확인해 주세요</T>
            <Question q="어디서 출발해요?" chips={['잠실역', '홍대입구역', '신림역', '왕십리역', '다른 곳']} />
            <Question q="무엇을 타고 와요?" chips={['지하철·버스', '자동차']} />
            {state === 'manual' && <Question q="예산은 얼마까지 괜찮아요?" chips={['1인 1~2만 원', '1인 2~3만 원', '1인 3~5만 원', '상관없어요']} />}
          </Col>
        )}
        {filled.length > 0 && (
          <Col gap="component">
            {ask.length > 0 && <Hairline />}
            {ask.length > 0 && <T role="caption" weight="bold" tone="secondary">채웠어요</T>}
            {filled.map((c) => (
              <InfoRow key={c.label} icon={c.icon} label={c.label} isPressable={state !== 'sent'} value={<Row gap="text" style={{justifyContent: 'flex-end'}}>{c.src && <Src src={c.src} />}{c.value}{c.isPrivate && <PrivateChip />}</Row>} />
            ))}
          </Col>
        )}
        {state !== 'manual' && <Preview open={state === 'filled'} />}
        {state === 'sent' ? <TextBtn label="조건 바꾸기" /> : <Btn label="조건 보내기" />}
      </Col>
    </MockCard>
  );
}

/* ---------- C 대담: 한 번에 한 질문 ---------- */
function OneByOne() {
  return (
    <Col gap="block">
      <AgentSays>네이버 기록으로 예산, 먹고 싶은 것, 빼고 싶은 것은 채웠어요. 두 가지만 물어볼게요.</AgentSays>
      <Col gap="component">
        <AgentSays>어디서 출발해요?</AgentSays>
        <Row gap="chips" style={{flexWrap: 'wrap'}}>{['잠실역', '홍대입구역', '신림역', '다른 곳'].map((c) => <Chip key={c} label={c} />)}</Row>
      </Col>
      <MySays>잠실역</MySays>
      <Col gap="component">
        <AgentSays>무엇을 타고 와요?</AgentSays>
        <Row gap="chips"><Chip label="지하철·버스" /><Chip label="자동차" /></Row>
        <T role="caption" tone="secondary">2 / 2 · 답하면 요약 카드로 모아 드릴게요</T>
      </Col>
    </Col>
  );
}

export const group: Group = {
  id: 'g3',
  title: '조건 대화 카드',
  pick: 'B',
  why: '이미 아는 값은 확인만 하고 갈리는 값만 칩으로 물어요. 연결로 대부분 채워지면 "확인해 주세요"가 0~2개라 오히려 짧아지고, 미리보기가 나만 보기에 대한 불안을 줄여요.',
  now: ['g3-conditions'],
  nowNote: '연결 버튼을 누르면 온보딩 설문이 먼저 열려 조건 쪽은 설문 뒤에 있어요(사진은 설문 문턱).',
  variants: [
    {key: 'A', idea: '라벨·값 5줄, 값 앞 출처 로고, 나만 보기는 작은 칩, 안내는 한 줄로', refs: 'R15 R17 K01', risk: '거의 없음. 맞는 것과 확인할 것이 같은 무게예요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{intro}<CardA /></ChatFrame>},
    {
      key: 'B',
      idea: '결과·가이드 띠 → 확인해 주세요(질문+칩) → 채웠어요(라벨·값) → 친구에게 보이는 모습 미리보기 → 보내기',
      refs: 'R09 R10 R28 K01 W04',
      risk: '빠진 값이 많으면(직접 입력) 카드가 길어져요',
      render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{intro}<CardB state="missing" /></ChatFrame>,
      states: [
        {label: '모두 채움 + 미리보기 펼침', render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{intro}<CardB state="filled" /></ChatFrame>},
        {label: '연결 없이 직접 입력', render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{intro}<CardB state="manual" /></ChatFrame>},
        {label: '보낸 뒤(읽기 전용)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{intro}<CardB state="sent" /></ChatFrame>},
      ],
    },
    {key: 'C', idea: '카드 대신 한 번에 한 질문(말풍선 + 칩), 끝나면 요약 카드', refs: 'R09 R37 W04', risk: '탭 수가 늘고 설문 조건 문항과 비교가 바뀌어 UT 필요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><OneByOne /></ChatFrame>},
  ],
};
