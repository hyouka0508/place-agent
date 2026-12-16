/**
 * G2 네이버 연결(A03). 명세 §4 G2, 추천 A(+B의 '연결하면 달라지는 점' 한 줄).
 * 서비스 6개와 펼친 내용은 지금 앱 데이터(naverServices.ts)를 그대로 불러옵니다. 줄 아래 한 줄만 '연결하면 채워지는 것'으로 바꿨습니다.
 * 2026-12-16 팀 피드백('열리는 건 줄 몰랐어')으로 첫 줄을 펼쳐 두는 것은 지킵니다.
 */
import type {ReactNode} from 'react';
import {naverServiceIcons} from '../../../assets';
import {NAVER_SERVICES, type ServiceId} from '../../../assets/services/naverServices';
import {AppIcon, GlassIconButton} from '../../index';
import {AgentSays, Btn, Chip, Col, Mark, MySays, Row, SheetFrame, SP, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, IconLine, InsetList, ListRow, Screen, Spinner, Turn} from './_polish';

/** 연결하면 채워지는 것(명세 G2 A '연결하면 달라지는 점'). 지금 앱의 서비스 6개에 맞춰 썼습니다. */
const FILLS: Record<ServiceId, string> = {
  calendar: '모임 시간에 다른 일정이 있는지 확인해요',
  contacts: '함께 갈 친구 이름을 찾아요',
  reservation: '지난 예약으로 예산과 자리를 채워요',
  pay: '평소 쓰는 금액으로 예산을 채워요',
  cafe: '피하고 싶은 음식을 채워요',
  blog: '좋아하는 음식을 채워요',
};
/** 가져오는 동안 제목 아래 한 줄(R42: 지금 하는 일을 따라 바뀜). */
const WORKING: Record<ServiceId, string> = {
  calendar: '캘린더에서 토요일 저녁이 비어 있는지 보고 있어요',
  contacts: '주소록에서 민지·서연 님을 찾고 있어요',
  reservation: '지난 예약에서 1인 금액대를 보고 있어요',
  pay: '결제 기록에서 평소 금액대를 보고 있어요',
  cafe: '내 글에서 피하고 싶은 음식을 찾고 있어요',
  blog: '맛집 글에서 좋아하는 음식을 찾고 있어요',
};
const ALL = NAVER_SERVICES.map((s) => s.id);
const SOME: ServiceId[] = ['calendar', 'reservation', 'pay'];

const Logo = ({id}: {id: ServiceId}) => <img src={naverServiceIcons[id]} alt="" width={24} height={24} style={{borderRadius: 6, flexShrink: 0}} />;

/** 위 줄: 뒤로 + 진행 1/2(지금 앱과 같음). */
function StepBar() {
  return (
    <Col gap="chips" style={{position: 'absolute', top: 8, insetInline: 0, paddingInline: SP.gutter, zIndex: 2}}>
      <Row style={{justifyContent: 'space-between'}}>
        <GlassIconButton icon="back" label="뒤로 가기" />
        <T role="body" weight="bold" tone="secondary">1 / 2</T>
      </Row>
      <div aria-hidden style={{height: 4, borderRadius: 4, backgroundColor: 'var(--color-background-muted)'}}>
        <div style={{width: '50%', height: '100%', borderRadius: 4, backgroundColor: 'var(--color-accent)'}} />
      </div>
    </Col>
  );
}

type RowState = 'idle' | 'loading' | 'done' | 'failed';
function ServiceList({picked, open, state = () => 'idle'}: {picked: ServiceId[]; open?: ServiceId; state?: (id: ServiceId) => RowState}) {
  return (
    <InsetList>
      {NAVER_SERVICES.map((s, i) => {
        const st = state(s.id);
        const trail: ReactNode =
          st === 'loading' ? <Spinner /> :
          st === 'done' ? <AppIcon name="check" size="md" tone="positive" /> :
          st === 'failed' ? <T role="body" weight="bold" tone="critical">다시 가져오기</T> :
          <Row gap="chips">
            {st === 'idle' && <AppIcon name="chevronDown" size="sm" tone="secondary" />}
            <Mark isOn={picked.includes(s.id)} />
          </Row>;
        return (
          <div key={s.id}>
            <ListRow lead={<Logo id={s.id} />} title={s.name} sub={FILLS[s.id]} trail={trail} isLast={i === NAVER_SERVICES.length - 1 && open !== s.id} />
            {open === s.id && (
              <Col gap="text" style={{paddingInline: SP.gutter, paddingBottom: SP.component, paddingLeft: `calc(${SP.gutter} + 24px + ${SP.component})`, borderBottom: '1px solid var(--color-border)'}}>
                <T role="caption" tone="secondary" isMultiline><b style={{color: 'var(--pa-color-positive)'}}>가져와요</b> {s.takes.join(', ')}</T>
                <T role="caption" tone="secondary" isMultiline><b>보지 않아요</b> {s.skips.join(', ')}</T>
              </Col>
            )}
          </div>
        );
      })}
    </InsetList>
  );
}

