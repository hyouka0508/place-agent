/**
 * G10 예약 확인·바꾸기·상태·완료 화면. 명세 §4 G10. 추천 B.
 * 동의 한 줄 체크(펼침) 모양은 법무 확인 전까지 시안에서만 씁니다(명세 §7-1). 펼친 글은 지금 BookingCards.tsx의 문장 그대로입니다.
 * 유성옥은 즉시 확정 장소라 상태 줄은 '신청 · 확정' 2단계입니다.
 */
import {AppIcon} from '../../index';
import {BOOKING, FINAL, photo} from '../_fixtures/data';
import {josa} from '../_shared/candidate';
import {AgentSays, Btn, ChatFrame, Chip, Col, Face, GlassHeader, Hairline, InfoRow, Mark, MockCard, Photo, Row, SheetFrame, StatusBand, T, TextBtn} from '../_shared/parts';
import type {Group} from '../types';

const c = FINAL;
const PH = '날짜나 인원을 바꿔 말해도 돼요';
const PRIVACY = [
  {title: '개인정보 수집 및 이용 안내', rows: ['수집 항목: 예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항', '이용 목적: 예약 확인과 안내', '보관 기간: 예약 이용이 끝난 뒤 바로 파기']},
  {title: '개인정보 제3자 제공 동의', rows: ['제공 항목: 예약자 이름, 휴대전화 번호, 예약 날짜·시간·인원, 요청 사항', '이용 목적: 예약 확인과 안내', '보관 기간: 예약 이용이 끝난 뒤 바로 파기']},
];
const say = <AgentSays>{c.short}{josa(c.short, '을', '를')} {BOOKING.date} {BOOKING.time} {BOOKING.people}명으로 예약을 신청할게요. 신청하면 바로 확정돼요.</AgentSays>;

const Summary = ({press}: {press?: boolean}) => (
  <Col gap="component">
    <InfoRow icon="calendar" label="날짜" value={BOOKING.date} isPressable={press} />
    <InfoRow icon="clock" label="시간" value={BOOKING.time} isPressable={press} />
    <InfoRow icon="people" label="인원" value={`${BOOKING.people}명`} isPressable={press} />
  </Col>
);

/* ---------- A 다듬기 ---------- */
function ConfirmA() {
  return (
    <MockCard>
      <Col gap="component">
        <T role="subtitle" weight="bold" as="h3">예약 전에 확인해 주세요</T>
        <Summary />
        <InfoRow icon="bookmark" label="예약 상품" value={BOOKING.product} />
        <Hairline />
        {PRIVACY.map((p) => (
          <Col key={p.title} gap="tight">
            <T role="label" weight="bold">{p.title}</T>
            {p.rows.map((r) => <T key={r} role="caption" tone="secondary">{r}</T>)}
          </Col>
        ))}
        <Col gap="chips" style={{marginTop: 8}}>
          <Btn label="동의하고 예약 신청하기" />
          <Btn label="날짜·시간 바꾸기" kind="secondary" />
        </Col>
      </Col>
    </MockCard>
  );
}

