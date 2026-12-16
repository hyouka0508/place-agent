/**
 * G11 가게 상세(PlaceDetailScreen, 일반 상세). 명세 §4 G11, 추천 A.
 * 실제 흐름의 최종 가게(유성옥 돼지국밥 서초본점)를 씁니다. 사진·영업시간·메뉴·주차·예약 칸은 그 가게 자료(PLACES)에서 그대로 가져옵니다.
 */
import type {ReactNode} from 'react';
import {photosOf} from '../../../pages/placeDetail/generic/data';
import {PLACES} from '../../../shared/places';
import {AppIcon, GlassIconButton, type AppIconName} from '../../index';
import {FINAL, HUBS, photo} from '../_fixtures/data';
import {Btn, Chip, Col, Hairline, InfoRow, MapStandIn, Photo, Row, SP, T, Tag} from '../_shared/parts';
import type {Group} from '../types';
import {IconLine, LargeText} from './_polish';

const REC = PLACES[FINAL.id]!.record!;
const PHOTOS = photosOf(REC, ['food', 'interior', 'exterior']);
const SAT = REC.hours.weekly.find((d) => d.day === '토');
const BREAK = SAT?.breakTime?.replace('-', '~');
const LONG_NAME = '유성옥 돼지국밥 서초본점 교대역 6번 출구 1층 별관';

