/**
 * G4 채팅 틀(헤더·말풍선·입력창·대기·기록 서랍). 명세 §4 G4, 추천 A(+대기 문구 표).
 * 대화 글은 개발 서버 흐름에서 나온 지금 문장을 쓰고, 명세 §6 문구 표에 걸리는 곳만 고쳤습니다.
 */
import type {ReactNode} from 'react';
import {AppIcon, GlassIconButton} from '../../index';
import {AgentProgressLine, AgentSays, Avatar, Btn, Chip, Col, Composer, InfoRow, MockCard, MySays, Row, SheetFrame, SP, T, Tag, TextBtn, Toast} from '../_shared/parts';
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

/** 말 속 시간은 말하듯 '저녁 7시', 정보 줄 값은 '오후 7:00'(BOOKING.time)으로 나눠 씁니다. */
const MEETING_LINE = `${BOOKING.date} 저녁 7시, 민지·서연 님과 저녁 식사 모임을 만들었어요. 두 분 모두 초대를 받아들였어요.`;
const WHEN = `${BOOKING.date} ${BOOKING.time}`;

function SummaryCard() {
  return (
    <MockCard>
      <Col gap="component">
        <Col gap="tight">
          <T role="subtitle" weight="bold" as="h3">만남 요약</T>
          <T role="body" tone="secondary">민지·서연 님을 초대했어요.</T>
        </Col>
        <Col gap="component">
          <InfoRow label="날짜" value={WHEN} />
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

/** 오류: 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법 순서로 한 덩어리(네이버 버드 실패 안내 순서 참고). */
function ErrorA() {
  return (
    <Chat placeholder={PLACEHOLDER.conditions}>
      <BaseConversation tail={
        <Col gap="chips" style={{width: '100%'}}>
          <MySays>예산은 3만 원까지로 바꿔 줘</MySays>
          <Row gap="chips" align="flex-start">
            <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 2, flexShrink: 0}} />
            <Col gap="tight" style={{flex: 1}}>
              <T role="body" weight="bold" tone="critical">이 말을 보내지 못했어요</T>
              <T role="body" tone="secondary" isMultiline>조건은 바뀌지 않고 그대로예요.</T>
              <TextBtn label="다시 보내기" center={false} />
            </Col>
          </Row>
        </Col>
      } />
    </Chat>
  );
}

/** 첫 제안: 무엇을 할지 제목 + 할 일 3줄 + 꽉 찬 확인 버튼(네이버 버드 첫 제안 카드 구조 참고, 모양은 우리 카드). */
function FirstPlanA() {
  const steps = ['세 분 조건을 모아요', '모두 가기 편한 지역과 식당을 골라요', '투표로 정하고 예약까지 해요'];
  return (
    <Chat placeholder={PLACEHOLDER.end}>
      <MySays>토요일 저녁 모임 장소 정해 줘</MySays>
      <Turn>
        <AgentSays>좋아요. 이렇게 진행할게요.</AgentSays>
        <MockCard>
          <Col gap="component">
            <T role="subtitle" weight="bold" as="h3">{`${BOOKING.date} 저녁, 민지·서연 님과 만날 곳 정하기`}</T>
            <Col gap="chips">
              {steps.map((t, i) => (
                <Row key={t} gap="chips">
                  <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--color-background-muted)'}}>
                    <T role="micro" weight="bold" tone="secondary">{i + 1}</T>
                  </span>
                  <T role="body">{t}</T>
                </Row>
              ))}
            </Col>
            <Btn label="이렇게 시작하기" />
            <T role="caption" tone="secondary">예약과 결제는 고른 뒤에 한 번 더 물어봐요.</T>
          </Col>
        </MockCard>
      </Turn>
    </Chat>
  );
}

