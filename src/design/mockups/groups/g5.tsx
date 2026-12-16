/** G5 지역 카드(RegionCard). 명세 §4 G5. 추천 B. 값은 세 사람이 다 모인 뒤 rankHubs로 계산한 교대·사당·강남(모두 예상 시간). */
import {AppIcon} from '../../index';
import {HUBS, avg, ease, type Hub, type Leg} from '../_fixtures/data';
import {josa} from '../_shared/candidate';
import {AgentSays, B, Btn, ChatFrame, Col, Dot, InfoRow, MapStandIn, MockCard, PeopleTally, Row, T, Tag, TextBtn, type MapPoint} from '../_shared/parts';
import type {Group} from '../types';

const [gyodae, sadang, gangnam] = HUBS;

const points = (hub: Hub): MapPoint[] => [
  {x: 0.8, y: 0.22, label: '잠실역', kind: 'origin'},
  {x: 0.3, y: 0.82, label: '안양역', kind: 'origin'},
  {x: 0.62, y: 0.12, label: '수유역', kind: 'origin'},
  {x: 0.5, y: 0.55, label: hub.station, kind: 'hub'},
];

const modeIcon = (leg: Leg) => (leg.mode === 'car' ? 'car' : 'subway');
const legText = (leg: Leg) =>
  leg.mode === 'car' ? `자동차 약 ${leg.minutes}분` : `지하철 약 ${leg.minutes}분 · ${leg.transfers ? `환승 ${leg.transfers}회` : '환승 없음'}`;
const EASE_LABEL = {good: '편해요', check: '조금 멀어요', bad: '멀어요'} as const;

function tally(hub: Hub) {
  const count = (tone: 'good' | 'check' | 'bad') => hub.legs.filter((l) => ease(hub, l) === tone).length;
  return [
    {label: '편해요', count: count('good'), tone: 'good' as const},
    {label: '조금 멀어요', count: count('check'), tone: 'check' as const},
    {label: '멀어요', count: count('bad'), tone: 'bad' as const},
  ];
}

/** 차이 한 문장(명세 G5 B 6번). 식당 수가 같으면 뒤 문장을 뺍니다. */
function diff(hub: Hub, other: Hub) {
  const d = Math.round(avg(other) - avg(hub));
  const first = d > 0 ? `${other.name}보다 평균 ${d}분 덜 걸려요.` : d < 0 ? `${other.name}보다 평균 ${-d}분 더 걸려요.` : `${other.name}${josa(other.name, '과', '와')} 평균 시간이 같아요.`;
  const m = other.placeCount - hub.placeCount;
  return m === 0 ? `${first} 식당 수는 같아요.` : m > 0 ? `${first} 대신 식당은 ${other.name}${josa(other.name, '이', '가')} ${m}곳 더 많아요.` : `${first} 식당도 ${-m}곳 더 많아요.`;
}

const intro = (hub: Hub) => <AgentSays>{hub.station} 근처는 어때요? 대중교통을 타는 2명 중 1명은 환승 없이 올 수 있어요.</AgentSays>;

/* ---------- A 다듬기 ---------- */
function CardA({hub, isOpen}: {hub: Hub; isOpen?: boolean}) {
  return (
    <MockCard>
      <Col gap="component">
        <MapStandIn points={points(hub)} />
        <Col gap="text">
          <T role="subtitle" weight="bold" as="h3">{hub.station} 근처</T>
          <T role="article">세 분 모두 <B>{hub.longest}분</B> 안에 와요 · 서로 {hub.gap}분 차이</T>
        </Col>
        <InfoRow label="사람별 이동 보기" value="" icon="people" isPressable />
        {isOpen && (
          <Col gap="component">
            {hub.legs.map((leg) => <InfoRow key={leg.who} label={leg.name} icon={modeIcon(leg)} value={legText(leg)} />)}
            <T role="caption" tone="secondary">'약'이 붙은 시간은 거리로 계산한 예상 시간이에요.</T>
          </Col>
        )}
        <Col gap="chips" style={{marginTop: 8}}>
          <Btn label={`${hub.name}${josa(hub.name, '으로', '로')} 정하기`} />
          <TextBtn label="다른 지역 보기" />
        </Col>
      </Col>
    </MockCard>
  );
}

/* ---------- B 구조 재편(추천) ---------- */
function CardB({hub, other, next}: {hub: Hub; other?: Hub; next: string}) {
  const legs = [...hub.legs].sort((a, b) => b.minutes - a.minutes);
  return (
    <MockCard>
      <Col gap="component">
        <MapStandIn points={points(hub)} />
        <Col gap="text">
          <Row gap="text" style={{justifyContent: 'space-between'}}>
            <Row gap="text">
              <AppIcon name="pin" size="sm" tone="accent" />
              <T role="subtitle" weight="bold" as="h3">{hub.station} 근처</T>
            </Row>
            <T role="caption" tone="secondary">식당 {hub.placeCount}곳</T>
          </Row>
          <T role="article">{hub.legs.length === 3 ? '세' : '두'} 분 모두 <B>{hub.longest}분</B> 안에 와요</T>
        </Col>
        <PeopleTally items={tally(hub)} />
        <Col gap="component">
          {legs.map((leg) => {
            const tone = ease(hub, leg);
            return (
              <InfoRow
                key={leg.who}
                lead={<Dot tone={tone} />}
                label={<span><span style={{color: 'var(--color-text-primary)', fontWeight: 700}}>{leg.name}</span> · {EASE_LABEL[tone]}</span>}
                icon={modeIcon(leg)}
                value={legText(leg)}
              />
            );
          })}
        </Col>
        <T role="caption" tone="secondary">'약'이 붙은 시간은 거리로 계산한 예상 시간이에요.</T>
        {other && <T role="body" tone="secondary" isMultiline as="p">{diff(hub, other)}</T>}
        <Col gap="chips" style={{marginTop: 8}}>
          <Btn label={`${hub.name}${josa(hub.name, '으로', '로')} 정하기`} />
          <TextBtn label={`${next} 보기`} />
        </Col>
      </Col>
    </MockCard>
  );
}

