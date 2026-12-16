/**
 * G21 햄버거 메뉴(대화 기록·진행자 진입). 지금 앱: AppHeader 메뉴 버튼 → HistoryDrawer(친구·에이전트 대화 목록) → ThreadView.
 * 메뉴 버튼을 3초 누르면 진행자 화면(?user=admin)으로 가고, 비밀번호를 넣어야 들어갑니다.
 * 글은 지금 앱(src/components/history, AppHeader, AdminPage PasswordGate)에서 그대로 옮기고, 바꾼 곳은 details에 적었습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {mascotMedia} from '../../../assets';
import {AppIcon, GlassIconButton, LiquidGlass, type AppIconName} from '../../index';
import {AgentSays, Avatar, Btn, Col, Hairline, MySays, Row, SP, T, type Who} from '../_shared/parts';
import {PEOPLE} from '../_fixtures/data';
import type {Group} from '../types';
import {Chat, ChatHeader, GlassTextButton, LargeText, Mascot, Turn} from './_polish';
import {PushDrawer} from '../_shared/motion';

/* ---------- 같이 쓰는 조각 ---------- */

type Speaker = 'greeni' | 'minjiAgent' | 'seoyeonAgent' | 'minji' | 'seoyeon' | 'me';
const NAME: Record<Speaker, string> = {
  greeni: '그린이',
  minjiAgent: '민지 님 에이전트',
  seoyeonAgent: '서연 님 에이전트',
  minji: '민지',
  seoyeon: '서연',
  me: '나',
};