/** 키보드 열림: 입력창이 키보드 위로 올라가고, 마지막 말이 입력창 바로 위에 보이게 스크롤됩니다. */
function KeyboardA() {
  const keys = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'];
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, bottom: 291}}>
        <Chat placeholder={PLACEHOLDER.conditions} composer={<Composer placeholder={PLACEHOLDER.conditions} value="예산은 3만 원까지" bottom={SP.chips} />}>
          <BaseConversation />
        </Chat>
      </div>
      <div aria-label="키보드" style={{position: 'absolute', insetInline: 0, bottom: 0, height: 291, backgroundColor: '#D1D4DA', padding: 6, display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10}}>
        {keys.map((row) => (
          <Row key={row} gap="text" style={{justifyContent: 'center'}}>
            {[...row].map((k) => <span key={k} style={{width: 33, height: 42, borderRadius: 5, backgroundColor: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--pa-text-subtitle-size)', lineHeight: 'var(--pa-text-subtitle-leading)'}}>{k}</span>)}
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

/* ---------- B 구조 재편: 대화를 단계로 나누고, 지금 할 일을 입력창 위에 붙임 ---------- */

const STAGES = ['조건', '지역', '식당', '투표', '예약'] as const;

/** 헤더 가운데: 모임 이름 + 지금 단계(캐릭터 대신 '어디까지 왔나'를 먼저). */
function MeetingTitle({stage, sub}: {stage: number; sub: string}) {
  return (
    <Col style={{alignItems: 'center', gap: SP.tight, paddingTop: SP.chips}}>
      <T role="label" weight="bold">토요일 저녁 모임</T>
      <T role="micro" tone="secondary">{`${stage + 1}/5 ${STAGES[stage]} · ${sub}`}</T>
    </Col>
  );
}

/** 단계 나눔 줄: 지난 단계는 접힌 한 줄, 지금 단계는 이름표로 시작. */
function StageDivider({n, label, done, summary}: {n: number; label: string; done?: boolean; summary?: string}) {
  return (
    <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)', borderTop: '1px solid var(--color-border)', paddingTop: SP.chips}}>
      <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: done ? 'var(--color-background-muted)' : 'var(--color-accent)'}}>
        {done ? <AppIcon name="check" size="xs" tone="secondary" /> : <T role="micro" weight="bold" tone="onAccent">{n}</T>}
      </span>
      <T role="body" weight="bold" tone={done ? 'secondary' : 'primary'}>{label}</T>
      {summary && <T role="body" tone="secondary" style={{flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>{summary}</T>}
      {done && <AppIcon name="chevronDown" size="sm" tone="secondary" />}
    </Row>
  );
}

/** 입력창 바로 위 '지금 할 일' 한 줄(불투명, 유리 아님). 누르면 해당 카드로 갑니다. */
function NowBar({text, action}: {text: string; action: string}) {
  return (
    <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 'calc(var(--pa-space-gutter) + 24px + 48px + var(--pa-space-between-chips))', zIndex: 3}}>
      <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)', paddingInline: SP.component, borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--pa-color-person-blue-bg)'}}>
        <AppIcon name="info" size="sm" tone="accent" />
        <T role="body" style={{flex: 1}}>{text}</T>
        <T role="body" weight="bold" tone="accent">{action}</T>
      </Row>
    </div>
  );
}

function ChatB() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder={PLACEHOLDER.conditions} header={<ChatHeader center={<MeetingTitle stage={0} sub="1명 남음" />} />}>
        <StageDivider n={0} label="모임 만들기" done summary={`${WHEN} · 3명`} />
        <StageDivider n={1} label="조건 모으기" />
        <Turn>
          <AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.</AgentSays>
          <Row gap="component">
            <Row gap="text"><Avatar who="me" letter="나" isDone /><Avatar who="minji" letter="민" isDone /><Avatar who="seoyeon" letter="서" isWaiting /></Row>
            <T role="body" tone="secondary">3명 중 2명이 보냈어요</T>
          </Row>
        </Turn>
        <div aria-hidden style={{height: 'var(--pa-touch-target)'}} />
      </Chat>
      <NowBar text="서연 님 조건을 기다리는 중이에요" action="먼저 추천받기" />
    </div>
  );
}

function ChatBRegion() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder={PLACEHOLDER.region} header={<ChatHeader center={<MeetingTitle stage={1} sub="고르는 중" />} />}>
        <StageDivider n={0} label="모임 만들기" done summary={`${WHEN} · 3명`} />
        <StageDivider n={1} label="조건 모으기" done summary="3명 모두 보냈어요" />
        <StageDivider n={2} label="지역 고르기" />
        <Turn>
          <AgentSays>{`${HUBS[0].name}역 근처는 어때요? 세 분 모두 ${HUBS[0].longest}분 안에 와요.`}</AgentSays>
          <AgentProgressLine text="세 분 출발지에서 이동 시간을 재고 있어요" />
        </Turn>
        <div aria-hidden style={{height: 'var(--pa-touch-target)'}} />
      </Chat>
      <NowBar text="지역을 정하면 식당을 찾아요" action="지역 카드 보기" />
    </div>
  );
}

