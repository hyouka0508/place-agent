/**
 * G11 가게 상세(PlaceDetailScreen). 명세 §4 G11, 추천 A.
 * 실제 흐름의 최종 가게(유성옥 돼지국밥 서초본점, 일반 상세)를 씁니다. 사진·영업시간·메뉴·주차는 그 가게 자료(PLACES)에서 그대로 가져옵니다.
 */
import {photosOf} from '../../../pages/placeDetail/generic/data';
import {PLACES} from '../../../shared/places';
import {GlassIconButton, LiquidGlass} from '../../index';
import {AgentSays, Btn, Col, InfoRow, MapStandIn, PeopleTally, Photo, Row, SP, T} from '../_shared/parts';
import {FINAL, HUBS, photo} from '../_fixtures/data';
import type {Group} from '../types';
import {Chat, IconLine, Turn} from './_polish';

const REC = PLACES[FINAL.id]!.record!;
const PHOTOS = photosOf(REC, ['food', 'interior', 'exterior']);
const SAT = REC.hours.weekly.find((d) => d.day === '토');
const META = `${REC.categoryLabel} · ${REC.station.name} ${REC.station.exit} 걸어서 ${REC.station.walkMinutes}분`;
const TALLY = [
  {label: '맞아요', count: FINAL.ok, tone: 'good' as const},
  {label: '확인 필요', count: FINAL.check, tone: 'check' as const},
  {label: '안 맞아요', count: FINAL.no, tone: 'bad' as const},
];
const LONG_NAME = '유성옥 돼지국밥 서초본점 교대역 6번 출구 1층 별관';

type Tab = '정보' | '메뉴' | '리뷰' | '사진';
function Tabs({now}: {now: Tab}) {
  return (
    <div role="tablist" style={{display: 'flex', borderBottom: '1px solid var(--pa-color-place-tab-divider)', paddingInline: SP.gutter}}>
      {(['정보', '메뉴', '리뷰', '사진'] as Tab[]).map((t) => (
        <span key={t} role="tab" aria-selected={t === now} style={{flex: 1, height: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderBottom: t === now ? '2px solid var(--pa-color-place-tab-selected)' : '2px solid transparent', color: t === now ? 'var(--pa-color-place-tab-selected)' : 'var(--pa-color-place-tab)', fontSize: 'var(--pa-text-label-size)', fontWeight: t === now ? 700 : 500}}>{t}</span>
      ))}
    </div>
  );
}

/** 우리 모임과 맞는 점: 건수 머리 + 확인해 보세요 줄(다른 점 먼저, 비공개 조건은 내용을 쓰지 않음). */
function FitBlock() {
  return (
    <Col gap="component" style={{paddingInline: SP.gutter, paddingBlock: SP.block, borderTop: `8px solid var(--color-background-muted)`}}>
      <Row style={{justifyContent: 'space-between'}}>
        <T role="label" weight="bold" as="h2">우리 모임과 맞는 점</T>
        <T role="caption" tone="secondary">세 분 조건 9개</T>
      </Row>
      <PeopleTally items={TALLY} unit="개" />
      <Col gap="chips">
        {FINAL.diffs.map((d) => <IconLine key={d} icon="info">{d}</IconLine>)}
      </Col>
    </Col>
  );
}

function InfoTab({isEmpty}: {isEmpty?: boolean}) {
  const none = <T role="body" tone="secondary">정보가 없어요</T>;
  return (
    <Col gap="component" style={{padding: SP.gutter, paddingTop: SP.block}}>
      <InfoRow label="영업시간" value={isEmpty ? none : `오늘 ${SAT?.open}~${SAT?.close}`} icon="clock" />
      {!isEmpty && <T role="caption" tone="secondary" style={{textAlign: 'right', marginTop: `calc(-1 * ${SP.chips})`}}>브레이크 타임 {SAT?.breakTime?.replace('-', '~')}</T>}
      <InfoRow label="주차" value={isEmpty ? none : '무료 주차(건물 안 2시간)'} icon="car" />
      <InfoRow label="단체석" value={none} icon="people" />
      <InfoRow label="예약" value={isEmpty ? none : '네이버 예약 가능'} icon="calendar" />
      <InfoRow label="전화" value={isEmpty ? none : REC.phone} icon="phone" />
      {!isEmpty && <MapStandIn height={120} routes={false} label={`${REC.name} 위치를 나타낸 그림`} points={[{x: 0.55, y: 0.5, label: '유성옥', kind: 'hub'}, {x: 0.3, y: 0.35, label: '교대역', kind: 'origin'}]} />}
    </Col>
  );
}

