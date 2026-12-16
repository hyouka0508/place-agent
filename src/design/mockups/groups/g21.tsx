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
import {Chat, ChatHeader, GlassTextButton, Mascot, Turn} from './_polish';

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
        <span style={{position: 'absolute', right: -4, bottom: -4, width: 18, height: 18, borderRadius: 18, border: '2px solid #fff', backgroundColor: 'var(--color-accent-muted)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <img src={mascotMedia.Default.image} alt="" width={14} height={14} />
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
      <Row style={{paddingInline: SP.chips, paddingTop: SP.chips}}>
        <PlainIcon icon="back" label="참가자 화면으로 돌아가기" />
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

/* ---------- B 구조 재편: 사람별이 아니라 모임 단계별 기록 ---------- */

type StageItem = {who: Speaker; text: string; time: string};
const STAGE_LOG: {label: string; state: 'done' | 'now' | 'next'; items: StageItem[]; newFrom?: number}[] = [
  {label: '조건 모으기', state: 'done', items: [
    {who: 'minjiAgent', text: '민지 님 조건을 받았어요', time: '오후 2:05'},
    {who: 'seoyeonAgent', text: '서연 님 조건을 받았어요', time: '오후 2:06'},
  ], newFrom: 1},
  {label: '친구 요청', state: 'now', items: [{who: 'seoyeon', text: '"다른 후보도 보고 싶어요"', time: '오후 2:06'}]},
  {label: '투표', state: 'next', items: []},
  {label: '장소 결정', state: 'next', items: []},
  {label: '예약', state: 'next', items: []},
];

function StageNode({state}: {state: 'done' | 'now' | 'next'}) {
  return (
    <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: state === 'done' ? 'var(--color-text-primary)' : 'var(--color-background-body, #fff)', border: state === 'done' ? undefined : `2px solid ${state === 'now' ? 'var(--color-accent)' : 'var(--color-border)'}`}}>
      {state === 'done' && <AppIcon name="check" size="xs" tone="onAccent" isFilled />}
    </span>
  );
}

