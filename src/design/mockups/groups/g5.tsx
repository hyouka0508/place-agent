/**
 * G5 지역 카드(RegionCard, src/cards/RecommendCards.tsx). 명세 §4 G5. 추천 B.
 * 값은 세 사람이 다 모인 뒤 rankHubs로 계산한 교대·사당·강남(모두 거리로 어림한 예상 시간).
 * 세 안은 구조가 다릅니다: A 지금 틀 다듬기 / B 결론 먼저(사람 줄을 펼친 채) / C 지도를 크게 두고 지역을 옆으로 넘기기.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {AgentProgressLine, AgentSays, B, Btn, Col, Hairline, InfoRow, MockCard, Row, T, Tag, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, Turn} from './_polish';
import {EASY_HUB, GANGNAM, GYODAE, SADANG, diffLine, josa, type Hub, type Leg} from './places/data';
import {PlacesMap, type MapHub} from './places/map';
import {FailedPerson, PersonTime, PressRow, Skel, WaitingPerson} from './places/ui';

const ID = (h: Hub) => h.id as MapHub['id'];
const people = (n: number) => (n === 3 ? '세 분' : n === 2 ? '두 분' : `${n}명`);
const transferTag = (h: Hub) => (h.transfers ? `환승 최대 ${h.transfers}회` : '환승 없이');
const byFar = (legs: Leg[]) => [...legs].sort((a, b) => b.minutes - a.minutes);
const toHub = (h: Hub) => `${h.name}${josa(h.name, '으로', '로')} 정하기`;
const Frame = ({children, placeholder = '다른 지역이 좋으면 말해 주세요'}: {children: ReactNode; placeholder?: string}) => <Chat placeholder={placeholder}><Turn>{children}</Turn></Chat>;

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
        <AppIcon name="chevronDown" size="sm" tone="secondary" style={isOpen ? {transform: 'rotate(180deg)'} : undefined} />
      </PressRow>
      {isOpen && (
        <Col gap="text" style={{paddingBottom: 'var(--pa-space-component)'}}>
          {byFar(hub.legs).map((l) => (
            <InfoRow key={l.who} icon={l.mode === 'car' ? 'car' : 'subway'} label={`${l.name} · ${l.origin}`} value={legLine(l)} />
          ))}
          <T role="caption" tone="secondary">'약'이 붙은 시간은 거리로 어림한 값이에요.</T>
        </Col>
      )}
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

/* ================= C: 지도를 크게, 지역은 옆으로 넘기기 ================= */

const ALL: Hub[] = [GYODAE, SADANG, GANGNAM];
/** 교대와 강남이 가까워 이름표가 겹치지 않게 방향을 나눕니다. */
const LABEL_AT: Record<string, MapHub['labelAt']> = {gyodae: 'below', sadang: 'left', gangnam: 'above'};

function RegionMini({hub}: {hub: Hub}) {
  const far = byFar(hub.legs)[0];
  return (
    <button
      type="button"
      aria-pressed
      aria-label={`${hub.station} 근처, 가장 먼 분 ${hub.longest}분`}
      style={{flex: 1, minWidth: 0, minHeight: 96, textAlign: 'left', padding: 'var(--pa-space-component)', borderRadius: 'var(--pa-radius-photo)', border: '1.5px solid var(--color-accent)', backgroundColor: 'var(--color-background-surface, #fff)', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-tight)', boxSizing: 'border-box'}}
    >
      <Row gap="text" style={{justifyContent: 'space-between', width: '100%'}}>
        <T role="label" weight="bold">{`${hub.station} 근처`}</T>
        <Tag label={transferTag(hub)} />
      </Row>
      <T role="title" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`가장 먼 분 ${hub.longest}분`}</T>
      <T role="caption" tone="secondary">{`${far.name} 님 · ${far.origin} · 서로 ${hub.gap}분 차이`}</T>
    </button>
  );
}

