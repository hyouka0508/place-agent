/**
 * G14 후보 지도·핀(새 묶음). 지역 카드 B의 지도 썸네일, 후보 카드 B의 "지도" 글 버튼을 누르면 여는 큰 지도입니다.
 * 지금 앱의 CandidateMap(카드 안 지도, 교대 후보는 좌표가 없어 안 그려짐)을 대신하는 화면이라 대화 흐름은 바꾸지 않습니다.
 * 세 안: A 대화 위 시트 / B 걷는 거리 원 + 가까운 순 목록 / C 화면 가득 지도 + 핀을 누르면 아래 가게 카드.
 */
import type {ReactNode} from 'react';
import {AppIcon, GlassIconButton, LiquidGlass} from '../../index';
import {AgentSays, Btn, Col, Hairline, MockCard, RankDot, Row, SheetFrame, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, IconLine, Turn} from './_polish';
import {CANDIDATES, PIN_XY, type Candidate} from './places/data';
import {PlacesMap, type MapPin} from './places/map';
import {FitLine, Meta, PressRow, ReasonLine, metaParts, Thumb, clamp1, clamp2, metaShort} from './places/ui';

const top3 = CANDIDATES.slice(0, 3);
const pins = (on?: number, withSub?: boolean, skip?: string): MapPin[] =>
  top3
    .map((c, i) => ({c, i}))
    .filter(({c}) => c.id !== skip)
    .map(({c, i}) => ({n: i + 1, at: PIN_XY[c.id], name: c.short, sub: withSub ? `${c.walk}분` : undefined, isOn: on === i + 1, isDim: on !== undefined && on !== i + 1}));

/** 화면 가득(대화 밖) 틀. */
const Screen = ({children}: {children: ReactNode}) => <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--pa-color-map-bg)'}}>{children}</div>;

/** 위쪽 떠 있는 줄: 닫기(유리 원 44) + 가운데 제목 알약(유리). 유리는 이 둘뿐. */
function TopBar({title, back}: {title: string; back?: boolean}) {
  return (
    <Row style={{position: 'absolute', top: 'var(--pa-space-component)', insetInline: 'var(--pa-space-gutter)', justifyContent: 'space-between', zIndex: 3}}>
      <GlassIconButton icon={back ? 'back' : 'close'} label={back ? '대화로 돌아가기' : '지도 닫기'} tone="strong" elevation="floating" />
      <LiquidGlass tone="strong" shape="pill" elevation="floating" isRow vAlign="center" height={44} paddingInline={4}>
        <T role="label" weight="bold" style={{whiteSpace: 'nowrap'}}>{title}</T>
      </LiquidGlass>
      <span style={{width: 'var(--pa-touch-target)'}} aria-hidden />
    </Row>
  );
}

/* ================= A: 대화 위 시트 ================= */

function ListRow({c, rank}: {c: Candidate; rank: number}) {
  return (
    <PressRow label={`${rank}순위 ${c.short} 자세히 보기`} minHeight={56}>
      <RankDot n={rank} />
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight="bold" style={clamp2}>{c.name}</T>
        <T role="caption" tone="secondary">{`${c.category} · ${metaShort(c)}`}</T>
      </Col>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </PressRow>
  );
}

function SheetA() {
  return (
    <Chat placeholder="더 조용한 곳처럼 말해도 돼요" overlay={
      <SheetFrame title="후보 위치" height="80%">
        <PlacesMap mode="places" height={260} label="교대역과 후보 3곳 위치" pins={pins(undefined, false)} />
        <Col gap="tight">
          {top3.map((c, i) => (
            <div key={c.id}>
              {i > 0 && <Hairline />}
              <ListRow c={c} rank={i + 1} />
            </div>
          ))}
        </Col>
      </SheetFrame>
    }>
      <Turn>
      <AgentSays>교대역 근처에서 세 분 조건에 맞는 곳 3곳을 찾았어요.</AgentSays>
      <MockCard><T role="label" weight="bold">교대역 근처 후보 3곳</T></MockCard>
      </Turn>
    </Chat>
  );
}

/* ================= B: 걷는 거리 원 + 가까운 순 ================= */