function MenuTab() {
  return (
    <Col style={{paddingInline: SP.gutter}}>
      {REC.menu.slice(0, 4).map((m) => (
        <Row key={m.name} gap="component" style={{paddingBlock: SP.component, borderBottom: '1px solid var(--color-border)'}}>
          <Col gap="tight" style={{flex: 1}}>
            <Row gap="text"><T role="label" weight="bold">{m.name}</T>{m.isSignature && <T role="micro" weight="bold" tone="accent">대표</T>}</Row>
            {m.description && <T role="caption" tone="secondary">{m.description}</T>}
            <T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{m.priceText}</T>
          </Col>
        </Row>
      ))}
    </Col>
  );
}

function DetailA({tab = '정보', isVoting, noPhoto, isEmpty, longName}: {tab?: Tab; isVoting?: boolean; noPhoto?: boolean; isEmpty?: boolean; longName?: boolean}) {
  const name = longName ? LONG_NAME : REC.name;
  const top = (
    <Row style={{position: 'absolute', top: 8, insetInline: SP.gutter, justifyContent: 'space-between', zIndex: 3}}>
      <GlassIconButton icon="back" label="대화로 돌아가기" tone={noPhoto ? 'strong' : 'regular'} />
      <GlassIconButton icon="share" label={`${name} 공유하기`} tone={noPhoto ? 'strong' : 'regular'} />
    </Row>
  );
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)', display: 'flex', flexDirection: 'column'}}>
      {top}
      <div style={{flex: 1, overflow: 'hidden'}}>
        {noPhoto ? <div style={{height: 64}} /> : <Photo src={PHOTOS[0]?.src} alt={`${name} 음식 사진`} ratio="4 / 3" radius="0" />}
        <Col gap="text" style={{padding: SP.gutter, paddingTop: SP.component}}>
          <T role="title" weight="bold" as="h1">{name}</T>
          <T role="body" tone="secondary">{META}</T>
          <T role="caption" tone="secondary">★ {REC.rating?.toFixed(1)} · 방문자 리뷰 {REC.visitorReviewCount}</T>
        </Col>
        <FitBlock />
        <Tabs now={tab} />
        {tab === '메뉴' ? <MenuTab /> : isEmpty && tab !== '정보' ? <T role="body" tone="secondary" style={{padding: SP.gutter}}>아직 정보가 없어요</T> : <InfoTab isEmpty={isEmpty} />}
      </div>
      {!isVoting && (
        <div style={{padding: SP.gutter, paddingTop: SP.component, borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-body, #fff)'}}>
          <Btn label="예약하기" size="lg" />
        </div>
      )}
    </div>
  );
}

/* ---------- B 구조 재편: 반쯤 열린 시트로 ---------- */

function SheetB() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder="고른 곳을 말해도 투표돼요">
        <Turn><AgentSays>후보 3곳을 골랐어요. 사진을 눌러 자세히 볼 수 있어요.</AgentSays></Turn>
      </Chat>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <div role="dialog" aria-label={`${REC.name} 자세히 보기`} style={{position: 'absolute', insetInline: 0, bottom: 0, height: '74%', zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto'}} />
        <Row gap="chips" style={{paddingInline: SP.gutter, overflow: 'hidden'}}>
          {PHOTOS.slice(0, 3).map((p) => <div key={p.src} style={{width: 168, flexShrink: 0}}><Photo src={p.src} alt={p.alt} ratio="1 / 1" /></div>)}
        </Row>
        <Col gap="text" style={{padding: SP.gutter}}>
          <T role="title" weight="bold" as="h2">{REC.name}</T>
          <T role="body" tone="secondary">{META}</T>
          <div style={{marginTop: SP.chips}}><PeopleTally items={TALLY} unit="개" /></div>
        </Col>
        <Col gap="component" style={{paddingInline: SP.gutter}}>
          <InfoRow label="영업시간" value={`오늘 ${SAT?.open}~${SAT?.close}`} />
          <InfoRow label="주차" value="무료 주차" />
        </Col>
        <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 'calc(var(--pa-space-gutter) + 8px)'}}>
          <LiquidGlass tone="regular" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={1} height={60} style={{justifyContent: 'space-between'}}>
            <GlassIconButton icon="share" label="공유하기" elevation="none" />
            <div style={{flex: 1, marginLeft: SP.chips}}><Btn label="이곳에 투표하기" /></div>
          </LiquidGlass>
        </div>
      </div>
    </div>
  );
}

