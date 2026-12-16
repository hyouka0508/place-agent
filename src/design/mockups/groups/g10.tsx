/**
 * G10 예약(BookingPickerCard·BookingConfirmCard·BookingStatusCard·ReservedScreen). 명세 §4 G10, 추천 B.
 * 실제 자료(places.ts)에서 유성옥은 confirmType "approval"이라 가게가 확인한 뒤 확정돼요. 시간 칸은 17:00~21:00, 방문예약 2~6명.
 * 동의 한 줄 체크 모양은 법무 확인 전까지 시안에서만 그립니다.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {BOOKING, FINAL, photo} from '../_fixtures/data';
import {josa} from '../_shared/candidate';
import {AgentSays, Btn, Chip, Col, Hairline, InfoRow, Mark, MockCard, Photo, Row, SP, SheetFrame, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, LargeText, Screen, Turn} from './_polish';

const c = FINAL;
const S = c.short;
const SHOP = c.name;
const PH = '날짜나 인원을 바꿔 말해도 돼요';
const SLOTS = ['오후 5:00', '오후 6:00', '오후 7:00', '오후 8:00', '오후 9:00'];
const DAYS = [['17일', '목'], ['18일', '금'], ['19일', '토'], ['20일', '일'], ['21일', '월']];
const LONG_REQ = '아이 의자 하나 부탁드려요. 한 명은 조금 늦게 도착할 수 있어서 자리를 먼저 잡아 두고 싶어요. 창가 쪽 조용한 자리면 좋겠어요. 수육 한 접시를 미리 준비해 주실 수 있을까요?';
/** 운영 BookingCards.tsx PRIVACY와 같은 항목. 제3자 제공에는 "제공받는 곳"을 맨 앞에 둡니다. */
const PRIVACY = [
  {title: '개인정보 제3자 제공', rows: [['제공받는 곳', SHOP], ['제공 항목', '예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항'], ['이용 목적', '예약 확인과 안내'], ['보관 기간', '예약 이용이 끝난 뒤 바로 파기']]},
  {title: '개인정보 수집·이용', rows: [['수집 항목', '예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항'], ['이용 목적', '예약 확인과 안내'], ['보관 기간', '예약 이용이 끝난 뒤 바로 파기']]},
];

const ask = <AgentSays>{`${S}에 토요일 저녁 7시, 3명으로 예약을 신청할게요. 가게가 확인하면 알려 드릴게요.`}</AgentSays>;

/* =================== B 추천: 한 카드 안에서 고치고, 동의하고, 상태까지 =================== */


/** 조건 점수 한 줄: "조건 7/9"(기본 글자색, 숫자 tabular). 모두 맞으면 "조건 9/9" 뒤에 초록 체크(채움).
 *  알아둘 점은 주황 느낌표 삼각 + "미리 알아둘 점 2개". 색만으로 나누지 않게 아이콘이 서로 달라요.
 *  대비는 회색 면(#F5F6F8) 위 초록(--pa-color-positive) 4.9:1, 주황(--color-text-warning) 4.9:1, 정한 것 14. 파랑은 선택에만 써서 피해요. */
function Score({allOk, small}: {allOk?: boolean; small?: boolean}) {
  const role = small ? 'caption' : 'body';
  const total = FINAL.ok + FINAL.check + FINAL.no;
  return (
    <Row gap="component" style={{flexWrap: 'wrap', rowGap: 4}}>
      <span style={{display: 'inline-flex', alignItems: 'center', gap: 4, fontVariantNumeric: 'tabular-nums'}}>
        <T role={role} weight="bold">{`조건 ${allOk ? total : FINAL.ok}/${total}`}</T>
        {allOk && <AppIcon name="checkCircle" size="sm" tone="positive" isFilled label="모두 충족" />}
      </span>
      {!allOk && (
        <span style={{display: 'inline-flex', alignItems: 'center', gap: 4}}>
          <AppIcon name="warning" size="sm" tone="caution" />
          <T role={role} weight="bold" tone="caution">{`미리 알아둘 점 ${FINAL.diffs.length}개`}</T>
        </span>
      )}
    </Row>
  );
}

