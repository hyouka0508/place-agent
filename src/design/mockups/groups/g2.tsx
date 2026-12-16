/**
 * G2 네이버 연결(A03)과 가져오는 시트. 서비스 6개의 이름·한 줄 설명·가져와요·보지 않아요·이렇게 써요는
 * 지금 앱 데이터(src/assets/services/naverServices.ts)를 그대로 불러옵니다(글을 새로 짓지 않음).
 * A 지금 틀(펼치는 목록) + 세부, B 정보 구조(쓰는 때로 묶고 '가져오지 않는 것'을 한곳에), C 상호작용(채워질 조건을 보며 고르기).
 */
import type {ReactNode} from 'react';
import {naverServiceIcons} from '../../../assets';
import {NAVER_SERVICES, SERVICE_BY_ID, type ServiceId} from '../../../assets/services/naverServices';
import {AppIcon} from '../../index';
import {Btn, Col, Row, SheetFrame, SP, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Screen, Spinner} from './_polish';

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

/** 위 줄: 뒤로(44, 불투명 — 떠 있지 않은 화면 맨 위라 유리 안 씀) + 1 / 2 + 진행 막대 4. */
function StepBar() {
  return (
    <Col gap="tight" style={{paddingInline: SP.gutter, paddingTop: SP.chips}}>
      <Row style={{justifyContent: 'space-between'}}>
        <span role="button" aria-label="뒤로 가기" style={{width: 44, height: 44, display: 'inline-flex', alignItems: 'center', marginLeft: -10, justifyContent: 'center'}}><AppIcon name="back" size="lg" /></span>
        <T role="caption" weight="bold" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>1 / 2</T>
      </Row>
      <div role="progressbar" aria-label="시작 단계" aria-valuenow={1} aria-valuemax={2} style={{height: 4, borderRadius: 2, backgroundColor: 'var(--color-background-muted)'}}>
        <div style={{width: '50%', height: '100%', borderRadius: 2, backgroundColor: 'var(--color-text-primary)'}} />
      </div>
    </Col>
  );
}