const SAFE = <IconLine icon="info">체험용 연결이에요. 실제 네이버 기록은 가져오지 않아요.</IconLine>;

function PickA({picked, isFailed}: {picked: ServiceId[]; isFailed?: boolean}) {
  const n = picked.length;
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <StepBar />
      <Screen
        top="76px"
        footer={
          <>
            {SAFE}
            {n > 0 ? (
              <>
                <Btn label={`${n}개 기록 가져오기`} size="lg" />
                <Btn label="연결 없이 계속하기" kind="secondary" size="lg" />
              </>
            ) : (
              <Btn label="연결 없이 계속하기" size="lg" />
            )}
          </>
        }
      >
        <Col gap="text" style={{paddingBlock: SP.block}}>
          <T role="title" weight="bold" as="h1">네이버 기록으로 조건을 채울까요?</T>
          <T role="body" tone="secondary" isMultiline as="p">고른 기록으로 출발지와 예산을 미리 채워 둘게요. 채운 값은 채팅에서 바꿀 수 있어요.</T>
        </Col>
        <Row style={{justifyContent: 'space-between', marginBottom: SP.chips}}>
          <T role="body" tone="secondary">{n ? `6개 중 ${n}개를 골랐어요` : '고른 기록이 없어요'}</T>
          <TextBtn label={n === 6 ? '모두 빼기' : '모두 고르기'} center={false} />
        </Row>
        <ServiceList picked={picked} open={isFailed ? undefined : 'calendar'} state={isFailed ? (id) => (id === 'pay' ? 'failed' : picked.includes(id) ? 'done' : 'idle') : undefined} />
      </Screen>
    </div>
  );
}

function LoadingA({done, isFinished}: {done: number; isFinished?: boolean}) {
  const ids = SOME;
  const current = NAVER_SERVICES.find((s) => s.id === ids[done]);
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <StepBar />
      <Screen top="76px" footer={<Btn label="채팅 시작하기" size="lg" isDisabled={!isFinished} />}>
        <Col gap="text" style={{paddingBlock: SP.block}}>
          <T role="title" weight="bold" as="h1">{isFinished ? '3개 기록을 가져왔어요' : '기록을 가져오고 있어요'}</T>
          <T role="body" tone="secondary" isMultiline as="p">{isFinished ? '가져온 기록으로 채팅에서 조건을 먼저 채워 둘게요.' : current ? WORKING[current.id] : ''}</T>
        </Col>
        <InsetList>
          {ids.map((id, i) => {
            const s = NAVER_SERVICES.find((x) => x.id === id)!;
            const st = isFinished || i < done ? 'done' : i === done ? 'loading' : 'wait';
            return (
              <ListRow key={id} lead={<Logo id={id} />} title={s.name} sub={st === 'done' ? '가져왔어요' : st === 'loading' ? '가져오고 있어요' : '기다리고 있어요'} isLast={i === ids.length - 1}
                trail={st === 'done' ? <AppIcon name="check" size="md" tone="positive" /> : st === 'loading' ? <Spinner /> : <span style={{width: 16}} />} />
            );
          })}
        </InsetList>
      </Screen>
    </div>
  );
}

/* ---------- B 구조 재편: 모두 / 골라서 두 갈래 ---------- */