function Place() {
  return (
    <Row gap="component">
      <Photo src={photo(c.id)} alt={`${SHOP} 사진`} size={64} radius="8px" />
      <Col gap="tight" style={{flex: 1}}>
        <T role="subtitle" weight="bold">{SHOP}</T>
        <T role="caption" tone="secondary">{c.category} · 교대역 {c.exit} 걸어서 {c.walk}분</T>
        <Score small />
      </Col>
    </Row>
  );
}

function Rows({press, request}: {press?: boolean; request?: string}) {
  return (
    <Col gap={press ? undefined : 'chips'}>
      <InfoRow icon="calendar" label="날짜" value={BOOKING.date} isPressable={press} />
      <InfoRow icon="clock" label="시간" value={BOOKING.time} isPressable={press} />
      <InfoRow icon="people" label="인원" value={`${BOOKING.people}명`} isPressable={press} />
      <InfoRow icon="restaurant" label="상품" value={BOOKING.product} isPressable={press} />
      {press && <InfoRow icon="edit" label="요청 사항" value={request ? <span>{request.length > 18 ? `${request.slice(0, 18)}…` : request}</span> : <span style={{color: 'var(--color-text-secondary)', fontWeight: 500}}>없음</span>} isPressable />}
    </Col>
  );
}

function Consent({isOn, isOpen}: {isOn?: boolean; isOpen?: boolean}) {
  return (
    <Col gap="chips">
      <Row gap="chips" style={{minHeight: 'var(--pa-touch-target)'}}>
        <span role="checkbox" aria-checked={Boolean(isOn)} aria-label={`예약 정보를 ${SHOP}에 전하는 데 동의`} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', flexShrink: 0}}>
          <Mark isOn={Boolean(isOn)} />
        </span>
        <Col gap="tight" style={{flex: 1}}>
          <T role="body" weight="bold" isMultiline>{`(필수) 예약 정보를 ${S}에 전해요`}</T>
          <T role="caption" tone="secondary">개인정보 수집·이용과 제3자 제공 동의</T>
        </Col>
        <button type="button" aria-expanded={Boolean(isOpen)} style={{minWidth: 'var(--pa-touch-target)', minHeight: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: 2, background: 'none', border: 0, padding: 0, color: 'var(--color-text-secondary)', cursor: 'pointer'}}>
          <T role="caption" weight="bold" tone="secondary">{isOpen ? '접기' : '보기'}</T>
          <AppIcon name="chevronDown" size="xs" style={{transform: isOpen ? 'rotate(180deg)' : undefined}} />
        </button>
      </Row>
      {isOpen && (
        <Col gap="component" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
          {PRIVACY.map((p) => (
            <Col key={p.title} gap="text">
              <T role="caption" weight="bold">{p.title}</T>
              {p.rows.map(([k, v]) => (
                <Row key={k} gap="chips" align="flex-start">
                  <T role="caption" tone="secondary" style={{width: 64, flexShrink: 0}}>{k}</T>
                  <T role="caption" weight={k === '제공받는 곳' ? 'bold' : 'normal'} style={{flex: 1}}>{v}</T>
                </Row>
              ))}
            </Col>
          ))}
          <T role="caption" tone="secondary" isMultiline as="p">동의하지 않으면 예약을 신청할 수 없어요.</T>
        </Col>
      )}
    </Col>
  );
}

