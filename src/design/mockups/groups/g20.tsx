/**
 * G20 시작 화면(A01 첫 채팅 + 시나리오 창). 소개(G1)·연결(G2)을 지나 처음 닿는 화면입니다.
 * 지금 앱: src/pages/Onboarding.tsx EntryScreen, src/pages/StartPage.tsx ScenarioStart.
 * 시나리오 글(“이번 주 토요일 저녁 7시, 민지와 서연을 만나요. …”)과 설문 안내 글은 연구 진행 문구라 세 안 모두 뜻을 바꾸지 않습니다.
 */
import type {ReactNode} from 'react';
import {AppIcon, type AppIconName} from '../../index';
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
