/**
 * G5 지역 카드(RegionCard, src/cards/RecommendCards.tsx). 명세 §4 G5. 추천 B.
 * 값은 세 사람이 다 모인 뒤 rankHubs로 계산한 교대·사당·강남(모두 거리로 어림한 예상 시간).
 * 세 안은 구조가 다릅니다: A 지금 틀 다듬기 / B 결론 먼저(사람 줄을 펼친 채) / C 지도를 크게 두고 지역을 옆으로 넘기기.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {AgentProgressLine, AgentSays, Avatar, B, Btn, Chip, Col, Hairline, InfoRow, MockCard, MySays, Row, T, Tag, TextBtn} from '../_shared/parts';
import {Chevron, Expand} from '../_shared/motion';
import type {Group} from '../types';
import {Chat, ChatHeader, IconLine, LargeText, Turn} from './_polish';
import {EASY_HUB, GANGNAM, GYODAE, SADANG, diffLine, josa, type Hub, type Leg} from './places/data';
import {PlacesMap, type MapHub} from './places/map';
import {CardError, FailedPerson, PageDots, PersonTime, PressRow, Skel, WaitingPerson} from './places/ui';

const ID = (h: Hub) => h.id as MapHub['id'];
const people = (n: number) => (n === 3 ? '세 분' : n === 2 ? '두 분' : `${n}명`);
const transferTag = (h: Hub) => (h.transfers ? `환승 최대 ${h.transfers}회` : '환승 없이');
const byFar = (legs: Leg[]) => [...legs].sort((a, b) => b.minutes - a.minutes);
const toHub = (h: Hub) => `${h.name}${josa(h.name, '으로', '로')} 정하기`;
const Frame = ({children, placeholder = '다른 지역이 좋으면 말해 주세요', header}: {children: ReactNode; placeholder?: string; header?: ReactNode}) => <Chat placeholder={placeholder} header={header}><Turn>{children}</Turn></Chat>;

/** 두 버튼을 반반으로(지금 ButtonRow). */
const Pair = ({left, right}: {left: ReactNode; right: ReactNode}) => (
  <Row gap="chips">
    <div style={{flex: 1}}>{left}</div>
    <div style={{flex: 1}}>{right}</div>
  </Row>
);

/* ================= A: 지금 틀 다듬기 ================= */

const legLine = (l: Leg) => (l.mode === 'car' ? `자동차 약 ${l.minutes}분` : `${l.route ?? '지하철'} 약 ${l.minutes}분 · ${l.transfers ? `환승 ${l.transfers}회` : '환승 없음'}`);

function CardA({hub, isOpen}: {hub: Hub; isOpen?: boolean}) {
  return (
    <MockCard>
      <PlacesMap mode="region" label={`${hub.station}과 세 분 출발지를 나타낸 지도`} hubs={[{id: ID(hub), label: hub.station, isOn: true}]} routesTo={ID(hub)} expandLabel="지도 크게 보기" />
      <Col gap="text" style={{marginTop: 'var(--pa-space-gutter)'}}>
        <Row gap="chips">
          <T role="subtitle" weight="bold" as="h3">{`${hub.station} 근처`}</T>
          <Tag label={transferTag(hub)} />
        </Row>
        <T role="body" tone="secondary">
          {people(hub.legs.length)} 모두 <B>{`${hub.longest}분`}</B> 안에 와요 · 서로 {hub.gap}분 차이
        </T>
      </Col>
      <Hairline style={{marginTop: 'var(--pa-space-component)'}} />
      <PressRow label={isOpen ? '사람별 이동 접기' : '사람별 이동 보기'} style={{justifyContent: 'space-between'}}>
        <T role="body" weight="medium">사람별 이동 보기</T>
        <Chevron open={!!isOpen} />
      </PressRow>
      <Expand open={!!isOpen}>
        <Col gap="text" style={{paddingBottom: 'var(--pa-space-component)'}}>
          {byFar(hub.legs).map((l) => (
            <InfoRow key={l.who} icon={l.mode === 'car' ? 'car' : 'subway'} label={`${l.name} · ${l.origin}`} value={legLine(l)} />
          ))}
          <T role="caption" tone="secondary">'약'이 붙은 시간은 거리로 어림한 값이에요.</T>
        </Col>
      </Expand>
      <div style={{marginTop: 'var(--pa-space-tight)'}}>
        <Pair left={<Btn label="다른 지역 보기" kind="outline" size="md" />} right={<Btn label={toHub(hub)} size="md" />} />
      </div>
    </MockCard>
  );
}