function ConfirmB({agreed, open, request}: {agreed?: boolean; open?: boolean; request?: string}) {
  return (
    <MockCard>
      <Col gap="block">
        <Col gap="component">
          <T role="subtitle" weight="bold" as="h3">예약 신청 전에 확인해 주세요</T>
          <Place />
        </Col>
        <Col>
          <Rows press request={request} />
          <T role="caption" tone="secondary" style={{marginTop: SP.text}}>줄을 누르면 바꿀 수 있어요</T>
        </Col>
        <Row gap="chips" align="flex-start" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
          <AppIcon name="clock" size="sm" tone="secondary" style={{marginTop: 3}} />
          <T role="body" isMultiline as="p">가게가 확인한 뒤 확정돼요. 확정되면 바로 알려 드릴게요.</T>
        </Row>
        <Col gap="component">
          <Consent isOn={agreed} isOpen={open} />
          <Col gap="chips">
            <Btn label="예약 신청하기" isDisabled={!agreed} />
            <T role="caption" tone="secondary" style={{textAlign: 'center'}}>{agreed ? '누르기 전에는 가게에 아무것도 보내지 않아요' : '동의하면 신청할 수 있어요'}</T>
          </Col>
        </Col>
      </Col>
    </MockCard>
  );
}

/** 신청 → 가게 확인 → 확정 세 칸. */
function Steps({at}: {at: 1 | 2 | 3}) {
  const names = ['신청함', '가게 확인 중', '확정'];
  return (
    <div role="img" aria-label={`예약 단계 ${names[at - 1]}`} style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: SP.tight}}>
      {names.map((n, i) => (
        <Col key={n} gap="text">
          <span style={{height: 4, borderRadius: 2, backgroundColor: i < at ? 'var(--color-accent)' : 'var(--color-border)'}} />
          <T role="micro" weight={i === at - 1 ? 'bold' : 'normal'} tone={i === at - 1 ? 'primary' : 'secondary'}>{n}</T>
        </Col>
      ))}
    </div>
  );
}

function Leave() {
  return (
    <Col gap="chips" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
      <Row gap="text"><AppIcon name="bell" size="sm" tone="accent" /><T role="label" weight="bold">{BOOKING.leaveAt}에 출발해 보세요</T></Row>
      <Row gap="text"><AppIcon name="subway" size="sm" tone="secondary" /><T role="body" tone="secondary">{BOOKING.ride}, 10분 여유를 뒀어요</T></Row>
    </Col>
  );
}

function StatusB({at}: {at: 2 | 3}) {
  const done = at === 3;
  return (
    <MockCard>
      <Col gap="block">
        <Col gap="component">
          <Steps at={at} />
          <Col gap="tight">
            <T role="subtitle" weight="bold" as="h3">{done ? '예약이 확정됐어요' : '가게가 확인하고 있어요'}</T>
            <T role="body" tone="secondary" isMultiline as="p">{done ? '민지·서연 님에게도 알렸어요' : '확정되면 바로 알려 드릴게요. 그 전에는 신청만 된 상태예요.'}</T>
          </Col>
        </Col>
        <Col gap="component"><Place /><Rows /></Col>
        {done && <Leave />}
        <Btn label="예약 내역 보기" kind={done ? 'primary' : 'secondary'} />
        {!done && <TextBtn label="신청 취소하기" tone="secondary" />}
      </Col>
    </MockCard>
  );
}

/** 실패 안내: 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법. */
function FailB() {
  return (
    <MockCard>
      <Col gap="block">
        <Col gap="tight">
          <Row gap="text"><AppIcon name="error" size="md" tone="critical" /><T role="subtitle" weight="bold" as="h3">오후 7:00 자리가 마감됐어요</T></Row>
          <T role="body" tone="secondary" isMultiline as="p">예약은 신청되지 않았고, 다른 것도 바뀌지 않았어요. 다른 시간을 고르면 다시 신청할게요.</T>
        </Col>
        <Col gap="chips">
          <T role="caption" weight="bold" tone="secondary">12월 19일(토) 남은 시간</T>
          <Row gap="chips" style={{flexWrap: 'wrap'}}>{['오후 6:00', '오후 8:00', '오후 9:00'].map((t) => <Chip key={t} label={t} isSelected={t === '오후 6:00'} />)}</Row>
        </Col>
        <Btn label="오후 6:00으로 다시 신청하기" />
      </Col>
    </MockCard>
  );
}