/** 그린이 얼굴(연한 파랑 원 위 캐릭터). 에이전트는 친구 첫 글자 + 작은 그린이 표시. */
function Face({who, size = 40}: {who: Speaker; size?: number}) {
  if (who === 'greeni') {
    return (
      <span aria-hidden style={{width: size, height: size, borderRadius: size, flexShrink: 0, backgroundColor: 'var(--color-accent-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
        <img src={mascotMedia.Default.image} alt="" width={size * 0.8} height={size * 0.8} style={{display: 'block'}} />
      </span>
    );
  }
  const person: Who = who.startsWith('minji') ? 'minji' : who.startsWith('seoyeon') ? 'seoyeon' : 'me';
  const letter = PEOPLE[person].letter;
  const isAgent = who.endsWith('Agent');
  return (
    <span aria-hidden style={{position: 'relative', flexShrink: 0, display: 'inline-flex'}}>
      <Avatar who={person} letter={letter} size={size} />
      {isAgent && (
        <span style={{position: 'absolute', right: size < 32 ? -3 : -4, bottom: size < 32 ? -3 : -4, width: size < 32 ? 12 : 18, height: size < 32 ? 12 : 18, borderRadius: 18, border: `${size < 32 ? 1.5 : 2}px solid #fff`, backgroundColor: 'var(--color-accent-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <img src={mascotMedia.Default.image} alt="" width={size < 32 ? 9 : 14} height={size < 32 ? 9 : 14} />
        </span>
      )}
    </span>
  );
}

/** 새 기록 표시: 빨간 점 6 + 글 "새 기록"(색만으로 뜻을 나르지 않게). */
const NewMark = () => (
  <Row gap="tight" style={{flexShrink: 0}}>
    <span aria-hidden style={{width: 6, height: 6, borderRadius: 6, backgroundColor: 'var(--pa-color-critical)'}} />
    <T role="micro" weight="bold" tone="critical">새 기록</T>
  </Row>
);

/** 투명 바탕 아이콘 버튼 44(불투명 면 안). */
function PlainIcon({icon, label}: {icon: AppIconName; label: string}) {
  return (
    <button type="button" aria-label={label} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 0, padding: 0, background: 'none', borderRadius: 22}}>
      <AppIcon name={icon} size="lg" tone="primary" />
    </button>
  );
}

/** 뒤에 깔린 모임 방 대화(서랍·층이 덮는 화면). */
function Room({header, isEmpty, overlay, isShort}: {header?: ReactNode; isEmpty?: boolean; overlay?: ReactNode; isShort?: boolean}) {
  return (
    <Chat header={header ?? <ChatHeader hasDot={!isEmpty} />} placeholder="다른 후보도 볼까요?" overlay={overlay}>
      {isEmpty ? (
        <Turn>
          <AgentSays>토요일 모임 장소를 같이 정해 볼게요. 출발지와 이동 수단을 알려 주세요.</AgentSays>
        </Turn>
      ) : (
        <>
          <Turn><MySays>토요일 저녁 모임 장소 정해 줘</MySays></Turn>
          <Turn>
            <AgentSays>민지 님과 서연 님 에이전트에게 조건을 물어봤어요. 서연 님이 다른 후보도 보고 싶다고 했어요.</AgentSays>
          </Turn>
          {isShort && <div aria-hidden style={{height: 72}} />}
        </>
      )}
    </Chat>
  );
}

/** 대화 한 줄(왼쪽 친구·에이전트, 오른쪽 나·그린이). 같은 사람이 3분 안에 이어 말하면 머리를 숨깁니다. */
function Line({who, time, text, caption, isGrouped}: {who: Speaker; time: string; text: string; caption?: string; isGrouped?: boolean}) {
  const isEnd = who === 'me' || who === 'greeni';
  const bubble = (
    <div style={{maxWidth: '78%', padding: `${SP.component} ${SP.gutter}`, borderRadius: 'var(--radius-chat, 24px)', backgroundColor: isEnd ? 'var(--pa-color-bubble-me, #EDEDED)' : 'var(--color-background-body, #fff)', border: isEnd ? undefined : '1px solid var(--color-border)'}}>
      <T role="body" isMultiline as="p">{text}</T>
    </div>
  );
  if (isEnd) {
    return (
      <Col gap="tight" style={{alignItems: 'flex-end'}}>
        {!isGrouped && <T role="micro" tone="secondary">{`${caption ?? NAME[who]} · ${time}`}</T>}
        {bubble}
      </Col>
    );
  }
  return (
    <Row gap="chips" align="flex-start">
      <span style={{width: 32, flexShrink: 0, visibility: isGrouped ? 'hidden' : undefined}}><Face who={who} size={32} /></span>
      <Col gap="tight" style={{flex: 1, minWidth: 0}}>
        {!isGrouped && (
          <Row gap="tight">
            <T role="micro" weight="bold">{NAME[who]}</T>
            <T role="micro" tone="secondary">{time}</T>
          </Row>
        )}
        {bubble}
      </Col>
    </Row>
  );
}

/** 단계·새 기록 나눔 줄(가운데 글 + 양옆 선). */
function Divider({label, isNew}: {label: string; isNew?: boolean}) {
  return (
    <div role="separator" aria-label={label} style={{display: 'flex', alignItems: 'center', gap: SP.chips}}>
      <span aria-hidden style={{flex: 1, height: 1, backgroundColor: isNew ? 'var(--color-accent)' : 'var(--color-border)'}} />
      <T role="micro" weight="bold" tone={isNew ? 'accent' : 'secondary'}>{label}</T>
      <span aria-hidden style={{flex: 1, height: 1, backgroundColor: isNew ? 'var(--color-accent)' : 'var(--color-border)'}} />
    </div>
  );
}

/** 지금 오간 말(에이전트끼리·친구). 시간은 정보 줄 표기 "오후 2:05". */
const AGENT_LINES = (
  <>
    <Divider label="조건 모으기 · 오후 2:05" />
    <Line who="greeni" time="오후 2:05" text="12월 19일(토) 저녁 7시 저녁 식사 모임이에요. 조건을 알려 주세요." />
    <Line who="minjiAgent" time="오후 2:05" text="민지 님 조건을 보내요. 안양역 출발, 자동차, 국물 좋아요, 날것 빼고, 공개하지 않은 조건 1개." />
    <Line who="seoyeonAgent" time="오후 2:05" text="서연 님이 지금 조건을 고르고 있어요. 조금 뒤에 보낼게요." />
    <Divider label="여기부터 새 기록" isNew />
    <Line who="seoyeonAgent" time="오후 2:06" text="서연 님 조건을 보내요. 수유역 출발, 대중교통, 회·해산물 좋아요, 공개하지 않은 조건 1개." />
    <Divider label="친구 요청 · 오후 2:06" />
    <Line who="seoyeonAgent" time="오후 2:06" text={'서연 님이 "다른 후보도 보고 싶어요"라고 했어요.'} />
  </>
);
const MINJI_LINES = (
  <>
    <Line who="greeni" caption="그린이가 전했어요" time="오후 2:05" text="12월 19일(토) 저녁 7시 저녁 식사 모임이에요. 조건을 알려 주세요." />
    <Line who="minji" time="오후 2:05" text="안양에서 차로 갈게. 국물 요리면 좋겠어!" />
  </>
);

/** 누를 수 있는 줄(목록 줄·바로가기). 시안이라 button 대신 role만 둡니다. */
function Hit({label, children, style, gap = 'component'}: {label: string; children: ReactNode; style?: CSSProperties; gap?: keyof typeof SP}) {
  return <div role="button" aria-label={label} style={{display: 'flex', alignItems: 'center', gap: SP[gap], ...style}}>{children}</div>;
}

/* ---------- 3초 눌러 진행자 화면(세 안 공통) ---------- */

/** 누르는 중: 메뉴 버튼 둘레에 차오르는 고리(2/3), 아래 유리 알약 안내. 손을 떼거나 10px 넘게 움직이면 사라져요. */
function HoldHeader() {
  const r = 25;
  const c = 2 * Math.PI * r;
  return (
    <div style={{position: 'absolute', top: 0, insetInline: 0, zIndex: 3, height: 72, paddingInline: SP.gutter, paddingTop: 8, background: 'linear-gradient(var(--color-background-body, #fff) 55%, rgba(255,255,255,0))'}}>
      <Row style={{justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <span style={{position: 'relative', width: 44, height: 44}}>
          <GlassIconButton icon="menu" label="대화 기록 열기" isPressed />
          <svg aria-hidden width={56} height={56} viewBox="0 0 56 56" style={{position: 'absolute', left: -6, top: -6, transform: 'rotate(-90deg)', pointerEvents: 'none'}}>
            <circle cx={28} cy={28} r={r} fill="none" stroke="var(--color-border)" strokeWidth={3} />
            <circle cx={28} cy={28} r={r} fill="none" stroke="var(--color-accent)" strokeWidth={3} strokeLinecap="round" strokeDasharray={`${(c * 2) / 3} ${c}`} />
          </svg>
        </span>
        <Mascot />
        <GlassTextButton label="시나리오" />
      </Row>
      <div role="status" style={{position: 'absolute', left: SP.gutter, top: 64}}>
        <LiquidGlass tone="clear" shape="pill" elevation="floating" isRow vAlign="center" gap={1.5} paddingInline={3} height={36}>
          <AppIcon name="timer" size="sm" tone="onAccent" />
          <T role="caption" weight="bold" tone="onAccent" style={{whiteSpace: 'nowrap'}}>계속 누르면 진행자 화면으로 가요 · 1초 남음</T>
        </LiquidGlass>
      </div>
    </div>
  );
}
const HoldFrame = () => <Room header={<HoldHeader />} />;

/** 진행자 비밀번호(AdminPage PasswordGate). 틀린 비밀번호를 넣은 뒤. */
function AdminGate({isError}: {isError?: boolean}) {
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Row style={{paddingInline: SP.gutter, paddingTop: 8, minHeight: 64}}>
        <GlassIconButton icon="back" label="참가자 화면으로 돌아가기" />
      </Row>
      <Col gap="text" style={{paddingInline: SP.gutter, paddingTop: SP.block}}>
        <T role="title" weight="bold" as="h1">플레이스 관리자</T>
        <T role="body" tone="secondary" as="p">진행자 비밀번호를 넣어 주세요.</T>
      </Col>
      <Col gap="chips" style={{paddingInline: SP.gutter, paddingTop: SP.section}}>
        <T role="caption" weight="bold" as="span">비밀번호</T>
        <Row style={{height: 52, paddingInline: SP.gutter, borderRadius: 'var(--pa-radius-field, 12px)', border: `${isError ? 2 : 1}px solid ${isError ? 'var(--pa-color-critical)' : 'var(--color-border)'}`, justifyContent: 'space-between'}}>
          <T role="label" style={{letterSpacing: 4}}>••••••</T>
          <AppIcon name="close" size="sm" tone="secondary" label="지우기" />
        </Row>
        {isError && (
          <Row gap="tight" align="flex-start">
            <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 2}} />
            <T role="caption" tone="critical" isMultiline as="p">들어가지 못했어요. 비밀번호를 확인하고 다시 넣어 주세요.</T>
          </Row>
        )}
      </Col>
      <div style={{marginTop: 'auto', padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>
        <Btn label="들어가기" size="lg" />
      </div>
    </div>
  );
}

/** 친구 답 토스트(떠 있는 것이라 어두운 유리). 누르면 그 친구 대화로 바로 가요. */
function FriendToast({target}: {target: string}) {
  return (
    <div role="status" style={{position: 'absolute', insetInline: SP.gutter, bottom: 112, zIndex: 6}}>
      <LiquidGlass tone="clear" shape="card" elevation="floating" isRow vAlign="center" gap={3} paddingInline={4} paddingBlock={3} label={`서연 님이 답했어요. ${target}`}>
        <Face who="seoyeon" size={32} />
        <Col style={{flex: 1, minWidth: 0}}>
          <T role="body" weight="bold" tone="onAccent">서연 님이 답했어요</T>
          <T role="caption" tone="onAccent" style={{display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 1, overflow: 'hidden'}}>다른 후보도 보고 싶어요</T>
        </Col>
        <span style={{minWidth: 44, minHeight: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end'}}>
          <T role="body" weight="bold" tone="onAccent">보기</T>
        </span>
      </LiquidGlass>
    </div>
  );
}

/* ---------- A 지금 틀 다듬기: 왼쪽 서랍(사람별) ---------- */

function DrawerShell({children, footer}: {children: ReactNode; footer?: ReactNode}) {
  return (
    <>
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,.32)', zIndex: 4}} />
      <nav role="dialog" aria-modal aria-label="대화 기록" style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: '86%', maxWidth: 360, zIndex: 5, backgroundColor: 'var(--color-background-body, #fff)', display: 'flex', flexDirection: 'column'}}>
        <Row style={{justifyContent: 'space-between', paddingInlineStart: SP.gutter, paddingInlineEnd: SP.chips, paddingTop: SP.chips, minHeight: 56}}>
          <T role="subtitle" weight="bold" as="h2">대화 기록</T>
          <PlainIcon icon="close" label="대화 기록 닫기" />
        </Row>
        <div style={{flex: 1, overflow: 'hidden', paddingInline: SP.component, paddingTop: SP.chips, display: 'flex', flexDirection: 'column', gap: SP.block}}>{children}</div>
        {footer}
      </nav>
    </>
  );
}

function CurrentRow({isEmpty}: {isEmpty?: boolean}) {
  return (
    <Hit gap="component" style={{padding: SP.gutter, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-muted)'}} label="모임 방으로 돌아가기">
      <Face who="greeni" />
      <Col gap="tight" style={{flex: 1, minWidth: 0}}>
        <T role="label" weight="bold">그린이와 모임 정하기</T>
        <T role="caption" tone="secondary">{isEmpty ? '지금 보고 있는 대화예요' : '12월 19일(토) 오후 7:00 · 3명'}</T>
      </Col>
      <AppIcon name="chevronRight" size="md" tone="secondary" />
    </Hit>
  );
}

function ThreadRow({who, title, time, preview, isNew}: {who: Speaker; title: string; time: string; preview: string; isNew?: boolean}) {
  return (
    <Hit gap="component" style={{minHeight: 64, paddingInline: SP.component, paddingBlock: SP.component, borderRadius: 'var(--pa-radius-notice, 12px)'}} label={`${title} 대화 보기${isNew ? ', 새 기록 있음' : ''}`}>
      <Face who={who} />
      <Col gap="tight" style={{flex: 1, minWidth: 0}}>
        <Row gap="chips" style={{justifyContent: 'space-between'}}>
          <T role="label" weight="bold" style={{display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 1, overflow: 'hidden'}}>{title}</T>
          <T role="micro" tone="secondary" style={{flexShrink: 0}}>{time}</T>
        </Row>
        <Row gap="chips" style={{justifyContent: 'space-between'}}>
          <T role="caption" tone="secondary" style={{display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 2, overflow: 'hidden', minWidth: 0}}>{preview}</T>
          {isNew && <NewMark />}
        </Row>
      </Col>
    </Hit>
  );
}

const Section = ({label, children}: {label: string; children: ReactNode}) => (
  <Col gap="tight">
    <T role="caption" weight="bold" tone="secondary" style={{paddingInline: SP.component}}>{label}</T>
    {children}
  </Col>
);
const Empty = ({children}: {children: string}) => <T role="body" tone="secondary" isMultiline as="p" style={{paddingInline: SP.component, paddingBlock: SP.chips}}>{children}</T>;

function DrawerA({isEmpty}: {isEmpty?: boolean}) {
  return (
    <Room
      isEmpty={isEmpty}
      overlay={
        <DrawerShell>
          <CurrentRow isEmpty={isEmpty} />
          <Section label="친구">
            {isEmpty ? (
              <Empty>대화가 이어지면 민지 님, 서연 님과 나눈 말이 여기에 쌓여요.</Empty>
            ) : (
              <>
                <ThreadRow who="minji" title="민지" time="오후 2:05" preview="안양에서 차로 갈게. 국물 요리면 좋겠어!" isNew />
                <ThreadRow who="seoyeon" title="서연" time="오후 2:06" preview="다른 후보도 보고 싶어요" isNew />
              </>
            )}
          </Section>
          <Section label="에이전트끼리 나눈 대화">
            {isEmpty ? (
              <Empty>그린이가 친구 에이전트와 주고받은 말이 여기에 쌓여요.</Empty>
            ) : (
              <ThreadRow who="greeni" title="그린이와 민지·서연 님 에이전트" time="오후 2:06" preview="5번 주고받았어요 · 서연 님 에이전트: 서연 님이…" isNew />
            )}
          </Section>
        </DrawerShell>
      }
    />
  );
}

/** A 대화 보기(서랍 위 전체 화면). */
function ThreadA({kind}: {kind: 'agents' | 'minji'}) {
  const isAgents = kind === 'agents';
  return (
    <div role="dialog" aria-label={`${isAgents ? '에이전트끼리 나눈 대화' : '민지'} 대화 기록`} style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Row gap="tight" style={{paddingInline: SP.chips, paddingTop: SP.chips, minHeight: 56}}>
        <PlainIcon icon="back" label="대화 목록" />
        <Col style={{flex: 1, alignItems: 'center', minWidth: 0}}>
          <T role="label" weight="bold">{isAgents ? '에이전트끼리 나눈 대화' : '민지'}</T>
          <T role="micro" tone="secondary">{isAgents ? '그린이와 민지·서연 님 에이전트' : '민지 님과 나눈 말'}</T>
        </Col>
        <PlainIcon icon="close" label="대화 기록 닫기" />
      </Row>
      <Hairline />
      <div style={{flex: 1, overflow: 'hidden', padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
        {isAgents ? AGENT_LINES : MINJI_LINES}
      </div>
      <Col gap="component" style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)', alignItems: 'center'}}>
        {isAgents ? (
          <T role="caption" tone="secondary">에이전트끼리 나눈 대화예요. 보기만 할 수 있어요.</T>
        ) : (
          <>
            <T role="caption" tone="secondary" isMultiline style={{textAlign: 'center'}}>민지 님에게 전할 말은 모임 방에서 그린이에게 말해 주세요.</T>
            <Btn label="그린이에게 말하러 가기" kind="secondary" />
          </>
        )}
      </Col>
    </div>
  );
}

/* ---------- B 구조 재편(고른 안): 사람별이 아니라 모임 단계별 기록 ---------- */

type StageItem = {who: Speaker; text: string; time: string};
type Stage = {label: string; state: 'done' | 'now' | 'next'; items: StageItem[]; newFrom?: number; summary?: string};
const STAGE_LOG: Stage[] = [
  {label: '조건 모으기', state: 'done', items: [
    {who: 'minjiAgent', text: '민지 님 조건을 받았어요', time: '오후 2:05'},
    {who: 'seoyeonAgent', text: '서연 님 조건을 받았어요', time: '오후 2:06'},
  ], newFrom: 1},
  {label: '친구 요청', state: 'now', items: [{who: 'seoyeon', text: '"다른 후보도 보고 싶어요"', time: '오후 2:06'}]},
  {label: '투표', state: 'next', items: []},
  {label: '장소 결정', state: 'next', items: []},
  {label: '예약', state: 'next', items: []},
];
/** 예약까지 끝난 뒤: 지난 단계는 접어 한 줄 요약만, 마지막 단계만 펼쳐요. */
const STAGE_DONE: Stage[] = [
  {label: '조건 모으기', state: 'done', items: [], summary: '세 분 조건이 모였어요 · 오후 2:06'},
  {label: '친구 요청', state: 'done', items: [], summary: '서연 님 요청 1개 · 오후 2:06'},
  {label: '투표', state: 'done', items: [], summary: '세 분이 투표했어요 · 오후 2:31'},
  {label: '장소 결정', state: 'done', items: [], summary: '교대역 근처 한식당으로 정했어요 · 오후 2:33'},
  {label: '예약', state: 'done', items: [
    {who: 'greeni', text: '예약 신청을 보냈어요', time: '오후 2:35'},
    {who: 'minjiAgent', text: '민지 님이 예약 내용을 확인했어요', time: '오후 2:36'},
  ]},
];
/** 친구가 길게 쓴 요청(긴 글 상태). 두 줄에서 접고, 누르면 대화 보기에서 다 보여요. */
const STAGE_LONG: Stage[] = STAGE_LOG.map((st) => (st.label === '친구 요청'
  ? {...st, items: [{who: 'seoyeon', text: '"다른 후보도 보고 싶어요. 교대역 쪽은 퇴근길에 너무 붐벼서 강남역이나 신논현역 근처면 좋겠어요"', time: '오후 2:06'}]}
  : st));

function StageNode({state}: {state: 'done' | 'now' | 'next'}) {
  return (
    <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: state === 'done' ? 'var(--color-text-primary)' : 'var(--color-background-body, #fff)', border: state === 'done' ? undefined : `2px solid ${state === 'now' ? 'var(--color-accent)' : 'var(--color-border)'}`}}>
      {state === 'done' && <AppIcon name="check" size="xs" tone="onAccent" isFilled />}
    </span>
  );
}

/**
 * 뒤에서 나오는 메뉴(재원 님, 네이버 버드 18 참고만). 공통 PushDrawer(decisions.md 15)를 그대로 써요:
 * 대화 화면이 (폭 - 72) 밀리고 0.94배·모서리 24·24% 어두움·shadow-2, 메뉴는 24px 뒤에서 50% → 100% 또렷해지며 따라와요.
 * 열림 300ms enter, 닫힘 250ms exit. 한 장 그림은 열린 모습(open)으로 찍혀요.
 * 여는 중 한 장은 같은 값을 절반만 옮긴 정지 그림이에요(움직이는 부품은 중간을 멈춰 찍을 수 없어서).
 */
function MenuPanel({children}: {children: ReactNode}) {
  return <nav aria-label="대화 기록" style={{height: '100%', display: 'flex', flexDirection: 'column'}}>{children}</nav>;
}
function DrawerB({progress, menu, children}: {progress: 0 | 0.5 | 1; menu: ReactNode; children: ReactNode}) {
  if (progress !== 0.5) return <PushDrawer open={progress === 1} onOpen={() => {}} onClose={() => {}} menu={<MenuPanel>{menu}</MenuPanel>}>{children}</PushDrawer>;
  const half = 0.5;
  return (
    <div style={{position: 'relative', height: '100%', overflow: 'hidden', background: 'var(--color-background-muted, #F2F4F6)'}}>
      <div aria-hidden style={{position: 'absolute', top: 0, bottom: 0, left: 0, width: 'calc(100% - 72px)', transform: `translateX(${-24 * half}px)`, opacity: 0.5 + 0.5 * half}}>
        <MenuPanel>{menu}</MenuPanel>
      </div>
      <div data-parked="true" style={{position: 'absolute', inset: 0, overflow: 'hidden', transformOrigin: '0% 50%', transform: `translateX(calc((100% - 72px) * ${half})) scale(${1 - 0.06 * half})`, borderRadius: 24 * half, boxShadow: 'var(--pa-shadow-2)', background: 'var(--color-background-body, #fff)'}}>
        <div inert style={{height: '100%'}}>{children}</div>
        <div aria-hidden style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.24 * half})`}} />
      </div>
    </div>
  );
}

/** 메뉴 머리: 채팅 머리와 같은 높이(위 8, 줄 64), 제목 title 20. 닫기는 밀린 채팅을 누르거나 뒤로 가기. */
const MenuHead = () => (
  <Row style={{minHeight: 64, paddingTop: 8, paddingInline: SP.gutter}}>
    <T role="title" weight="bold" as="h2">대화 기록</T>
  </Row>
);

/** 지금 모임 줄: 회색 바탕 위 흰 알약(모서리 12, 안쪽 여백 8 + 바깥 8 = 글이 옆 마진 16에 맞음). 누르면 메뉴를 닫고 모임 방. */
function MeetingRowB({sub, isLarge}: {sub: string; isLarge?: boolean}) {
  return (
    <div style={{paddingInline: SP.chips}}>
      <Hit label="모임 방으로 돌아가기" gap="component" style={{minHeight: 56, paddingInline: SP.chips, paddingBlock: SP.chips, borderRadius: 12, backgroundColor: 'var(--color-background-surface, #fff)', border: '1px solid var(--color-border)'}}>
        {!isLarge && <AppIcon name="people" size="md" tone="primary" />}
        <Col gap="tight" style={{flex: 1, minWidth: 0}}>
          <T role="label" weight="bold">토요일 저녁 모임</T>
          <T role="caption" tone="secondary" isMultiline>{sub}</T>
        </Col>
      </Hit>
    </div>
  );
}

/** 기록 한 줄: 얼굴 24 + 무엇(label 16) + 누가·언제(caption 13). 줄 높이 56(G4 서랍 줄과 같게). */
function RecordRow({it, lines = 1, isLarge}: {it: StageItem; lines?: 1 | 2 | 3; isLarge?: boolean}) {
  return (
    <Hit gap="component" style={{minHeight: 56, paddingBlock: SP.chips}} label={`${NAME[it.who]}, ${it.text}, ${it.time}. 대화 보기`}>
      {!isLarge && <Face who={it.who} size={24} />}
      <Col gap="tight" style={{flex: 1, minWidth: 0}}>
        <T role="label" style={{display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden'}}>{it.text}</T>
        <T role="caption" tone="secondary">{`${NAME[it.who]} · ${it.time}`}</T>
      </Col>
    </Hit>
  );
}

function Timeline({stages, longLines, isLarge}: {stages: Stage[]; longLines?: boolean; isLarge?: boolean}) {
  return (
    <Col style={{paddingInline: SP.gutter, paddingTop: SP.component}}>
      {stages.map((st, i) => (
        <Row key={st.label} gap="component" align="stretch">
          <Col style={{alignItems: 'center', width: 20, paddingTop: 1}}>
            <StageNode state={st.state} />
            {i < stages.length - 1 && <span aria-hidden style={{flex: 1, width: 2, minHeight: 12, backgroundColor: st.state === 'done' ? 'var(--color-text-primary)' : 'var(--color-border)'}} />}
          </Col>
          <Col style={{flex: 1, paddingBottom: i < stages.length - 1 ? SP.block : 0, minWidth: 0}}>
            <Row gap="chips" style={{justifyContent: 'space-between'}}>
              <T role="label" weight="bold" tone={st.state === 'next' ? 'secondary' : 'primary'}>{st.label}</T>
              {st.state === 'next' && <T role="caption" tone="secondary">아직이에요</T>}
              {st.state === 'now' && <T role="caption" weight="bold" tone="accent">지금</T>}
            </Row>
            {st.summary && <T role="caption" tone="secondary" isMultiline style={{marginTop: SP.tight}}>{st.summary}</T>}
            {st.items.map((it, k) => (
              <Col key={it.text} gap="tight">
                {st.newFrom === k && <div style={{paddingBlock: SP.tight}}><Divider label="여기부터 새 기록" isNew /></div>}
                <RecordRow it={it} lines={isLarge ? 3 : longLines ? 2 : 1} isLarge={isLarge} />
              </Col>
            ))}
          </Col>
        </Row>
      ))}
    </Col>
  );
}

type DrawerBKind = 'default' | 'empty' | 'allDone' | 'long' | 'error' | 'loading' | 'large';
function StageDrawerB({kind = 'default', progress = 1}: {kind?: DrawerBKind; progress?: 0 | 0.5 | 1}) {
  const isEmpty = kind === 'empty';
  const sub = isEmpty ? '12월 19일(토) 오후 7:00 · 이야기를 시작하기 전이에요' : kind === 'allDone' ? '12월 19일(토) 오후 7:00 · 예약을 신청했어요' : '12월 19일(토) 오후 7:00 · 친구 요청을 보고 있어요';
  let body: ReactNode;
  if (isEmpty) {
    body = (
      <Col gap="component" style={{margin: SP.gutter, marginTop: SP.block, padding: SP.gutter, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
        <Col gap="text">
          <T role="label" weight="bold" as="h3">아직 나눈 말이 없어요</T>
          <T role="body" tone="secondary" isMultiline as="p">이야기가 시작되면 단계마다 누가 무엇을 보냈는지 여기에 쌓여요.</T>
        </Col>
        <Tagged label="예시" />
        <div aria-hidden style={{opacity: 0.72, display: 'flex', flexDirection: 'column', gap: SP.tight}}>
          <Row gap="component"><StageNode state="done" /><T role="label" weight="bold">조건 모으기</T></Row>
          <div style={{paddingInlineStart: 32}}><RecordRow it={{who: 'minjiAgent', text: '민지 님 조건을 받았어요', time: '오후 2:05'}} /></div>
        </div>
      </Col>
    );
  } else if (kind === 'error') {
    body = (
      <Col gap="component" style={{paddingInline: SP.gutter, paddingTop: SP.block}}>
        <Row gap="chips" align="flex-start">
          <AppIcon name="error" size="md" tone="critical" style={{flexShrink: 0}} />
          <T role="body" isMultiline as="p">기록을 불러오지 못했어요. 모임 방 대화는 그대로예요. 다시 불러오거나 잠시 뒤 메뉴를 다시 열어 주세요.</T>
        </Row>
        <Btn label="다시 불러오기" kind="secondary" size="md" icon="refresh" />
      </Col>
    );
  } else if (kind === 'loading') {
    body = (
      <div role="status" aria-label="기록을 불러오는 중" style={{paddingInline: SP.gutter, paddingTop: SP.block, display: 'flex', flexDirection: 'column', gap: SP.block}}>
        {[0, 1, 2].map((i) => (
          <Row key={i} gap="component">
            <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, backgroundColor: 'var(--color-background-muted)'}} />
            <Col gap="text" style={{flex: 1}}>
              <span aria-hidden style={{height: 14, width: '40%', borderRadius: 4, backgroundColor: 'var(--color-background-muted)'}} />
              <span aria-hidden style={{height: 12, width: '70%', borderRadius: 4, backgroundColor: 'var(--color-background-muted)'}} />
            </Col>
          </Row>
        ))}
      </div>
    );
  } else {
    body = <Timeline stages={kind === 'allDone' ? STAGE_DONE : kind === 'long' ? STAGE_LONG : STAGE_LOG} longLines={kind === 'long'} isLarge={kind === 'large'} />;
  }
  const menu = (
    <>
      <MenuHead />
      <MeetingRowB sub={sub} isLarge={kind === 'large'} />
      {!isEmpty && kind !== 'error' && kind !== 'loading' && <T role="caption" weight="bold" tone="secondary" style={{paddingInline: SP.gutter, marginTop: SP.block}}>단계별 기록</T>}
      <div style={{flex: 1, minHeight: 0, overflow: 'hidden'}}>{body}</div>
    </>
  );
  return (
    <DrawerB progress={progress} menu={menu}>
      <Room isEmpty={isEmpty} />
    </DrawerB>
  );
}

/** B 기록 줄을 누른 뒤: 그 기록이 있는 대화(에이전트끼리). 머리는 서랍과 같은 유리 48, 글자 위계는 서랍과 같게. */
function ThreadB() {
  return (
    <div role="dialog" aria-label="에이전트끼리 나눈 대화 기록" style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Row gap="component" style={{paddingInline: SP.gutter, paddingTop: 8, minHeight: 64}}>
        <GlassIconButton icon="back" label="대화 기록으로 돌아가기" />
        <Col gap="tight" style={{flex: 1, alignItems: 'center', minWidth: 0}}>
          <T role="label" weight="bold">조건 모으기</T>
          <T role="caption" tone="secondary">그린이와 민지·서연 님 에이전트</T>
        </Col>
        <span aria-hidden style={{width: 48}} />
      </Row>
      <div style={{flex: 1, overflow: 'hidden', padding: SP.gutter, paddingTop: SP.block, display: 'flex', flexDirection: 'column', gap: SP.component}}>
        {AGENT_LINES}
      </div>
      <div style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)', textAlign: 'center'}}>
        <T role="caption" tone="secondary">에이전트끼리 나눈 대화예요. 보기만 할 수 있어요.</T>
      </div>
    </div>
  );
}

const Tagged = ({label}: {label: string}) => (
  <span style={{alignSelf: 'flex-start', paddingInline: SP.chips, borderRadius: 999, backgroundColor: 'var(--color-background-body, #fff)'}}>
    <T role="micro" weight="bold" tone="secondary">{label}</T>
  </span>
);

/* ---------- C 상호작용 바꾸기: 서랍 없이 한 줄 시간순 기록 + 거르기 ---------- */

type Filter = '모두' | '민지' | '서연' | '에이전트';
function Segmented({value}: {value: Filter}) {
  const items: Filter[] = ['모두', '민지', '서연', '에이전트'];
  return (
    <div role="tablist" aria-label="누구와 나눈 말" style={{display: 'flex', padding: 4, gap: 4, borderRadius: 999, backgroundColor: 'var(--color-background-muted)'}}>
      {items.map((it) => {
        const isOn = it === value;
        return (
          <span key={it} role="tab" aria-selected={isOn} style={{flex: 1, minHeight: 'var(--pa-touch-target)', borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4, backgroundColor: isOn ? 'var(--color-background-body, #fff)' : undefined, boxShadow: isOn ? 'var(--pa-shadow-1, 0 1px 2px rgba(0,0,0,.08))' : undefined}}>
            <T role="body" weight="bold" tone={isOn ? 'primary' : 'secondary'}>{it}</T>
            {(it === '서연' || it === '모두') && <span aria-label="새 기록 있음" style={{width: 6, height: 6, borderRadius: 6, backgroundColor: 'var(--pa-color-critical)'}} />}
          </span>
        );
      })}
    </div>
  );
}

function LogC({filter = '모두', isEmpty, overlay}: {filter?: Filter; isEmpty?: boolean; overlay?: ReactNode}) {
  const body = isEmpty ? (
    <Col gap="block" style={{paddingTop: SP.section, alignItems: 'center'}}>
      <Col gap="text" style={{alignItems: 'center'}}>
        <T role="label" weight="bold">아직 나눈 말이 없어요</T>
        <T role="body" tone="secondary" isMultiline style={{textAlign: 'center'}}>그린이가 친구와 친구 에이전트에게 묻고 받은 말이 시간 순서대로 여기에 쌓여요.</T>
      </Col>
      <Col gap="component" style={{alignSelf: 'stretch', padding: SP.gutter, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-muted)'}}>
        <Tagged label="예시" />
        <Line who="greeni" time="오후 2:05" caption="그린이가 전했어요" text="토요일 저녁 7시 모임이에요. 조건을 알려 주세요." />
        <Line who="minjiAgent" time="오후 2:05" text="민지 님 조건을 보내요. 안양역 출발, 자동차예요." />
      </Col>
    </Col>
  ) : filter === '서연' ? (
    <>
      <Line who="greeni" caption="그린이가 전했어요" time="오후 2:05" text="12월 19일(토) 저녁 7시 저녁 식사 모임이에요. 조건을 알려 주세요." />
      <Line who="seoyeonAgent" time="오후 2:06" text="서연 님 조건을 보내요. 수유역 출발, 대중교통이에요." />
      <Divider label="여기부터 새 기록" isNew />
      <Line who="seoyeon" time="오후 2:06" text="다른 후보도 보고 싶어요" />
    </>
  ) : filter === '에이전트' ? (
    AGENT_LINES
  ) : filter === '민지' ? (
    MINJI_LINES
  ) : (
    <>
      <Divider label="조건 모으기 · 오후 2:05" />
      <Line who="minjiAgent" time="오후 2:05" text="민지 님 조건을 보내요. 안양역 출발, 자동차, 국물 좋아요." />
      <Line who="minji" time="오후 2:05" text="안양에서 차로 갈게. 국물 요리면 좋겠어!" />
      <Divider label="여기부터 새 기록" isNew />
      <Line who="seoyeonAgent" time="오후 2:06" text="서연 님 조건을 보내요. 수유역 출발, 대중교통이에요." />
      <Divider label="친구 요청 · 오후 2:06" />
      <Line who="seoyeon" time="오후 2:06" text="다른 후보도 보고 싶어요" />
    </>
  );
  return (
    <div role="dialog" aria-label="대화 기록" style={{position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Row style={{paddingInline: SP.chips, paddingTop: SP.chips, minHeight: 56}}>
        <PlainIcon icon="back" label="모임 방으로 돌아가기" />
        <Col style={{flex: 1, alignItems: 'center'}}>
          <T role="label" weight="bold" as="h2">대화 기록</T>
          <T role="micro" tone="secondary">토요일 저녁 모임 · 12월 19일(토) 오후 7:00</T>
        </Col>
        <span style={{width: 44}} />
      </Row>
      <div style={{paddingInline: SP.gutter, paddingBlock: SP.chips}}><Segmented value={isEmpty ? '모두' : filter} /></div>
      <div style={{flex: 1, overflow: 'hidden', paddingInline: SP.gutter, paddingTop: SP.component, display: 'flex', flexDirection: 'column', gap: SP.component}}>{body}</div>
      <Col gap="chips" style={{padding: SP.gutter, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)'}}>
        <T role="caption" tone="secondary" style={{textAlign: 'center'}}>
          {filter === '에이전트' && !isEmpty ? '에이전트끼리 나눈 대화예요. 보기만 할 수 있어요.' : '친구에게 전할 말은 모임 방에서 그린이에게 말해 주세요.'}
        </T>
        <Btn label="모임 방으로 돌아가기" kind="secondary" />
      </Col>
      {overlay}
    </div>
  );
}

/* ---------- 묶음 ---------- */

export const group: Group = {
  id: 'g21',
  title: '햄버거 메뉴(대화 기록·진행자 진입)',
  pick: 'C',
  chosen: 'B',
  chosenNote: 'B안으로(재원 님).',
  why: '지금은 서랍 → 사람 목록 → 대화까지 두 번 눌러야 하고, 에이전트가 묻고 친구가 답한 순서가 사람별로 흩어져요. C는 한 번 눌러 모든 말을 시간 순서로 보고, 필요하면 위 거르기로 좁혀요. 친구 답 토스트도 그 친구로 거른 화면을 바로 열어요.',
  now: ['g21-menu'],
  nowNote: '대화를 시작한 뒤 왼쪽 위 메뉴를 눌러 연 대화 기록 서랍이에요. 대화 보기 화면 사진은 없어요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 왼쪽 서랍(86%, 최대 360)에 지금 대화·친구·에이전트 순서, 누르면 대화 보기 전체 화면',
      refs: '네이버 버드 18(서랍) 참고만',
      risk: '에이전트가 묻고 친구가 답한 순서가 사람별 목록에 흩어져 두 번 눌러야 이어 볼 수 있어요',
      render: () => <DrawerA />,
      states: [
        {label: '빈 기록(이야기 시작 전)', render: () => <DrawerA isEmpty />},
        {label: '에이전트 대화', render: () => <ThreadA kind="agents" />},
        {label: '친구 대화', render: () => <ThreadA kind="minji" />},
        {label: '친구 답 토스트', render: () => <Room isShort overlay={<FriendToast target="대화 보기" />} />},
      ],
    },
    {
      key: 'B',
      idea: '정보 구조를 단계로: 서랍 안을 사람별이 아니라 조건 모으기 → 친구 요청 → 투표 → 장소 결정 → 예약 순서로. 서랍 틀·줄은 G4 A 기록 서랍과 같게',
      refs: '네이버 버드 22·25(빈 상태 예시) 참고만',
      risk: '친구 한 명과 나눈 말만 이어 보기 어려워요(누가 보냈는지는 줄마다 보여요)',
      render: () => <StageDrawerB />,
      states: [
        {label: '닫힘(채팅 그대로)', render: () => <StageDrawerB progress={0} />},
        {label: '여는 중(절반, 300ms 중 150ms)', render: () => <StageDrawerB progress={0.5} />},
        {label: '빈 기록(예시 미리보기)', render: () => <StageDrawerB kind="empty" />},
        {label: '불러오는 중', render: () => <StageDrawerB kind="loading" />},
        {label: '불러오지 못함', render: () => <StageDrawerB kind="error" />},
        {label: '긴 글(친구 요청 두 줄)', render: () => <StageDrawerB kind="long" />},
        {label: '예약까지 끝남(지난 단계 접힘)', render: () => <StageDrawerB kind="allDone" />},
        {label: '기록 줄을 누른 뒤(대화 보기)', render: () => <ThreadB />},
        {label: '친구 답 토스트', render: () => <Room isShort overlay={<FriendToast target="대화 기록 보기" />} />},
        {label: '3초 누르는 중', render: () => <HoldFrame />},
        {label: '진행자 비밀번호(오류)', render: () => <AdminGate isError />},
        {label: '글자 크게(200%)', render: () => <LargeText><StageDrawerB kind="large" /></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '상호작용을 바꿔: 서랍 없이 메뉴를 누르면 대화 기록 한 장이 열리고, 모든 말이 시간 순서로 이어지며 위 거르기(모두·민지·서연·에이전트)로 좁힘',
      refs: '네이버 버드 15(여기까지 읽었어요) 참고만',
      risk: '사람별 목록이 없어 "누가 몇 번 말했나"는 거르기를 눌러야 보여요. 기록 열기·닫기 로그 이름을 바꿔야 해요',
      render: () => <LogC />,
      states: [
        {label: '빈 기록(이야기 시작 전)', render: () => <LogC isEmpty />},
        {label: '에이전트 대화', render: () => <LogC filter="에이전트" />},
        {label: '친구 대화(서연)', render: () => <LogC filter="서연" />},
        {label: '친구 답 토스트', render: () => <Room isShort overlay={<FriendToast target="서연 님과 나눈 말 보기" />} />},
        {label: '3초 누르는 중', render: () => <HoldFrame />},
        {label: '진행자 비밀번호(오류)', render: () => <AdminGate isError />},
      ],
    },
  ],
  details: [
    '(고른 B, 재원 님 요청, 지금 → B) 서랍 여는 방식: 흰 판이 왼쪽에서 덮고 뒤를 어둡게(86%·최대 360) → 공통 PushDrawer(정한 것 15): 메뉴는 채팅 뒤 회색 바탕(muted)에 깔려 있고, 채팅 화면이 오른쪽으로 (폭 - 72) 밀리며 0.94배·모서리 24·24% 어두움·그림자 shadow-2가 되어 메뉴가 드러남. 버드 18을 참고했지만 색·아이콘·글은 우리 것',
    '밀린 채팅: 오른쪽에 72가 남고 누를 수 없게(inert) 되며, 남은 부분 전체가 "대화 화면으로 돌아가기" 버튼(폭 72, 높이 전체라 누르는 영역 44를 넘음). 글자 크게(200%)에서는 얼굴·아이콘을 빼고 기록 줄을 세 줄까지 둬서 메뉴 글이 잘리지 않게',
    '움직임: 열림 300ms(enter), 닫힘 250ms(exit). 메뉴는 24px 뒤에서 50% → 100% 또렷해지며 함께 제자리로. 밀린 화면 누르기·왼쪽으로 80px 또는 휙·Esc로 닫고, 왼쪽 가장자리 20px에서 오른쪽으로 끌면 열림. 열면 초점은 메뉴로, 닫으면 메뉴 버튼으로. 움직임 줄이기면 밀지 않고 메뉴를 겹쳐 투명도만 150ms',
    '그 밖의 움직임: 기록 줄·지금 모임 줄 누름 0.985(Press card), 기록 줄을 누르면 대화 보기가 오른쪽에서 300ms(ScreenTransition push), 뒤로 250ms. 친구 답 토스트는 MotionToast(입력창 위 12px·0.96 → 1, 250ms, 3초 뒤 200ms로 빠짐). 새 기록 줄 "여기부터 새 기록"은 움직이지 않음. 3초 누르기 고리는 누르는 동안 3초에 걸쳐 똑같은 속도로 차오르고, 떼면 150ms로 비워짐. 불러오는 중 막대는 300ms 지나서만 보이고 한번 보이면 500ms 이상(useWaitStage)',
    '서랍 머리: 제목 "대화 기록" text lg 18 → title 20/27 굵게, 채팅 머리와 같은 높이(위 8 + 줄 64). 닫기 버튼(lucide PanelLeftClose)은 뺌: 밀린 채팅을 누르거나 뒤로 가기로 닫아요',
    '맨 위 "그린이와 모임 정하기" 카드(회색 둥근 면 + 꺾쇠) → 회색 바탕 위 흰 알약(모서리 12, 테두리 1, 높이 56, 바깥 8 + 안쪽 8이라 글이 옆 마진 16에 맞음): people 20 + "토요일 저녁 모임"(label 16 굵게) + "12월 19일(토) 오후 7:00 · 친구 요청을 보고 있어요"(caption 13). 누르면 서랍 닫고 모임 방',
    '알약 아래 20 띄고 작은 제목 "단계별 기록"(caption 13 굵게, 회색) + 12 띄고 단계 목록. 위계: 서랍 제목 20 → 지금 모임 16 굵게 → 단계 이름 16 굵게 → 기록 줄 16 + 누가·언제 13',
    '사람별 목록(친구 · 에이전트끼리 나눈 대화) + 대화 보기 두 겹 → 모임 단계 5개(조건 모으기 · 친구 요청 · 투표 · 장소 결정 · 예약) 순서의 기록, 단계 점 20(끝남 검정 채움 + check, 지금 파랑 테두리 + "지금", 아직 회색 + "아직이에요"), 단계 사이 20',
    '기록 줄: 아바타 40 + 이름·미리보기 → 얼굴 24 + 무엇(label 16, 한 줄) + 누가·언제(caption 13 "민지 님 에이전트 · 오후 2:05"), 줄 높이 56(G4 서랍 줄과 같게). 누르면 그 단계 대화 보기',
    '새 기록 표시 빨간 점 6 → 기록 사이 파란 나눔 줄 "여기부터 새 기록"(G4 A "여기까지 읽었어요"와 같은 방식). 머리 메뉴 버튼의 빨간 점은 그대로',
    '"시나리오" 버튼은 지금처럼 채팅 머리 오른쪽에 둬요(G20 지금 그대로·G4 A와 같게). 서랍 아래로 옮기던 1차 안은 거둠',
    '빈 기록: 회색 글 두 줄 → 회색 면(모서리 12) 안에 "아직 나눈 말이 없어요" + 설명 + "예시" 표 + 흐린 예시 한 단계',
    '불러오는 중(지금 없음): 단계 자리 회색 막대 3줄. 불러오지 못함(지금 없음): error 20 + "기록을 불러오지 못했어요. 모임 방 대화는 그대로예요. 다시 불러오거나 잠시 뒤 메뉴를 다시 열어 주세요." + "다시 불러오기"(md, refresh 20)',
    '예약까지 끝난 뒤: 지난 단계는 기록 줄 대신 caption 한 줄 요약("세 분 조건이 모였어요 · 오후 2:06"), 마지막 단계만 펼침',
    '긴 친구 요청은 두 줄에서 줄임, 전체는 대화 보기에서. 글자 크게(200%)에서는 기록 줄을 두 줄까지',
    '대화 보기 머리: 투명 뒤로 44 + 가운데 제목 → 유리 뒤로 48(서랍·G2와 같은 자리), 제목은 단계 이름(label 16 굵게) + 누구와(caption 13)',
    '친구 답 토스트: 어두운 불투명 바(88%) → 어두운 유리 카드(떠 있는 것), "보기" 누르는 영역 44, 누르면 서랍이 열리고 그 기록에 맞춰요',
    '3초 누르기: 표시 없음 → 메뉴 버튼 둘레 고리(지름 56, 선 3, 파랑으로 차오름) + 유리 알약 "계속 누르면 진행자 화면으로 가요 · 1초 남음"',
    '진행자 비밀번호: 돌아갈 길 없음 → 유리 뒤로 48 "참가자 화면으로 돌아가기"(G2와 같은 자리). 오류 "로그인할 수 없어요." → "들어가지 못했어요. 비밀번호를 확인하고 다시 넣어 주세요.", 입력칸 테두리 빨강 2 + error 16',
  ],
  remaining: [
    '(고른 B) 지금 앱 기록은 사람별(친구·에이전트 대화)로 쌓여요. 단계별로 보여 주려면 기록마다 어느 단계에서 나왔는지(조건·친구 요청·투표·결정·예약) 값이 있어야 해요. 서버 기록 형태를 먼저 확인해야 해요.',
    '(고른 B) 기록 열기·대화 보기 로그(history_opened, 연 대화 이름)를 사람 이름 대신 단계 이름으로 남길지 정해야 해요. 연구 비교에 영향이 없는지 확인이 필요해요.',
    '(고른 B) G4 A 서랍은 여러 대화(토요일 저녁 모임·잠실역 근처 카페…)와 "새 대화 시작하기"를 보여 줘요. 연구 흐름은 모임 하나라 B는 지금 모임 줄 하나만 두었어요. G4 서랍과 내용까지 하나로 합칠지 통합 담당과 정해요.',
    '(고른 B) 뒤에서 나오는 서랍은 앱 바깥 틀이 채팅 화면 전체를 밀고 줄여야 해서, 지금처럼 Chat 안에 서랍을 띄우는 구조와 달라요. 앱에서는 채팅 화면을 감싸는 틀(밀기·모서리·그림자)과 그 뒤 메뉴 판으로 나눠야 해요. G4 A 서랍(덮는 방식)도 이 방식으로 맞출지 통합 담당과 정해요.',
    '(고른 B) 600 넘는 화면(가운데 600 틀)에서는 틀 안에서만 밀어요. 밖 회색과 메뉴 회색이 이어져 보이지 않게 틀 모서리를 둥글게 둘지 통합 담당과 봐요.',
    '(고른 B) 대화 보기 뒤로 가기는 유리 48(G2·진행자 화면과 같은 자리)이에요. 메뉴 판은 불투명이라 유리 버튼이 맞는지 통합 담당과 한 번 더 봐요.',
    '3초 누르기 안내를 참가자도 보게 되므로, 우연히 1초 넘게 누른 참가자에게 진행자 화면이 있다는 걸 알려도 되는지 팀이 정해야 해요(안 알리려면 고리만 두고 글은 빼요).',
    '서버가 주는 비밀번호 오류 글이 따로 있으면 그 글이 먼저 보여요. 화면 글과 서버 글을 하나로 맞춰야 해요.',
    '친구가 쓴 글은 그대로라 길이를 줄일 수 없어요. 서랍에서는 한 줄(긴 글·200%는 두 줄)에서 줄이고 대화 보기에서 다 보여요.',
  ],
};
