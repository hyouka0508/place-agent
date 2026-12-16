/**
 * G20 시작 화면(A01 첫 채팅 + 시나리오 창). 소개(G1)·연결(G2)을 지나 처음 닿는 화면입니다.
 * 지금 앱: src/pages/Onboarding.tsx EntryScreen, src/pages/StartPage.tsx ScenarioStart.
 * 시나리오 글(“이번 주 토요일 저녁 7시, 민지와 서연을 만나요. …”)과 설문 안내 글은 연구 진행 문구라 세 안 모두 뜻을 바꾸지 않습니다.
 */
import {useEffect, useState, type ReactNode} from 'react';
import {motion, type Transition} from 'motion/react';
import {mascotMedia} from '../../../assets';
import {AppIcon, GlassIconButton, LiquidGlass, type AppIconName} from '../../index';
import {DUR, Dots, EASE, Press, Swap, useMotion} from '../_shared/motion';
import {AgentProgressLine, AgentSays, Avatar, Btn, Col, Composer, Hairline, InfoRow, MockCard, MySays, Row, SheetFrame, SP, T, TextBtn} from '../_shared/parts';
import {BOOKING, PEOPLE} from '../_fixtures/data';
import type {Group} from '../types';
import scenarioArt from '../../../assets/onboarding/scenario.webp';
import {Chat, ChatHeader, GlassTextButton, Spinner, Turn} from './_polish';

/** 지금 시나리오 창의 글(StartPage.tsx) 그대로. */
const SCENARIO = '이번 주 토요일 저녁 7시, 민지와 서연을 만나요. 채팅에서 내 조건을 알려 주고 세 사람이 만날 지역과 식당을 골라 예약해 주세요.';
const SURVEY_NOTE = '도중에 짧은 설문이 열려요. 접으면 방금 본 화면을 다시 볼 수 있어요.';
const ART_ALT = '저녁에 식당 앞에서 만난 세 친구';

const Art = ({height}: {height?: number}) => (
  <img src={scenarioArt} alt={ART_ALT} style={{width: '100%', height, aspectRatio: height ? undefined : '3 / 2', objectFit: 'cover', borderRadius: 'var(--pa-radius-photo)', display: 'block'}} />
);

/** 44 누르는 영역의 글자 없는 아이콘 버튼(불투명 면 위). */
function PlainIconButton({icon, label}: {icon: AppIconName; label: string}) {
  return (
    <span role="button" aria-label={label} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginInlineEnd: -10}}>
      <AppIcon name={icon} size="md" tone="secondary" />
    </span>
  );
}

/** A01 위 막대: 서비스 이름 + 오른쪽 '시나리오'(G4 헤더와 같은 유리 알약 44). */
function TopBar({right = <GlassTextButton label="시나리오" />}: {right?: ReactNode}) {
  return (
    <Row style={{position: 'absolute', top: 0, insetInline: 0, height: 56 + 8, paddingInline: SP.gutter, paddingTop: 8, justifyContent: 'space-between', zIndex: 3}}>
      <T role="subtitle" weight="bold" as="h1">플레이스 에이전트</T>
      {right}
    </Row>
  );
}

/** 지금 첫 화면의 아래 파란 그러데이션(--pa-entry-gradient, 높이 380). A는 높이만 260으로 줄여 입력창 둘레만 옅게 둡니다. */
const EntryGlow = ({height = 260}: {height?: number}) => (
  <div aria-hidden style={{position: 'absolute', insetInline: 0, bottom: 0, height, background: 'var(--pa-entry-gradient)', opacity: 0.6, zIndex: 0}} />
);

/* ---------- A 다듬기: 지금 틀(가운데 인사 + 제안 두 줄 + 입력창) ---------- */

type SendState = 'idle' | 'sending' | 'failed';

/** 제안 한 줄: 아이콘 20 + 글 label 16/22, 줄 높이 52(누르는 영역 44 이상), 왼쪽 맞춤. */
function Suggestion({icon, label, state = 'idle', isDim}: {icon: AppIconName; label: string; state?: 'idle' | 'sending'; isDim?: boolean}) {
  return (
    <Row gap="component" style={{minHeight: 52, paddingInline: SP.component, borderRadius: 'var(--pa-radius-field, 12px)', backgroundColor: state === 'sending' ? 'var(--color-background-muted)' : undefined, opacity: isDim ? 0.4 : 1}}>
      <span role="button" aria-disabled={isDim || state === 'sending'} style={{display: 'contents'}}>
        <AppIcon name={icon} size="md" tone={icon === 'pin' ? 'accent' : 'secondary'} />
        <T role="label" weight="medium" tone="secondary" style={{flex: 1}}>{label}</T>
        {state === 'sending' && <Spinner />}
      </span>
    </Row>
  );
}

function Failure({onWhat}: {onWhat: string}) {
  return (
    <Col gap="tight" style={{paddingInline: SP.component}}>
      <Row gap="chips" align="flex-start">
        <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 3, flexShrink: 0}} />
        <T role="body" tone="critical" isMultiline as="p">{`“${onWhat}”를 보내지 못했어요. 약속 내용은 바뀌지 않았어요.`}</T>
      </Row>
      <Row style={{paddingInlineStart: 24}}><TextBtn label="다시 보내기" center={false} icon="refresh" /></Row>
    </Col>
  );
}