/** 옆 카드 끝자락(화면 안에서 끝나는 좁은 칸). */
const MiniPeek = ({hub, side}: {hub: Hub; side: 'left' | 'right'}) => (
  <div aria-hidden style={{flex: '0 0 auto', width: 56, minHeight: 96, borderRadius: side === 'right' ? '12px 0 0 12px' : '0 12px 12px 0', backgroundColor: 'var(--color-background-muted)', padding: 'var(--pa-space-component)', paddingInline: 'var(--pa-space-between-chips)', display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-tight)', boxSizing: 'border-box'}}>
    <T role="label" weight="bold">{hub.name}</T>
    <T role="caption" tone="secondary">{`${hub.longest}분`}</T>
  </div>
);

function CardC({at}: {at: number}) {
  const hub = ALL[at];
  const prev = ALL[at - 1];
  const next = ALL[at + 1];
  const edge = 'calc(var(--pa-space-gutter) * -1)';
  return (
    <MockCard padding={false}>
      <PlacesMap
        mode="region"
        height={232}
        radius={0}
        label="세 분 출발지와 후보 지역 세 곳을 나타낸 지도"
        hubs={ALL.map((h) => ({id: ID(h), label: h === hub ? `${h.name} ${h.longest}분` : h.name, isOn: h === hub, labelAt: LABEL_AT[h.id]}))}
        routesTo={ID(hub)}
        expandLabel="지도 크게 보기"
      />
      <Col gap="component" style={{padding: 'var(--pa-space-gutter)'}}>
        <Row gap="chips" align="stretch" style={{marginInlineStart: prev ? edge : 0, marginInlineEnd: next ? edge : 0}}>
          {prev && <MiniPeek hub={prev} side="left" />}
          <RegionMini hub={hub} />
          {next && <MiniPeek hub={next} side="right" />}
        </Row>
        <Row style={{justifyContent: 'center', gap: 'var(--pa-icon-gap-sm)'}} aria-hidden>
          {ALL.map((h, i) => (
            <span key={h.id} style={{width: i === at ? 16 : 6, height: 6, borderRadius: 6, backgroundColor: i === at ? 'var(--color-text-primary)' : 'var(--pa-color-radio-border)'}} />
          ))}
        </Row>
        <Btn label={toHub(hub)} size="lg" />
      </Col>
    </MockCard>
  );
}

const introC = <AgentSays>옆으로 넘겨 세 지역을 비교해 보세요.</AgentSays>;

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
      render: () => <Frame placeholder="궁금한 걸 물어봐도 돼요">{introA}<CardA hub={GYODAE} /></Frame>,
      states: [{label: '사람별 이동 펼침', render: () => <Frame placeholder="궁금한 걸 물어봐도 돼요"><CardA hub={GYODAE} isOpen /></Frame>}],
    },
    {
      key: 'B',
      idea: '결론이 제목(“세 분 모두 44분 안에 와요”) → 사람 줄 셋을 펼친 채로(먼 분이 위, 막대로 길이 비교) → 가정 한 줄 → 다른 지역과 차이 한 문장 → 버튼 하나 + 다음 지역 글 버튼',
      refs: 'R11 R13 R14 R15 H01 K01, 네이버 버드 결과 순서(결론 → 항목 → 그래서 → 가정)',
      risk: '카드가 A보다 약 90px 길어요. 지도는 72 썸네일로 줄어 눌러야 크게 보여요(G14)',
      render: () => <Frame><CardB hub={GYODAE} other={SADANG} next="사당 보기" /></Frame>,
      states: [
        {label: '사당 보기 뒤(환승 없음)', render: () => <Frame><CardB hub={SADANG} other={GYODAE} next="강남 보기" /></Frame>},
        {label: '마지막 지역(강남)', render: () => <Frame><CardB hub={GANGNAM} other={GYODAE} next="교대 다시 보기" /></Frame>},
        {label: '두 분만 모였을 때(서연 님 대기)', render: () => <Frame><CardB hub={{...GYODAE, longest: 32, gap: 10, legs: GYODAE.legs.filter((l) => l.who !== 'seoyeon')}} next="사당 보기" waiting={{who: 'seoyeon', name: '서연', origin: '수유역'}} /></Frame>},
        {label: '모두 편할 때(시험값)', render: () => <Frame><CardB hub={EASY_HUB} next="교대 보기" isEasy /></Frame>},
        {label: '한 분 시간 계산 실패', render: () => <Frame><CardB hub={GYODAE} next="사당 보기" failed="seoyeon" /></Frame>},
        {label: '불러오는 중', render: () => <Frame><CardBLoading /></Frame>},
      ],
    },
    {
      key: 'C',
      idea: '지도를 카드 위쪽 232로 크게 두고 세 지역을 한 번에 찍어요. 아래 지역 카드를 옆으로 넘기면 지도 초록 점과 경로가 따라 바뀌어요. “다른 지역 보기” 버튼이 없어져요',
      refs: 'R11 R12 H04, 네이버 지도 장소 넘기기, 버드 회색 면 카드',
      risk: '넘기기를 모르는 사람이 있어요(점 표시로 보완). 사람별 시간은 가장 먼 분 한 명만 보여요. 지역 흐름이 바뀌어 UT 필수',
      render: () => <Frame>{introC}<CardC at={0} /></Frame>,
      states: [
        {label: '사당으로 넘긴 뒤', render: () => <Frame><CardC at={1} /></Frame>},
        {label: '강남(마지막)', render: () => <Frame><CardC at={2} /></Frame>},
      ],
    },
  ],
  details: [
    '[B] 제목 역할 바꿈: 지금 "교대역 근처"(제목) + "3분 모두 44분 안에 와요"(본문 회색) → 지역 이름은 핀 아이콘 16(초록) + 라벨 16/22 굵게로 내리고, 결론 "세 분 모두 44분 안에 와요"를 title 20/27 굵게로 올림',
    '[B] 사람 수 표기 "3분 모두"(사람 수와 분이 헷갈림) → "세 분 모두", 두 명이면 "두 분 모두"',
    '[B] 사람별 이동을 접지 않음: 지금 "사람별 이동 보기"를 눌러야 보이던 3줄을 펼친 채로, 먼 분이 위(44 → 32 → 22분)',
    '[B] 사람 줄: 얼굴 28(사람 색) + 이름 라벨 16/22 굵게 + 캡션 13/18 "수유역 · 지하철 환승 1회"(subway·car 아이콘 12) + 오른쪽 분 16/22 굵게 고정폭 숫자, 줄 높이 44 이상',
    '[B] 막대 4px(가장 긴 시간 대비 길이) 추가: 편해요 파랑(--pa-color-map-route), 조금 멀어요 회색(--color-icon-secondary), 멀어요 빨강(--pa-color-critical). 이름 칸에 맞춰 왼쪽 40 들임',
    '[B] "편해요" 글은 빼고 조금 멀어요·멀어요만 시간 아래 캡션으로(같은 말 반복 없앰)',
    '[B] "약" 세 번 + 설명 → 가정 한 줄 "모두 거리와 노선으로 어림한 시간이에요."(캡션 13/18 회색)',
    '[B] 다른 지역과 차이 한 문장 추가: 회색 면(--color-background-muted, 모서리 12, 안쪽 12) "사당보다 평균 2분 덜 걸려요. 식당 수는 같아요." 숫자만 굵게, 값은 코드로 계산',
    '[B] 지도 160 → 72 썸네일(모서리 12, 오른쪽 위). 누르면 G14 큰 지도. 썸네일은 이름표 없이 점만 + 오른쪽 아래 흰 원 20 안 지도 아이콘 12',
    '[B] 버튼 둘 반반 → 채움 "교대로 정하기" lg 52 하나 + 회색 글 버튼 "사당 보기"(44). "다른 지역 보기" 대신 다음 지역 이름을 바로 씀, 마지막이면 "교대 다시 보기"',
    '[A·B·C] 조사 자동: 교대로·사당으로·강남으로(받침 ㄹ은 "로")',
    '[A·B·C] 지도 모임 지역: 파랑 점 → 초록(--pa-color-map-center) 24 점 + 초록 이름표(팀 결정). 출발지는 파랑 16 점 + 흰 이름표 24, 점 테두리 흰 3(--pa-map-dot-border)',
    '[A·B·C] 지도 자리: 고정 그림 좌표 → 앱 데이터 좌표(ORIGINS, HUBS)로 잡아 수유(북)·잠실(동)·안양(남서) 방향이 실제와 같음. 한강 띠를 옅게 그림',
    '[A] 지도 높이 160 → --pa-map-height 170, 모서리 --pa-radius-photo 12, 크게 보기 유리 버튼(지도 위 떠 있는 것이라 유리 유지)',
    '[A] 태그 "환승 없이"(StatusChip done + 체크 아이콘) → 회색 Tag 22 "환승 최대 1회"(완료 상태가 아니라 정보라 체크 뺌)',
    '[A] 접는 줄 높이 40 → 44, 꺾쇠 chevronDown 16, 펼치면 180도 회전',
    '[A] 펼친 줄 값에 노선 넣음: "지하철 약 44분" → "4호선→3호선 약 44분 · 환승 1회"',
    '[C] 지역 카드 옆 넘기기: 고른 카드 흰 바탕 + 파랑 테두리 1.5, 옆 카드는 회색 면 끝자락 56. 넘기면 지도 초록 점과 점선 경로가 옮겨 감. 위치 점 6(현재 16 길게)',
    '[C] 교대·강남 점이 17px밖에 안 떨어져 이름표 방향을 나눔(교대 아래, 강남 위, 사당 왼쪽)',
    '[상태] 불러오는 중: 진행 문구 "세 분 출발지에서 교대·사당·강남까지 걸리는 시간을 재고 있어요"(반짝임, 동작 줄이기면 멈춤) + 카드 모양 회색 막대',
    '[상태] 시간 계산 실패: 그 사람 줄만 "수유역에서 오는 시간을 계산하지 못했어요." + "다시 계산하기"(refresh 16), 결론은 "두 분은 32분 안에 와요"로 나머지만 말함',
    '[상태] 두 분만 모였을 때: 서연 님 줄을 점선 얼굴 + "조건을 고르고 있어요"로 두고, 가정 줄을 "서연 님이 조건을 고르면 다시 계산해요."로 바꿈',
  ],
  remaining: [
    '버튼 문구 "사당 보기"·"교대 다시 보기"는 chatButtons.ts와 agent-prompt.ts의 버튼 이름표(stageText)까지 바꿔야 실제 앱에 들어가요. 시안만 바꿨어요.',
    '막대 색 기준(10분·20분 차이)은 fixtures의 ease 값이에요. 팀이 기준을 바꾸면 막대 색도 같이 바뀌어요.',
    'C의 넘기기는 정적 그림이에요. 손가락 넘김(scroll-snap)과 지도 점 이동 애니메이션은 운영 구현 때 넣어야 해요.',
    '큰 글자: 토큰이 px라 시스템 글자 크기를 따라가지 않아요. 지금은 320px 화면에서만 줄바꿈을 확인했어요.',
    '한강 띠 색(#D6E4F5)은 토큰에 없어 시안 RAW 값으로 뒀어요. 실제 앱은 네이버 지도라 필요 없어요.',
  ],
};