/* ---------- C 대담: 세 지역 나란히 ---------- */
function CardC() {
  const cols = [gyodae, sadang, gangnam];
  const rows: {label: string; value: (h: Hub) => string}[] = [
    {label: '가장 먼 분', value: (h) => `${h.longest}분`},
    {label: '서로 차이', value: (h) => `${h.gap}분`},
    {label: '환승', value: (h) => (h.transfers ? `${h.transfers}회` : '없음')},
  ];
  return (
    <MockCard>
      <Col gap="block">
        <T role="subtitle" weight="bold" as="h3">세 지역을 나란히 볼게요</T>
        <div style={{display: 'grid', gridTemplateColumns: '72px repeat(3, 1fr)', rowGap: 12, alignItems: 'center'}}>
          <span />
          {cols.map((h, i) => (
            <Col key={h.id} gap="tight" style={{alignItems: 'center', padding: '8px 0', borderRadius: 12, backgroundColor: i === 0 ? 'var(--pa-color-person-blue-bg)' : undefined}}>
              {i === 0 ? <Tag label="추천" tone="solid" /> : <span style={{height: 22}} />}
              <T role="label" weight="bold">{h.name}</T>
            </Col>
          ))}
          {rows.map((r) => [
            <T key={r.label} role="caption" tone="secondary">{r.label}</T>,
            ...cols.map((h) => <T key={r.label + h.id} role="title" weight="bold" style={{textAlign: 'center'}}>{r.value(h)}</T>),
          ])}
        </div>
        <T role="caption" tone="secondary">모두 거리로 계산한 예상 시간이에요. 식당은 세 곳 모두 25곳이에요.</T>
        <Btn label="교대로 정하기" />
      </Col>
    </MockCard>
  );
}

export const group: Group = {
  id: 'g5',
  title: '지역 카드',
  pick: 'B',
  why: '펼치지 않아도 누가 먼지(편해요·조금 멀어요·멀어요)와 다른 지역과의 차이가 한 카드에 보이고, 버튼 하나로 끝나요.',
  now: ['g5-region'],
  variants: [
    {key: 'A', idea: '배치는 그대로, 숫자 하나만 굵게, 사람별 이동은 접고 "약" 설명 한 줄', refs: 'R13 R15 K01', risk: '거의 없음. 누가 먼지는 여전히 펼쳐야 보여요', render: () => <ChatFrame title="토요일 모임">{intro(gyodae)}<CardA hub={gyodae} /></ChatFrame>, states: []},
    {
      key: 'B',
      idea: '결과 한 줄 + 사람 건수 + 사람 줄을 펼친 채로(먼 사람이 위) + 다른 지역과 차이 한 문장 + 버튼 하나',
      refs: 'R11 R13 R14 R15 H01 K01',
      risk: '카드가 A보다 두 줄 길어요. 소규모 UT 권장',
      render: () => <ChatFrame title="토요일 모임" placeholder="다른 지역이 좋으면 말해 주세요"><CardB hub={gyodae} other={sadang} next="사당" /></ChatFrame>,
      states: [
        {label: '다른 지역 보기 뒤(사당, 환승 없음)', render: () => <ChatFrame title="토요일 모임" placeholder="다른 지역이 좋으면 말해 주세요"><CardB hub={sadang} other={gyodae} next="강남" /></ChatFrame>},
        {label: '마지막 지역(강남)', render: () => <ChatFrame title="토요일 모임" placeholder="다른 지역이 좋으면 말해 주세요"><CardB hub={gangnam} other={gyodae} next="처음 지역 다시" /></ChatFrame>},
        {label: '두 분만 모였을 때(서연 님 대기)', render: () => <ChatFrame title="토요일 모임" placeholder="다른 지역이 좋으면 말해 주세요"><CardB hub={{...gyodae, longest: 32, gap: 10, legs: gyodae.legs.filter((l) => l.who !== 'seoyeon')}} next="사당" /></ChatFrame>},
      ],
    },
    {key: 'C', idea: '세 지역을 한 카드에 나란히 놓고 열을 눌러 고르기', refs: 'R11 R12 H04', risk: '402 너비에서 3열은 숫자만 겨우 들어가요. 지역 흐름(설문 region)이 바뀌어 UT 필수', render: () => <ChatFrame title="토요일 모임">{intro(gyodae)}<CardC /></ChatFrame>},
  ],
};