function TwoWayB() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <StepBar />
      <Screen
        top="76px"
        footer={
          <>
            {SAFE}
            <Btn label="모두 연결하기" size="lg" />
            <Btn label="골라서 연결하기" kind="secondary" size="lg" />
            <TextBtn label="연결 없이 계속하기" tone="secondary" />
          </>
        }
      >
        <Col gap="text" style={{paddingBlock: SP.block}}>
          <T role="title" weight="bold" as="h1">{'네이버 기록으로\n조건을 대신 채워 드릴게요'}</T>
          <T role="body" tone="secondary" isMultiline as="p">출발지, 예산, 좋아하는 메뉴를 채워요. 언제든 바꿀 수 있어요.</T>
        </Col>
        <Row gap="component" style={{flexWrap: 'wrap', marginTop: SP.block}}>
          {NAVER_SERVICES.map((s) => (
            <Col key={s.id} gap="text" style={{width: 'calc((100% - 2 * var(--pa-space-component)) / 3)', alignItems: 'center', paddingBlock: SP.component}}>
              <img src={naverServiceIcons[s.id]} alt="" width={32} height={32} style={{borderRadius: 8}} />
              <T role="caption" tone="secondary" style={{textAlign: 'center'}}>{s.short.replace(/ \d+번$/, '')}</T>
            </Col>
          ))}
        </Row>
      </Screen>
    </div>
  );
}

function SheetB() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <TwoWayB />
      <SheetFrame title="가져올 기록 고르기" height="78%" isGlass footer={<Btn label="3개 기록 가져오기" size="lg" />}>
        <div style={{margin: `calc(-1 * ${SP.gutter})`, marginTop: 0}}>
          {NAVER_SERVICES.map((s, i) => (
            <ListRow key={s.id} lead={<Logo id={s.id} />} title={s.name} sub={FILLS[s.id]} trail={<Mark isOn={SOME.includes(s.id)} />} isLast={i === 5} />
          ))}
        </div>
      </SheetFrame>
    </div>
  );
}

/* ---------- C 대담: 필요한 순간에 묻기 ---------- */

function AskInChatC() {
  return (
    <Chat placeholder="출발지나 예산을 말해 주세요">
      <Turn>
        <AgentSays>재원 님은 어디서 출발해요? 네이버 지도에서 자주 가는 곳을 가져오면 바로 채울 수 있어요.</AgentSays>
        <Row gap="chips" style={{flexWrap: 'wrap'}}>
          <Chip label="네이버 기록 가져오기" isSelected />
          <Chip label="직접 입력할게요" />
        </Row>
        <T role="caption" tone="secondary" isMultiline as="p">체험용 연결이에요. 실제 네이버 기록은 가져오지 않아요.</T>
      </Turn>
      <MySays>잠실역에서 출발해</MySays>
    </Chat>
  );
}

export const group: Group = {
  id: 'g2',
  title: '네이버 연결',
  pick: 'A',
  why: '줄마다 연결하면 무엇이 채워지는지 한 줄로 쓰고, "연결 없이 계속하기"를 같은 너비 회색 버튼으로 올려 연결을 강요하는 느낌을 없앴어요.',
  now: ['g2-connect'],
  variants: [
    {
      key: 'A',
      idea: '한 덩어리 목록 + 줄마다 채워지는 것 한 줄, 아래 버튼 두 개를 같은 너비로',
      refs: 'R40, R41, R42, R43',
      risk: '거의 없음. 첫 줄 펼침(팀 결정)은 그대로예요',
      render: () => <PickA picked={ALL} />,
      states: [
        {label: '일부 고름(3개)', render: () => <PickA picked={SOME} />},
        {label: '0개 고름', render: () => <PickA picked={[]} />},
        {label: '가져오는 중', render: () => <LoadingA done={1} />},
        {label: '가져옴', render: () => <LoadingA done={3} isFinished />},
        {label: '가져오기 실패(시안만)', render: () => <PickA picked={SOME} isFailed />},
      ],
    },
    {
      key: 'B',
      idea: '첫 화면은 "모두 / 골라서" 두 갈래, 고를 때만 반쯤 열린 시트',
      refs: 'R40, R41, R50',
      risk: '시트가 하나 늘고, 오늘 설문의 연결 문항과 비교가 어려워요',
      render: () => <TwoWayB />,
      states: [{label: '골라서 연결하기 시트', render: () => <SheetB />}],
    },
    {
      key: 'C',
      idea: '처음에 묻지 않고, 출발지를 물을 때 칩 한 줄로 묻기',
      refs: 'R44, H08',
      risk: '설문 connect 섹션이 이 화면에 묶여 있어 순서가 깨져요',
      render: () => <AskInChatC />,
    },
  ],
};