/* ---------- C 대담: 모임 카드 하나가 위에 머물고, 대화는 아래에서 짧게 ---------- */

/** 위에 고정된 모임 카드(불투명). 단계가 바뀌면 같은 자리에서 내용이 바뀝니다. */
function PinnedMeeting({stage, line, children}: {stage: number; line: string; children?: ReactNode}) {
  return (
    <div style={{position: 'absolute', top: 72 + 4, insetInline: SP.gutter, zIndex: 3}}>
      <MockCard>
        <Col gap="component">
          <Row gap="chips">
            <T role="subtitle" weight="bold" as="h3" style={{flex: 1}}>토요일 저녁 모임</T>
            <Tag label={`${STAGES[stage]} 단계`} tone="accent" />
          </Row>
          <Row gap="chips" aria-label={`5단계 중 ${stage + 1}단계`}>
            {STAGES.map((s, i) => <span key={s} style={{flex: 1, height: 4, borderRadius: 4, backgroundColor: i <= stage ? 'var(--color-accent)' : 'var(--color-background-muted)'}} />)}
          </Row>
          <T role="body" tone="secondary" isMultiline>{line}</T>
          {children}
        </Col>
      </MockCard>
    </div>
  );
}

/** 입력창 위 제안 칩 줄(가로로 넘김). 말 대신 눌러도 돼요. */
function Suggestions({items}: {items: string[]}) {
  return (
    <div style={{position: 'absolute', left: SP.gutter, right: 0, bottom: 'calc(var(--pa-space-gutter) + 24px + 48px + var(--pa-space-component))', zIndex: 3, display: 'flex', gap: SP.chips, overflow: 'hidden'}}>
      {items.map((t) => <Chip key={t} label={t} />)}
    </div>
  );
}

function ChatC() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Chat placeholder={PLACEHOLDER.conditions}>
        <TextBtn label="이전 대화 2개 보기" />
        <Turn>
          <AgentSays>내 조건과 민지 님 조건이 모였어요. 서연 님은 아직 조건을 고르고 있어요.</AgentSays>
        </Turn>
        <div style={{height: 44}} />
      </Chat>
      <PinnedMeeting stage={0} line={`${WHEN} · 3명 · 서연 님 조건을 기다리는 중이에요`}>
        <Row gap="text"><Avatar who="me" letter="나" isDone /><Avatar who="minji" letter="민" isDone /><Avatar who="seoyeon" letter="서" isWaiting /></Row>
      </PinnedMeeting>
      <Suggestions items={['먼저 추천받기', '서연 님에게 다시 알리기', '내 조건 고치기']} />
    </div>
  );
}

