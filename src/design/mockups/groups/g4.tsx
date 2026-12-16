/**
 * G4 채팅 틀(헤더·말풍선·입력창·대기·기록 서랍). 명세 §4 G4, 추천 A(+대기 문구 표).
 * 대화 글은 개발 서버 흐름에서 나온 지금 문장을 쓰고, 명세 §6 문구 표에 걸리는 곳만 고쳤습니다.
 */
import type {ReactNode} from 'react';
import {AppIcon, GlassIconButton, LiquidGlass} from '../../index';
import {AgentProgressLine, AgentSays, Col, InfoRow, MockCard, MySays, Row, SheetFrame, SP, T, TextBtn, Toast, Btn} from '../_shared/parts';
import {BOOKING, HUBS} from '../_fixtures/data';
import type {Group} from '../types';
import {Chat, ChatHeader, Turn} from './_polish';

/** 단계별 입력 자리 글(명세 G4 A, 카카오). */
const PLACEHOLDER = {
  conditions: '출발지나 예산을 말해 주세요',
  region: '다른 지역이 좋으면 말해 주세요',
  candidates: '더 조용한 곳처럼 말해도 돼요',
  vote: '고른 곳을 말해도 투표돼요',
  booking: '날짜나 인원을 바꿔 말해도 돼요',
  end: '궁금한 걸 물어봐도 돼요',
} as const;

const MEETING_LINE = `${BOOKING.date} 저녁 7시, 민지·서연 님과 저녁 식사 모임을 만들었어요. 두 분 모두 초대를 받았어요.`;

function SummaryCard() {
  return (
    <MockCard>
      <Col gap="component">
        <Col gap="tight">
          <T role="subtitle" weight="bold" as="h3">만남 요약</T>
          <T role="body" tone="secondary">민지·서연 님을 초대했어요.</T>
        </Col>
        <Col gap="component">
          <InfoRow label="날짜" value={`${BOOKING.date} 저녁 7시`} />
          <InfoRow label="지역" value="조건을 모은 뒤 정해요" />
          <InfoRow label="인원" value="3명" />
        </Col>
      </Col>
    </MockCard>
  );
}

function BaseConversation({tail}: {tail?: ReactNode}) {
  return (
    <>
      <MySays>토요일 저녁 모임 장소 정해 줘</MySays>
      <Turn>
        <AgentSays>{MEETING_LINE}</AgentSays>
        <SummaryCard />
      </Turn>
      {tail}
    </>
  );
}

function ChatA() {
  return (
    <Chat placeholder={PLACEHOLDER.conditions}>
      <BaseConversation tail={<Turn><AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.</AgentSays></Turn>} />
    </Chat>
  );
}

function TypingA({text}: {text: string}) {
  return (
    <Chat placeholder={PLACEHOLDER.region} header={<ChatHeader isTyping />}>
      <BaseConversation tail={<><MySays>서연이도 조건 보냈대. 이제 지역 골라 줘</MySays><AgentProgressLine text={text} /></>} />
    </Chat>
  );
}

function LongAnswerA() {
  const h = HUBS[0];
  return (
    <Chat placeholder={PLACEHOLDER.region}>
      <MySays>교대랑 사당 중에 어디가 나아?</MySays>
      <Turn>
        <AgentSays>{`둘 다 가장 먼 분이 서연 님이고, 시간은 거의 같아요. 교대는 서연 님이 ${h.legs[0].minutes}분(4호선에서 3호선으로 한 번 갈아타요), 민지 님이 차로 ${h.legs[1].minutes}분, 재원 님이 ${h.legs[2].minutes}분이에요.`}</AgentSays>
        <AgentSays>{`사당은 서연 님이 ${HUBS[1].legs[0].minutes}분이지만 갈아타지 않아요. 재원 님은 ${HUBS[1].legs[1].minutes}분으로 교대보다 11분 더 걸리고, 민지 님은 차로 ${HUBS[1].legs[2].minutes}분이에요.`}</AgentSays>
        <AgentSays>갈아타는 게 싫으면 사당, 재원 님 이동을 줄이려면 교대가 좋아요. 두 곳 모두 식당 후보는 25곳씩 있어요.</AgentSays>
      </Turn>
    </Chat>
  );
}