function StageDrawerB({isEmpty}: {isEmpty?: boolean}) {
  return (
    <Room
      isEmpty={isEmpty}
      header={<ChatHeader hasDot={!isEmpty} right={<span style={{width: 44}} />} />}
      overlay={
        <DrawerShell
          footer={
            <div style={{padding: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', borderTop: '1px solid var(--color-border)'}}>
              <Hit gap="component" style={{minHeight: 'var(--pa-touch-target)', paddingInline: SP.component}} label="시나리오 다시 보기">
                <AppIcon name="info" size="md" tone="secondary" />
                <T role="label" weight="bold" style={{flex: 1}}>시나리오 다시 보기</T>
                <AppIcon name="chevronRight" size="sm" tone="secondary" />
              </Hit>
            </div>
          }
        >
          <Col gap="tight" style={{paddingInline: SP.component}}>
            <T role="label" weight="bold">토요일 저녁 모임</T>
            <T role="caption" tone="secondary">12월 19일(토) 오후 7:00 · 3명</T>
          </Col>
          {isEmpty ? (
            <Col gap="component" style={{padding: SP.gutter, borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-muted)'}}>
              <T role="body" isMultiline as="p">이야기가 시작되면 단계마다 누가 무엇을 보냈는지 여기에 쌓여요.</T>
              <Tagged label="예시" />
              <Row gap="chips" style={{opacity: 0.72}}>
                <StageNode state="done" />
                <T role="label" weight="bold">조건 모으기</T>
              </Row>
              <Row gap="chips" style={{paddingInlineStart: 28, opacity: 0.72}}>
                <Face who="minjiAgent" size={24} />
                <T role="body" tone="secondary">민지 님 조건을 받았어요</T>
              </Row>
            </Col>
          ) : (
            <Col>
              {STAGE_LOG.map((s, i) => (
                <Row key={s.label} gap="component" align="stretch">
                  <Col style={{alignItems: 'center', width: 20}}>
                    <StageNode state={s.state} />
                    {i < STAGE_LOG.length - 1 && <span aria-hidden style={{flex: 1, width: 2, minHeight: 12, backgroundColor: s.state === 'done' ? 'var(--color-text-primary)' : 'var(--color-border)'}} />}
                  </Col>
                  <Col gap="chips" style={{flex: 1, paddingBottom: SP.block, minWidth: 0}}>
                    <Row style={{justifyContent: 'space-between'}}>
                      <T role="label" weight="bold" tone={s.state === 'next' ? 'secondary' : 'primary'}>{s.label}</T>
                      {s.state === 'next' && <T role="caption" tone="secondary">아직이에요</T>}
                      {s.state === 'now' && <T role="caption" weight="bold" tone="accent">지금</T>}
                    </Row>
                    {s.items.map((it, k) => (
                      <Col key={it.text} gap="chips">
                        {s.newFrom === k && <Divider label="여기부터 새 기록" isNew />}
                        <Hit gap="chips" style={{minHeight: 44}} label={`${NAME[it.who]}, ${it.text}, ${it.time}. 대화 보기`}>
                          <Face who={it.who} size={24} />
                          <Col style={{flex: 1, minWidth: 0}}>
                            <T role="body" style={{display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: 1, overflow: 'hidden'}}>{it.text}</T>
                            <T role="micro" tone="secondary">{`${NAME[it.who]} · ${it.time}`}</T>
                          </Col>
                        </Hit>
                      </Col>
                    ))}
                  </Col>
                </Row>
              ))}
            </Col>
          )}
        </DrawerShell>
      }
    />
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
      idea: '정보 구조를 단계로: 서랍 안을 사람별이 아니라 조건 모으기 → 친구 요청 → 투표 → 장소 결정 → 예약 순서로, "시나리오"는 서랍 아래로 옮겨 헤더를 비움',
      refs: '네이버 버드 22·25(빈 상태 예시) 참고만',
      risk: '친구 한 명과 나눈 말만 이어 보기 어렵고, "시나리오" 버튼이 한 번 더 들어가야 보여요',
      render: () => <StageDrawerB />,
      states: [{label: '빈 기록(예시 미리보기)', render: () => <StageDrawerB isEmpty />}],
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
    '메뉴를 누르면 서랍(86%) 대신 대화 기록 한 장, 뒤로 가기 44(SEED back 24)로 모임 방 복귀',
    '사람별 목록 + 대화 보기 두 겹 → 시간순 한 줄 + 위 거르기 4칸(높이 44, 회색 알약 바탕, 고른 칸 흰 알약)',
    '서랍 제목 text lg(18) → subtitle 18/24, 닫기 lucide PanelLeftClose → SEED close 24, 누르는 영역 44',
    '"12월 19일(토) 저녁 7시 · 3명"(정보 줄) → "12월 19일(토) 오후 7:00 · 3명", 말 속 "저녁 7시"는 그대로',
    '새 기록 표시 빨간 점 6만 → 점 6 + 글 "새 기록"(micro 12/16 B, 색만으로 뜻을 나르지 않게)',
    '"에이전트끼리 나눈 대화예요 · 보기만 할 수 있어요" → 두 문장으로("…대화예요. 보기만 할 수 있어요.")',
    '단계 나눔 줄 "조건 모으기 · 오후 2:05"는 그대로, "여기부터 새 기록"은 선까지 파랑으로',
    '목록 줄 아바타 32 → 40, 줄 최소 높이 64, 미리보기 caption 13/18 한 줄 말줄임',
    '빈 기록: 회색 글 두 줄 → 제목 "아직 나눈 말이 없어요" + 설명 + 회색 면의 "예시" 대화 두 줄',
    '친구 답 토스트: 어두운 불투명 바(88%) → 어두운 유리 카드(떠 있는 것), "보기" 누르는 영역 44, 누르면 그 친구로 거른 기록',
    '3초 누르기: 표시 없음 → 메뉴 버튼 둘레 고리(지름 56, 선 3, 파랑으로 차오름) + 유리 알약 "계속 누르면 진행자 화면으로 가요 · 1초 남음"',
    '진행자 비밀번호 오류 "로그인할 수 없어요." → "들어가지 못했어요. 비밀번호를 확인하고 다시 넣어 주세요."(안 된 것 → 다시 하는 방법), 입력칸 테두리 빨강 2px + error 16',
    '진행자 비밀번호 화면에 돌아갈 길이 없음 → 왼쪽 위 뒤로 가기 44 "참가자 화면으로 돌아가기"',
  ],
  remaining: [
    'C로 바꾸면 기록 열기·닫기·대화 보기 로그(history_opened, 닫은 방법)를 거르기 이름으로 다시 정해야 해요. 연구 비교에 영향이 없는지 확인이 필요해요.',
    '3초 누르기 안내를 참가자도 보게 되므로, 우연히 1초 넘게 누른 참가자에게 진행자 화면이 있다는 걸 알려도 되는지 팀이 정해야 해요(안 알리려면 고리만 두고 글은 빼요).',
    '서버가 주는 비밀번호 오류 글이 따로 있으면 그 글이 먼저 보여요. 화면 글과 서버 글을 하나로 맞춰야 해요.',
    '친구 미리보기 글은 친구가 쓴 그대로라 길이를 줄일 수 없어요. 한 줄 말줄임으로만 처리했어요.',
  ],
};