function Stepper({n, max}: {n: number; max?: boolean}) {
  const btn = (icon: 'minus' | 'plus', label: string, off?: boolean) => (
    <button type="button" aria-label={label} disabled={off} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', borderRadius: 44, border: '1px solid var(--color-border)', background: 'var(--color-background-surface, #fff)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: off ? 'var(--color-icon-disabled, #C5C8CE)' : 'var(--color-icon-primary)', cursor: off ? 'default' : 'pointer'}}>
      <AppIcon name={icon} size="sm" />
    </button>
  );
  return (
    <Row gap="component">
      {btn('minus', '한 명 빼기', n <= 2)}
      <T role="subtitle" weight="bold" style={{minWidth: 40, textAlign: 'center', fontVariantNumeric: 'tabular-nums'}}>{n}명</T>
      {btn('plus', '한 명 더하기', max)}
    </Row>
  );
}

/** 바꾸기 시트(불투명). 날짜 칩 → 시간 칸 → 인원 → 요청 사항. */
function PickerSheet({people = 3, request}: {people?: number; request?: string}) {
  const max = people >= 6;
  return (
    <SheetFrame title="예약 바꾸기" height="86%" footer={<Btn label="이대로 바꾸기" size="lg" />}>
      <Col gap="block">
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">날짜</T>
          <Row gap="chips" style={{flexWrap: 'wrap'}}>{DAYS.map(([d, w]) => <Chip key={d} label={`${d}(${w})`} isSelected={d === '19일'} />)}</Row>
        </Col>
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">시간</T>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: SP.chips}}>
            {SLOTS.map((t) => <Chip key={t} label={t} isSelected={t === BOOKING.time} />)}
          </div>
        </Col>
        <Row style={{justifyContent: 'space-between'}}>
          <Col gap="tight">
            <T role="label" weight="bold" as="h3">인원</T>
            <T role="caption" tone={max ? 'accent' : 'secondary'}>{max ? '6명까지 예약할 수 있어요' : '2~6명'}</T>
          </Col>
          <Stepper n={people} max={max} />
        </Row>
        <Col gap="chips">
          <Row style={{justifyContent: 'space-between'}}><T role="label" weight="bold" as="h3">요청 사항</T><T role="caption" tone={request && request.length >= 100 ? 'accent' : 'secondary'} style={{fontVariantNumeric: 'tabular-nums'}}>{Math.min(request?.length ?? 0, 100)}/100</T></Row>
          <div style={{minHeight: 'var(--pa-touch-target)', padding: SP.component, borderRadius: 12, border: '1px solid var(--color-border)'}}>
            <T role="body" tone={request ? 'primary' : 'secondary'} isMultiline as="p">{request ? request.slice(0, 100) : '가게에 전할 말을 적어 주세요'}</T>
          </div>
        </Col>
      </Col>
    </SheetFrame>
  );
}

/** 완료 화면(확정). 축하 그림 대신 초록 체크 원(정한 것 14 '모두 맞음' 색, 정한 것 15 '축하 그림 없음'). */
function Reserved() {
  return (
    <Screen top="var(--pa-space-section)" footer={<Btn label="채팅으로 돌아가기" size="lg" />}>
      <Col gap="block">
        <Col gap="component">
          <span aria-hidden style={{width: 56, height: 56, borderRadius: 56, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--pa-color-person-green-bg)'}}><AppIcon name="checkCircle" size="lg" tone="positive" /></span>
          <Col gap="tight">
            <T role="title" weight="bold" as="h1">{`토요일 저녁 7시,\n${S}에서 만나요`}</T>
            <T role="body" tone="secondary">예약이 확정됐어요. 민지·서연 님에게도 알렸어요.</T>
          </Col>
        </Col>
        <MockCard>
          <Col gap="component">
            <Row gap="text"><AppIcon name="bell" size="sm" tone="accent" /><T role="label" weight="bold" as="h2">출발 알림</T></Row>
            <T role="title" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{BOOKING.leaveAt}</T>
            <Col gap="text">
              <Row gap="text"><AppIcon name="subway" size="sm" tone="secondary" /><T role="body" tone="secondary">{BOOKING.ride}</T></Row>
              <Row gap="text"><AppIcon name="walk" size="sm" tone="secondary" /><T role="body" tone="secondary">교대역 {c.exit}에서 걸어서 {c.walk}분</T></Row>
            </Col>
            <Hairline />
            <div role="switch" aria-checked="true" aria-label="출발 30분 전에 알려 주기" style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: SP.chips, minHeight: 'var(--pa-touch-target)'}}>
              <T role="body" weight="medium">출발 30분 전에 알려 주기</T>
              <span aria-hidden style={{width: 51, height: 31, borderRadius: 31, backgroundColor: 'var(--color-accent)', position: 'relative', flexShrink: 0}}><span style={{position: 'absolute', right: 2, top: 2, width: 27, height: 27, borderRadius: 27, backgroundColor: '#fff'}} /></span>
            </div>
          </Col>
        </MockCard>
        <Col gap="component">
          <Place />
          <Rows />
        </Col>
      </Col>
    </Screen>
  );
}