function ChatCSheet() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <ChatC />
      <SheetFrame title="모인 조건" height="58%" closeLabel="접기">
        <InfoRow label="출발지" value="잠실역 · 안양역" />
        <InfoRow label="예산" value="1인 2~3만 원" />
        <InfoRow label="먹고 싶은 것" value="한식, 고기, 국물" />
        <InfoRow label="빼고 싶은 것" value="날것" />
        <InfoRow label="서연 님" value="고르는 중" valueTone="secondary" />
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
  nowNote: '헤더 캐릭터 이름표가 첫 줄 글을 가리고, 카드가 회색 채움과 흰 테두리로 섞여 있어요',
  variants: [
    {
      key: 'A',
      idea: '틀은 그대로. 헤더 슬롯 고정(44·56), 대화 리듬 8·20·12, 단계별 입력 자리 글, 대기는 하는 일 한 줄',
      refs: 'R03, R05, R06, H06',
      risk: '거의 없음. 대기 문구는 방 상태에서 지역·인원을 채워야 해요',
      render: () => <ChatA />,
      states: [
        {label: '첫 제안(할 일 3줄)', render: () => <FirstPlanA />},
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
      idea: '정보 구조를 단계로: 헤더 가운데에 모임 이름과 "1/5 조건", 지난 단계는 접힌 한 줄, 입력창 위에 지금 할 일 한 줄',
      refs: 'R25, H04, W01',
      risk: '지금 할 일 줄이 카드 버튼과 같은 일을 두 번 말할 수 있고, 투표 띠(G8)와 겹쳐요(명세 §5 충돌 1)',
      render: () => <ChatB />,
      states: [{label: '지역 단계(지난 단계 접힘)', render: () => <ChatBRegion />}],
    },
    {
      key: 'C',
      idea: '상호작용을 바꿔: 모임 카드 하나가 위에 머물며 같은 자리에서 바뀌고, 대화는 짧게 접고, 말 대신 누르는 제안 칩',
      refs: 'R20, R50',
      risk: '카드 흐름과 설문 연결 위치가 모두 바뀌어 설문이 끝난 뒤에만 검토할 수 있어요',
      render: () => <ChatC />,
      states: [{label: '모임 카드에서 조건 펼침(시트)', render: () => <ChatCSheet />}],
    },
  ],
  details: [
    '헤더 캐릭터 56→40px, 이름표 "그린이"를 캐릭터 아래 micro 12/16으로 옮겨 첫 줄 글을 가리지 않게',
    '헤더 높이 56, 양쪽 버튼 지름 44(--pa-touch-target), 화면 가장자리 16(--pa-space-gutter), 위 8',
    '헤더 버튼: 왼쪽 menu 20(SEED)·새 기록 빨간 점 8, 오른쪽 "시나리오" 유리 알약 44로 높이 맞춤',
    '대화 간격: 사람이 바뀔 때 20(--pa-space-block), 말과 그 말의 카드 12(--pa-space-component)',
    '카드 바탕: 회색 채움(만남 요약)과 흰 바탕+테두리(모인 조건) 섞임 → 흰 바탕+1px 테두리 하나로',
    '에이전트 글 article 16/24, 카드 제목 subtitle 18/24 B, 정보 줄 body 14 (값 SB 오른쪽 정렬)',
    '입력 자리 글 "그린이에게 물어보세요" 하나 → 단계별 6개("출발지나 예산을 말해 주세요" 등)',
    '입력창은 지금 값 그대로(알약 48, 글자 16/22, 자리 글 #B0B3BA, 보내기 그림 32) + 보내기 누르는 영역 32→44, 긴 자리 글은 한 줄 말줄임',
    '대기 "답을 쓰고 있어요" → 하는 일 한 줄("세 분 출발지에서 이동 시간을 재고 있어요"), 캐릭터는 쓰는 중 모습',
    '만남 요약 날짜 값 "12월 19일(토) 저녁 7시" → "12월 19일(토) 오후 7:00"(정보 줄 표기), 말 속은 "저녁 7시" 그대로',
    '만남 요약 지역 값 "조건 모은 뒤 확정" → "조건을 모은 뒤 정해요"(해요체)',
    '오류: 서버 글("~습니다") 대신 세 마디 순서로 "이 말을 보내지 못했어요" → "조건은 바뀌지 않고 그대로예요." → 그 아래 "다시 보내기"(글 버튼, 누르는 영역 44). 순서는 네이버 버드 실패 안내 참고',
    '첫 제안 카드(새 상태): 제목 subtitle 18/24 + 할 일 3줄(번호 원 20) + 꽉 찬 버튼 "이렇게 시작하기" + 예약·결제는 다시 묻는다는 캡션 13/18',
    '친구 답 알림: 위에서 내려오던 알림 → 입력창 위 유리 알약 토스트 44(다른 화면 토스트와 같은 모양)',
    '기록 서랍: 화면 84% 너비, 불투명, 줄 56, 지금 대화는 왼쪽 파란 막대 3, 덮개 rgba(0,0,0,.32)',
  ],
  remaining: [
    '키보드 그림은 시안용 흉내(키 33×42, 회색 #D1D4DA)라 토큰이 없어요. 실제 기기에서 입력창이 키보드 위로 붙는지 따로 확인해야 해요',
    '헤더 오른쪽 "시나리오"는 개발·설문용 버튼이라 운영에서 남길지 팀이 정해야 해요',
    '쓰는 중 캐릭터 모습은 정지 그림으로만 그렸어요. 움직임은 지금 mascot 영상 그대로예요',
    '입력창 아래 "AI가 만든 정보는 틀릴 수 있어요" 같은 한 줄은 넣지 않았어요. 넣을지는 팀이 정해야 해요(설문 화면 높이에 영향)',
    '첫 제안 카드는 지금 흐름에 없는 단계라, 넣으면 시작 화면(G1)과 말이 겹치지 않게 같이 맞춰야 해요',
  ],
};