const introA = <AgentSays>세 분이 모이기 좋은 지역을 찾았어요.</AgentSays>;

/* ================= B: 결론 먼저, 사람 줄을 펼친 채 ================= */

/** 72 지도 썸네일(누르면 크게, G14). */
function MapThumb({hub}: {hub: Hub}) {
  return (
    <button type="button" aria-label={`${hub.station} 근처 지도 크게 보기`} style={{position: 'relative', width: 72, height: 72, padding: 0, border: 0, borderRadius: 'var(--pa-radius-photo)', overflow: 'hidden', flexShrink: 0, cursor: 'pointer', background: 'none'}}>
      <PlacesMap mode="region" isMini height={72} label="" hubs={[{id: ID(hub), label: hub.station, isOn: true}]} routesTo={ID(hub)} />
      <span aria-hidden style={{position: 'absolute', right: 4, bottom: 4, width: 20, height: 20, borderRadius: 20, backgroundColor: 'var(--color-background-surface, #fff)', boxShadow: 'var(--pa-shadow-1)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <AppIcon name="map" size="xs" tone="secondary" />
      </span>
    </button>
  );
}

type BProps = {hub: Hub; other?: Hub; next: string; waiting?: {who: Leg['who']; name: string; origin: string}; failed?: Leg['who']; isEasy?: boolean};

function CardB({hub, other, next, waiting, failed, isEasy}: BProps) {
  const legs = byFar(hub.legs);
  const max = legs[0]?.minutes ?? 1;
  const shown = failed ? legs.filter((l) => l.who !== failed) : legs;
  const longest = Math.max(...shown.map((l) => l.minutes));
  const d = other ? diffLine(hub, other) : undefined;
  const failedLeg = failed ? hub.legs.find((l) => l.who === failed) : undefined;
  return (
    <MockCard style={{flexShrink: 0}}>
      <Row gap="component" align="flex-start">
        <Col gap="text" style={{flex: 1}}>
          <Row gap="text">
            <AppIcon name="pin" size="sm" tone="positive" isFilled />
            <T role="label" weight="bold">{`${hub.station} 근처`}</T>
            <T role="caption" tone="secondary">{`식당 ${hub.placeCount}곳`}</T>
          </Row>
          <T role="title" weight="bold" as="h3">
            {failed ? `${people(shown.length)}은 ${longest}분 안에 와요` : `${people(shown.length)} 모두 ${longest}분 안에 와요`}
          </T>
          {isEasy && <T role="body" tone="positive" weight="medium">모두 편하게 올 수 있어요</T>}
        </Col>
        <MapThumb hub={hub} />
      </Row>

      <Col gap="chips" style={{marginTop: 'var(--pa-space-gutter)'}}>
        {failedLeg && <FailedPerson who={failedLeg.who} name={failedLeg.name} origin={failedLeg.origin} />}
        {shown.map((l) => <PersonTime key={l.who} leg={l} hub={hub} max={max} />)}
        {waiting && <WaitingPerson {...waiting} />}
      </Col>

      <T role="caption" tone="secondary" style={{marginTop: 'var(--pa-space-component)'}}>
        {waiting ? `${waiting.name} 님이 조건을 고르면 다시 계산해요.` : '모두 거리와 노선으로 어림한 시간이에요.'}
      </T>

      {d && (
        <div style={{marginTop: 'var(--pa-space-component)', padding: 'var(--pa-space-component)', borderRadius: 'var(--pa-radius-photo)', backgroundColor: 'var(--color-background-muted)'}}>
          <T role="body">
            {d.lead}
            {d.num && <B>{d.num}</B>}
            {d.tail}
          </T>
        </div>
      )}

      <Col gap="tight" style={{marginTop: 'var(--pa-space-gutter)'}}>
        <Btn label={toHub(hub)} size="lg" />
        <TextBtn label={next} tone="secondary" />
      </Col>
    </MockCard>
  );
}

function CardBLoading() {
  return (
    <>
      <AgentProgressLine text="세 분 출발지에서 교대·사당·강남까지 걸리는 시간을 재고 있어요" />
      <MockCard>
        <Row gap="component" align="flex-start">
          <Col gap="chips" style={{flex: 1}}>
            <Skel w={96} h={16} />
            <Skel w="80%" h={24} />
          </Col>
          <Skel w={72} h={72} r={12} />
        </Row>
        <Col gap="gutter" style={{marginTop: 'var(--pa-space-block)'}}>
          {[0, 1, 2].map((i) => (
            <Row key={i} gap="component">
              <Skel w={28} h={28} r={28} />
              <Col gap="text" style={{flex: 1}}>
                <Skel w="40%" />
                <Skel w="70%" h={10} />
              </Col>
              <Skel w={36} h={16} />
            </Row>
          ))}
        </Col>
        <Skel h={52} r={12} style={{marginTop: 'var(--pa-space-block)'}} />
      </MockCard>
    </>
  );
}

/* ================= C: 지도를 크게, 지역은 옆으로 넘기기 (고른 안) ================= */

const ALL: Hub[] = [GYODAE, SADANG, GANGNAM];
/** 교대와 강남이 가까워 이름표가 겹치지 않게 방향을 나눕니다. */
const LABEL_AT: Record<string, MapHub['labelAt']> = {gyodae: 'below', sadang: 'left', gangnam: 'above', isu: 'left'};

/** 그린이 말(앱 reducer showRegion과 같은 글): "교대역 근처는 어때요? 대중교통을 타는 2명 중 1명은 환승 없이 올 수 있어요." */
function regionSays(hub: Hub, isOther = false) {
  const transit = hub.legs.filter((l) => l.mode !== 'car');
  const direct = transit.filter((l) => !l.transfers).length;
  const reason = !transit.length
    ? `모두 차로 ${hub.longest}분 안에 올 수 있어요.`
    : direct === transit.length
      ? '대중교통을 타는 분은 모두 환승 없이 올 수 있어요.'
      : direct > 0
        ? `대중교통을 타는 ${transit.length}명 중 ${direct}명은 환승 없이 올 수 있어요.`
        : `대중교통으로 최대 ${Math.max(...transit.map((l) => l.transfers))}번 갈아타면 돼요.`;
  return `${isOther ? '그럼 ' : ''}${hub.station} 근처는 어때요? ${reason}`;
}

type Who3 = Leg['who'];
type PanelProps = {hub: Hub; isOpen?: boolean; waiting?: Who3; failed?: Who3};

/** 사람별 시간 한 줄: 얼굴 24 + 분(굵게, 고정폭). 먼 분이 왼쪽. 펼치지 않아도 누가 먼지 보여요. */
function PeopleLine({legs, waiting, failed}: {legs: Leg[]; waiting?: {who: Who3; name: string}; failed?: {who: Who3; name: string}}) {
  const item = (key: string, face: ReactNode, text: ReactNode, label: string) => (
    <span key={key} role="listitem" aria-label={label} style={{display: 'inline-flex', alignItems: 'center', gap: 'var(--pa-icon-gap-md)'}}>
      {face}
      {text}
    </span>
  );
  return (
    <div role="list" style={{display: 'flex', flexWrap: 'wrap', columnGap: 'var(--pa-space-gutter)', rowGap: 'var(--pa-space-between-chips)'}}>
      {legs.map((l) => item(l.who, <Avatar who={l.who} letter={l.name.slice(0, 1)} size={24} />, <T role="label" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${l.minutes}분`}</T>, `${l.name} 님 ${l.minutes}분`))}
      {failed && item(failed.who, <Avatar who={failed.who} letter={failed.name.slice(0, 1)} size={24} />, <T role="label" weight="bold" tone="secondary">-</T>, `${failed.name} 님 시간 계산 못 함`)}
      {waiting && item(waiting.who, <Avatar who={waiting.who} letter={waiting.name.slice(0, 1)} size={24} isWaiting />, <T role="caption" tone="secondary">고르는 중</T>, `${waiting.name} 님 조건 고르는 중`)}
    </div>
  );
}

/** 고른 지역 칸(흰 면 + 강조 테두리 1.5, 모서리 12). 결론 → 사람별 시간 → 사람별 이동 보기. */
function RegionPanel({hub, isOpen, waiting, failed}: PanelProps) {
  const all = byFar(hub.legs);
  const waitLeg = waiting ? all.find((l) => l.who === waiting) : undefined;
  const failLeg = failed ? all.find((l) => l.who === failed) : undefined;
  const legs = all.filter((l) => l.who !== waiting && l.who !== failed);
  const longest = Math.max(...legs.map((l) => l.minutes));
  const gap = longest - Math.min(...legs.map((l) => l.minutes));
  const n = people(legs.length);
  const title = failLeg ? `${n}은 ${longest}분 안에 와요` : `${n} 모두 ${longest}분 안에 와요`;
  return (
    <section
      aria-roledescription="지역"
      aria-label={`${hub.station} 근처`}
      style={{flex: 1, minWidth: 0, padding: 'var(--pa-space-component)', paddingBottom: 0, borderRadius: 'var(--pa-radius-photo)', border: '1.5px solid var(--color-accent)', backgroundColor: 'var(--color-background-surface, #fff)', display: 'flex', flexDirection: 'column', boxSizing: 'border-box'}}
    >
      <Row gap="chips" style={{flexWrap: 'wrap', rowGap: 'var(--pa-space-tight)'}}>
        <T role="label" weight="bold">{`${hub.station} 근처`}</T>
        <Tag label={transferTag(hub)} />
      </Row>
      <T role="subtitle" weight="bold" as="h3" style={{marginTop: 'var(--pa-space-between-text)'}}>{title}</T>
      {gap > 0 && <T role="body" tone="secondary" style={{marginTop: 'var(--pa-space-tight)'}}>{`서로 ${gap}분 차이`}</T>}
      <div style={{marginTop: 'var(--pa-space-component)'}}>
        <PeopleLine legs={legs} waiting={waitLeg} failed={failLeg} />
      </div>
      {failLeg && (
        <Col gap="tight" style={{marginTop: 'var(--pa-space-component)'}}>
          <IconLine icon="warning">{`${failLeg.origin}에서 오는 시간을 계산하지 못했어요. 두 분 시간은 그대로예요.`}</IconLine>
          <div style={{alignSelf: 'flex-start', marginInlineStart: 'calc(16px + var(--pa-space-between-chips))'}}><TextBtn label="다시 계산하기" icon="refresh" center={false} /></div>
        </Col>
      )}
      {waitLeg && <T role="caption" tone="secondary" style={{marginTop: 'var(--pa-space-component)'}}>{`${waitLeg.name} 님이 조건을 고르면 다시 계산해요.`}</T>}
      <Hairline style={{marginTop: 'var(--pa-space-component)'}} />
      <PressRow label={isOpen ? '사람별 이동 접기' : '사람별 이동 보기'} style={{justifyContent: 'space-between'}}>
        <T role="body" weight="medium" tone="secondary">사람별 이동 보기</T>
        <Chevron open={!!isOpen} />
      </PressRow>
      <Expand open={!!isOpen}>
        <Col gap="tight" style={{paddingBottom: 'var(--pa-space-component)'}}>
          {legs.map((l) => <PersonTime key={l.who} leg={l} hub={hub} max={longest} />)}
          <T role="caption" tone="secondary" style={{marginTop: 'var(--pa-space-between-text)'}}>모두 거리와 노선으로 어림한 시간이에요.</T>
        </Col>
      </Expand>
    </section>
  );
}

/** 옆 지역 끝자락(회색 면 20). 넘길 수 있다는 것만 알립니다. 이름과 시간은 지도 이름표에 있어요. */
const EdgePeek = ({side}: {side: 'left' | 'right'}) => (
  <div aria-hidden style={{flex: '0 0 auto', width: 20, borderRadius: side === 'right' ? '12px 0 0 12px' : '0 12px 12px 0', backgroundColor: 'var(--color-background-muted)'}} />
);

/** 지도: 세 지역 모두 "이름 + 가장 먼 분 시간" 이름표. 고른 곳만 초록 점·초록 이름표·점선 경로. */
function RegionMap({list, at, height = 200}: {list: Hub[]; at: number; height?: number}) {
  const hub = list[at];
  return (
    <PlacesMap
      mode="region"
      height={height}
      radius={0}
      label={`세 분 출발지와 후보 지역 ${list.length}곳 지도. ${list.map((h) => `${h.name} ${h.longest}분`).join(', ')}`}
      hubs={list.map((h) => ({id: ID(h.id === 'isu' ? SADANG : h), label: `${h.name} ${h.longest}분`, isOn: h === hub, labelAt: LABEL_AT[h.id]}))}
      routesTo={ID(hub.id === 'isu' ? SADANG : hub)}
      expandLabel="지도 크게 보기"
    />
  );
}

function CardC({at = 0, list = ALL, ...panel}: {at?: number; list?: Hub[]} & Omit<PanelProps, 'hub'>) {
  const hub = list[at];
  const edge = 'calc(var(--pa-space-gutter) * -1)';
  return (
    <MockCard padding={false} style={{flexShrink: 0}}>
      <RegionMap list={list} at={at} />
      <Col gap="component" style={{padding: 'var(--pa-space-gutter)'}}>
        <Row gap="chips" align="stretch" style={{marginInlineStart: at > 0 ? edge : 0, marginInlineEnd: at < list.length - 1 ? edge : 0}}>
          {at > 0 && <EdgePeek side="left" />}
          <RegionPanel hub={hub} {...panel} />
          {at < list.length - 1 && <EdgePeek side="right" />}
        </Row>
        <PageDots count={list.length} at={at} />
        <Btn label={toHub(hub)} size="md" />
      </Col>
    </MockCard>
  );
}

function CardCLoading() {
  return (
    <>
      <AgentProgressLine text="세 분 출발지에서 교대·사당·강남까지 걸리는 시간을 재고 있어요" />
      <MockCard padding={false}>
        <Skel h={200} r={0} />
        <Col gap="component" style={{padding: 'var(--pa-space-gutter)'}}>
          <Col gap="chips" style={{padding: 'var(--pa-space-component)', borderRadius: 'var(--pa-radius-photo)', border: '1px solid var(--color-border)'}}>
            <Skel w={120} h={16} />
            <Skel w="75%" h={22} />
            <Row gap="gutter" style={{marginTop: 'var(--pa-space-tight)'}}>
              {[0, 1, 2].map((i) => <Skel key={i} w={56} h={24} r={12} />)}
            </Row>
          </Col>
          <Skel h={40} r={8} />
        </Col>
      </MockCard>
    </>
  );
}

function CardCError() {
  return (
    <MockCard>
      <CardError title="만날 지역을 찾지 못했어요" body={'세 분 출발지에서 오는 시간을 계산하는 중에 연결이 끊겼어요.\n세 분 조건은 그대로예요.'} action="다시 찾기" />
    </MockCard>
  );
}

/** 시험값: 역 이름이 긴 지역(사당 자리에 이수 이름). 실제 흐름 값이 아닙니다. */
const LONG_HUB: Hub = {...SADANG, id: 'isu', name: '이수', station: '총신대입구(이수)역'};

const sayC = (hub: Hub, isOther?: boolean) => <AgentSays>{regionSays(hub, isOther)}</AgentSays>;
const loadingHeader = <ChatHeader status={{text: '생각 중이에요'}} isTyping />;

/* ================= 묶음 ================= */

export const group: Group = {
  id: 'g5',
  title: '지역 카드',
  pick: 'B',
  chosen: 'C',
  chosenNote: 'C안으로(재원 님).',
  why: '결론(가장 먼 분 기준 몇 분)이 제목이 되고, 누가 얼마나 걸리는지가 펼치지 않아도 막대로 보여요. 다른 지역과의 차이는 한 문장, 버튼은 하나라 고민 없이 정할 수 있어요.',
  now: ['g5-region'],
  nowNote: '지금 사진은 두 분만 모인 상태(서연 님 대기)예요. 지도는 좌표가 있을 때만 그려지고, 없으면 회색 경로 상자가 대신 나와요.',
  variants: [
    {
      key: 'A',
      idea: '지금 배치 그대로: 지도 → 제목·태그 → 결과 한 줄 → 접힌 사람별 이동 → 버튼 둘. 간격·글자·아이콘·지도 색만 맞춤',
      refs: 'R13 R15 K01',
      risk: '거의 없음. 누가 먼지는 여전히 펼쳐야 보여요',
      render: () => <Frame key="s1" placeholder="궁금한 걸 물어봐도 돼요">{introA}<CardA hub={GYODAE} /></Frame>,
      states: [{label: '사람별 이동 펼침', render: () => <Frame key="s2" placeholder="궁금한 걸 물어봐도 돼요"><CardA hub={GYODAE} isOpen /></Frame>}],
    },
    {
      key: 'B',
      idea: '결론이 제목(“세 분 모두 44분 안에 와요”) → 사람 줄 셋을 펼친 채로(먼 분이 위, 막대로 길이 비교) → 가정 한 줄 → 다른 지역과 차이 한 문장 → 버튼 하나 + 다음 지역 글 버튼',
      refs: 'R11 R13 R14 R15 H01 K01, 네이버 버드 결과 순서(결론 → 항목 → 그래서 → 가정)',
      risk: '카드가 A보다 약 90px 길어요. 지도는 72 썸네일로 줄어 눌러야 크게 보여요(G14)',
      render: () => <Frame key="s3"><CardB hub={GYODAE} other={SADANG} next="사당 보기" /></Frame>,
      states: [
        {label: '사당 보기 뒤(환승 없음)', render: () => <Frame key="s4"><CardB hub={SADANG} other={GYODAE} next="강남 보기" /></Frame>},
        {label: '마지막 지역(강남)', render: () => <Frame key="s5"><CardB hub={GANGNAM} other={GYODAE} next="교대 다시 보기" /></Frame>},
        {label: '두 분만 모였을 때(서연 님 대기)', render: () => <Frame key="s6"><CardB hub={{...GYODAE, longest: 32, gap: 10, legs: GYODAE.legs.filter((l) => l.who !== 'seoyeon')}} next="사당 보기" waiting={{who: 'seoyeon', name: '서연', origin: '수유역'}} /></Frame>},
        {label: '모두 편할 때(시험값)', render: () => <Frame key="s7"><CardB hub={EASY_HUB} next="교대 보기" isEasy /></Frame>},
        {label: '한 분 시간 계산 실패', render: () => <Frame key="s8"><CardB hub={GYODAE} next="사당 보기" failed="seoyeon" /></Frame>},
        {label: '불러오는 중', render: () => <Frame key="s9"><CardBLoading /></Frame>},
      ],
    },
    {
      key: 'C',
      idea: '지도를 카드 위쪽에 크게 두고 세 지역 이름표에 "교대 44분·사당 45분·강남 46분"을 한 번에 써요. 아래 고른 지역 칸을 옆으로 넘기면 초록 점과 경로가 따라 옮겨 가요. 결론(“세 분 모두 44분 안에 와요”) 아래 사람별 시간을 얼굴과 분으로 한 줄에 보여 주고, 자세한 이동은 접어 둬요',
      refs: 'R11 R12 H04, 네이버 지도 장소 넘기기, 버드 회색 면 카드',
      risk: '넘기기를 모르는 사람이 있어요(끝자락·점·이름표로 보완, 말로 "다른 지역도 보여 줘"도 그대로 돼요). 지역 흐름이 바뀌어 UT 필수',
      render: () => <Frame key="s10">{sayC(GYODAE)}<CardC at={0} /></Frame>,
      states: [
        {label: '사람별 이동 펼침', render: () => <Frame key="s11">{sayC(GYODAE)}<CardC at={0} isOpen /></Frame>},
        {label: '사당으로 넘긴 뒤', render: () => <Frame key="s12">{sayC(GYODAE)}<CardC at={1} /></Frame>},
        {label: '강남(마지막)', render: () => <Frame key="s13">{sayC(GYODAE)}<CardC at={2} /></Frame>},
        {
          label: '다른 지역 요청(말로)',
          render: () => (
            <Chat key="m101" placeholder="다른 지역이 좋으면 말해 주세요">
              <Turn><MySays>다른 지역도 보여 줘</MySays></Turn>
              <Turn>{sayC(SADANG, true)}<CardC at={1} /></Turn>
            </Chat>
          ),
        },
        {
          label: '찾아 둔 가게가 없는 지역 요청',
          render: () => (
            <Chat key="m102" placeholder="다른 지역이 좋으면 말해 주세요">
              <Turn>{sayC(GYODAE)}<CardC at={0} /></Turn>
              <Turn><MySays>이수 쪽은 안 돼?</MySays></Turn>
              <Turn>
                <AgentSays>이수에는 아직 찾아 둔 가게가 없어요. 사당, 교대, 강남 중에서 고를 수 있어요.</AgentSays>
                <Row gap="chips" style={{flexWrap: 'wrap'}}>{ALL.map((h) => <Chip key={h.id} label={`${h.name}${josa(h.name, '으로', '로')} 바꿔 줘`} />)}</Row>
              </Turn>
            </Chat>
          ),
        },
        {label: '찾는 중', render: () => <Frame key="s14" header={loadingHeader}><CardCLoading /></Frame>},
        {label: '지역 찾기 실패', render: () => <Frame key="s15"><AgentSays>만날 지역을 계산하지 못했어요.</AgentSays><CardCError /></Frame>},
        {label: '한 분 시간 계산 실패', render: () => <Frame key="s16">{sayC(GYODAE)}<CardC at={0} failed="seoyeon" /></Frame>},
        {label: '두 분만 모였을 때(서연 님 대기)', render: () => <Frame key="s17">{sayC({...GYODAE, legs: GYODAE.legs.filter((l) => l.who !== 'seoyeon')})}<CardC at={0} waiting="seoyeon" /></Frame>},
        {label: '긴 역 이름(시험값)', render: () => <Frame key="s18">{sayC(LONG_HUB)}<CardC at={1} list={[GYODAE, LONG_HUB, GANGNAM]} /></Frame>},
        {label: '글자 크게(200%)', render: () => <LargeText key="s19"><div style={{padding: 'var(--pa-space-gutter)'}}><CardC at={0} /></div></LargeText>},
      ],
    },
  ],
  details: [
    '[C] 지금 → C: 지도 160(모서리 12, 카드 안 마진) → 카드 위쪽에 마진 밖까지 닿는 지도 200(모서리는 카드 16을 따름). 세 지역(교대·사당·강남)을 한 지도에 함께 찍음',
    '[C] 지도 이름표: 지금은 고른 지역 하나만 "교대" → 세 지역 모두 "교대 44분·사당 45분·강남 47분"(가장 먼 분 시간). 고른 곳만 초록 점 24 + 초록 이름표 + 점선 경로, 나머지는 회색 점 + 흰 이름표',
    '[C] 교대·강남 점이 17px밖에 안 떨어져 이름표 방향을 나눔(교대 아래, 강남 위, 사당 왼쪽). 강남 이름표와 겹치던 "수유역" 이름표는 점 오른쪽으로 옮김',
    '[C] 지도 위 유리 버튼: "지도 크게 보기"(map 20, 지름 44)를 지도 오른쪽 아래 안쪽 12에. 후보 지도(G14 C)의 "교대역으로 가운데 맞추기"도 오른쪽, 가게 카드 위 12에 둬서 자리를 맞춤',
    '[C] 지금 제목 "교대역 근처"(lg 굵게) + StatusChip "환승 최대 1회"(체크) → 고른 지역 칸 안: "교대역 근처" 라벨 16 굵게 + 회색 Tag "환승 최대 1회"(체크 없음, 정보라서)',
    '[C] 지금 회색 본문 "3분 모두 44분 안에 와요 · 서로 22분 차이" → 결론을 카드 제목 subtitle 18/24 굵게 "세 분 모두 44분 안에 와요", 아래 본문 14 회색 "서로 22분 차이"(같은 글을 둘로 나눔, "3분"은 "세 분"으로)',
    '[C] 사람별 시간 한 줄 추가: 얼굴 24(사람 색) + "44분"(라벨 16 굵게, 고정폭 숫자), 먼 분이 왼쪽. 지금은 "사람별 이동 보기"를 펼쳐야 보였음. 2026-12-15 요청(처음엔 한 줄만)은 지키고 자세한 이동은 접어 둠',
    '[C] "사람별 이동 보기"(지금 글 그대로) 줄 높이 44, 꺾쇠 16, 펼치면 사람 줄(얼굴 28 · 이름 · "수유역 · 지하철 환승 1회"(subway 16) · 오른쪽 분 · 4px 막대) + "모두 거리와 노선으로 어림한 시간이에요."',
    '[C] 고른 지역 칸: 흰 면 + 강조 테두리 1.5(고름 표시, 정한 것 13), 모서리 12, 안쪽 12. 옆 지역은 회색 끝자락 20만 보여 넘길 수 있음을 알림(이름·시간은 지도 이름표에)',
    '[C] 지금 버튼 둘 "다른 지역 보기"(테두리) + "교대로 정하기" → 넘기기와 점 6(현재 16 길게)으로 다른 지역을 보고, 버튼은 채움 md 40 "교대로 정하기" 하나(카드 안 버튼 md, 정한 것 13). 넘기면 "사당으로 정하기"로 바뀜',
    '[C] 그린이 말은 앱 글 그대로: "교대역 근처는 어때요? 대중교통을 타는 2명 중 1명은 환승 없이 올 수 있어요."(reducer showRegion과 같은 계산)',
    '[상태] 다른 지역 요청(말로): "다른 지역도 보여 줘" → "그럼 사당역 근처는 어때요? 대중교통을 타는 분은 모두 환승 없이 올 수 있어요." + 사당으로 넘긴 카드. 넘기기를 몰라도 지금처럼 말로 바꿀 수 있음',
    '[상태] 찾아 둔 가게가 없는 지역(이수 등): 앱 글 그대로 "이수에는 아직 찾아 둔 가게가 없어요. 사당, 교대, 강남 중에서 고를 수 있어요." + 칩 "교대로 바꿔 줘"·"사당으로 바꿔 줘"·"강남으로 바꿔 줘"',
    '[상태] 찾는 중: 헤더 상태 "생각 중이에요"(정한 것 11) + 진행 줄 "세 분 출발지에서 교대·사당·강남까지 걸리는 시간을 재고 있어요" + 같은 모양 회색 막대(지도 200, 칸, 버튼)',
    '[상태] 지역 찾기 실패: 경고 24 + "만날 지역을 찾지 못했어요" + "세 분 출발지에서 오는 시간을 계산하는 중에 연결이 끊겼어요. 세 분 조건은 그대로예요." + "다시 찾기"(refresh). 실패 순서(안 된 것 → 바뀐 것 없음 → 다시 하는 방법)',
    '[상태] 한 분 시간 계산 실패: 결론을 "두 분은 32분 안에 와요"로, 사람 줄에 서연 "-", 경고 16 + "수유역에서 오는 시간을 계산하지 못했어요. 두 분 시간은 그대로예요." + "다시 계산하기"',
    '[상태] 두 분만 모였을 때: "두 분 모두 32분 안에 와요" + 서연 점선 얼굴 "고르는 중" + "서연 님이 조건을 고르면 다시 계산해요."',
    '[상태] 긴 역 이름(시험값 "총신대입구(이수)역 근처"): 이름과 태그가 한 줄에 안 들어가면 태그가 아래 줄로 내려감(자르지 않음)',
    '[상태] 글자 크게(200%): 결론·이름표가 줄을 바꿔도 잘리지 않음. 버튼 글만 한 줄에서 잘려 공통 버튼에 두 줄 허용을 요청함',
    '[A·B·C] 조사 자동: 교대로·사당으로·강남으로(받침 ㄹ은 "로")',
    '[A·B·C] 지도 자리: 앱 데이터 좌표(ORIGINS, HUBS)로 수유(북)·잠실(동)·안양(남서) 방향이 실제와 같음. 한강 띠를 옅게 그림. 역 원 안 아이콘 12 → 16, 지도 이름표 안 아이콘은 뺌(정한 것 13: 12는 작은 꺾쇠만)',
    '[움직임] 지역 칸·"사람별 이동 보기" 줄 누름 → Press card(0.985, 100ms 누름 · 150ms 풀림)',
    '[움직임] "사람별 이동 보기" 펼침 → Expand(높이 250ms, 글 50ms 늦게) + Chevron 180도 200ms, 접을 때 200ms',
    '[움직임] 옆 지역으로 넘김 → 지도 고른 점·경로·이름표가 300ms standard로 옮겨 감, 점 6 → 16 길이도 300ms(PageDots), 버튼 글 "사당으로 정하기"는 Swap 200ms',
    '[움직임] 찾는 중 → 헤더 상태 줄 useWaitStage(300ms 안에 끝나면 안 보임, 6초 넘으면 "조금 오래 걸리고 있어요"), 움직임 줄이기면 부품이 알아서 투명도만 150ms',
  ],
  remaining: [
    'C를 실제 앱에 넣으려면 지역 카드가 세 지역을 한 번에 받아야 해요(지금 RegionCard는 hubs를 받지만 첫 지역만 그림). 넘길 때 "다른 지역 보기"와 같은 기록(region_change_request)을 남길지 팀이 정해야 해요.',
    '넘기기는 정적 그림이에요. 손가락 넘김(scroll-snap)과 지도 점·경로가 옮겨 가는 움직임(motion.tsx DUR.large 300ms standard, 움직임 줄이기면 150ms 투명도)은 운영 구현 때 넣어야 해요.',
    '버튼 글 "교대로 정하기"가 200% 글자·320 폭에서 한 줄로 잘려요. 공통 Btn이 두 줄을 허용해야 해요(통합 담당에 요청).',
    '한 분 시간 계산 실패 때 지도에는 그 분 경로가 그대로 그려져 있어요. 실제 지도에서는 그 분 출발지 점을 회색으로 낮춰야 해요.',
    '막대 색 기준(10분·20분 차이)은 fixtures의 ease 값이에요. 팀이 기준을 바꾸면 막대 색도 같이 바뀌어요.',
    '한강 띠 색(#D6E4F5)은 토큰에 없어 시안 RAW 값으로 뒀어요. 실제 앱은 네이버 지도라 필요 없어요.',
  ],
};