function ScreenB() {
  const byWalk = top3.map((c, i) => ({c, rank: i + 1})).sort((a, b) => a.c.walk - b.c.walk || a.rank - b.rank);
  return (
    <Screen>
      <PlacesMap mode="places" height="62%" radius={0} label="교대역에서 걸어서 5분 거리와 후보 3곳" pins={pins(undefined, true)} ring={{r: 132, label: '걸어서 5분'}} />
      <TopBar title="역에서 가까운 순" back />
      <div style={{position: 'absolute', insetInline: 0, bottom: 0, height: '42%', backgroundColor: 'var(--color-background-body, #fff)', borderRadius: '24px 24px 0 0', boxShadow: 'var(--pa-shadow-2)', padding: 'var(--pa-space-gutter)', paddingTop: 'var(--pa-space-block)', display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-component)'}}>
        <Col gap="tight">
          <T role="title" weight="bold" as="h2">세 곳 모두 역에서 3분 안이에요</T>
          <T role="body" tone="secondary">가장 먼 가게도 교대역 14번 출구에서 3분이에요.</T>
        </Col>
        <Col gap="tight">
          {byWalk.map(({c, rank}, i) => (
            <div key={c.id}>
              {i > 0 && <Hairline />}
              <PressRow label={`${c.short} 자세히 보기`} minHeight={56}>
                <Col gap="tight" style={{width: 48, alignItems: 'center'}}>
                  <AppIcon name="walk" size="sm" tone="secondary" />
                  <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${c.walk}분`}</T>
                </Col>
                <Col gap="tight" style={{flex: 1}}>
                  <T role="label" weight="bold" style={clamp1}>{c.short}</T>
                  <T role="caption" tone="secondary">{`${rank}순위 · ${c.exit} · ${c.price}`}</T>
                </Col>
                <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
              </PressRow>
            </div>
          ))}
        </Col>
      </div>
    </Screen>
  );
}

/* ================= C: 화면 가득 지도 + 핀 카드 ================= */

function PinCard({c, rank, noCoord}: {c: Candidate; rank: number; noCoord?: boolean}) {
  return (
    <div style={{flex: 1, minWidth: 0, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-surface, #fff)', boxShadow: 'var(--pa-shadow-2)', padding: 'var(--pa-space-gutter)', display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-component)'}}>
      <Row gap="component" align="flex-start">
        <Thumb c={c} rank={rank} />
        <Col gap="tight" style={{flex: 1, minWidth: 0}}>
          <ReasonLine text={c.reason} />
          <T role="subtitle" weight="bold" as="h2" style={clamp2}>{c.name}</T>
          <Meta parts={metaParts(c, true)} />
        </Col>
      </Row>
      {noCoord ? <IconLine icon="info">정확한 위치가 없어 지도에는 안 보여요.</IconLine> : <FitLine c={c} />}
      <Row gap="chips">
        <div style={{flex: 1}}><Btn label="추천 근거" kind="secondary" size="md" /></div>
        <div style={{flex: 1}}><Btn label="상세보기" size="md" /></div>
      </Row>
    </div>
  );
}

const SidePeek = ({side}: {side: 'left' | 'right'}) => (
  <div aria-hidden style={{width: 12, flexShrink: 0, borderRadius: side === 'right' ? '16px 0 0 16px' : '0 16px 16px 0', backgroundColor: 'var(--color-background-surface, #fff)', boxShadow: 'var(--pa-shadow-2)'}} />
);

function ScreenC({at = 0, noCoord, mapFailed}: {at?: number; noCoord?: boolean; mapFailed?: boolean}) {
  const c = top3[at];
  return (
    <Screen>
      {mapFailed ? (
        <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--pa-space-section)', paddingBottom: 280}}>
          <Col gap="component" style={{alignItems: 'center', textAlign: 'center'}}>
            <AppIcon name="map" size="lg" tone="secondary" />
            <Col gap="text" style={{alignItems: 'center'}}>
              <T role="label" weight="bold">지도를 불러오지 못했어요</T>
              <T role="body" tone="secondary" isMultiline>{'후보와 순서는 그대로예요.\n아래 목록으로 볼 수 있어요.'}</T>
            </Col>
            <TextBtn label="지도 다시 불러오기" icon="refresh" />
          </Col>
        </div>
      ) : (
        <PlacesMap mode="places" height="100%" radius={0} label="교대역과 후보 3곳 위치" pins={pins(at + 1, false, noCoord ? c.id : undefined)} />
      )}
      <TopBar title="교대역 근처 후보 3곳" />
      <div style={{position: 'absolute', insetInline: 0, bottom: 'calc(var(--pa-space-gutter) + 24px)', zIndex: 3, display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-component)'}}>
        {/* 지도 위 유리 버튼: 지역 카드 C의 '지도 크게 보기'와 같이 오른쪽 아래, 가게 카드 위 12. */}
        {!mapFailed && (
          <div style={{alignSelf: 'flex-end', marginInlineEnd: 'var(--pa-space-gutter)'}}>
            <GlassIconButton icon="subway" label="교대역으로 가운데 맞추기" tone="strong" elevation="floating" iconSize="md" />
          </div>
        )}
        <Row gap="chips" align="stretch" style={{paddingInlineStart: at > 0 ? 0 : 'var(--pa-space-gutter)', paddingInlineEnd: at < 2 ? 0 : 'var(--pa-space-gutter)'}}>
          {at > 0 && <SidePeek side="left" />}
          <PinCard c={c} rank={at + 1} noCoord={noCoord} />
          {at < 2 && <SidePeek side="right" />}
        </Row>
      </div>
    </Screen>
  );
}

/* ================= 묶음 ================= */

export const group: Group = {
  id: 'g14',
  title: '후보 지도·핀',
  pick: 'C',
  chosen: 'C',
  chosenNote: 'C안으로(재원 님).',
  why: '지도는 보고 싶을 때만 여는 화면이라 대화 흐름을 바꾸지 않아요. 핀을 누르면 그 가게 카드가 바로 아래 떠서, 어디 있는지와 왜 골랐는지를 한 번에 볼 수 있어요(네이버 지도·카카오맵과 같은 익숙한 방식).',
  now: ['g7-candidates'],
  nowNote: '지금은 후보 카드 위 작은 지도(CandidateMap)뿐이고, 교대 후보는 좌표가 없어 그 지도도 안 그려져요. 큰 지도 화면은 없어요.',
  variants: [
    {
      key: 'A',
      idea: '대화 위 흰 시트(80%)에 지도 260 + 후보 목록. 닫으면 바로 대화로',
      refs: 'R12, 지금 앱 시트(PlaceDetailSheet)',
      risk: '지도가 작아 핀 이름이 겹치기 쉬워요. 목록이 후보 카드와 같은 내용을 반복해요',
      render: () => <SheetA key="s1" />,
    },
    {
      key: 'B',
      idea: '화면 가득 지도에 교대역 걸어서 5분 원을 그리고, 핀마다 걷는 시간. 아래 흰 면에 "역에서 가까운 순" 목록과 결론 한 줄',
      refs: '네이버 지도 도보 반경, 버드 결과 순서(결론 → 항목)',
      risk: '걷는 시간은 순위 기준이 아니라 순서가 후보 카드와 달라 헷갈릴 수 있어요',
      render: () => <ScreenB key="s2" />,
    },
    {
      key: 'C',
      idea: '화면 가득 지도 + 위쪽 유리 닫기·제목 알약. 핀을 누르면 핀이 32로 커지고 아래에 그 가게 카드(썸네일 64, 이유, 조건 줄, 추천 근거·상세보기)가 떠요. 카드를 옆으로 넘기면 다음 핀으로',
      refs: '네이버 지도·카카오맵 장소 카드, liquidglass(떠 있는 것만 유리), 버드 탭바·뒤로 버튼만 유리',
      risk: '지도 대역이라 실제 네이버 지도에서 핀이 겹칠 때 처리(묶음 핀)가 따로 필요해요',
      render: () => <ScreenC key="s3" />,
      states: [
        {label: '2순위 핀을 누른 뒤', render: () => <ScreenC key="s4" at={1} />},
        {label: '위치가 없는 후보', render: () => <ScreenC key="s5" at={2} noCoord />},
        {label: '지도를 불러오지 못했을 때', render: () => <ScreenC key="s6" mapFailed />},
      ],
    },
  ],
  details: [
    '[C] 새 화면(지금은 큰 지도 없음): 화면 가득 지도, 위쪽 12에 유리 닫기 44(close 24) + 가운데 유리 제목 알약 44 "교대역 근처 후보 3곳"(라벨 16 굵게). 유리는 이 둘과 "교대역으로 가운데 맞추기"뿐',
    '[C] "교대역으로 가운데 맞추기"(subway 20, 유리 44): 오른쪽 16, 가게 카드 위 12. 지역 카드(G5 C) 지도의 "지도 크게 보기"와 같은 오른쪽 아래 자리',
    '[C] 핀: 숫자 원 24(흰 테두리 2, 1순위 파랑, 나머지 검정) + 짧은 이름표 24, 그림자 1(지도 핀, 정한 것 13). 고른 핀은 28에서 PopScale 1.15로 커짐(약 32), 나머지는 핀과 이름표 모두 회색으로 낮춤(1순위 파란 이름표도 회색으로)',
    '[C] 가게 카드: 불투명 흰 면(모서리 16, 그림자 2, 안쪽 16), 썸네일 64(1:1, 모서리 8) + 순위 원 + 이유 줄(주황·초록, G7과 같음) + 이름 subtitle 18 굵게 2줄 + "국물·탕·찌개 · 6번 출구에서 걸어서 2분 · 1인 2만~3만 원"',
    '[C] 조건 줄: 공통 ConditionCount sm "조건 7/9 충족" + "미리 알아둘 점 2개"(G7 B와 같음)',
    '[C] 버튼 둘 md 40: "추천 근거"(회색) + "상세보기"(채움). 앱 버튼 글 그대로(1차의 "이유 보기"·"자세히 보기"를 되돌림)',
    '[C] 옆 카드 끝자락 12를 보여 넘길 수 있다는 걸 알림. 넘기면 지도 핀도 바뀜',
    '[C] 역 표시: 초록 원 24(--pa-color-map-center) 안 지하철 16 + 초록 이름표 "교대역"',
    '[상태] 위치가 없는 후보: 핀을 그리지 않고 카드에 info 16 + "정확한 위치가 없어 지도에는 안 보여요."(지금 앱은 좌표가 없으면 지도 전체를 숨김)',
    '[상태] 지도 실패: 지도 아이콘 24 + "지도를 불러오지 못했어요" + "후보와 순서는 그대로예요. 아래 목록으로 볼 수 있어요." + "지도 다시 불러오기", 가게 카드는 그대로',
    '[A·B] 고르지 않은 안(대화 위 시트, 걷는 거리 원)은 비교용으로 그대로 둠',
    '[움직임] 후보 핀 누름 → PopScale 1.15(가운데 기준, 살짝 튐 250ms), 가게 카드 줄은 300ms 스크롤로 그 카드로. 카드를 넘기면 핀이 따라 바뀜(150ms, 한쪽 방향만 따라감)',
    '[움직임] 가게 카드·"추천 근거"·"상세보기" 누름 → Press card 0.985 / button 0.97, 유리 닫기·가운데 맞추기 원형 버튼은 Press icon 0.92',
    '[움직임] 화면 열기·닫기 → 화면 전환 300ms(닫기·뒤로 250ms), 움직임 줄이기면 부품이 투명도만',
  ],
  remaining: [
    '교대 후보 좌표가 앱 데이터에 없어요. 지금 핀 자리는 출구와 걷는 시간으로 어림한 값이라, 실제 좌표(PLACE_LOCATIONS)를 넣어야 이 화면을 쓸 수 있어요.',
    '네이버 지도 위에서는 핀이 가까우면 겹쳐요. 묶음 핀(숫자 묶음)이나 이름표 숨김 규칙을 운영 구현 때 정해야 해요.',
    '새 화면이라 G5 지도 썸네일·G7 "지도" 버튼과 연결하는 길(라우팅)과 뒤로 가기 처리가 필요해요.',
    '"교대역으로 가운데 맞추기" 버튼에 맞는 SEED 아이콘이 없어 지하철 아이콘을 썼어요. 팀이 myLocation과 비교해 정해야 해요.',
  ],
};