/* ---------- C 대담: 친구들 시점 ---------- */

function PersonCard({who, line, sub}: {who: string; line: string; sub: string}) {
  return (
    <Col gap="text" style={{width: 240, flexShrink: 0, padding: SP.gutter, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-muted)'}}>
      <T role="caption" weight="bold" tone="secondary">{who}에게</T>
      <T role="label" weight="bold" as="p">{line}</T>
      <T role="body" tone="secondary" isMultiline as="p">{sub}</T>
    </Col>
  );
}
function FriendsC() {
  const legs = HUBS[0].legs;
  return (
    <div style={{position: 'relative', height: '100%', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Row style={{position: 'absolute', top: 8, insetInline: SP.gutter, justifyContent: 'space-between', zIndex: 3}}>
        <GlassIconButton icon="back" label="대화로 돌아가기" />
        <GlassIconButton icon="share" label="공유하기" />
      </Row>
      <Photo src={photo(FINAL.id)} alt={`${REC.name} 대표 사진`} ratio="4 / 3" radius="0" />
      <Col gap="text" style={{padding: SP.gutter}}>
        <T role="title" weight="bold" as="h1">{REC.name}</T>
        <T role="body" tone="secondary">{META}</T>
      </Col>
      <T role="label" weight="bold" as="h2" style={{paddingInline: SP.gutter, marginTop: SP.chips}}>우리 셋에게는 이래요</T>
      <Row gap="component" style={{padding: SP.gutter, overflow: 'hidden'}}>
        <PersonCard who="서연 님" line="회·해산물은 아니에요" sub={`수유역에서 ${legs[0].minutes}분, 한 번 갈아타요.`} />
        <PersonCard who="민지 님" line="건물 안에 무료로 주차해요" sub={`안양에서 차로 ${legs[1].minutes}분이에요.`} />
      </Row>
      <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 'calc(var(--pa-space-gutter) + 8px)'}}><Btn label="예약하기" size="lg" /></div>
    </div>
  );
}

export const group: Group = {
  id: 'g11',
  title: '가게 상세',
  pick: 'A',
  why: '탭을 8개에서 4개(정보·메뉴·리뷰·사진)로 줄이고, 사진 바로 아래 "우리 모임과 맞는 점"을 둬서 왜 이곳인지 먼저 보이게 했어요. 들어오고 나가는 방식은 그대로예요.',
  now: ['g11-detail'],
  variants: [
    {
      key: 'A',
      idea: '사진 위 유리 버튼 2개, 이름 아래 "우리 모임과 맞는 점", 탭 4개, 정보는 라벨·값 줄',
      refs: 'R20, R21, R22',
      risk: '지도·주변·소식 탭이 빠져요. 지도는 정보 탭 안에 두었어요',
      render: () => <DetailA />,
      states: [
        {label: '투표 단계(아래 버튼 없음)', render: () => <DetailA isVoting />},
        {label: '메뉴 탭', render: () => <DetailA tab="메뉴" />},
        {label: '사진 없음 · 긴 이름', render: () => <DetailA noPhoto longName />},
        {label: '정보 없음', render: () => <DetailA isEmpty />},
      ],
    },
    {
      key: 'B',
      idea: '상세를 대화 위로 올라오는 반쯤 열린 시트로, 아래 유리 행동 바',
      refs: 'R20, R50',
      risk: '지금 화면 주소와 뒤로 가기 동작이 바뀌어요',
      render: () => <SheetB />,
    },
    {
      key: 'C',
      idea: '첫 화면을 친구들 시점 카드로: 사람별로 이 가게가 어떤지',
      refs: 'R22',
      risk: '친구 문장을 가게마다 새로 써야 해요(각본 데이터)',
      render: () => <FriendsC />,
    },
  ],
};
