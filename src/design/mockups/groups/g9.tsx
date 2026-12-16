/**
 * G9 최종 카드(FinalCard). 명세 §4 G9, 추천 A.
 * 값은 개발 서버 흐름의 결과(유성옥 돼지국밥 서초본점, 3명 중 2명, 가장 먼 분 서연 님 44분, 조건 9개 중 맞아요 7·확인 필요 1·안 맞아요 1)입니다.
 */
import {AppIcon} from '../../index';
import {AgentSays, Btn, Col, Face, InfoRow, MockCard, PeopleTally, Photo, Row, SP, T} from '../_shared/parts';
import {BOOKING, FINAL, HUBS, photo} from '../_fixtures/data';
import type {Group} from '../types';
import {Chat, Turn} from './_polish';

const HUB = HUBS[0];
const LONGEST = HUB.legs[0];
const SAID = `${FINAL.name}으로 정했어요. 민지·서연 님에게 알렸어요.`;
const META = `${HUB.station} ${FINAL.exit} 걸어서 ${FINAL.walk}분 · ${FINAL.price}`;

type Opts = {noBooking?: boolean; allOk?: boolean; noPhoto?: boolean};

/** 추천한 이유 다시 보기 줄: 글 버튼 + 사람 건수 줄(누르면 G6 추천 근거 시트). 점에는 늘 글이 붙어 색만으로 읽지 않습니다. */
function ReasonRow({allOk}: {allOk?: boolean}) {
  const items = allOk ? [{label: '맞아요', count: 9, tone: 'good' as const}] : [
    {label: '맞아요', count: FINAL.ok, tone: 'good' as const},
    {label: '확인 필요', count: FINAL.check, tone: 'check' as const},
    {label: '안 맞아요', count: FINAL.no, tone: 'bad' as const},
  ];
  return (
    <button type="button" aria-haspopup="dialog"
      style={{minHeight: 'var(--pa-touch-target)', display: 'flex', alignItems: 'center', gap: SP.component, background: 'none', border: 0, width: '100%', cursor: 'pointer', borderTop: '1px solid var(--color-border)', padding: 0, paddingTop: SP.component, textAlign: 'left'}}>
      <Col gap="text" style={{flex: 1}}>
        <T role="body" weight="bold" tone="accent">추천한 이유 다시 보기</T>
        <PeopleTally items={items} unit="개" />
      </Col>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </button>
  );
}

function FinalCardA({noBooking, allOk, noPhoto}: Opts) {
  return (
    <MockCard padding={false}>
      <Photo src={noPhoto ? undefined : photo(FINAL.id)} alt={`${FINAL.name} 대표 사진`} radius="0" />
      <Col style={{padding: SP.gutter, paddingTop: SP.component}}>
        <T role="title" weight="bold" as="h3">{FINAL.name}</T>
        <T role="body" tone="secondary" style={{marginTop: SP.text}}>{META}</T>
        <Col gap="component" style={{marginTop: SP.block}}>
          <InfoRow label="투표" value="3명 중 2명이 골랐어요" />
          <InfoRow label="이동 시간" value={`가장 먼 분 ${LONGEST.minutes}분`} />
        </Col>
        <div style={{marginTop: SP.component}}><ReasonRow allOk={allOk} /></div>
        <Col gap="chips" style={{marginTop: SP.component}}>
          {noBooking ? (
            <>
              <T role="caption" tone="secondary" isMultiline as="p">네이버 예약을 받지 않는 곳이에요. 전화로 예약할 수 있어요.</T>
              <Btn label="가게에 전화하기" kind="secondary" icon="phone" />
            </>
          ) : (
            <Btn label="예약하기" />
          )}
        </Col>
      </Col>
    </MockCard>
  );
}

function FinalA(o: Opts) {
  return (
    <Chat placeholder="날짜나 인원을 바꿔 말해도 돼요">
      <Turn>
        <AgentSays>{SAID}</AgentSays>
        <FinalCardA {...o} />
      </Turn>
    </Chat>
  );
}