function ErrorA() {
  return (
    <Chat placeholder={PLACEHOLDER.conditions}>
      <BaseConversation tail={
        <Col gap="text" style={{alignItems: 'flex-end'}}>
          <MySays>예산은 3만 원까지로 바꿔 줘</MySays>
          <Row gap="text">
            <AppIcon name="error" size="sm" tone="critical" />
            <T role="body" tone="critical">답을 보내지 못했어요.</T>
            <TextBtn label="다시 보내기" center={false} />
          </Row>
        </Col>
      } />
    </Chat>
  );
}

/** 키보드 열림: 입력창이 키보드 위로 올라가고, 마지막 말이 입력창 바로 위에 보이게 스크롤됩니다. */
function KeyboardA() {
  const keys = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'];
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, bottom: 291}}>
        <Chat placeholder={PLACEHOLDER.conditions} composer={
          <div style={{position: 'absolute', insetInline: SP.gutter, bottom: SP.chips, zIndex: 3}}>
            <LiquidGlass tone="regular" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={4} height={48} style={{paddingInlineEnd: 4}}>
              <span style={{flex: 1, fontSize: 'var(--pa-text-article-size)', color: 'var(--pa-color-input-text)'}}>예산은 3만 원까지</span>
              <span style={{width: 40, height: 40, borderRadius: 40, backgroundColor: 'var(--color-accent)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                <AppIcon name="sendUp" size="md" tone="onAccent" />
              </span>
            </LiquidGlass>
          </div>
        }>
          <BaseConversation />
        </Chat>
      </div>
      <div aria-label="키보드" style={{position: 'absolute', insetInline: 0, bottom: 0, height: 291, backgroundColor: '#D1D4DA', padding: 6, display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10}}>
        {keys.map((row) => (
          <Row key={row} gap="text" style={{justifyContent: 'center'}}>
            {[...row].map((k) => <span key={k} style={{width: 33, height: 42, borderRadius: 5, backgroundColor: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--pa-text-subtitle-size)'}}>{k}</span>)}
          </Row>
        ))}
      </div>
    </div>
  );
}

/** 기록 서랍: 왼쪽에서 84% 너비, 불투명, 줄 56, 지금 대화는 왼쪽 강조 막대 3. */
function DrawerA() {
  const threads = [
    {title: '토요일 저녁 모임', sub: '조건을 모으고 있어요', isNow: true},
    {title: '잠실역 근처 카페', sub: '12월 12일'},
    {title: '회사 송년회 장소', sub: '12월 5일'},
  ];
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <ChatA />
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <nav aria-label="대화 기록" style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: '84%', zIndex: 5, backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', paddingTop: SP.block, display: 'flex', flexDirection: 'column', gap: SP.component}}>
        <Row style={{justifyContent: 'space-between', paddingInline: SP.gutter}}>
          <T role="title" weight="bold" as="h2">대화 기록</T>
          <GlassIconButton icon="close" label="대화 기록 닫기" />
        </Row>
        <Col>
          {threads.map((t) => (
            <Row key={t.title} gap="component" style={{minHeight: 56, paddingInline: SP.gutter, borderLeft: `3px solid ${t.isNow ? 'var(--color-accent)' : 'transparent'}`, backgroundColor: t.isNow ? 'var(--color-background-muted)' : undefined}}>
              <Col gap="tight" style={{flex: 1}}>
                <T role="label" weight="bold">{t.title}</T>
                <T role="caption" tone="secondary">{t.sub}</T>
              </Col>
            </Row>
          ))}
        </Col>
        <div style={{marginTop: 'auto', padding: SP.gutter}}><Btn label="새 대화 시작하기" kind="secondary" icon="plus" /></div>
      </nav>
    </div>
  );
}

function FriendToastA() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <ChatA />
      <Toast text="서연 님이 조건을 보냈어요" icon="checkCircle" />
    </div>
  );
}

/* ---------- B 구조 재편: 헤더 아래 단계 줄 ---------- */