/* =================== A 다듬기: 지금 틀(요약 상자 → 안내 → 동의 글 → 두 버튼, 상태 카드는 쌓임) =================== */

function ConfirmA() {
  return (
    <MockCard>
      <Col gap="component">
        <Col gap="chips" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
          <Place />
          <Hairline />
          <Rows />
        </Col>
        <Col gap="tight">
          <T role="label" weight="bold" as="h3">예약 전에 확인해 주세요</T>
          <T role="body" tone="secondary" isMultiline as="p">가게가 확인한 뒤 확정돼요. 확정되면 바로 알려 드릴게요.</T>
        </Col>
        <T role="body" isMultiline as="p">
          예약에 필요한 정보를 <b style={{textDecoration: 'underline dotted'}}>{SHOP}</b>에 전해요.{' '}
          <span style={{textDecoration: 'underline dotted'}}>개인정보 수집·이용</span>과 <span style={{textDecoration: 'underline dotted'}}>제3자 제공</span>에 동의하면 신청할게요.
        </T>
        <Row gap="chips">
          <div style={{flex: 1}}><Btn label="예약 바꾸기" kind="outline" /></div>
          <div style={{flex: 1.4}}><Btn label="동의하고 신청하기" /></div>
        </Row>
      </Col>
    </MockCard>
  );
}

/* =================== C 대화 속 입력 폼 → 보내면 정보 줄로 접힘 =================== */