function EntryA({send = 'idle', overlay}: {send?: SendState; overlay?: ReactNode}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <EntryGlow />
      <TopBar />
      <Col style={{position: 'absolute', inset: 0, paddingTop: 64, paddingBottom: 112, paddingInline: SP.gutter, zIndex: 1}}>
        <T role="display" weight="bold" as="h2" style={{textAlign: 'center', marginBlock: 'auto'}}>{'토요일 모임,\n어디서 만날까요?'}</T>
        <Col gap="chips">
          <Suggestion icon="pin" label="친구들과 만날 곳 함께 정하기" state={send === 'sending' ? 'sending' : 'idle'} />
          <Suggestion icon="restaurant" label="토요일 저녁 식당 예약하기" isDim={send === 'sending'} />
          {send === 'failed' && <Failure onWhat="친구들과 만날 곳 함께 정하기" />}
        </Col>
      </Col>
      <Composer placeholder="그린이에게 물어보세요" />
      {overlay}
    </div>
  );
}

/** A의 시나리오 창: 지금 어두운 카드(#333, 뒤 흐림 4) → 흰 카드 + 어둡게 한 뒤(.32), 닫기 44, '대화 시작하기'로 닫음을 분명히. */
function ScenarioCardA() {
  return (
    <>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <div role="dialog" aria-modal aria-labelledby="g20-scenario" style={{position: 'absolute', insetInline: SP.gutter, top: 56, zIndex: 5, borderRadius: 24, backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-3)', padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
        <Row style={{justifyContent: 'space-between'}}>
          <T role="title" weight="bold" as="h2"><span id="g20-scenario">시나리오</span></T>
          <PlainIconButton icon="close" label="시나리오 닫기" />
        </Row>
        <Art />
        <T role="article" weight="medium" as="p">{SCENARIO}</T>
        <T role="body" tone="secondary" isMultiline as="p">{SURVEY_NOTE}</T>
        <div style={{marginTop: SP.chips}}><Btn label="대화 시작하기" size="lg" /></div>
      </div>
    </>
  );
}

/* ---------- B 구조 재편: 약속 카드 먼저, 번호 제안, "어떤 걸로 해 볼까요?" ---------- */

const STARTERS = [
  {title: '만날 곳부터 정하기', sub: '세 분 출발지에서 가기 편한 지역을 찾아요'},
  {title: '내 조건 먼저 알려 주기', sub: '출발지, 예산, 못 먹는 것을 말해요'},
  {title: '식당 예약까지 맡기기', sub: '지역과 식당을 고르고 예약까지 이어서 해요'},
];

function MeetingCard({isOpen}: {isOpen?: boolean}) {
  return (
    <MockCard style={{gap: SP.component}}>
      <Row gap="component" style={{justifyContent: 'space-between'}}>
        <Col gap="tight">
          <T role="caption" weight="bold" tone="secondary">이번 약속</T>
          <T role="subtitle" weight="bold" as="h2">토요일 저녁 모임</T>
        </Col>
        <Row style={{flexShrink: 0}}>
          <Avatar who="me" letter={PEOPLE.me.letter} />
          <span style={{marginInlineStart: -6}}><Avatar who="minji" letter={PEOPLE.minji.letter} /></span>
          <span style={{marginInlineStart: -6}}><Avatar who="seoyeon" letter={PEOPLE.seoyeon.letter} /></span>
        </Row>
      </Row>
      <Col gap="chips">
        <InfoRow label="날짜" value={`${BOOKING.date} ${BOOKING.time}`} />
        <InfoRow label="함께" value={`${PEOPLE.minji.name}·${PEOPLE.seoyeon.name} 님, ${BOOKING.people}명`} />
        <InfoRow label="정할 것" value="만날 지역과 식당" />
      </Col>
      <Hairline />
      <button type="button" aria-haspopup="dialog" aria-expanded={isOpen} style={{minHeight: 'var(--pa-touch-target)', marginBlock: -8, display: 'flex', alignItems: 'center', gap: 'var(--pa-space-between-chips)', background: 'none', border: 0, padding: 0, textAlign: 'left'}}>
        <AppIcon name="info" size="sm" tone="secondary" />
        <T role="body" weight="bold" style={{flex: 1}}>시나리오 자세히 보기</T>
        <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
      </button>
    </MockCard>
  );
}

/** 번호 제안 한 줄: 번호 원 24 + 굵은 이름 label + 한 줄 설명 caption, 줄 높이 64. */
function StarterRow({n, title, sub, state, isLast}: {n: number; title: string; sub: string; state?: 'sending' | 'dim'; isLast?: boolean}) {
  return (
    <Row gap="component" style={{minHeight: 64, paddingInline: SP.gutter, borderBottom: isLast ? undefined : '1px solid var(--color-border)', backgroundColor: state === 'sending' ? 'var(--color-background-muted)' : undefined, opacity: state === 'dim' ? 0.4 : 1}}>
      <span role="button" aria-disabled={Boolean(state)} aria-label={`${n}번 ${title}`} style={{display: 'contents'}}>
        <span aria-hidden style={{width: 24, height: 24, borderRadius: 24, flexShrink: 0, backgroundColor: 'var(--color-background-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <T role="caption" weight="bold">{n}</T>
        </span>
        <Col gap="tight" style={{flex: 1}}>
          <T role="label" weight="bold">{title}</T>
          <T role="caption" tone="secondary" isMultiline>{sub}</T>
        </Col>
        {state === 'sending' ? <Spinner /> : <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />}
      </span>
    </Row>
  );
}

function EntryB({send = 'idle', sheet}: {send?: SendState; sheet?: boolean}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <TopBar right={<span />} />
      <Col gap="block" style={{position: 'absolute', inset: 0, paddingTop: 64, paddingBottom: 112, paddingInline: SP.gutter}}>
        <MeetingCard isOpen={sheet} />
        <Col gap="chips">
          <T role="label" weight="bold" as="h2">이렇게 시작해 볼 수 있어요</T>
          <div style={{border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', overflow: 'hidden'}}>
            {STARTERS.map((s, i) => (
              <StarterRow key={s.title} n={i + 1} {...s} isLast={i === STARTERS.length - 1} state={send === 'sending' ? (i === 0 ? 'sending' : 'dim') : undefined} />
            ))}
          </div>
          {send === 'failed' ? <Failure onWhat={STARTERS[0].title} /> : <T role="body" tone="secondary" style={{paddingTop: SP.chips}}>어떤 걸로 해 볼까요? 번호를 눌러도 되고 직접 써도 돼요.</T>}
        </Col>
      </Col>
      <Composer placeholder="그린이에게 물어보세요" />
      {sheet && (
        <SheetFrame title="시나리오" height="78%" footer={<Btn label="대화 시작하기" size="lg" />}>
          <Art height={168} />
          <T role="article" weight="medium" as="p">{SCENARIO}</T>
          <T role="body" tone="secondary" isMultiline as="p">{SURVEY_NOTE}</T>
        </SheetFrame>
      )}
    </div>
  );
}

/* ---------- C 상호작용: 그린이가 먼저 말하고, 시나리오는 접히는 시트 ---------- */

/** 접힌 시나리오: 입력창 바로 위 한 줄 띠(높이 52, 누르면 다시 펼침). 불투명 흰 면 + 테두리. */
function ScenarioPeek() {
  return (
    <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 'calc(var(--pa-space-gutter) + 24px + 48px + 8px)', zIndex: 3}}>
      <button type="button" aria-label="시나리오 펼치기" aria-expanded={false} style={{width: '100%', minHeight: 52, display: 'flex', alignItems: 'center', gap: 'var(--pa-space-component)', paddingInline: 'var(--pa-space-component)', borderRadius: 'var(--pa-radius-field, 12px)', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-body, #fff)', textAlign: 'left'}}>
        <img src={scenarioArt} alt="" width={36} height={36} style={{borderRadius: 8, objectFit: 'cover', flexShrink: 0}} />
        <Col gap="tight" style={{flex: 1, minWidth: 0}}>
          <T role="caption" weight="bold" tone="secondary">시나리오</T>
          <T role="body" weight="bold" style={{whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>토요일 저녁 7시 · 3명 모임</T>
        </Col>
        <AppIcon name="chevronDown" size="sm" tone="secondary" style={{transform: 'rotate(180deg)'}} />
      </button>
    </div>
  );
}

function FirstMessage({send}: {send: SendState}) {
  return (
    <Turn>
      <AgentSays>{`${BOOKING.date} 저녁 7시에 민지·서연 님과 저녁 먹기로 했죠. 세 분이 만날 곳부터 같이 정해 볼까요?`}</AgentSays>
      {send === 'idle' && (
        <Col gap="tight">
          <Btn label="만날 곳 정하기" size="lg" />
          <TextBtn label="내 조건 먼저 알려 주기" />
        </Col>
      )}
    </Turn>
  );
}

function EntryC({send = 'idle', sheet = 'open'}: {send?: SendState; sheet?: 'open' | 'peek' | 'none'}) {
  return (
    <Chat
      anchor="bottom"
      placeholder="그린이에게 물어보세요"
      header={<ChatHeader hasDot={false} right={sheet === 'open' ? <span style={{width: 44}} /> : <GlassTextButton label="시나리오" />} />}
      overlay={
        sheet === 'open' ? (
          <SheetFrame title="시나리오" height="66%" closeLabel="접기" footer={<Btn label="대화 시작하기" size="lg" />}>
            <Art height={176} />
            <T role="article" weight="medium" as="p">{SCENARIO}</T>
            <T role="body" tone="secondary" isMultiline as="p">{SURVEY_NOTE}</T>
          </SheetFrame>
        ) : sheet === 'peek' ? <ScenarioPeek /> : undefined
      }
    >
      <div style={{paddingBottom: sheet === 'peek' ? 60 : 0, display: 'flex', flexDirection: 'column', gap: SP.block}}>
        <FirstMessage send={send} />
        {send !== 'idle' && <MySays>만날 곳 정하기</MySays>}
        {send === 'sending' && <AgentProgressLine text="세 분 출발지를 확인하고 있어요" />}
        {send === 'failed' && (
          <Col gap="tight">
            <T role="body" tone="critical" isMultiline as="p">이 말을 보내지 못했어요. 약속 내용은 바뀌지 않았어요.</T>
            <Row><TextBtn label="다시 보내기" icon="refresh" center={false} /></Row>
          </Col>
        )}
      </div>
    </Chat>
  );
}

/* ======================================================================
 * D(재원 님, 피그마 915-2101 버드 시작 화면 참고): 위쪽 빛이 대화 상태를 따라 움직여요.
 * 대기에는 색이 없고, 말이 오가면 초록이 피어나고, 그린이가 일하는 동안 파랑이 섞여 흐르다,
 * 끝나면 초록이 한 번 짙어졌다 가라앉아요. 대화는 회색 판(꽉 채우지 않음) 위에서 양옆으로 놓여요.
 * 움직임 값은 _shared/motion.tsx의 DUR·EASE만 써요.
 * ==================================================================== */
type Aura = 'idle' | 'reply' | 'working' | 'done';
/** 모임 단계마다 그린이 상태 글(버드처럼 일하는 동안 글이 바뀜). 내 말·그린이 끝맺음은 각 단계 화면의 지금 글에서 가져왔어요. */
const STAGES_D = [
  {me: '성수에서 지하철로 갈게. 2만~3만 원이면 좋겠어', work: '민지·서연 님 에이전트에게 묻는 중이에요', done: '조건을 다 모았어요', end: '세 분 조건이 모였어요. 이제 만날 지역을 골라 볼까요?'},
  {me: '셋이 가기 편한 곳으로 골라 줘', work: '만날 지역 찾는 중이에요', done: '지역 후보를 찾았어요', end: '교대역과 강남역이 세 분 모두 30분 안이에요.'},
  {me: '교대역 근처로 하자', work: '식당 후보 고르는 중이에요', done: '식당 후보 3곳을 골랐어요', end: '조건에 맞는 식당 3곳이에요. 친구들에게 투표를 보낼까요?'},
  {me: '응 투표 보내 줘', work: '친구들 투표 모으는 중이에요', done: '투표가 끝났어요', end: '세 분 모두 한식당을 골랐어요.'},
  {me: '여기로 예약해 줘', work: '예약 확인하는 중이에요', done: '예약 신청을 보냈어요', end: '12월 19일(토) 오후 7:00, 3명으로 예약 신청을 보냈어요.'},
] as const;

/** 위쪽 빛. 초록 층과 파랑 층을 따로 두고 투명도로 섞어요. 파랑은 일하는 동안에만 옆으로 천천히 흘러요(기다림 동안만 반복). */
function AuraTop({mode}: {mode: Aura}) {
  const {isReduced, t} = useMotion();
  const green = mode === 'idle' ? 0 : mode === 'working' ? 0.7 : 1;
  const blue = mode === 'working' ? 1 : 0;
  const into = mode !== 'idle';
  const fade: Transition = isReduced ? {duration: t(DUR.quick)} : {duration: t(into ? DUR.large : DUR.emphasis), ease: into ? EASE.enter : EASE.exit};
  const layer = {position: 'absolute', insetInline: 0, top: 0, height: 360, pointerEvents: 'none'} as const;
  return (
    <div aria-hidden style={{...layer, zIndex: 0, overflow: 'hidden'}}>
      <motion.div
        initial={false}
        animate={{opacity: green, scale: isReduced ? 1 : mode === 'done' ? 1.08 : 1}}
        transition={fade}
        style={{...layer, transformOrigin: '0% 0%', background: 'radial-gradient(90% 70% at 0% 0%, color-mix(in srgb, var(--pa-place-green) 34%, transparent), transparent 72%), radial-gradient(70% 55% at 55% 0%, color-mix(in srgb, var(--pa-place-green) 16%, transparent), transparent 70%)'}}
      />
      <motion.div
        initial={false}
        animate={{opacity: blue, backgroundPositionX: !isReduced && mode === 'working' ? ['0%', '100%', '0%'] : '50%'}}
        transition={{opacity: fade, backgroundPositionX: {duration: t(DUR.large) * 20, ease: 'linear', repeat: mode === 'working' && !isReduced ? Infinity : 0}}}
        style={{...layer, backgroundSize: '200% 100%', background: 'radial-gradient(75% 70% at 80% 0%, color-mix(in srgb, var(--color-accent) 30%, transparent), transparent 72%), radial-gradient(50% 50% at 30% 0%, color-mix(in srgb, var(--color-accent) 14%, transparent), transparent 70%)'}}
      />
      <div style={{...layer, top: 200, height: 160, background: 'linear-gradient(rgba(255,255,255,0), var(--color-background-body, #fff))'}} />
    </div>
  );
}


/** 머리: 유리 메뉴 48, 가운데 그린이(흰 원 64 + 이름 알약), 오른쪽 유리 '시나리오'. 상태 글은 이름 알약 자리에서 Swap. */
function HeadD({mode, stage = 0}: {mode: Aura; stage?: number}) {
  const st = STAGES_D[stage];
  const status = mode === 'reply' ? '듣고 있어요' : mode === 'working' ? st.work : mode === 'done' ? st.done : null;
  return (
    <Row style={{position: 'absolute', top: 0, insetInline: 0, paddingInline: SP.gutter, paddingTop: 8, justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 3}}>
      <GlassIconButton icon="menu" label="대화 기록 열기" />
      {/* 가운데 묶음은 양쪽 버튼 사이 폭에 갇히지 않게 띄워요(320에서 상태 글·'시나리오'가 두 줄로 꺾이던 것). */}
      <Col style={{position: 'absolute', left: '50%', top: 8, transform: 'translateX(-50%)', width: 'max-content', maxWidth: 'calc(100% - 32px)', alignItems: 'center', gap: SP.chips}}>
        <span style={{width: 64, height: 64, borderRadius: 64, display: 'grid', placeItems: 'center', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-glass-shadow)'}}>
          <img src={(mode === 'working' ? mascotMedia.Typing : mascotMedia.Default).image} alt="" width={48} height={48} />
        </span>
        <LiquidGlass tone="regular" shape="pill" elevation="resting" isRow vAlign="center" paddingInline={3} height={28}>
          <Swap k={`${mode}-${stage}`}>
            <Row gap="tight" aria-live="polite">
              {mode === 'working' && <Spinner size={12} />}
              {mode === 'done' && <AppIcon name="checkCircle" size="xs" tone="positive" />}
              <T role="micro" weight="bold" tone={status ? 'secondary' : 'primary'} style={{whiteSpace: 'nowrap'}}>{status ?? '그린이'}</T>
            </Row>
          </Swap>
        </LiquidGlass>
      </Col>
      <GlassTextButton label="시나리오" />
    </Row>
  );
}

/** 시작 제안(피그마 915-2101 버드 시작 화면의 틀을 우리 흐름으로): 계기 알약 + 강조 카드 하나(파랑 선 1.5 = 지금 할 일) + 회색 카드 둘 + 칩.
 * "계기"는 연결한 네이버 서비스 중 어디서 알게 됐는지예요(G2에서 연결한 6개 안에서만). */
const Why = ({from}: {from: string}) => (
  <span style={{alignSelf: 'flex-start', paddingInline: 8, paddingBlock: 2, borderRadius: 999, backgroundColor: 'color-mix(in srgb, var(--color-accent) 10%, transparent)'}}><T role="micro" weight="bold" tone="accent">{`계기: ${from}`}</T></span>
);
function StartD() {
  return (
    <Col style={{position: 'relative', zIndex: 1, paddingInline: SP.gutter, paddingTop: 136, gap: SP.block}}>
      <Col gap="text">
        <T role="title" weight="bold" as="h1">이번 주 약속을 확인했어요</T>
        <T role="body" tone="secondary">만날 곳부터 예약까지 같이 정해요.</T>
      </Col>
      <div style={{padding: SP.gutter, borderRadius: 16, border: '1.5px solid var(--color-accent)', backgroundColor: 'var(--color-background-body, #fff)', display: 'flex', flexDirection: 'column', gap: SP.component}}>
        <Why from="네이버 캘린더" />
        <Col gap="tight">
          <T role="subtitle" weight="bold">{"토요일 저녁 7시 '친구 모임'"}</T>
          <T role="body" tone="secondary">민지·서연 님과 3명 · 장소 미정</T>
        </Col>
        <Row gap="chips">
          <div style={{flex: 1}}><Btn label="만날 곳 정하기" size="md" full /></div>
          <div style={{flex: 1}}><Btn label="나중에 할게요" kind="secondary" size="md" full /></div>
        </Row>
      </div>
      <Row gap="component" align="stretch">
        {[
          ['네이버 주소록', '민지·서연 님 조건 모으기'],
          ['네이버 예약', '지난 예약으로 취향 맞는 식당 찾기'],
        ].map(([from, text]) => (
          <Press key={from} kind="card" label={text} style={{flex: 1, minWidth: 0, borderRadius: 16}}>
            <div style={{height: '100%', padding: SP.gutter, borderRadius: 16, backgroundColor: 'var(--color-background-muted)', display: 'flex', flexDirection: 'column', gap: SP.chips}}>
              <Why from={from} />
              <T role="body" weight="bold" isMultiline>{text}</T>
            </div>
          </Press>
        ))}
      </Row>
      <Col gap="chips">
        <T role="caption" tone="secondary">이렇게 시작할 수 있어요</T>
        <Row gap="chips" style={{flexWrap: 'wrap'}}>
          {['중간 지점 찾기', '내 조건 알려 주기', '식당 예약하기'].map((c) => (
            <Press key={c} kind="button" label={c} style={{borderRadius: 999}}>
              <span style={{display: 'inline-flex', alignItems: 'center', minHeight: 'var(--pa-touch-target)', paddingInline: SP.gutter, borderRadius: 999, border: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-body, #fff)'}}><T role="body" weight="medium">{c}</T></span>
            </Press>
          ))}
        </Row>
      </Col>
    </Col>
  );
}

/** 그린이 말: 왼쪽, 얼굴 28 + 흰 말풍선(모서리 20, 왼쪽 위 6). 내 말: 오른쪽, 초록 옅은 말풍선(오른쪽 위 6). */
function AgentBubble({children, isTyping}: {children?: ReactNode; isTyping?: boolean}) {
  return (
    <Row gap="chips" style={{alignItems: 'flex-end', maxWidth: '86%'}}>
      <span role="img" aria-label="그린이" style={{width: 28, height: 28, borderRadius: 28, flexShrink: 0, overflow: 'hidden', display: 'grid', placeItems: 'center', backgroundColor: 'var(--color-background-body, #fff)'}}><img src={mascotMedia.Default.image} alt="" width={24} height={24} style={{mixBlendMode: 'multiply'}} /></span>
      <div style={{padding: '10px 14px', borderRadius: '6px 20px 20px 20px', backgroundColor: 'var(--color-background-body, #fff)'}}>
        {isTyping ? <Dots /> : <T role="article">{children}</T>}
      </div>
    </Row>
  );
}
const MeBubble = ({children}: {children: ReactNode}) => (
  <div style={{alignSelf: 'flex-end', maxWidth: '78%', padding: '10px 14px', borderRadius: '20px 6px 20px 20px', backgroundColor: 'var(--pa-place-green-soft)'}}>
    <T role="article">{children}</T>
  </div>
);

/** 회색 판: 옆 8만 띄우고(꽉 채우지 않음) 위는 머리 아래, 아래는 입력창 위까지. 모서리 24. */
function ChatD({mode, stage = 0}: {mode: Aura; stage?: number}) {
  const st = STAGES_D[stage];
  return (
    <div style={{position: 'absolute', insetInline: 8, top: 124, bottom: 96, zIndex: 1, borderRadius: 24, backgroundColor: 'color-mix(in srgb, var(--color-background-muted) 88%, transparent)', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: SP.component, padding: `${SP.gutter} 8px ${SP.gutter}`}}>
      <AgentBubble>{stage === 0 ? '토요일 모임 장소를 같이 정해 볼게요. 출발지와 이동 수단을 알려 주세요.' : STAGES_D[stage - 1].end}</AgentBubble>
      {mode !== 'idle' && <MeBubble>{st.me}</MeBubble>}
      {(mode === 'reply' || mode === 'working') && <AgentBubble isTyping />}
      {mode === 'done' && <AgentBubble>{st.end}</AgentBubble>}
    </div>
  );
}

function ScreenD({mode = 'idle', isChat, stage = 0}: {mode?: Aura; isChat?: boolean; stage?: number}) {
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <AuraTop mode={mode} />
      <HeadD mode={mode} stage={stage} />
      {isChat ? <ChatD mode={mode} stage={stage} /> : <StartD />}
      <Composer placeholder="그린이에게 물어보세요" value={mode === 'reply' && !isChat ? '토요일 모임 장소 정해 줘' : undefined} />
    </div>
  );
}

/** 눌러 보는 흐름: 보내기 → 반응(초록) 0.8초 → 작업 중(초록+파랑 흐름) 2.4초 → 끝남(초록 한 번 짙게) 1.2초 → 대기(색 없음). */
function LiveD() {
  const [mode, setMode] = useState<Aura>('idle');
  const [stage, setStage] = useState(-1);
  useEffect(() => {
    const next: Partial<Record<Aura, [Aura, number]>> = {reply: ['working', 800], working: ['done', 2400], done: ['idle', 1200]};
    const n = next[mode];
    if (!n) return;
    const id = setTimeout(() => setMode(n[0]), n[1]);
    return () => clearTimeout(id);
  }, [mode]);
  const send = () => {
    setStage((v) => (v + 1) % STAGES_D.length);
    setMode('reply');
  };
  const shown = Math.max(0, stage);
  const isStart = stage < 0;
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <ScreenD mode={mode} isChat={!isStart} stage={mode === 'idle' && !isStart ? (shown + 1) % STAGES_D.length : shown} />
      <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 168, zIndex: 4, display: 'flex', justifyContent: 'center'}}>
        {mode === 'idle' && (
          <Press kind="button" label="보내 보기" onPress={send} style={{borderRadius: 999}}>
            <LiquidGlass tone="regular" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={4} height={44}><T role="body" weight="bold">{isStart ? '보내 보기' : `다음 단계 보내 보기 (${((shown + 1) % STAGES_D.length) + 1}/${STAGES_D.length})`}</T></LiquidGlass>
          </Press>
        )}
      </div>
    </div>
  );
}

export const group: Group = {
  id: 'g20',
  title: '시작 화면(첫 채팅·시나리오)',
  pick: 'B',
  chosen: 'now',
  chosenNote: '시작 화면은 지금 그대로(재원 님).',
  why: '지금은 시나리오가 첫 도착에 저절로 떠서 닫아야 화면이 보이고, 닫은 뒤에는 날짜·사람이 어디에도 남지 않아요. B는 약속 내용(날짜·함께·정할 것)을 맨 위 카드에 남기고, 무엇부터 할지 번호 세 개로 보여 줘 첫 말 걱정을 덜어요. 시나리오 글은 카드에서 언제든 다시 열려요.',
  now: ['g20-scenario', 'g1-entry'],
  nowNote: '첫 도착 때 저절로 뜨는 시나리오 창(어두운 카드 #333, 뒤 흐림 4)과 창을 닫은 시작 화면이에요.',
  caution: '시나리오 글과 "도중에 짧은 설문이 열려요" 안내는 연구 진행 문구예요. B·C에서 창이 저절로 뜨지 않게 바꾸면, 참가자가 시나리오를 읽었는지(지금 scenario_confirmed 기록) 남기는 방법을 연구 쪽과 먼저 맞춰야 해요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 가운데 인사, 제안 두 줄, 입력창. 시나리오 창은 흰 카드로',
      refs: 'R01, R02',
      risk: '닫으면 약속 내용(날짜·사람)이 화면 어디에도 남지 않아요',
      render: () => <EntryA />,
      states: [
        {label: '첫 도착(시나리오 열림)', render: () => <EntryA overlay={<ScenarioCardA />} />},
        {label: '보내는 중', render: () => <EntryA send="sending" />},
        {label: '보내기 실패', render: () => <EntryA send="failed" />},
      ],
    },
    {
      key: 'B',
      idea: '약속 카드(날짜·함께·정할 것)를 맨 위에, 번호 제안 셋 + "어떤 걸로 해 볼까요?"',
      refs: 'R01, R05, 버드 16(시작 제안 목록) 참고',
      risk: '첫 화면이 카드·목록으로 꽉 차 지금보다 덜 가벼워 보여요',
      render: () => <EntryB />,
      states: [
        {label: '첫 도착(시나리오 열림)', render: () => <EntryB sheet />},
        {label: '보내는 중', render: () => <EntryB send="sending" />},
        {label: '보내기 실패', render: () => <EntryB send="failed" />},
      ],
    },
    {
      key: 'C',
      idea: '그린이가 먼저 말을 걸고 버튼 하나로 시작, 시나리오는 접히는 시트',
      refs: 'R07, 버드 12·16 참고',
      risk: '첫 말을 그린이가 정해 버려 참가자가 스스로 말을 꺼내는 장면이 줄어요(연구 관찰과 맞는지 확인 필요)',
      render: () => <EntryC />,
      states: [
        {label: '시나리오 접음', render: () => <EntryC sheet="peek" />},
        {label: '보내는 중', render: () => <EntryC sheet="none" send="sending" />},
        {label: '보내기 실패', render: () => <EntryC sheet="none" send="failed" />},
      ],
    },
    {
      key: 'D',
      idea: '버드 시작 화면처럼: 위쪽 빛이 대화를 따라 움직임(대기 색 없음 → 말이 오가면 초록 → 일하는 동안 파랑이 섞여 흐름 → 끝나면 가라앉음). 대화는 회색 판 위 양옆 배치',
      refs: '피그마 915-2101(버드 시작 화면), 버드 12·16 참고',
      risk: '빛의 색이 늘 바뀌면 초록=성공, 파랑=누를 수 있음이라는 기존 뜻과 겹칠 수 있어요. 빛은 넓고 옅게, 글·버튼 색에는 쓰지 않아요',
      render: () => <ScreenD />,
      states: [
        {label: '눌러 보기(보내기 → 반응 → 작업 중 → 끝남)', render: () => <LiveD />},
        {label: '반응(초록이 피어남)', render: () => <ScreenD mode="reply" isChat />},
        {label: '작업 중(초록 + 파랑 흐름)', render: () => <ScreenD mode="working" isChat />},
        {label: '끝남(초록이 한 번 짙어졌다 가라앉음)', render: () => <ScreenD mode="done" isChat />},
        {label: '대화 대기(색 없음)', render: () => <ScreenD isChat />},
      ],
    },
  ],
  details: [
    '시나리오가 첫 도착에 저절로 뜨는 창(어두운 카드 #333, 뒤 흐림 4px) → 저절로 뜨지 않고, 약속 카드의 "시나리오 자세히 보기"(44)로 여는 흰 시트(위 모서리 24, 뒤 어둡게 .32)',
    '약속 카드 새로: 캡션 "이번 약속" caption 13/18 B + 제목 "토요일 저녁 모임" subtitle 18/24 B + 세 사람 원 28(겹침 6) + 정보 줄 3개 body 14(날짜 "12월 19일(토) 오후 7:00", 함께 "민지·서연 님, 3명", 정할 것 "만날 지역과 식당")',
    '가운데 인사 "토요일 모임,\\n어디서 만날까요?"(26) → 약속 카드가 같은 말을 하므로 B에서는 뺌(한 화면에 같은 설명 두 번 금지)',
    '제안 두 줄(아이콘 24 + 글 17 medium, 고스트 버튼) → 번호 제안 세 줄 묶음(줄 높이 64, 번호 원 24, 이름 label 16/22 B + 한 줄 caption 13/18, 오른쪽 chevronRightSmall 16)',
    '제안 문구: "친구들과 만날 곳 함께 정하기"·"토요일 저녁 식당 예약하기" → "만날 곳부터 정하기"·"내 조건 먼저 알려 주기"·"식당 예약까지 맡기기"(무엇부터 할지 고르는 말로)',
    '제안 아이콘: 지금 그림 파일(icon-map-pin, icon-coffee 24) → 번호 원으로 바꿈. A에서는 SEED pin 20(파랑)·restaurant 20(회색), 커피 그림은 "식당 예약"과 맞지 않아 restaurant로',
    '목록 아래 "어떤 걸로 해 볼까요? 번호를 눌러도 되고 직접 써도 돼요." body 14 회색 한 줄(버드 시작 제안 참고)',
    '위 막대: "플레이스 에이전트" 18 B(--pa-font-size-title-sm) → subtitle 18/24 B, 높이 52 → 56+위 8, 오른쪽 "시나리오" 흰 알약 34 → B에서는 뺌(카드로 옮김), A·C는 G4와 같은 유리 알약 44',
    '아래 파란 그러데이션(--pa-entry-gradient, 380) → B는 뺌(카드·목록 바탕이 흰색이라 글 대비 유지), A는 높이 260·불투명도 .6으로 줄임',
    '입력창: 지금 값 그대로(알약 48, 글자 16/22, 자리 글 "그린이에게 물어보세요"), 보내기 누르는 영역 32→44',
    '보내는 중: 지금은 버튼만 비활성 → 누른 줄 회색 바탕 + 오른쪽 진행 원 16, 다른 줄 흐리게(.4)',
    '보내기 실패: 지금은 화면 위 빨간 띠("보내지 못했어요" + 서버 글) → 목록 바로 아래 세 마디 순서 "“만날 곳부터 정하기”를 보내지 못했어요. 약속 내용은 바뀌지 않았어요." + "다시 보내기"(글 버튼 44, refresh 16)',
    '시나리오 시트: 그림 3:2 → 높이 168로 잘라 글이 한 화면에 들어오게, 닫기 버튼 X만 → 아래 "대화 시작하기"(lg 52)로 읽고 닫는 일을 버튼 하나로',
    '움직임(정한 것 15, 지금 그대로 두되 공통 기준만): 시나리오 창(가운데 창)은 닫힐 때 200ms(exit). 나타날 때 값은 정한 것 15에 가운데 창이 없어 통합 담당에게 물어봤어요. 버튼 누름 0.97, 머리 유리 버튼 0.92(Press)',
    '(D, 재원 님 요청 새 안) 위쪽 빛: 대기는 색 없음. 말을 보내거나 그린이가 반응하면 왼쪽 위에서 초록(place-green 34%)이 300ms enter로 피어나요. 그린이가 친구 에이전트에게 묻는 동안은 오른쪽 위에서 파랑(accent 30%)이 섞이고 6초 주기로 옆으로 천천히 흘러요(기다림 동안만 반복). 끝나면 초록이 1.08배로 한 번 짙어졌다 400ms exit로 가라앉아요. 움직임 줄이기면 흐름·커짐 없이 투명도만 150ms',
    '(D) 머리: 유리 메뉴 48 · 가운데 그린이 흰 원 64(유리 그림자) + 유리 이름 알약 28, 상태가 바뀌면 알약 글이 Swap 200ms("듣고 있어요" → 돌아가는 표시 + "민지·서연 님 에이전트에게 묻는 중이에요" → 초록 체크 + "조건을 다 모았어요") · 오른쪽 유리 "시나리오"',
    '(D, 재원 님 요청: 피그마 버드 제안을 우리 서비스로) 시작 화면: 제목 title 20 "이번 주 약속을 확인했어요" + "만날 곳부터 예약까지 같이 정해요.", 강조 카드(파랑 선 1.5, 모서리 16: "계기: 네이버 캘린더" + "토요일 저녁 7시 \'친구 모임\'" + "민지·서연 님과 3명 · 장소 미정" + 만날 곳 정하기 / 나중에 할게요), 회색 카드 둘("계기: 네이버 주소록" 민지·서연 님 조건 모으기, "계기: 네이버 예약" 지난 예약으로 취향 맞는 식당 찾기), 칩 셋(중간 지점 찾기 · 내 조건 알려 주기 · 식당 예약하기). 계기는 G2에서 연결한 서비스에서만. 회색 카드 누름 0.985, 칩 0.97(Press)',
    '(D) 대화: 흰 바탕 위 회색 판(옆 8만 띄움, 모서리 24, 머리 아래부터 입력창 위까지). 그린이 말은 왼쪽(얼굴 28 + 흰 말풍선, 모서리 6/20), 내 말은 오른쪽(초록 옅은 말풍선). 그린이가 쓰는 중은 점 셋(Dots)',
  ],
  remaining: [
    '(고른 지금 그대로) 소개 G1 B의 "이번에 해 볼 약속" 카드(날짜 12월 19일(토) 오후 7:00, 함께 민지·서연 님 3명, 정할 것)와 지금 시나리오 창("이번 주 토요일 저녁 7시, 민지와 서연을 만나요. 채팅에서 내 조건을 알려 주고…")이 날짜·사람을 두 번 보여 줘요. 소개 → 네이버 연결 → 시작 화면 사이가 화면 두 장이라 겹침이 짧게 이어져요. 둘 다 두면 시나리오 창은 연구 진행 글이라 그대로 두고, 소개 카드에서 "정할 것" 줄만 남기는 방법이 있어요(팀 결정).',
    '(고른 지금 그대로) 시작 화면 머리 "플레이스 에이전트"(글자) + "시나리오"(테두리 알약)는 대화가 시작되면 G4 A 머리(유리 메뉴 48 · 그린이 · 유리 "시나리오")로 바뀌어요. 같은 버튼이 화면 사이에서 모양이 달라지는 점은 지금 앱 그대로예요.',
    '시나리오를 저절로 띄우지 않으면 "읽었다" 기록 시점이 바뀌어요. 첫 말을 보낼 때 기록할지, 시트를 꼭 한 번 열게 할지 연구 쪽이 정해야 해요',
    '번호 제안 세 개의 문구는 지금 흐름(조건 → 지역 → 식당 → 예약)에 맞춘 시안이에요. 3번 "식당 예약까지 맡기기"를 눌렀을 때 대화를 어디서 시작할지 G4와 맞춰야 해요',
    '시나리오 그림(scenario.webp)은 소개(G1)와 같은 그림이라 두 화면에 연달아 보여요. 한쪽만 쓸지 팀이 정해야 해요',
    '이름이 있을 때 인사("OO 님,")는 B에서 쓰지 않았어요. 넣는다면 약속 카드 캡션 자리("OO 님의 약속")가 맞아 보여요',
  ],
};