const STAGES = ['조건', '지역', '식당', '투표', '예약'];
function StageRail({now, micro}: {now: number; micro: string}) {
  return (
    <Row style={{position: 'absolute', top: 72, insetInline: SP.gutter, height: 32, zIndex: 3, justifyContent: 'space-between'}}>
      <LiquidGlass tone="regular" shape="pill" elevation="resting" isRow vAlign="center" paddingInline={4} height={32} style={{width: '100%', justifyContent: 'space-between'}}>
        {STAGES.map((s, i) => (
          <Row key={s} gap="text">
            <T role="micro" weight="bold" tone={i < now ? 'primary' : i === now ? 'accent' : 'secondary'}>{s}</T>
            {i === now && <T role="micro" weight="bold" tone="accent">· {micro}</T>}
          </Row>
        ))}
      </LiquidGlass>
    </Row>
  );
}
function ChatB() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder={PLACEHOLDER.conditions}>
        <BaseConversation tail={<Turn><AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.</AgentSays></Turn>} />
      </Chat>
      <StageRail now={0} micro="1명 남음" />
    </div>
  );
}

/* ---------- C 대담: 결과는 반쯤 열린 시트로 ---------- */

function ChatC() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder={PLACEHOLDER.conditions} anchor="top">
        <Col gap="block" style={{paddingTop: SP.chips}}>
          <MySays>토요일 저녁 모임 장소 정해 줘</MySays>
          <AgentSays>{MEETING_LINE} 요약은 아래에 열어 둘게요.</AgentSays>
        </Col>
      </Chat>
      <SheetFrame title="만남 요약" height="46%" isGlass closeLabel="접기">
        <InfoRow label="날짜" value={`${BOOKING.date} 저녁 7시`} />
        <InfoRow label="지역" value="조건을 모은 뒤 정해요" />
        <InfoRow label="인원" value="3명" />
        <InfoRow label="조건" value="3명 중 2명이 보냈어요" isPressable />
      </SheetFrame>
    </div>
  );
}

export const group: Group = {
  id: 'g4',
  title: '채팅 틀',
  pick: 'A',
  why: '모든 화면의 바탕이라 배치는 두고, 헤더 슬롯과 말 사이 간격(8·20·12)을 맞추고 기다리는 동안 그린이가 하는 일을 한 줄로 말하게 했어요.',
  now: ['g4-chat'],
  variants: [
    {
      key: 'A',
      idea: '헤더 슬롯 고정(44·56), 대화 리듬 8·20·12, 단계별 입력 자리 글, 대기는 하는 일 한 줄',
      refs: 'R03, R05, R06, H06',
      risk: '거의 없음. 대기 문구는 방 상태에서 지역·인원을 채워야 해요',
      render: () => <ChatA />,
      states: [
        {label: '쓰는 중(지역 계산)', render: () => <TypingA text="세 분 출발지에서 이동 시간을 재고 있어요" />},
        {label: '쓰는 중(후보 찾기)', render: () => <TypingA text="교대역 근처에서 3명 자리가 있는 식당을 찾고 있어요" />},
        {label: '긴 답(접지 않음)', render: () => <LongAnswerA />},
        {label: '오류', render: () => <ErrorA />},
        {label: '키보드 열림', render: () => <KeyboardA />},
        {label: '기록 서랍', render: () => <DrawerA />},
        {label: '친구 답 토스트', render: () => <FriendToastA />},
      ],
    },
    {
      key: 'B',
      idea: '헤더 아래 얇은 단계 줄(조건·지역·식당·투표·예약)과 지금 단계의 짧은 상태',
      refs: 'R25, H04, W01',
      risk: 'G8 투표 띠와 같은 정보가 두 곳에 생기고 유리 영역이 커져요(명세 §5 충돌 1)',
      render: () => <ChatB />,
    },
    {
      key: 'C',
      idea: '큰 카드는 대화 아래에서 올라오는 반쯤 열린 시트로, 대화는 짧게',
      refs: 'R20, R50',
      risk: '카드 흐름과 설문 연결 위치가 모두 바뀌어 설문 뒤에만 검토할 수 있어요',
      render: () => <ChatC />,
    },
  ],
};