function Label({children}: {children: ReactNode}) {
  return <T role="caption" weight="bold" tone="secondary">{children}</T>;
}
/** 대화 안 폼 한 장: 묻는 말 + 칩 답 + 요청 칸 + 동의 + 보내기. 고칠 게 없으면 칩만 누르고 보내요. */
function FormC({agreed}: {agreed?: boolean}) {
  return (
    <MockCard>
      <Col gap="block">
        <T role="article" as="p">{`${S} 예약을 신청할게요. 맞는지 골라 주세요.`}</T>
        <Col gap="chips"><Label>12월 19일(토) 시간</Label><Row gap="chips" style={{flexWrap: 'wrap'}}>{SLOTS.slice(1, 4).map((t) => <Chip key={t} label={t} isSelected={t === BOOKING.time} />)}</Row></Col>
        <Col gap="chips"><Label>인원</Label><Row gap="chips" style={{flexWrap: 'wrap'}}>{['3명이 맞아요', '더 와요'].map((t, i) => <Chip key={t} label={t} isSelected={i === 0} />)}</Row></Col>
        <Col gap="chips"><Label>요청 사항(안 적어도 돼요)</Label><div style={{minHeight: 'var(--pa-touch-target)', display: 'flex', alignItems: 'center', paddingInline: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}><T role="body" tone="secondary">가게에 전할 말</T></div></Col>
        <Consent isOn={agreed} />
        <Btn label="신청 보내기" isDisabled={!agreed} />
      </Col>
    </MockCard>
  );
}
/** 보낸 뒤: 폼이 회색 정보 줄로 접혀 기록으로 남아요. */
function SentC() {
  return (
    <Col gap="chips" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
      <InfoRow label="시간" value={`${BOOKING.date} ${BOOKING.time}`} />
      <InfoRow label="인원" value="3명" />
      <InfoRow label="동의" value={`${S}에 예약 정보 제공`} />
    </Col>
  );
}
function C({isSent, agreed}: {isSent?: boolean; agreed?: boolean}) {
  return (
    <Chat placeholder={PH}>
      {isSent ? (
        <>
          <SentC />
          <Turn><AgentSays>신청했어요. 가게가 확인하면 알려 드릴게요.</AgentSays><Steps at={2} /></Turn>
        </>
      ) : <FormC agreed={agreed} />}
    </Chat>
  );
}

export const group: Group = {
  id: 'g10',
  title: '예약 확인·바꾸기·상태·완료',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '바꿀 수 있는 값은 줄로 위에, 꼭 알아야 할 "가게가 확인한 뒤 확정"은 회색 상자 한 줄로, 동의는 누구에게 무엇을 주는지(제공받는 곳 = 가게 이름)를 펼치기 전에도 보여요. 신청 뒤에는 같은 자리에서 신청함 → 가게 확인 중 → 확정 세 칸이 바뀌고, 실패하면 무엇이 안 됐는지와 바뀐 것 없음을 먼저 말해요.',
  caution: '동의 한 줄 체크 모양은 법무 확인 전까지 시안에서만 써요. 실제 자료는 세 후보 모두 가게 확인 후 확정(approval)이라 "사장님 승인 후" 안내는 맞아요. 다만 운영 코드는 대화 첫 조건 전(regionFirst)이면 승인 안내를 한 뒤 바로 확정해 버려요(src/shared/reducer.ts agreeBooking). 시안은 승인 흐름(신청 → 가게 확인 → 확정)으로 그렸어요.',
  now: ['g10-booking', 'g10-booking-status', 'g10-reserved'],
  nowNote: '지금 사진은 다른 날 흐름이라 다선칼국수예요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 회색 요약 상자 → "예약 전에 확인해 주세요" → 점선 밑줄 동의 글(가게 이름을 글 안에) → 예약 바꾸기·동의하고 신청하기 두 버튼',
      refs: 'R29 R30',
      risk: '동의가 글 속 밑줄이라 무엇에 동의하는지 한눈에 안 보이고, 상태 카드가 아래로 쌓여요',
      render: () => <Chat placeholder={PH}><Turn>{ask}<ConfirmA /></Turn></Chat>,
    },
    {
      key: 'B',
      idea: '고칠 수 있는 줄(눌러서 시트) → 확정 방식 한 줄 → 동의 한 줄(제공받는 곳이 보임, 펼치기) → 버튼 하나. 신청 뒤엔 같은 카드에서 3단계',
      refs: 'R29 R30 R31 R32 R33 R34, 네이버 버드 "중요한 일은 승인받고"·실패 안내 순서(참고만)',
      risk: '동의 모양이 바뀌어 법무 확인이 먼저 필요해요',
      render: () => <Chat placeholder={PH}><Turn>{ask}<ConfirmB /></Turn></Chat>,
      states: [
        {label: '동의한 뒤(버튼 켜짐)', render: () => <Chat placeholder={PH}><Turn>{ask}<ConfirmB agreed /></Turn></Chat>},
        {label: '동의 내용 펼침(제공받는 곳)', render: () => <Chat placeholder={PH}><ConfirmB open /></Chat>},
        {label: '바꾸기 시트', render: () => <Chat placeholder={PH} overlay={<PickerSheet />}><ConfirmB /></Chat>},
        {label: '인원 최대 · 요청 100자', render: () => <Chat placeholder={PH} overlay={<PickerSheet people={6} request={LONG_REQ} />}><ConfirmB /></Chat>},
        {label: '요청 사항 적은 뒤', render: () => <Chat placeholder={PH}><ConfirmB agreed request={LONG_REQ} /></Chat>},
        {label: '신청함(가게 확인 중)', render: () => <Chat><Turn><AgentSays>예약을 신청했어요. 가게가 확인하면 알려 드릴게요.</AgentSays><StatusB at={2} /></Turn></Chat>},
        {label: '확정(같은 자리에서 바뀜)', render: () => <Chat><Turn><AgentSays>{`${S} 예약이 확정됐어요. 민지·서연 님에게도 알렸어요.`}</AgentSays><StatusB at={3} /></Turn></Chat>},
        {label: '자리 마감(실패 안내)', render: () => <Chat placeholder={PH}><Turn><AgentSays>{`${S}${josa(S, '이', '가')} 그 시간 예약을 받지 못했어요.`}</AgentSays><FailB /></Turn></Chat>},
        {label: '완료 화면(출발 알림 가운데)', render: () => <Reserved />},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: SP.gutter}}><ConfirmB agreed /></div></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '확인 카드 대신 대화 속 폼 한 장: 묻는 말 + 칩 답(시간·인원) + 요청 칸 + 동의 + 보내기. 보내면 폼이 회색 정보 줄로 접혀 기록으로 남고 아래에 단계 막대',
      refs: 'R24 R32 W02, 네이버 버드 대화 속 폼(참고만)',
      risk: '이미 정한 값(토요일·3명)도 다시 고르게 해 한 번 더 누르게 돼요. 보낸 뒤 고치려면 새 폼이 필요해요',
      render: () => <C />,
      states: [
        {label: '동의한 뒤(버튼 켜짐)', render: () => <C agreed />},
        {label: '보낸 뒤(정보 줄로 접힘)', render: () => <C isSent />},
      ],
    },
  ],
  details: [
    '요약 회색 상자(이름·날짜·인원·상품·56 사진) → 최종 카드와 같은 머리: 사진 64(모서리 12) + 정식 이름 18/24 굵게 + "국물·탕·찌개 · 교대역 6번 출구 걸어서 2분" 13/18, 아래 InfoRow 5개(calendar·clock·people·restaurant·edit 16, chevronRightSmall 16, 줄 높이 44). 상품 아이콘은 저장과 헷갈리는 bookmark 대신 restaurant. 이름 아래 최종 카드와 같은 점수 줄(13/18) "조건 7/9" + 주황 "미리 알아둘 점 2개"',
    '"예약 변경" 버튼 → 줄마다 눌러서 바꾸기 + "줄을 누르면 바꿀 수 있어요" 13/18',
    '"이 장소는 사장님 확인 후 예약이 확정돼요. 확정되면 네이버앱 알림으로 안내 드릴게요."(펼쳐보기 안) → 회색 상자 한 줄(clock 16) "가게가 확인한 뒤 확정돼요. 확정되면 바로 알려 드릴게요."(14/22)',
    '동의 글 "예약에 필요한 정보가 업체에 전달됩니다…"(습니다체) → 체크 한 줄 "(필수) 예약 정보를 유성옥에 전해요" 14/22 굵게 + "개인정보 수집·이용과 제3자 제공 동의" 13/18 + "보기"(chevronDown 12, 누르는 영역 44)',
    '펼친 내용: 제3자 제공을 위로, 첫 줄 "제공받는 곳: 유성옥 돼지국밥 서초본점"(굵게), 라벨 64 + 값 13/18, 끝에 "동의하지 않으면 예약을 신청할 수 없어요"',
    '"네, 동의합니다" → 동의 체크 + "예약 신청하기"(동의 전 꺼짐, 아래 "동의하면 신청할 수 있어요"), 동의 뒤 "누르기 전에는 가게에 아무것도 보내지 않아요"',
    '상태 카드 2장(확정 대기 → 예약 확정) → 같은 카드에서 3칸 막대 4(신청함·가게 확인 중·확정, 지금 칸 글 굵게 12/16)',
    '"사장님이 확인하고 있어요" → "가게가 확인하고 있어요" + "확정되면 바로 알려 드릴게요. 그 전에는 신청만 된 상태예요."',
    '확정 뒤 출발 알림을 카드 안 회색 상자로(bell 16 파랑) "오후 6:26에 출발해 보세요" + "잠실역에서 2호선 약 22분, 10분 여유를 뒀어요"',
    '새 실패 상태: error 20 빨강 + "오후 7:00 자리가 마감됐어요" → "예약은 신청되지 않았고, 다른 것도 바뀌지 않았어요. 다른 시간을 고르면 다시 신청할게요." → 남은 시간 칩 + "오후 6:00으로 다시 신청하기"',
    '바꾸기 시트(불투명, 86%): 날짜 칩 "19일(토)" 5개 → 시간 칩 3열(오후 5:00~9:00, 실제 칸) → 인원 44 원 버튼(2명·6명에서 꺼짐) → 요청 사항 칸 + 0/100',
    '인원 안내 "2~6명까지 선택 가능" → "2~6명", 최대면 파랑 "6명까지 예약할 수 있어요"',
    '완료 화면: 초록 체크 64 + "예약이 확정됐어요" → 초록 체크 원 56(통합: 🎉는 정한 것 15 "축하 그림 없음"에 맞춰 뺌) + "토요일 저녁 7시,\\n유성옥에서 만나요" 20/27 + 출발 시각 20/27 굵게(26은 소개·설문 끝 제목에만) + 출발 30분 전 알림 스위치 줄(누르는 영역 44)',
    '시간 표기: 말 속 "토요일 저녁 7시", 줄·칩·버튼 값 "오후 7:00", 날짜 "12월 19일(토)"',
  ],
  remaining: [
    '운영 코드: regionFirst일 때 승인 안내 뒤 바로 확정돼요(reducer.ts agreeBooking). 안내와 실제가 어긋나 운영에서 먼저 고칠 일이에요',
    '_fixtures BOOKING 주석의 "즉시 확정 장소"는 사실과 달라요(세 후보 모두 approval). 통합 담당에게 알렸어요',
    '320 너비 글자 크게(200%)에서 "예약 신청하기" 버튼 글이 잘려요(g9-B-6, g10-B-10, g11-A-5 같은 문제). 큰 글자에서 버튼을 두 줄 허용할지 공통 Btn에서 정해야 해요',
    '동의 체크는 처음에 늘 꺼진 채로 보여요(대표 그림도 동의 전). 미리 켜 두지 않아요',
    '동의 한 줄 체크는 법무 확인 전까지 시안만이에요. 수집·이용과 제3자 제공을 한 체크로 묶어도 되는지 확인이 필요해요',
    '"신청 취소하기"는 운영에 아직 없는 기능이에요. 넣을지 팀이 정해야 해요',
    '자리 마감·가게 거절은 운영 흐름에 없어요(지금은 3초 뒤 늘 확정). 실패 안내는 시안만 있어요',
    '완료 화면의 출발 30분 전 알림 스위치는 운영에 없어요',
  ],
};