/* ---------- B 구조 재편(추천) ---------- */
function ConfirmB({agreed, open}: {agreed?: boolean; open?: boolean}) {
  return (
    <MockCard>
      <Col gap="component">
        <T role="subtitle" weight="bold" as="h3">{c.short} 예약 신청</T>
        <Summary press />
        <InfoRow icon="bookmark" label="예약 상품" value={BOOKING.product} isPressable />
        <InfoRow icon="edit" label="요청 사항" value={<span style={{color: 'var(--color-text-secondary)', fontWeight: 500}}>가게에 전할 말을 적어 주세요</span>} />
        <Row gap="chips" style={{marginTop: 8}}>
          <AppIcon name="info" size="sm" tone="secondary" />
          <T role="body">신청하면 바로 확정돼요.</T>
        </Row>
        <Hairline />
        <Row gap="chips" style={{minHeight: 44}}>
          <span role="checkbox" aria-checked={Boolean(agreed)} aria-label="개인정보 수집·이용과 제3자 제공에 동의해요" style={{display: 'contents'}}><Mark isOn={Boolean(agreed)} /></span>
          <T role="body" weight="medium" style={{flex: 1}}>개인정보 수집·이용과 제3자 제공에 동의해요</T>
          <div style={{width: 48}}><TextBtn label={open ? '접기' : '자세히'} tone="secondary" /></div>
        </Row>
        {open && (
          <Col gap="component" style={{padding: 12, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
            {PRIVACY.map((p) => (
              <Col key={p.title} gap="tight">
                <T role="caption" weight="bold">{p.title}</T>
                {p.rows.map((r) => <T key={r} role="caption" tone="secondary">{r}</T>)}
              </Col>
            ))}
          </Col>
        )}
        {!agreed && <T role="caption" tone="secondary" style={{textAlign: 'center'}}>개인정보 동의가 필요해요</T>}
        <Btn label="예약 신청하기" isDisabled={!agreed} />
      </Col>
    </MockCard>
  );
}

function Steps({done}: {done: boolean}) {
  const steps = ['신청', '확정'];
  return (
    <Row gap="chips" style={{alignItems: 'center'}} aria-label={done ? '예약 확정' : '예약 신청'}>
      {steps.map((s, i) => {
        const on = done || i === 0;
        return (
          <Row key={s} gap="chips" style={{flex: i < steps.length - 1 ? 1 : undefined}}>
            <Col gap="tight" style={{alignItems: 'center'}}>
              <span style={{width: on && i === (done ? 1 : 0) ? 10 : 8, height: on && i === (done ? 1 : 0) ? 10 : 8, borderRadius: 10, backgroundColor: on ? 'var(--color-accent)' : 'var(--color-border)'}} />
              <T role="micro" weight="bold" tone={on ? 'primary' : 'secondary'}>{s}</T>
            </Col>
            {i < steps.length - 1 && <span style={{flex: 1, height: 2, marginBottom: 16, backgroundColor: done ? 'var(--color-accent)' : 'var(--color-border)'}} />}
          </Row>
        );
      })}
    </Row>
  );
}

function StatusB({done}: {done: boolean}) {
  return (
    <MockCard>
      <Col gap="block">
        <Steps done={done} />
        <StatusBand hasRule={false} icon={done ? 'calendarDone' : 'clock'} result={done ? `${c.short} 예약이 확정됐어요` : '예약을 신청했어요'} guide={done ? '민지·서연 님에게도 알렸어요' : '확정되면 바로 알려 드릴게요'} />
        <Summary />
        <Btn label="예약 내역 보기" kind={done ? 'primary' : 'secondary'} />
      </Col>
    </MockCard>
  );
}

function PickerSheet() {
  return (
    <SheetFrame title="날짜와 시간 바꾸기" height="70%" isGlass footer={<Btn label="이 시간으로 바꾸기" size="lg" />}>
      <T role="label" weight="bold">날짜</T>
      <Row gap="chips" style={{overflow: 'hidden'}}>{['18일 금', '19일 토', '20일 일', '21일 월'].map((d) => <Chip key={d} label={d} isSelected={d === '19일 토'} />)}</Row>
      <T role="label" weight="bold">시간</T>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8}}>
        {['오후 5:30', '오후 6:00', '오후 6:30', '오후 7:00', '오후 7:30', '오후 8:00'].map((t) => <Chip key={t} label={t.replace('오후 ', '')} isSelected={t === BOOKING.time} />)}
      </div>
      <Row gap="chips" style={{justifyContent: 'space-between', marginTop: 8}}>
        <Col gap="tight"><T role="label" weight="bold">인원</T><T role="caption" tone="secondary">2~6명까지 예약할 수 있어요</T></Col>
        <Row gap="component">
          <span aria-label="한 명 빼기" style={{width: 44, height: 44, borderRadius: 44, border: '1px solid var(--color-border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}><AppIcon name="minus" size="sm" /></span>
          <T role="title" weight="bold">{BOOKING.people}명</T>
          <span aria-label="한 명 더하기" style={{width: 44, height: 44, borderRadius: 44, border: '1px solid var(--color-border)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}><AppIcon name="plus" size="sm" /></span>
        </Row>
      </Row>
    </SheetFrame>
  );
}

/** 완료 화면: 출발 알림이 가운데. */
function Reserved() {
  return (
    <div style={{position: 'relative', height: '100%', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <GlassHeader />
      <div style={{position: 'absolute', inset: 0, padding: '80px 16px 120px', display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-block)'}}>
        <Col gap="component">
          <Face emoji="🎉" size={48} />
          <T role="title" weight="bold" as="h1">{`토요일 저녁 7시,\n${c.short}에서 만나요`}</T>
        </Col>
        <MockCard>
          <Col gap="component">
            <Row gap="text"><AppIcon name="clock" size="sm" tone="accent" /><T role="subtitle" weight="bold" as="h2">출발 알림</T></Row>
            <T role="display" weight="bold">{BOOKING.leaveAt}</T>
            <Row gap="text"><AppIcon name="subway" size="sm" tone="secondary" /><T role="body" tone="secondary">{BOOKING.ride}</T></Row>
            <Row gap="text"><AppIcon name="walk" size="sm" tone="secondary" /><T role="body" tone="secondary">{c.exit}에서 걸어서 {c.walk}분</T></Row>
            <Hairline />
            <Row gap="chips" style={{justifyContent: 'space-between', minHeight: 44}}>
              <T role="body" weight="medium">출발 30분 전에 알려 주기</T>
              <span role="switch" aria-checked="true" aria-label="출발 30분 전에 알려 주기" style={{width: 51, height: 31, borderRadius: 31, backgroundColor: 'var(--color-accent)', position: 'relative'}}><span style={{position: 'absolute', right: 2, top: 2, width: 27, height: 27, borderRadius: 27, backgroundColor: '#fff'}} /></span>
            </Row>
          </Col>
        </MockCard>
        <Col gap="component">
          <Row gap="component">
            <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={48} radius="10px" />
            <Col gap="tight"><T role="label" weight="bold">{c.name}</T><T role="caption" tone="secondary">{BOOKING.date} {BOOKING.time} · {BOOKING.people}명</T></Col>
          </Row>
          <Row gap="block"><TextBtn label="일정에 추가하기" icon="calendar" center={false} /><TextBtn label="친구에게 공유하기" icon="share" center={false} /></Row>
        </Col>
      </div>
      <div style={{position: 'absolute', insetInline: 16, bottom: 32}}><Btn label="설문 이어서 하기" size="lg" /></div>
    </div>
  );
}

/* ---------- C 대담: 결제 화면 같은 전체 화면 + 티켓 ---------- */
function FullC() {
  return (
    <div style={{position: 'relative', height: '100%', backgroundColor: 'var(--color-background-body, #fff)'}}>
      <Photo src={photo(c.id)} alt={`${c.name} 사진`} ratio="4 / 3" radius="0" />
      <GlassHeader />
      <div style={{padding: 16, display: 'flex', flexDirection: 'column', gap: 'var(--pa-space-block)'}}>
        <Col gap="tight"><T role="title" weight="bold" as="h1">{c.name}</T><T role="body" tone="secondary">교대역 {c.exit} {c.walk}분 · 즉시 확정</T></Col>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', textAlign: 'center', padding: '12px 0', borderBlock: '1px dashed var(--color-border)'}}>
          {[['날짜', '19일 토'], ['시간', '오후 7:00'], ['인원', '3명']].map(([l, v]) => <Col key={l} gap="tight" style={{alignItems: 'center'}}><T role="caption" tone="secondary">{l}</T><T role="label" weight="bold">{v}</T></Col>)}
        </div>
        <Row gap="chips"><Mark isOn={false} /><T role="body">개인정보 수집·이용과 제3자 제공에 동의해요</T></Row>
      </div>
      <div style={{position: 'absolute', insetInline: 16, bottom: 32}}><Btn label="예약 신청하기" size="lg" /></div>
    </div>
  );
}

export const group: Group = {
  id: 'g10',
  title: '예약 확인·바꾸기·상태·완료',
  pick: 'B',
  why: '날짜·시간이 먼저 보이고, 동의는 한 줄로 낮추되 내용은 그대로 펼쳐 볼 수 있어요. 상태는 같은 자리에서 바뀌어 대화가 짧아지고, 완료 화면은 출발 알림이 가운데예요.',
  caution: '동의 한 줄 체크 모양은 법무 확인 전까지 시안에서만 써요. 지금 운영 문구 "사장님 승인 후 네이버앱 알림으로"는 즉시 확정 장소와 맞지 않아 시안과 별개로 먼저 고칠 일이에요(명세 §7-2).',
  now: ['g10-booking', 'g10-booking-status', 'g10-reserved'],
  variants: [
    {key: 'A', idea: '라벨·값 줄 + 개인정보 글을 작게 낮추고 버튼 글을 "동의하고 예약 신청하기"로', refs: 'R29 R30', risk: '거의 없음. 카드 절반이 여전히 개인정보 글이에요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ConfirmA /></ChatFrame>},
    {
      key: 'B',
      idea: '라벨·값 줄(눌러서 바꾸기) → 확정 방식 한 줄 → 동의 한 줄(펼침) → 버튼 하나, 상태는 같은 자리에서 신청→확정',
      refs: 'R29 R30 R31 R32 R33 R34',
      risk: '동의 모양이 바뀌어 법무 확인이 먼저 필요해요',
      render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{say}<ConfirmB agreed /></ChatFrame>,
      states: [
        {label: '동의 전(버튼 꺼짐)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}>{say}<ConfirmB /></ChatFrame>},
        {label: '동의 내용 펼침', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ConfirmB open /></ChatFrame>},
        {label: '날짜·시간 바꾸기 시트', render: () => <ChatFrame title="토요일 모임" overlay={<PickerSheet />}><ConfirmB /></ChatFrame>},
        {label: '확정(같은 자리에서 바뀜)', render: () => <ChatFrame title="토요일 모임" placeholder="궁금한 걸 물어봐도 돼요"><AgentSays>{c.short} 예약이 확정됐어요. 민지·서연 님에게도 알렸어요.</AgentSays><StatusB done /></ChatFrame>},
        {label: '완료 화면(출발 알림 가운데)', render: () => <Reserved />},
      ],
    },
    {key: 'C', idea: '예약 확인을 결제 화면 같은 전체 화면으로, 완료는 티켓 모양', refs: 'R20 R29 R32', risk: '화면 전환이 늘고 동의 구성이 바뀌어 법무 확인 필수', render: () => <FullC />},
  ],
};