function Frame({children, footer, top}: {children: ReactNode; footer: ReactNode; top?: ReactNode}) {
  return (
    <div style={{height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--color-background-body, #fff)'}}>
      {top ?? <StepBar />}
      <div style={{flex: 1, minHeight: 0, display: 'flex'}}>
        <Screen top={SP.block} footer={footer}>{children}</Screen>
      </div>
    </div>
  );
}

const Title = ({title = TITLE, desc = DESC}: {title?: string; desc?: string}) => (
  <Col gap="text">
    <T role="title" weight="bold" as="h1">{title}</T>
    <T role="body" tone="secondary" isMultiline as="p">{desc}</T>
  </Col>
);

/* ---------- A 지금 틀(펼치는 목록) + 세부 ---------- */

/** 펼친 내용: 지금은 초록·파랑 옅은 면 3칸 → 회색 면 하나에 세 덩어리(색은 '고름'에만). */
function Expanded({id}: {id: ServiceId}) {
  const s = SERVICE_BY_ID[id];
  return (
    <Col gap="component" style={{margin: `0 ${SP.component} ${SP.component}`, padding: SP.component, borderRadius: 'var(--pa-radius-notice, 12px)', backgroundColor: 'var(--color-background-muted)'}}>
      <Col gap="tight">
        <T role="caption" weight="bold">가져와요</T>
        {s.takes.map((t) => <Row key={t} gap="chips" align="flex-start"><AppIcon name="check" size="sm" tone="primary" style={{marginTop: 3, flexShrink: 0}} /><T role="body" isMultiline>{t}</T></Row>)}
      </Col>
      <Col gap="tight">
        <T role="caption" weight="bold" tone="secondary">보지 않아요</T>
        {s.skips.map((t) => <Row key={t} gap="chips" align="flex-start"><AppIcon name="close" size="sm" tone="secondary" style={{marginTop: 3, flexShrink: 0}} /><T role="body" tone="secondary" isMultiline>{t}</T></Row>)}
      </Col>
      <Col gap="tight" style={{paddingTop: SP.component, borderTop: '1px solid var(--color-border)'}}>
        <T role="caption" weight="bold" tone="secondary">이렇게 써요 · {s.usage.when}</T>
        <T role="body" isMultiline as="p">{s.usage.parts.map((p, i) => (p.strong ? <b key={i}>{p.text}</b> : <span key={i}>{p.text}</span>))}</T>
      </Col>
    </Col>
  );
}

type RowState = 'idle' | 'loading' | 'done' | 'failed';
function AccordionA({picked, open}: {picked: ServiceId[]; open?: ServiceId}) {
  return (
    <div style={{border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', overflow: 'hidden'}}>
      {NAVER_SERVICES.map((s, i) => (
        <div key={s.id} style={{borderTop: i ? '1px solid var(--color-border)' : undefined}}>
          <Row gap="component" style={{minHeight: 64, paddingLeft: SP.component, paddingRight: SP.chips}}>
            <Logo id={s.id} />
            <Col gap="tight" style={{flex: 1, minWidth: 0}}>
              <T role="label" weight="bold">{s.name}</T>
              <T role="caption" tone="secondary" isMultiline>{s.line}</T>
            </Col>
            <span role="button" aria-expanded={open === s.id} aria-label={`${s.name} 자세히 보기`} style={{width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: open === s.id ? 'rotate(180deg)' : undefined}}>
              <AppIcon name="chevronDown" size="sm" tone="secondary" />
            </span>
            <Switch on={picked.includes(s.id)} label={`${s.name} 기록 가져오기`} />
          </Row>
          {open === s.id && <Expanded id={s.id} />}
        </div>
      ))}
    </div>
  );
}

function PickA({picked = ALL}: {picked?: ServiceId[]}) {
  const n = picked.length;
  return (
    <Frame
      footer={n > 0 ? (
        <>
          <Btn label={`${n}개 서비스 연결하기`} size="lg" />
          <Btn label="나중에 할게요" kind="ghost" size="lg" />
        </>
      ) : <Btn label="연결 없이 계속하기" kind="secondary" size="lg" />}
    >
      <Title />
      <Row style={{justifyContent: 'space-between', marginTop: SP.block, marginBottom: SP.chips}}>
        <T role="body" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{n ? `6개 중 ${n}개를 가져와요` : '가져올 기록을 골라 주세요'}</T>
        <span role="button" style={{minHeight: 44, display: 'inline-flex', alignItems: 'center'}}><T role="body" weight="bold">{n ? '전체 해제' : '전체 선택'}</T></span>
      </Row>
      <AccordionA picked={picked} open={n ? 'calendar' : undefined} />
    </Frame>
  );
}

/** 가져오는 시트(지금 PlaceSheet). 불투명 흰 시트, 줄마다 로고 32 + 이름 + 가져오는 것 첫 줄 + 상태. */
function LoadingSheetA({done, failed}: {done: number; failed?: ServiceId}) {
  const finished = done >= ALL.length;
  const okCount = failed ? ALL.length - 1 : ALL.length;
  const state = (i: number, id: ServiceId): RowState => (id === failed && finished ? 'failed' : i < done ? 'done' : i === done ? 'loading' : 'idle');
  const title = !finished ? '내 네이버에서 가져오고 있어요' : failed ? `${okCount}개 서비스를 연결했어요` : `${ALL.length}개 서비스를 연결했어요`;
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <PickA />
      <div aria-hidden style={{position: 'absolute', inset: 0, background: 'var(--color-overlay, rgba(0,0,0,.35))'}} />
      <SheetFrame
        title={title}
        height="78%"
        footer={finished ? <Btn label="채팅 시작하기" size="lg" /> : <div role="status" style={{height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><T role="body" tone="secondary">{`${done}/${ALL.length}`} 가져왔어요</T></div>}
      >
        <Col gap="component">
          {finished && <T role="body" tone="secondary" isMultiline as="p">{failed ? `${SERVICE_BY_ID[failed].name} 기록은 가져오지 못했어요. 나머지로 채팅에서 약속 조건을 제안할게요.` : '연결한 기록으로 채팅에서 약속 조건을 제안할게요.'}</T>}
          {ALL.map((id, i) => {
            const s = SERVICE_BY_ID[id];
            const st = state(i, id);
            return (
              <Row key={id} gap="component" style={{minHeight: 44}}>
                <Logo id={id} />
                <Col gap="tight" style={{flex: 1, minWidth: 0}}>
                  <T role="body" weight="bold">{s.name}</T>
                  <T role="caption" tone={st === 'failed' ? 'critical' : 'secondary'} isMultiline>{st === 'failed' ? '가져오지 못했어요. 바뀐 건 없어요.' : s.takes[0]}</T>
                </Col>
                {st === 'loading' && <Spinner size={20} />}
                {st === 'done' && <span role="img" aria-label="가져왔어요" style={{display: 'inline-flex'}}><AppIcon name="checkCircle" size="md" tone="positive" /></span>}
                {st === 'failed' && <Btn label="다시 가져오기" kind="secondary" size="sm" full={false} />}
                {st === 'idle' && <T role="caption" tone="secondary">기다리는 중</T>}
              </Row>
            );
          })}
        </Col>
      </SheetFrame>
    </div>
  );
}

/** 0개로 넘어간 뒤 화면(지금 있음). */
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
  nowNote: '가져오는 시트와 0개로 넘어간 화면은 now/ 사진에 없어요. 개발 서버에서 찍어 비교했어요.',
  details: [
    '서비스 6줄을 쓰는 때 3묶음으로: "약속 시간과 친구를 정할 때"(캘린더·주소록), "예산과 이동 수단을 고를 때"(예약·페이), "먹고 싶은 것과 빼고 싶은 것을 고를 때"(블로그·카페). 묶음 제목 caption 13 굵게 회색',
    '줄 아래 한 줄: 지금 line("일정을 보고 빈 시간을 체크해요") → 가져오는 것 첫 줄(takes[0], 예: "이번 주와 다음 주의 비어 있는 시간대")',
    '오른쪽: 펼침 화살표 + 파란 체크 원 → 스위치 하나(44×26, 누르는 영역 44). 펼침은 없앰',
    '"보지 않아요" 6개 서비스 것을 회색 면 하나 "이건 가져오지 않아요"로 모음 + "서비스별로 자세히 보기"(chevronRight 16)',
    '펼친 칸의 초록(가져와요)·파랑(이렇게 써요) 옅은 면 → 없앰. 파랑은 켜진 스위치에만',
    '제목 "가져올 기록을 확인해 주세요" → "네이버 기록으로 조건을 채울까요?", 설명은 지금 문장 그대로',
    '"6개 중 6개를 가져와요" + "전체 해제" 줄 → 없앰(버튼 "6개 연결하기"에 개수)',
    '버튼 세로 두 개(파랑 "6개 서비스 연결하기" + 글자 "나중에 할게요") → 가로 한 쌍(회색 "나중에 하기" 1 : 파랑 "6개 연결하기" 2), 버튼 위 caption "연결한 기록은 채팅에서 조건을 제안할 때만 써요."',
    '스위치를 끄면 시트 "네이버페이는 연결하지 않았어요": 연결하면 달라지는 한 가지(지금 "이렇게 써요" 예시) + "빼고 두기"/"다시 켜기"',
    '뒤로 버튼 lucide ChevronLeft lg → SEED back 24, 누르는 영역 44. 진행 막대 색 --pa-color-selected-border → 글자색(파랑은 고름에만)',
    '가져오는 시트: 줄 오른쪽 Spinner → 완료 checkCircle 20 초록(+aria "가져왔어요"), 기다리는 줄은 "기다리는 중" 글자, 실패 줄은 빨간 "가져오지 못했어요. 바뀐 건 없어요." + "다시 가져오기"',
  ],
  remaining: [
    'B의 "이건 가져오지 않아요" 목록은 6개 서비스 skips에서 골라 이었어요. 전부 넣을지 대표만 넣을지 팀이 정해요.',
    '가져오는 중 실패는 지금 앱에 없는 상태예요(체험용이라 실패하지 않음). 실제 연결을 붙일 때 쓰려고 그렸어요.',
    '연결 설문(3문항)이 "연결하기" 바로 뒤에 열리는 순서는 G12 설문 담당과 맞춰야 해요.',
    'C의 조건 값(토요일 저녁 7시 비어 있음, 1인 2만~3만 원 등)은 지금 "이렇게 써요" 예시에서 가져왔어요. 실제로는 조건 입력 화면(G3)과 같은 값을 써야 해요.',
  ],
  variants: [
    {
      key: 'A',
      idea: '지금 틀(펼치는 6줄 + 세로 버튼 둘) 그대로, 스위치·회색 펼침 칸·44 영역·실패 상태만 다듬음',
      refs: 'R03, R42',
      risk: '안 보는 것은 여전히 줄마다 펼쳐야 보여요',
      render: () => <PickA />,
      states: [
        {label: '0개 고름', render: () => <PickA picked={[]} />},
        {label: '가져오는 중(시트)', render: () => <LoadingSheetA done={3} />},
        {label: '모두 가져옴', render: () => <LoadingSheetA done={6} />},
        {label: '하나 실패', render: () => <LoadingSheetA done={6} failed="pay" />},
        {label: '연결 없이 넘어감', render: () => <SkippedA />},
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