/* ---------- B 구조 재편: 최종 + 예약 초안 한 장 ---------- */

function FinalB() {
  return (
    <Chat placeholder="날짜나 인원을 바꿔 말해도 돼요">
      <Turn>
        <AgentSays>{`${FINAL.name}으로 정했어요. 예약도 이대로 채워 뒀어요.`}</AgentSays>
        <MockCard padding={false}>
          <Row gap="component" style={{padding: SP.gutter, paddingBottom: 0}}>
            <Photo src={photo(FINAL.id)} alt={`${FINAL.name} 대표 사진`} size={56} />
            <Col gap="tight">
              <T role="label" weight="bold">{FINAL.name}</T>
              <T role="caption" tone="secondary">3명 중 2명이 골랐어요 · 가장 먼 분 {LONGEST.minutes}분</T>
            </Col>
          </Row>
          <Col style={{padding: SP.gutter}}>
            <T role="caption" weight="bold" tone="secondary" style={{marginBottom: SP.text}}>예약 초안</T>
            <InfoRow label="날짜" value={BOOKING.date} isPressable />
            <InfoRow label="시간" value={BOOKING.time} isPressable />
            <InfoRow label="인원" value={`${BOOKING.people}명`} isPressable />
            <T role="caption" tone="secondary" isMultiline as="p" style={{marginBlock: SP.component}}>예약하면 이름과 연락처를 가게에 전해요. 줄을 누르면 바꿀 수 있어요.</T>
            <Btn label="이대로 예약하기" />
          </Col>
        </MockCard>
      </Turn>
    </Chat>
  );
}

/* ---------- C 대담: 확정 순간 전체 화면 ---------- */

function CelebrateC() {
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: SP.block, padding: SP.gutter, textAlign: 'center', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Face emoji="🎉" label="축하" />
      <Col gap="chips" style={{alignItems: 'center'}}>
        <T role="display" weight="bold" as="h1">{'유성옥 돼지국밥\n서초본점으로 정했어요'}</T>
        <T role="article" tone="secondary">민지·서연 님에게 알렸어요.</T>
      </Col>
      <T role="caption" tone="secondary">잠시 뒤 예약 카드로 바뀌어요</T>
    </div>
  );
}

export const group: Group = {
  id: 'g9',
  title: '최종 카드',
  pick: 'A',
  why: '투표로 이미 정한 뒤라 정보는 두 줄로 줄이고, 예약 전에 근거를 다시 볼 수 있는 한 줄만 더했어요. 네이버 예약이 없으면 막다른 안내 대신 전화 버튼을 둬요.',
  now: ['g9-final'],
  variants: [
    {
      key: 'A',
      idea: '사진 → 이름 → 메타 → 라벨·값 2줄 → "추천한 이유 다시 보기"와 건수 → 예약하기',
      refs: 'R17, R34, H01',
      risk: '거의 없음. "미리 알아둘 점" 목록은 이유 시트로 들어가요',
      render: () => <FinalA />,
      states: [
        {label: '네이버 예약 없음', render: () => <FinalA noBooking />},
        {label: '조건 경고 없음', render: () => <FinalA allOk />},
        {label: '사진 없음', render: () => <FinalA noPhoto />},
      ],
    },
    {
      key: 'B',
      idea: '최종 카드와 예약 확인을 한 장으로: 초안 3줄을 채워 두고 "이대로 예약하기"',
      refs: 'R29, R32',
      risk: '동의 절차가 같은 카드에 들어와 법무 확인이 필요해요(명세 §7-1)',
      render: () => <FinalB />,
    },
    {
      key: 'C',
      idea: '확정 순간 1.2초 전체 화면 축하 뒤 카드로 접힘',
      refs: 'R33',
      risk: '대화 흐름이 끊기고, 연구에서 재는 시간에 영향을 줘요',
      render: () => <CelebrateC />,
    },
  ],
};