const SLOTS = (REC.booking?.timeSlots ?? []).map((t) => {
  const h = Number(t.slice(0, 2));
  return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${t.slice(3)}`;
});
const PRODUCT = REC.booking?.products[0];
type Stage = 'vote' | 'final';
type Opts = {stage?: Stage; noPhoto?: boolean; isEmpty?: boolean; longName?: boolean};

/** 사진 위 떠 있는 유리 버튼(뒤로 · 공유). 앱에 저장 기능이 없어 저장 버튼은 두지 않아요. 사진이 없으면 강한 유리. */
function TopBar({noPhoto, name}: {noPhoto?: boolean; name: string}) {
  const tone = noPhoto ? 'strong' : 'regular';
  return (
    <Row style={{position: 'absolute', top: 8, insetInline: SP.gutter, justifyContent: 'space-between', zIndex: 3}}>
      <GlassIconButton icon="back" label="대화로 돌아가기" tone={tone} />
      <GlassIconButton icon="share" label={`${name} 공유하기`} tone={tone} />
    </Row>
  );
}

/** 아래 고정 버튼: 투표 단계면 투표, 정한 뒤면 예약 신청. */
function Cta({stage}: {stage: Stage}) {
  return (
    <div style={{padding: SP.gutter, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-body, #fff)'}}>
      {stage === 'vote' ? <Btn size="lg" label="이곳에 투표하기" /> : <Btn size="lg" label="예약 신청하기" />}
    </div>
  );
}

function Frame({children, stage, noPhoto, name}: {children: ReactNode; stage: Stage; noPhoto?: boolean; name: string}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)', display: 'flex', flexDirection: 'column'}}>
      <TopBar noPhoto={noPhoto} name={name} />
      <div style={{flex: 1, overflow: 'hidden'}}>{children}</div>
      <Cta stage={stage} />
    </div>
  );
}

/** 별점 줄: 글 속 ★ 대신 SEED star 12(채움). */
function Rating() {
  return (
    <Row gap="text" style={{flexWrap: 'wrap'}}>
      <Row gap="tight"><AppIcon name="star" size="xs" tone="primary" isFilled /><T role="caption" weight="bold">{REC.rating?.toFixed(1)}</T></Row>
      <T role="caption" tone="secondary">방문자 리뷰 {REC.visitorReviewCount}</T>
    </Row>
  );
}

function OpenLine({isEmpty}: {isEmpty?: boolean}) {
  if (isEmpty) return <T role="caption" tone="secondary">영업시간 정보가 없어요</T>;
  return (
    <Row gap="text" style={{flexWrap: 'wrap'}}>
      <span aria-hidden style={{width: 6, height: 6, borderRadius: 3, backgroundColor: 'var(--pa-color-positive)'}} />
      <T role="caption" weight="bold" tone="positive">토요일 영업</T>
      <T role="caption" tone="secondary">{SAT?.open}~{SAT?.close} · 쉬는 시간 {BREAK}</T>
    </Row>
  );
}

/* =================== A 추천: 지금 네이버식 틀(사진 → 이름 → 행동 4개 → 탭) 다듬기 =================== */

const TABS = ['홈', '메뉴', '예약', '리뷰', '사진', '정보'] as const;
type Tab = (typeof TABS)[number];
function Tabs({now}: {now: Tab}) {
  return (
    <div role="tablist" style={{display: 'flex', borderBottom: '1px solid var(--pa-color-place-tab-divider)'}}>
      {TABS.map((t) => (
        <span key={t} role="tab" aria-selected={t === now} style={{flex: 1, minHeight: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderBottom: `2px solid ${t === now ? 'var(--pa-color-place-tab-selected)' : 'transparent'}`}}>
          <T role="label" weight={t === now ? 'bold' : 'medium'} style={{color: t === now ? 'var(--pa-color-place-tab-selected)' : 'var(--pa-color-place-tab)'}}>{t}</T>
        </span>
      ))}
    </div>
  );
}

function Action({icon, label}: {icon: AppIconName; label: string}) {
  return (
    <button type="button" style={{flex: 1, minHeight: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: SP.text, background: 'none', border: 0, padding: 0, color: 'var(--color-text-primary)', cursor: 'pointer'}}>
      <AppIcon name={icon} size="md" />
      <T role="micro" weight="medium">{label}</T>
    </button>
  );
}


/** 조건 점수 한 줄: "조건 7/9"(기본 글자색, 숫자 tabular). 모두 맞으면 "조건 9/9" 뒤에 초록 체크(채움).
 *  알아둘 점은 주황 느낌표 삼각 + "미리 알아둘 점 2개". 색만으로 나누지 않게 아이콘이 서로 달라요.
 *  대비는 회색 면(#F5F6F8) 위 초록 4.7:1, 주황 5.0:1. 파랑은 선택에만 써서 피해요. */
function Score({allOk, small}: {allOk?: boolean; small?: boolean}) {
  const role = small ? 'caption' : 'body';
  const total = FINAL.ok + FINAL.check + FINAL.no;
  return (
    <Row gap="component" style={{flexWrap: 'wrap', rowGap: 4}}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 4, fontVariantNumeric: 'tabular-nums'}}>
        <T role={role} weight="bold">{`조건 ${allOk ? total : FINAL.ok}/${total}`}</T>
        {allOk && <span style={{color: 'var(--color-text-success)', display: 'inline-flex'}}><AppIcon name="checkCircle" size="sm" isFilled label="모두 충족" /></span>}
      </span>
      {!allOk && (
        <span style={{color: 'var(--color-text-warning)', display: 'inline-flex', alignItems: 'center', gap: 4}}>
          <AppIcon name="warning" size="sm" />
          <T role={role} weight="bold" style={{color: 'inherit'}}>{`미리 알아둘 점 ${FINAL.diffs.length}개`}</T>
        </span>
      )}
    </Row>
  );
}

/** 우리 모임 한 줄(누르면 근거 시트). 네이버식 틀은 두고 이 한 줄만 더해요. */
function FitStrip() {
  return (
    <button type="button" aria-haspopup="dialog" style={{display: 'flex', alignItems: 'center', gap: SP.component, minHeight: 'var(--pa-touch-target)', width: '100%', padding: SP.component, borderRadius: 12, border: 0, backgroundColor: 'var(--color-background-muted)', textAlign: 'left', cursor: 'pointer'}}>
      <div style={{flex: 1}}><Score /></div>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </button>
  );
}

function HomeTab({isEmpty}: {isEmpty?: boolean}) {
  return (
    <Col gap="block" style={{padding: SP.gutter, paddingTop: SP.block}}>
      {!isEmpty && PRODUCT && (
        <Col gap="component">
          <Row style={{justifyContent: 'space-between'}}>
            <T role="label" weight="bold" as="h2">예약</T>
            <Tag label="가게 확인 후 확정" />
          </Row>
          <T role="caption" tone="secondary">{PRODUCT.title.replace('방문예약', '방문 예약')} · {PRODUCT.capacity} · 12월 19일(토)</T>
          <Row gap="chips" style={{flexWrap: 'wrap'}}>{SLOTS.map((s) => <Chip key={s} label={s} isSelected={s === '오후 7:00'} />)}</Row>
        </Col>
      )}
      {isEmpty ? (
        <Col gap="text" style={{alignItems: 'center', paddingBlock: SP.section}}>
          <AppIcon name="info" size="lg" tone="secondary" />
          <T role="label" weight="bold">가게 정보를 아직 모으지 못했어요</T>
          <T role="body" tone="secondary">위치와 메뉴는 네이버 지도에서 볼 수 있어요</T>
        </Col>
      ) : (
        <Col gap="chips">
          <InfoRow icon="pin" label="주소" value={`교대역 ${REC.station.exit} ${REC.station.meters}m`} />
          <InfoRow icon="clock" label="영업시간" value={`토 ${SAT?.open}~${SAT?.close}`} />
          <InfoRow icon="car" label="주차" value="건물 안 무료" />
          <InfoRow icon="phone" label="전화" value={REC.phone} isPressable />
        </Col>
      )}
    </Col>
  );
}

function MenuTab() {
  return (
    <Col style={{paddingInline: SP.gutter, paddingTop: SP.chips}}>
      {REC.menu.slice(0, 5).map((m, i) => (
        <Row key={m.name} gap="component" style={{minHeight: 72, paddingBlock: SP.component, borderBottom: i < 4 ? '1px solid var(--color-border)' : undefined}}>
          <Col gap="tight" style={{flex: 1}}>
            <Row gap="text">{m.isSignature && <Tag label="대표" tone="accent" />}<T role="label" weight="bold">{m.name}</T></Row>
            {m.description && <T role="caption" tone="secondary">{m.description}</T>}
            <T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{m.priceText}</T>
          </Col>
          {m.photo && <Photo src={PHOTOS.find((p) => p.src.includes(m.photo!.split('/').pop()!))?.src ?? PHOTOS[0]?.src} alt={`${m.name} 사진`} size={64} radius="8px" />}
        </Row>
      ))}
    </Col>
  );
}

function DetailA({stage = 'final', noPhoto, isEmpty, longName, tab = '홈'}: Opts & {tab?: Tab}) {
  const name = longName ? LONG_NAME : REC.name;
  return (
    <Frame stage={stage} noPhoto={noPhoto} name={name}>
      {noPhoto ? <div style={{height: 64}} /> : <Photo src={PHOTOS[0]?.src} alt={`${name} 음식 사진`} ratio="3 / 2" radius="0" />}
      <Col gap="text" style={{padding: SP.gutter, paddingBottom: 0}}>
        <T role="caption" tone="secondary">{REC.categoryLabel}</T>
        <T role="title" weight="bold" as="h1">{name}</T>
        <Rating />
        <OpenLine isEmpty={isEmpty} />
      </Col>
      <Row style={{paddingInline: SP.chips, paddingBlock: SP.chips}}>
        <Action icon="phone" label="전화" />
        <Action icon="map" label="길찾기" />
        <Action icon="calendar" label="예약" />
        <Action icon="share" label="공유" />
      </Row>
      <div style={{paddingInline: SP.gutter, paddingBottom: SP.component}}><FitStrip /></div>
      <Tabs now={tab} />
      {tab === '메뉴' ? <MenuTab /> : <HomeTab isEmpty={isEmpty} />}
    </Frame>
  );
}

/* =================== B 우리 모임 먼저: 탭 없이 한 줄로 내려 읽기 =================== */

function Section({title, children, sub}: {title: string; children: ReactNode; sub?: string}) {
  return (
    <Col gap="component" style={{paddingInline: SP.gutter, paddingBlock: SP.block, borderTop: '8px solid var(--color-background-muted)'}}>
      <Row style={{justifyContent: 'space-between'}}><T role="label" weight="bold" as="h2">{title}</T>{sub && <T role="caption" tone="secondary">{sub}</T>}</Row>
      {children}
    </Col>
  );
}
function DetailB() {
  return (
    <Frame stage="final" name={REC.name}>
      <Row gap="tight" style={{height: 200}}>
        <img src={PHOTOS[0]?.src} alt={`${REC.name} 음식 사진 1`} style={{flex: 2, minWidth: 0, height: '100%', objectFit: 'cover', display: 'block'}} />
        <Col gap="tight" style={{flex: 1, height: '100%'}}>
          {PHOTOS.slice(1, 3).map((p) => <img key={p.src} src={p.src} alt={p.alt} style={{flex: 1, minHeight: 0, width: '100%', objectFit: 'cover', display: 'block'}} />)}
        </Col>
      </Row>
      <Col gap="text" style={{padding: SP.gutter}}>
        <T role="title" weight="bold" as="h1">{REC.name}</T>
        <T role="body" tone="secondary">{REC.categoryLabel} · 교대역 {REC.station.exit} 걸어서 {REC.station.walkMinutes}분</T>
      </Col>
      <Section title="우리 모임에는">
        <Score />
        {FINAL.diffs.map((d) => <IconLine key={d} icon="info">{d}</IconLine>)}
      </Section>
      <Section title="토요일 저녁 7시에는">
        <InfoRow icon="clock" label="영업" value={`영업 중 · ${SAT?.close}까지`} />
        <InfoRow icon="calendar" label="예약" value="오후 7:00 비어 있어요" />
        <InfoRow icon="subway" label="가장 먼 분" value={`서연 님 ${HUBS[0].legs[0].minutes}분`} />
      </Section>
    </Frame>
  );
}

/* =================== C 지도 위 시트: 위치와 이동이 먼저 =================== */

function DetailC({isOpen}: {isOpen?: boolean}) {
  const legs = HUBS[0].legs;
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--pa-color-map-bg)'}}>
      <MapStandIn height={874} label="출발지 세 곳과 유성옥 위치를 나타낸 그림" points={[{x: 0.55, y: 0.3, label: '유성옥', kind: 'hub'}, {x: 0.2, y: 0.12, label: '수유역', kind: 'origin'}, {x: 0.85, y: 0.2, label: '잠실역', kind: 'origin'}, {x: 0.3, y: 0.45, label: '안양역', kind: 'origin'}]} />
      <Row style={{position: 'absolute', top: 8, insetInline: SP.gutter, justifyContent: 'space-between', zIndex: 3}}>
        <GlassIconButton icon="back" label="대화로 돌아가기" />
        <GlassIconButton icon="myLocation" label="내 위치 보기" />
      </Row>
      <div role="dialog" aria-label={`${REC.name} 자세히 보기`} style={{position: 'absolute', insetInline: 0, bottom: 0, height: isOpen ? '82%' : '46%', zIndex: 4, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', display: 'flex', flexDirection: 'column'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '8px auto 0'}} />
        <Col gap="component" style={{flex: 1, overflow: 'hidden', padding: SP.gutter}}>
          <Row gap="component">
            <Photo src={photo(FINAL.id)} alt={`${REC.name} 사진`} size={64} radius="8px" />
            <Col gap="tight" style={{flex: 1}}>
              <T role="subtitle" weight="bold" as="h1">{REC.name}</T>
              <Rating />
            </Col>
          </Row>
          <Col gap="chips">
            {legs.map((l) => <InfoRow key={l.who} icon={l.mode === 'car' ? 'car' : 'subway'} label={`${l.name} 님 · ${l.origin}`} value={`${l.minutes}분`} />)}
          </Col>
          {isOpen && (
            <>
              <Hairline />
              <OpenLine />
              <InfoRow icon="car" label="주차" value="건물 안 무료" />
              <InfoRow icon="phone" label="전화" value={REC.phone} isPressable />
            </>
          )}
        </Col>
        <Cta stage="final" />
      </div>
    </div>
  );
}

export const group: Group = {
  id: 'g11',
  title: '가게 상세',
  pick: 'A',
  chosen: 'A',
  chosenNote: '추천대로(재원 님).',
  why: '연구 참여자가 네이버 지도에서 익숙한 순서(사진 → 이름·별점·영업 → 전화·길찾기 → 탭)를 그대로 두어 설문 비교가 흔들리지 않아요. 대신 이름 아래 "조건 7/9 · 미리 알아둘 점 2개" 한 줄과 단계에 맞는 아래 버튼(투표 중엔 투표, 정한 뒤엔 예약 신청)만 더해 왜 이곳인지와 다음 행동을 바로 이어요.',
  now: ['g11-detail'],
  variants: [
    {
      key: 'A',
      idea: '네이버식 틀 그대로: 사진 → 분류·이름·별점(SEED star)·영업 → 행동 4개 → 우리 모임 한 줄 → 탭 6개 → 예약 칸·정보 줄 → 단계별 아래 버튼',
      refs: 'R20 R21 R22',
      risk: '소식·주변 탭이 빠져요(이 가게는 소식 자료가 없고, 주변은 정보의 지도로 옮겨요)',
      render: () => <DetailA />,
      states: [
        {label: '투표 단계(아래 버튼 투표)', render: () => <DetailA stage="vote" />},
        {label: '메뉴 탭', render: () => <DetailA tab="메뉴" />},
        {label: '사진 없음 · 긴 이름', render: () => <DetailA noPhoto longName />},
        {label: '정보 없음', render: () => <DetailA isEmpty />},
        {label: '글자 크게(200%)', render: () => <LargeText><DetailA /></LargeText>},
      ],
    },
    {
      key: 'B',
      idea: '탭 없이 우리 모임 기준으로 내려 읽어요: 사진 3장 격자 → 이름 → "우리 모임에는"(조건 건수·다른 점) → "토요일 저녁 7시에는"(영업·예약 칸·가장 먼 분) → 메뉴 → 정보',
      refs: 'R22 W03, 네이버 버드 결과 순서(결론 → 근거 → 그래서, 참고만)',
      risk: '네이버 지도와 모양이 달라져 연구에서 "익숙함" 비교가 어려워요. 가게마다 "토요일 저녁" 묶음을 계산해야 해요',
      render: () => <DetailB />,
    },
    {
      key: 'C',
      idea: '지도를 바탕에 깔고 시트로 올려 봐요: 처음엔 세 분 출발지와 이동 시간, 끌어 올리면 영업·주차·전화',
      refs: 'R20 R50',
      risk: '사진이 작아져 "가고 싶은 마음"이 덜 생겨요. 지금 화면 주소·뒤로 가기 동작이 바뀌어요',
      render: () => <DetailC />,
      states: [{label: '시트 끝까지 올림', render: () => <DetailC isOpen />}],
    },
  ],
  details: [
    '맨 위 대표 사진 3:2(화면 끝까지), 메뉴·이름 옆 썸네일 64(모서리 8). 옆 마진은 어디서나 16',
    '탭 8개(홈·소식·메뉴·예약·리뷰·사진·주변·정보) → 6개(홈·메뉴·예약·리뷰·사진·정보), 같은 너비(flex 1)로 320px에서도 한 줄',
    '탭 글자 16/21.7 → label 16/22, 고른 탭 굵게·밑줄 2, 높이 44',
    '"★5.0" 글 속 별 → SEED star 12(채움, 기본 글자색. 파랑은 고른 것에만) + "5.0" 13/18 굵게 + "방문자 리뷰 4" 13/18',
    '"영업 전 · 11:00에 영업 시작" → 초록 점 6 + "토요일 영업" + "11:00~22:00 · 쉬는 시간 15:00~17:00"(모이는 날 기준)',
    '분류를 이름 위 13/18로 올리고 이름 20/27 한 줄, 긴 이름은 두 줄로 줄바꿈(말줄임 없음)',
    '행동 칩 6개(출발·도착·예약·공유·전화·알림) → 4개(전화·길찾기·예약·공유), 아이콘 20 + 12/16 글, 칸 높이 56',
    '사진 위 유리 버튼은 뒤로 · 공유 2개(44 원). 저장은 앱에 기능이 없어 빼요(공통 큰 후보 카드와 같게)',
    '새 한 줄: 최종 카드와 같은 점수 줄 "조건 7/9"(14 굵게) + 주황 warning 16 "미리 알아둘 점 2개"(모두 맞으면 "조건 9/9" 뒤 초록 체크)( 회색 상자, 높이 44 이상, 누르면 근거 시트). 최종 카드와 같은 말이고 건수 점(맞아요·확인 필요·안 맞아요)은 두지 않아요',
    '네이버 예약 칸: "방문예약 2~6명 · 신청후확정" → "방문 예약 · 2~6명 · 12월 19일(토)" + 이름표 "가게 확인 후 확정" + 시간 칩(오후 5:00~9:00, 실제 칸)',
    '정보 줄: pin·clock·car·phone 16 + 14 라벨 + 14 굵은 값, 전화만 눌러서 걸기(chevronRightSmall)',
    '아래 고정 버튼 새로: 투표 중 "이곳에 투표하기", 정한 뒤 "예약 신청하기"(lg 52, 위 선 1px)',
    '정보 없음: 같은 "정보가 없어요" 네 줄 대신 빈 상태 하나(info 24 + "가게 정보를 아직 모으지 못했어요" + 갈 곳 한 줄), 예약 칸은 숨김',
  ],
  remaining: [
    '손으로 만든 상세(할머니의 부뚜막, 탭 7개)는 이 시안에 넣지 않았어요. 일반 상세와 탭 수를 맞출지 팀이 정해야 해요',
    '리뷰·사진·정보 탭 속은 지금 화면 그대로라 따로 그리지 않았어요',
    '320 너비 글자 크게(200%)에서 아래 고정 버튼 "예약 신청하기" 글이 잘려요. 큰 글자에서 버튼 두 줄 허용을 공통 Btn에서 정해야 해요',
    '별점 5.0은 다이닝코드 기준(방문자 리뷰 4)이라 출처를 밝힐지 정해야 해요',
  ],
};
