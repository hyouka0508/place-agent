/**
 * G2 네이버 연결(A03)과 가져오는 시트. 서비스 6개의 이름·한 줄 설명·가져와요·보지 않아요·이렇게 써요는
 * 지금 앱 데이터(src/assets/services/naverServices.ts)를 그대로 불러옵니다(글을 새로 짓지 않음).
 * A 지금 틀(펼치는 목록) + 세부, B 정보 구조(쓰는 때로 묶고 '가져오지 않는 것'을 한곳에), C 상호작용(채워질 조건을 보며 고르기).
 */
import type {ReactNode} from 'react';
import {naverServiceIcons} from '../../../assets';
import {NAVER_SERVICES, SERVICE_BY_ID, type ServiceId} from '../../../assets/services/naverServices';
import {AppIcon, GlassIconButton} from '../../index';
import {Btn, Col, Row, SheetFrame, SP, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {LargeText, Screen, Spinner} from './_polish';

const ALL = NAVER_SERVICES.map((s) => s.id);
const NOT_PAY: ServiceId[] = ['calendar', 'contacts', 'reservation', 'cafe', 'blog'];
/** 지금 앱 문구 */
const TITLE = '가져올 기록을 확인해 주세요';
const DESC = '체험용 가상 연결이에요. 실제 네이버 기록은 가져오지 않아요.';

const Logo = ({id, size = 32}: {id: ServiceId; size?: number}) => (
  <img src={naverServiceIcons[id]} alt="" width={size} height={size} style={{borderRadius: size / 4, flexShrink: 0, display: 'block'}} />
);

/** 스위치(보이는 크기 44×26, 누르는 영역 44). 켜짐은 악센트(파랑=고름). */
function Switch({on, label}: {on: boolean; label: string}) {
  return (
    <span role="switch" aria-checked={on} aria-label={label} style={{width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <span aria-hidden style={{width: 44, height: 26, borderRadius: 13, backgroundColor: on ? 'var(--color-accent)' : 'var(--color-border-emphasized, #d1d5db)', position: 'relative'}}>
        <span style={{position: 'absolute', top: 2, left: on ? 20 : 2, width: 22, height: 22, borderRadius: 11, backgroundColor: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.2)'}} />
      </span>
    </span>
  );
}

/**
 * 위 줄: G4 채팅 머리와 같은 자리(위 8, 옆 16, 유리 버튼 48)에 뒤로 가기, 가운데는 진행 막대, 오른쪽 1 / 2.
 * 상단만 가운데로 좁히지 않고 옆 마진 16 한 줄로 맞춰요(정한 것 13).
 */
function StepBar() {
  return (
    <Row gap="component" style={{paddingInline: SP.gutter, paddingTop: 8, minHeight: 64, alignItems: 'center'}}>
      <GlassIconButton icon="back" label="뒤로 가기" />
      <div role="progressbar" aria-label="시작 단계" aria-valuenow={1} aria-valuemin={0} aria-valuemax={2} style={{flex: 1, height: 4, borderRadius: 2, backgroundColor: 'var(--color-background-muted)'}}>
        <div style={{width: '50%', height: '100%', borderRadius: 2, backgroundColor: 'var(--color-text-primary)'}} />
      </div>
      <T role="caption" weight="bold" tone="secondary" style={{minWidth: 48, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>1 / 2</T>
    </Row>
  );
}

function Frame({children, footer, top}: {children: ReactNode; footer: ReactNode; top?: ReactNode}) {
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      {top ?? <StepBar />}
      <div style={{flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column'}}>
        <Screen top={SP.block} footer={footer}>{children}</Screen>
      </div>
    </div>
  );
}

/** 전체 화면 제목: title 20 굵게 + 설명 body 14, 사이 6(정한 것 13). */
const Title = ({title = TITLE, desc = DESC}: {title?: string; desc?: string}) => (
  <Col gap="text">
    <T role="title" weight="bold" as="h1">{title}</T>
    <T role="body" tone="secondary" isMultiline as="p">{desc}</T>
  </Col>
);

/* ---------- A 지금 틀(펼치는 목록) + 세부(고른 안) ---------- */

/** 펼친 칸의 한 줄: 아이콘 16 + body 14. */
const Fact = ({icon, children, tone = 'primary'}: {icon: 'check' | 'close'; children: ReactNode; tone?: 'primary' | 'secondary'}) => (
  <Row gap="chips" align="flex-start">
    <AppIcon name={icon} size="sm" tone={tone} style={{marginTop: 3, flexShrink: 0}} />
    <T role="body" tone={tone} isMultiline>{children}</T>
  </Row>
);

/** 펼친 내용: 지금은 초록·파랑 옅은 면 3칸 → 회색 면 하나(모서리 12, 안 여백 16)에 세 덩어리. 색은 켠 스위치에만. */
function Expanded({id}: {id: ServiceId}) {
  const s = SERVICE_BY_ID[id];
  return (
    <Col gap="component" style={{marginBottom: SP.component, padding: SP.gutter, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
      <Col gap="chips">
        <T role="caption" weight="bold">가져와요</T>
        {s.takes.map((t) => <Fact key={t} icon="check">{t}</Fact>)}
      </Col>
      <Col gap="chips">
        <T role="caption" weight="bold" tone="secondary">보지 않아요</T>
        {s.skips.map((t) => <Fact key={t} icon="close" tone="secondary">{t}</Fact>)}
      </Col>
      <Col gap="chips" style={{paddingTop: SP.component, borderTop: '1px solid var(--color-border)'}}>
        <T role="caption" weight="bold" tone="secondary">이렇게 써요 · {s.usage.when}</T>
        <T role="body" isMultiline as="p">{s.usage.parts.map((p, i) => (p.strong ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}</T>
      </Col>
    </Col>
  );
}

type RowState = 'idle' | 'loading' | 'done' | 'failed';

/** 서비스 6줄: 바깥 테두리 상자 없이 내용 폭(옆 마진 16 안쪽) 그대로, 줄 사이 1px 선. 오른쪽 끝은 스위치 끝이 마진에 맞아요. */
/** isLarge(글자 200%): 꺾쇠 버튼을 빼고 줄 전체를 눌러 펼쳐요(스위치와 이름이 한 줄에 들어가게). */
function AccordionA({picked, open, ids = ALL, isLarge}: {picked: ServiceId[]; open?: ServiceId; ids?: ServiceId[]; isLarge?: boolean}) {
  return (
    <div style={{borderTop: '1px solid var(--color-border)'}}>
      {ids.map((id) => {
        const s = SERVICE_BY_ID[id];
        return (
          <div key={id} style={{borderBottom: '1px solid var(--color-border)'}}>
            <Row gap="component" style={{minHeight: 64, paddingBlock: SP.component}}>
              {!isLarge && <Logo id={id} />}
              <Col gap="tight" style={{flex: 1, minWidth: 0}}>
                <T role="label" weight="bold">{s.name}</T>
                <T role="caption" tone="secondary" isMultiline>{s.line}</T>
              </Col>
              <Row gap="tight" style={{flexShrink: 0}}>
                {!isLarge && (
                  <span role="button" aria-expanded={open === id} aria-label={`${s.name} 자세히 보기`} style={{width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: open === id ? 'rotate(180deg)' : undefined}}>
                    <AppIcon name="chevronDown" size="md" tone="secondary" />
                  </span>
                )}
                <Switch on={picked.includes(id)} label={`${s.name} 기록 가져오기`} />
              </Row>
            </Row>
            {open === id && <Expanded id={id} />}
          </div>
        );
      })}
    </div>
  );
}

function PickA({picked = ALL, open = 'calendar', state, isLarge}: {picked?: ServiceId[]; open?: ServiceId | null; state?: 'saved'; isLarge?: boolean}) {
  const n = picked.length;
  const isAll = n === ALL.length;
  const footer = state === 'saved'
    ? <Btn label="연결 완료" size="lg" />
    : n > 0
      ? (<><Btn label={`${n}개 서비스 연결하기`} size="lg" /><Btn label="나중에 할게요" kind="ghost" size="lg" /></>)
      : <Btn label="연결 없이 계속하기" kind="secondary" size="lg" />;
  return (
    <Frame footer={footer}>
      <Title />
      <Row style={{justifyContent: 'space-between', marginTop: SP.block, minHeight: 44, flexWrap: 'wrap', columnGap: SP.component}}>
        <T role="body" tone="secondary" aria-live="polite" style={{fontVariantNumeric: 'tabular-nums'}}>{n ? `${ALL.length}개 중 ${n}개를 가져와요` : '가져올 기록을 골라 주세요'}</T>
        {state !== 'saved' && <span role="button" style={{minHeight: 44, display: 'inline-flex', alignItems: 'center', whiteSpace: 'nowrap'}}><T role="label" weight="bold">{isAll ? '전체 해제' : '전체 선택'}</T></span>}
      </Row>
      <div style={{marginTop: SP.chips}}><AccordionA picked={picked} open={open ?? undefined} isLarge={isLarge} /></div>
    </Frame>
  );
}

/** 가져오는 시트(지금 PlaceSheet). 불투명 흰 시트, 켠 서비스만 줄마다 로고 32 + 이름 label + 가져오는 것 첫 줄 caption + 상태 20. */
function LoadingSheetA({done, failed, ids = ALL}: {done: number; failed?: ServiceId | 'all'; ids?: ServiceId[]}) {
  const finished = done >= ids.length;
  const isAllFailed = failed === 'all' && finished;
  const okCount = failed ? (failed === 'all' ? 0 : ids.length - 1) : ids.length;
  const state = (i: number, id: ServiceId): RowState => ((failed === 'all' || id === failed) && finished ? 'failed' : i < done ? 'done' : i === done ? 'loading' : 'idle');
  const title = !finished ? '내 네이버에서 가져오고 있어요' : isAllFailed ? '기록을 가져오지 못했어요' : `${okCount}개 서비스를 연결했어요`;
  const desc = !finished
    ? undefined
    : isAllFailed
      ? '네이버 기록을 하나도 가져오지 못했어요. 바뀐 건 없어요. 다시 가져오거나, 연결 없이 채팅에서 직접 입력할 수 있어요.'
      : failed
        ? `${SERVICE_BY_ID[failed as ServiceId].name} 기록은 가져오지 못했어요. 나머지로 채팅에서 약속 조건을 제안할게요.`
        : '연결한 기록으로 채팅에서 약속 조건을 제안할게요.';
  const footer = !finished
    ? <div role="status" style={{minHeight: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T role="body" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`${ids.length}개 중 ${done}개를 가져왔어요`}</T></div>
    : isAllFailed
      ? <><Btn label="다시 가져오기" size="lg" /><Btn label="연결 없이 계속하기" kind="ghost" size="lg" /></>
      : <Btn label="채팅 시작하기" size="lg" />;
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <PickA picked={ids} />
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'var(--color-overlay, rgba(0,0,0,.35))'}} />
      <SheetFrame title={title} height="78%" footer={footer}>
        <Col gap="component">
          {desc && <T role="body" tone="secondary" isMultiline as="p">{desc}</T>}
          {ids.map((id, i) => {
            const s = SERVICE_BY_ID[id];
            const st = state(i, id);
            return (
              <Row key={id} gap="component" style={{minHeight: 48}}>
                <Logo id={id} />
                <Col gap="tight" style={{flex: 1, minWidth: 0}}>
                  <T role="label" weight="bold">{s.name}</T>
                  <T role="caption" tone={st === 'failed' && failed !== 'all' ? 'critical' : 'secondary'} isMultiline>{st === 'failed' && failed !== 'all' ? '가져오지 못했어요. 바뀐 건 없어요.' : s.takes[0]}</T>
                </Col>
                {st === 'loading' && <Spinner size={20} />}
                {st === 'done' && <span role="img" aria-label="가져왔어요" style={{display: 'inline-flex'}}><AppIcon name="checkCircle" size="md" tone="positive" /></span>}
                {st === 'failed' && failed !== 'all' && <Btn label="다시 가져오기" kind="secondary" size="sm" full={false} />}
                {st === 'failed' && failed === 'all' && <span role="img" aria-label="가져오지 못했어요" style={{display: 'inline-flex'}}><AppIcon name="error" size="md" tone="critical" /></span>}
                {st === 'idle' && <T role="caption" tone="secondary">기다리는 중</T>}
              </Row>
            );
          })}
        </Col>
      </SheetFrame>
    </div>
  );
}

/** 0개로 넘어간 뒤 화면(지금 있음, 글 그대로). */
function SkippedA() {
  return (
    <Frame footer={<Btn label="채팅에서 직접 입력하기" size="lg" />}>
      <Title title="내 조건을 직접 알려 주세요" desc="네이버 기록을 가져오지 않아요. 채팅에서 출발지와 이동 수단, 예산을 입력하거나 선택할 수 있어요." />
    </Frame>
  );
}

/* ---------- B 정보 구조: 쓰는 때로 묶고, 가져오지 않는 것은 한곳에 ---------- */

const PURPOSES: {title: string; ids: ServiceId[]}[] = [
  {title: '약속 시간과 친구를 정할 때', ids: ['calendar', 'contacts']},
  {title: '예산과 이동 수단을 고를 때', ids: ['reservation', 'pay']},
  {title: '먹고 싶은 것과 빼고 싶은 것을 고를 때', ids: ['blog', 'cafe']},
];
/** 서비스마다 가져오는 것 첫 줄(지금 takes[0]). 나머지는 '서비스별로 자세히 보기'에서. */
const takesLine = (id: ServiceId) => SERVICE_BY_ID[id].takes[0];

function ServiceRowB({id, on}: {id: ServiceId; on: boolean}) {
  const s = SERVICE_BY_ID[id];
  return (
    <Row gap="component" align="flex-start" style={{paddingBlock: SP.chips}}>
      <Logo id={id} />
      <Col gap="tight" style={{flex: 1, minWidth: 0}}>
        <T role="label" weight="bold">{s.name}</T>
        <T role="caption" tone="secondary" isMultiline>{takesLine(id)}</T>
      </Col>
      <div style={{marginTop: -6}}><Switch on={on} label={`${s.name} 기록 가져오기`} /></div>
    </Row>
  );
}

function PickB({picked = ALL}: {picked?: ServiceId[]}) {
  const n = picked.length;
  return (
    <Frame
      footer={
        <>
          <T role="caption" tone="secondary" isMultiline style={{textAlign: 'center'}}>연결한 기록은 채팅에서 조건을 제안할 때만 써요.</T>
          {n ? (
            <Row gap="chips">
              <div style={{flex: 1}}><Btn label="나중에 하기" kind="secondary" size="lg" /></div>
              <div style={{flex: 2}}><Btn label={`${n}개 연결하기`} size="lg" /></div>
            </Row>
          ) : <Btn label="연결 없이 계속하기" size="lg" />}
        </>
      }
    >
      <Title title="네이버 기록으로 조건을 채울까요?" />
      <Col gap="component" style={{marginTop: SP.block}}>
        {PURPOSES.map((g) => (
          <Col key={g.title}>
            <T role="caption" weight="bold" tone="secondary" as="h2">{g.title}</T>
            {g.ids.map((id, i) => <div key={id} style={{borderTop: i ? '1px solid var(--color-border)' : undefined}}><ServiceRowB id={id} on={picked.includes(id)} /></div>)}
          </Col>
        ))}
        <Col gap="chips" style={{padding: SP.component, borderRadius: 'var(--pa-radius-notice, 12px)', backgroundColor: 'var(--color-background-muted)'}}>
          <Row gap="chips"><AppIcon name="info" size="sm" tone="secondary" /><T role="label" weight="bold" as="h2">이건 가져오지 않아요</T></Row>
          <T role="body" tone="secondary" isMultiline as="p">{['일정 제목과 장소', '전화번호', '카드 번호, 계좌, 정확한 금액', '함께 간 사람', '다른 사람이 쓴 글', '비공개 글과 사진'].join(' · ')}</T>
          <TextBtn label="서비스별로 자세히 보기" tone="secondary" center={false} icon="chevronRight" />
        </Col>
      </Col>
    </Frame>
  );
}

/** 스위치를 끈 순간 뜨는 시트: 연결하지 않은 상태와 연결하면 달라지는 한 가지(이렇게 써요)를 말함. */
function TurnedOffB({id}: {id: ServiceId}) {
  const s = SERVICE_BY_ID[id];
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <PickB picked={NOT_PAY} />
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'var(--color-overlay, rgba(0,0,0,.35))'}} />
      <SheetFrame title={`${s.name}는 연결하지 않았어요`} height="46%" footer={<Row gap="chips"><div style={{flex: 1}}><Btn label="빼고 두기" kind="secondary" size="lg" /></div><div style={{flex: 1}}><Btn label="다시 켜기" size="lg" /></div></Row>}>
        <Col gap="component">
          <T role="body" tone="secondary" isMultiline as="p">{`연결하면 ${s.usage.when} 이렇게 도와줘요.`}</T>
          <div style={{padding: SP.component, borderRadius: 'var(--pa-radius-notice, 12px)', border: '1px solid var(--color-border)'}}>
            <T role="body" isMultiline as="p">{s.usage.parts.map((p, i) => (p.strong ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}</T>
          </div>
          <T role="caption" tone="secondary" isMultiline as="p">빼 두면 채팅에서 직접 고르면 돼요.</T>
        </Col>
      </SheetFrame>
    </div>
  );
}

/* ---------- C 상호작용: 채워질 조건을 보며 고르기 ---------- */

/** 서비스가 채우는 조건 한 칸(지금 usage의 굵은 값). */
const FIELDS: {label: string; id: ServiceId}[] = [
  {label: '시간', id: 'calendar'},
  {label: '친구', id: 'contacts'},
  {label: '예산', id: 'reservation'},
  {label: '이동 수단', id: 'pay'},
  {label: '먹고 싶은 것', id: 'blog'},
  {label: '빼고 싶은 것', id: 'cafe'},
];
const VALUE: Record<ServiceId, string> = {
  calendar: '토요일 저녁 7시 비어 있음',
  contacts: '민지 님, 서연 님',
  reservation: '1인 2만~3만 원',
  pay: '대중교통',
  blog: '국물',
  cafe: '시끄러운 곳',
};

function PreviewC({picked = ALL, loading}: {picked?: ServiceId[]; loading?: number}) {
  const n = picked.length;
  return (
    <Frame
      footer={<>
        <T role="caption" tone="secondary" isMultiline style={{textAlign: 'center'}}>{DESC}</T>
        <Btn label={loading !== undefined ? '채우는 중이에요' : n ? '이 조건으로 시작하기' : '채팅에서 직접 고르기'} size="lg" isDisabled={loading !== undefined} />
      </>}
    >
      <Col gap="text">
        <T role="title" weight="bold" as="h1">{'네이버 기록으로\n이렇게 채워 둘게요'}</T>
        <T role="body" tone="secondary" isMultiline as="p">끄고 싶은 기록을 누르면 그 칸은 채팅에서 직접 골라요.</T>
      </Col>
      <div style={{marginTop: SP.block, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', padding: SP.component}}>
        <T role="caption" weight="bold" tone="secondary" as="h2">내 조건 미리 보기</T>
        <Col style={{marginTop: SP.chips}}>
          {FIELDS.map((f, i) => {
            const on = picked.includes(f.id);
            const isLoading = loading !== undefined && i >= loading && on;
            return (
              <Row key={f.label} gap="component" style={{minHeight: 44, borderTop: i ? '1px solid var(--color-border)' : undefined}}>
                <T role="body" tone="secondary" style={{width: 88, flexShrink: 0}}>{f.label}</T>
                <div style={{flex: 1, minWidth: 0}}>
                  {isLoading ? <Row gap="chips"><Spinner /><T role="body" tone="secondary">찾는 중</T></Row>
                    : on ? <T role="body" weight="bold">{VALUE[f.id]}</T>
                    : <T role="body" tone="secondary">채팅에서 고를게요</T>}
                </div>
                {on && !isLoading && <Logo id={f.id} size={20} />}
              </Row>
            );
          })}
        </Col>
      </div>
      <T role="caption" weight="bold" tone="secondary" as="h2" style={{marginTop: SP.block}}>가져올 기록 · {n}/6</T>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: SP.chips, marginTop: SP.chips}}>
        {NAVER_SERVICES.map((s) => {
          const on = picked.includes(s.id);
          return (
            <span key={s.id} role="checkbox" aria-checked={on} aria-label={s.name} style={{minHeight: 44, display: 'inline-flex', alignItems: 'center', gap: 6, paddingInline: 12, borderRadius: 22, border: `1px solid ${on ? 'var(--color-accent)' : 'var(--color-border)'}`, backgroundColor: on ? 'var(--color-accent-muted)' : 'transparent'}}>
              <Logo id={s.id} size={20} />
              <T role="body" weight={on ? 'bold' : 'normal'} tone={on ? 'accent' : 'secondary'}>{s.name.replace('네이버 ', '')}</T>
            </span>
          );
        })}
      </div>
    </Frame>
  );
}

export const group: Group = {
  id: 'g2',
  title: '네이버 연결',
  pick: 'B',
  chosen: 'A',
  chosenNote: 'A안으로(재원 님).',
  why: '지금은 무엇을 가져오고 무엇을 안 보는지가 줄을 하나씩 펼쳐야 보여요(팀 피드백 "열리는 건 줄 몰랐어"). B는 줄마다 가져오는 것을 바로 쓰고, 안 보는 것을 한곳에 모아 한 번에 안심하게 해요. 쓰는 때로 묶어서 왜 필요한지도 같이 보여요.',
  now: ['g2-connect'],
  nowNote: '가져오는 시트와 0개로 넘어간 화면은 now/ 사진에 없어요. 지금 앱 src/pages/Onboarding.tsx를 읽고 개발 서버에서 찍어 비교했어요.',
  details: [
    '(고른 A, 지금 → A) 위 줄: 뒤로(lucide ChevronLeft, 맨 위 왼쪽 붙음) + 오른쪽 "1 / 2" + 그 아래 따로 진행 막대 → 한 줄 64: 유리 뒤로 가기 48(SEED back 24, G4 메뉴 버튼과 같은 자리 위 8·옆 16) · 진행 막대(4, 가운데 남은 폭 다) · "1 / 2" caption 13 굵게',
    '옆 마진 24 → 16 한 줄로(정한 것 13). 목록을 감싸던 테두리 상자(안쪽에 또 여백)를 없애 줄이 내용 폭 끝까지 가요. 줄 사이·위아래만 1px 선',
    '진행 막대 색 --pa-color-selected-border(파랑) → 글자색. 파랑은 켠 스위치·주 버튼에만',
    '제목 "가져올 기록을 확인해 주세요" xl → title 20/27 굵게, 설명 sm → body 14/22 회색, 사이 6. 글은 그대로',
    '"6개 중 6개를 가져와요"(supporting) + "전체 해제"(작은 ghost 버튼) → body 14 회색 + 글자 버튼 label 16 굵게, 줄 높이 44, 제목 묶음과 20, 목록과 8',
    '서비스 줄: 높이 지금 그대로 64 이상, 위아래 12, 로고 32 · 이름 label 16 굵게 · 한 줄 설명 caption 13 회색',
    '오른쪽: 펼침 꺾쇠 16 + 파란 체크 원 → 꺾쇠 20(누르는 영역 44) + 스위치(보이는 44×26, 누르는 영역 44). 펼치면 꺾쇠가 위로',
    '펼친 칸: 초록 "가져와요"·파랑 "이렇게 써요" 옅은 면 3칸 → 회색 면 하나(모서리 12, 안 여백 16) 안에 가져와요(check 16) · 보지 않아요(close 16, 회색) · 선 아래 "이렇게 써요 · 약속 시간을 잡을 때" 예시. 덩어리 사이 12, 줄 사이 8',
    '버튼: "6개 서비스 연결하기"(lg 파랑) + "나중에 할게요"(ghost) 그대로, 0개면 "연결 없이 계속하기"(회색) 하나, 다시 들어오면 "연결 완료"',
    '가져오는 시트: 불투명 흰 시트(위 모서리 24), 줄 이름 sm 굵게 → label 16 굵게, 오른쪽 Check(초록) → checkCircle 20 초록(aria "가져왔어요"), 아직 차례가 아닌 줄은 도는 표시 대신 "기다리는 중" 글자, 아래 "6개 중 3개를 가져왔어요"',
    '하나 실패(지금 없음): 그 줄 빨간 caption "가져오지 못했어요. 바뀐 건 없어요." + 작은 "다시 가져오기", 시트 제목은 연결한 수만큼 "5개 서비스를 연결했어요"',
    '모두 실패(지금 없음): 제목 "기록을 가져오지 못했어요" + "네이버 기록을 하나도 가져오지 못했어요. 바뀐 건 없어요. 다시 가져오거나, 연결 없이 채팅에서 직접 입력할 수 있어요." + "다시 가져오기"/"연결 없이 계속하기"',
    '연결 없이 넘어간 화면: 글·버튼 "채팅에서 직접 입력하기" 그대로, 위 줄과 제목 자리만 위와 같게',
    '움직임(정한 것 15): 네이버 연결은 아래에서 올라오는 흐름(ScreenTransition up 300ms, 끝나면 down). 줄 펼침 Expand 250ms + 꺾쇠 Chevron 200ms, 다른 줄은 밀리되 튀지 않음. 스위치 색 150ms, "6개 중 N개" 숫자 Swap 200ms. 가져오는 시트는 MotionSheet(300ms expressive로 올라오고 200ms exit로 닫힘, 25% 또는 휙 내리면 닫힘), 줄마다 끝나면 CheckPop, 실패 줄 글·"다시 가져오기"는 150ms. 누름: 큰 버튼 0.97, 뒤로 유리 버튼 0.92',
  ],
  remaining: [
    'B의 "이건 가져오지 않아요" 목록은 6개 서비스 skips에서 골라 이었어요. 전부 넣을지 대표만 넣을지 팀이 정해요.',
    '가져오는 중 실패는 지금 앱에 없는 상태예요(체험용이라 실패하지 않음). 실제 연결을 붙일 때 쓰려고 그렸어요.',
    '연결 설문(3문항)이 "연결하기" 바로 뒤에 열리는 순서는 G30 설문 담당과 맞춰야 해요.',
    '(A) 유리 뒤로 가기는 지금 앱 OnboardingFrame에 없는 모양이에요. 소개(G1)에는 뒤로 가기가 없어서, 시작 흐름에서 머리 버튼은 G2와 G4가 같은 유리 48로 이어져요.',
    '(A) "나중에 할게요"와 "연결 없이 계속하기"는 둘 다 연결 없이 넘어가요(로그만 later·none으로 나뉨). 한 화면에 둘이 함께 나오지는 않아요.',
    'C의 조건 값(토요일 저녁 7시 비어 있음, 1인 2만~3만 원 등)은 지금 "이렇게 써요" 예시에서 가져왔어요. 실제로는 조건 입력 화면(G3)과 같은 값을 써야 해요.',
  ],
  variants: [
    {
      key: 'A',
      idea: '지금 틀(펼치는 6줄 + 세로 버튼 둘) 그대로, 위 줄을 G4 머리 자리에 맞추고 목록을 내용 폭 끝까지, 스위치·회색 펼침 칸·44 영역·실패 상태를 다듬음',
      refs: 'R03, R42',
      risk: '안 보는 것은 여전히 줄마다 펼쳐야 보여요',
      render: () => <PickA />,
      states: [
        {label: '네이버페이·카페 끔(4개)', render: () => <PickA picked={['calendar', 'contacts', 'reservation', 'blog']} open={null} />},
        {label: '0개 고름', render: () => <PickA picked={[]} open={null} />},
        {label: '긴 글 펼침(네이버페이)', render: () => <PickA open="pay" />},
        {label: '가져오는 중(시트)', render: () => <LoadingSheetA done={3} />},
        {label: '모두 가져옴', render: () => <LoadingSheetA done={6} />},
        {label: '하나 실패', render: () => <LoadingSheetA done={6} failed="pay" />},
        {label: '모두 실패', render: () => <LoadingSheetA done={6} failed="all" />},
        {label: '연결 없이 넘어감', render: () => <SkippedA />},
        {label: '돌아왔을 때(연결 완료)', render: () => <PickA state="saved" open={null} />},
        {label: '글자 크게(200%)', render: () => <LargeText><PickA open={null} isLarge /></LargeText>},
      ],
    },
    {
      key: 'B',
      idea: '쓰는 때 3묶음 + 줄마다 가져오는 것 + "이건 가져오지 않아요" 한곳 + 나중에/연결 버튼 한 쌍',
      refs: 'R03, R09, 버드 02·10(참고만)',
      risk: '서비스별 "이렇게 써요" 예시는 끌 때 시트에서만 보여요',
      render: () => <PickB />,
      states: [
        {label: '네이버페이 끔(시트)', render: () => <TurnedOffB id="pay" />},
        {label: '0개 고름', render: () => <PickB picked={[]} />},
        {label: '가져오는 중(시트)', render: () => <LoadingSheetA done={3} />},
        {label: '하나 실패', render: () => <LoadingSheetA done={6} failed="pay" />},
      ],
    },
    {
      key: 'C',
      idea: '채워질 조건 미리 보기를 위에 두고, 아래 칩으로 기록을 끄면 그 칸이 "채팅에서 고를게요"로 바뀜',
      refs: 'R42, 버드 27(공유 범위, 참고만)',
      risk: '서비스가 무엇을 안 보는지는 이 화면에 없어요',
      render: () => <PreviewC />,
      states: [
        {label: '페이·카페 끔', render: () => <PreviewC picked={['calendar', 'contacts', 'reservation', 'blog']} />},
        {label: '채우는 중', render: () => <PreviewC loading={3} />},
        {label: '모두 끔', render: () => <PreviewC picked={[]} />},
      ],
    },
  ],
};
