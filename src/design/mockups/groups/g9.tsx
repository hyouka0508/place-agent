/**
 * G9 최종 카드(FinalCard). 명세 §4 G9, 추천 B.
 * 값은 개발 서버 흐름의 결과(유성옥 돼지국밥 서초본점, 3명 중 2명, 가장 먼 분 서연 님 44분, 조건 9개 중 맞아요 7·확인 필요 1·안 맞아요 1)입니다.
 * 예약은 실제 자료(places.ts booking.confirmType)대로 가게가 확인한 뒤 확정되는 곳이에요.
 */
import type {ReactNode} from 'react';
import {AppIcon, LiquidGlass} from '../../index';
import {BOOKING, FINAL, HUBS, photo} from '../_fixtures/data';
import {AgentSays, Btn, Col, Hairline, InfoRow, MockCard, Photo, Row, SP, SheetFrame, T, TextBtn} from '../_shared/parts';
import {josa} from '../_shared/candidate';
import type {Group} from '../types';
import {Chat, IconLine, LargeText, Turn} from './_polish';

const HUB = HUBS[0];
const FAR = HUB.legs[0];
const S = FINAL.short;
const META = `${FINAL.category} · ${HUB.station} ${FINAL.exit} 걸어서 ${FINAL.walk}분`;
const WHEN = `${BOOKING.date} ${BOOKING.time} · ${BOOKING.people}명`;
const PHONE = '0507-1373-8325';
const SAID = `${S}${josa(S, '으로', '로')} 정했어요. 민지·서연 님에게도 알렸어요.`;
const PH = '날짜나 인원을 바꿔 말해도 돼요';

type Opts = {noBooking?: boolean; allOk?: boolean; noPhoto?: boolean; isGuest?: boolean};

/* =================== B 추천: 정한 곳 → 다음 할 일 3줄 → 버튼, 근거는 한 줄로 접기 =================== */

function NextLine({n, title, sub, isNow}: {n: number; title: string; sub?: string; isNow?: boolean}) {
  return (
    <Row gap="component" align="flex-start">
      <span aria-hidden style={{width: 20, height: 20, borderRadius: 20, marginTop: 1, flexShrink: 0, backgroundColor: isNow ? 'var(--color-accent)' : 'var(--color-background-muted)', color: isNow ? 'var(--color-on-accent)' : 'var(--color-text-secondary)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
        <T role="micro" weight="bold" tone={isNow ? 'onAccent' : 'secondary'}>{n}</T>
      </span>
      <Col gap="tight" style={{flex: 1}}>
        <T role="label" weight={isNow ? 'bold' : 'medium'} tone={isNow ? 'primary' : 'secondary'}>{title}</T>
        {sub && <T role="caption" tone="secondary">{sub}</T>}
      </Col>
    </Row>
  );
}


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

/** 조건 요약 + 미리 알아둘 점. 요약은 굵은 한 줄, 알아둘 점은 다른 화면 안내 행과 같은 모양(info 16 + 본문). */
function Notice({allOk}: {allOk?: boolean}) {
  return (
    <Col gap="chips" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
      <Score allOk={allOk} />
      {!allOk && FINAL.diffs.map((d) => <IconLine key={d} icon="info">{d}</IconLine>)}
    </Col>
  );
}

/** 근거 한 줄(누르면 근거 시트). 조건은 위 상자에 있으니 여기선 투표·이동만 말해요. */
function WhyRow() {
  return (
    <button type="button" aria-haspopup="dialog" style={{minHeight: 'var(--pa-touch-target)', display: 'flex', alignItems: 'center', gap: SP.component, background: 'none', border: 0, width: '100%', padding: 0, textAlign: 'left', cursor: 'pointer'}}>
      <Col gap="tight" style={{flex: 1}}>
        <T role="body" weight="bold">왜 여기로 정했나요</T>
        <T role="caption" tone="secondary">2표 · 가장 먼 분 {FAR.minutes}분</T>
      </Col>
      <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
    </button>
  );
}

function FinalCardB({noBooking, allOk, noPhoto, isGuest}: Opts) {
  const steps = noBooking
    ? [{title: '가게에 전화로 예약하기', sub: `${WHEN}으로 말하면 돼요`}, {title: '예약되면 저에게 알려 주기', sub: '민지·서연 님에게 전해 드릴게요'}, {title: '출발 30분 전에 알려 드릴게요'}]
    : isGuest
      ? [{title: '재원 님이 예약을 신청해요', sub: WHEN}, {title: '가게가 확인하면 알려 드릴게요'}, {title: '출발 30분 전에 알려 드릴게요'}]
      : [{title: '예약 신청하기', sub: WHEN}, {title: '가게가 확인하면 알려 드릴게요', sub: '네이버 예약은 가게가 확인한 뒤 확정돼요'}, {title: '출발 30분 전에 알려 드릴게요'}];
  return (
    <MockCard>
      <Col gap="block">
        <Row gap="component" style={{flexWrap: 'wrap', rowGap: SP.component}}>
          <Photo src={noPhoto ? undefined : photo(FINAL.id)} alt={`${FINAL.name} 대표 사진`} size={64} radius="8px" />
          {/* 큰 글자·좁은 폭에서 글 칸이 140보다 좁아지면 사진 아래로 내려가요(글이 한 글자씩 세로로 서지 않게). */}
          <Col gap="tight" style={{flex: '1 1 140px'}}>
            <T role="caption" weight="bold" tone="accent">정한 곳</T>
            <T role="subtitle" weight="bold" as="h3">{FINAL.name}</T>
            <T role="caption" tone="secondary">{META}</T>
          </Col>
        </Row>
        <Notice allOk={allOk} />
        <Col gap="component">
          <T role="caption" weight="bold" tone="secondary">다음 할 일</T>
          {steps.map((s, i) => <NextLine key={s.title} n={i + 1} title={s.title} sub={s.sub} isNow={i === 0 && !isGuest} />)}
        </Col>
        {isGuest ? null : noBooking ? (
          <Col gap="tight">
            <Btn label="가게에 전화하기" icon="phone" />
            <T role="caption" tone="secondary" style={{textAlign: 'center'}}>네이버 예약을 받지 않는 곳이에요 · {PHONE}</T>
          </Col>
        ) : (
          <Btn label="예약 신청하기" />
        )}
        <Col gap="component">
          <Hairline />
          <WhyRow />
        </Col>
      </Col>
    </MockCard>
  );
}

const B = (o: Opts) => (
  <Chat placeholder={PH}>
    <Turn><AgentSays>{SAID}</AgentSays><FinalCardB {...o} /></Turn>
  </Chat>
);

/** 근거 시트(불투명): 투표 · 이동 · 조건 세 묶음. 비공개 조건은 내용을 쓰지 않아요. */
function WhySheet() {
  return (
    <SheetFrame title="왜 여기로 정했나요" height="78%">
      <Col gap="block">
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">투표</T>
          <InfoRow label="유성옥" value="2표 · 재원, 민지" />
          <InfoRow label="다선칼국수" value="1표 · 서연" />
        </Col>
        <Hairline />
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">교대역까지</T>
          {HUB.legs.map((l) => <InfoRow key={l.who} icon={l.mode === 'car' ? 'car' : 'subway'} label={`${l.name} 님`} value={`${l.minutes}분${l.transfers ? ` · 환승 ${l.transfers}번` : ''}`} />)}
        </Col>
        <Hairline />
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">세 분 조건</T>
          <Notice />
        </Col>
      </Col>
    </SheetFrame>
  );
}

/* =================== A 다듬기: 지금 틀(사진 → 이름 → 근거 상자 → 미리 알아둘 점 → 예약하기) =================== */

function FinalCardA({noBooking}: Opts) {
  return (
    <MockCard padding={false}>
      <Photo src={photo(FINAL.id)} alt={`${FINAL.name} 대표 사진`} radius="0" />
      <Col gap="block" style={{padding: SP.gutter, paddingTop: SP.component}}>
        <Col gap="text">
          <T role="title" weight="bold" as="h3">{FINAL.name}</T>
          <T role="body" tone="secondary">{META}</T>
        </Col>
        <Col gap="chips" style={{padding: SP.component, borderRadius: 12, backgroundColor: 'var(--color-background-muted)'}}>
          <T role="caption" weight="bold" tone="secondary">선택 근거</T>
          <InfoRow label="투표" value="3명 중 2명이 골랐어요" />
          <InfoRow label="이동 시간" value={`가장 먼 분 ${FAR.minutes}분`} />
          <InfoRow label="조건" value={`9개 중 ${FINAL.ok}개 맞아요`} />
        </Col>
        <Col gap="chips">
          <T role="label" weight="bold" as="h3">미리 알아둘 점</T>
          <IconLine icon="info">서연 님은 회·해산물을 원했어요.</IconLine>
          <IconLine icon="info">서연 님 비공개 조건 1개는 확인이 필요해요.</IconLine>
        </Col>
        {noBooking ? <Btn label="가게에 전화하기" kind="secondary" icon="phone" /> : <Btn label="예약하기" />}
      </Col>
    </MockCard>
  );
}

/* =================== C 위에 붙는 정한 곳 알약(유리, 떠 있음) =================== */

function PinC({children}: {children?: ReactNode}) {
  return (
    <div style={{position: 'absolute', top: 72, insetInline: SP.gutter, zIndex: 4}}>
      <LiquidGlass tone="strong" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={1} height={56} gap={3}>
        <Photo src={photo(FINAL.id)} alt="" size={40} radius="20px" />
        <Col gap="tight" style={{flex: 1, minWidth: 0}}>
          <T role="label" weight="bold">{S} · 토요일 저녁 7시</T>
          <T role="caption" tone="secondary">예약 전이에요</T>
        </Col>
        {children ?? <Btn size="sm" full={false} label="예약하기" />}
      </LiquidGlass>
    </div>
  );
}
/** 버블 하나(회색 면, 말풍선 모서리). C안은 카드 대신 말 여러 덩이로 결론 → 근거 → 그래서 → 가정을 나눠요. */
function Bubble({children}: {children: ReactNode}) {
  return <div style={{padding: `${SP.component} ${SP.gutter}`, borderRadius: 18, backgroundColor: 'var(--color-background-muted)', maxWidth: '92%'}}>{children}</div>;
}
function C({isStopped}: {isStopped?: boolean}) {
  return (
    <Chat placeholder={PH} overlay={<PinC />}>
      <Col gap="chips" style={{paddingTop: 64}}>
        <Bubble><T role="article" as="p"><b>유성옥으로 정했어요.</b> 3명 중 2명이 골랐고, 가장 먼 서연 님도 44분이면 와요.</T></Bubble>
        <Bubble><T role="body" isMultiline as="p">{'투표: 유성옥 2표(재원, 민지), 다선칼국수 1표(서연)\n이동: 재원 22분 · 민지 차로 32분 · 서연 44분\n조건: 7/9'}</T></Bubble>
        <Bubble><T role="article" as="p"><b>그래서 지금은 예약만 신청하면 돼요.</b> 토요일 저녁 7시, 3명으로 신청할까요?</T></Bubble>
        <Bubble><T role="body" tone="secondary" isMultiline as="p">서연 님 비공개 조건 1개는 확인하지 못했어요. 가게 자료는 12월 15일 기준이에요.</T></Bubble>
        {isStopped ? (
          <Row gap="chips"><AppIcon name="info" size="sm" tone="secondary" /><T role="body" tone="secondary">여기서 멈출게요. 원하실 때 이어서 예약해요.</T></Row>
        ) : (
          <Row gap="chips" style={{flexWrap: 'wrap'}}><Btn size="sm" full={false} label="이대로 신청하기" /><Btn size="sm" full={false} kind="outline" label="날짜 바꾸기" /></Row>
        )}
        <TextBtn label="출처 2" tone="secondary" icon="link" center={false} />
      </Col>
    </Chat>
  );
}

export const group: Group = {
  id: 'g9',
  title: '최종 카드',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로, 다만 아래 "맞아요·확인 필요·안 맞아요" 대신 앱 기존 글대로 "조건 9개 중 7개 충족 · 미리 알아둘 점 2개"로, 한눈에 읽히게(재원 님).',
  why: '투표로 이미 정했으니 카드는 "다음에 무엇을 하나"를 먼저 보여 줘요. 할 일 3줄로 예약 뒤 일(가게 확인, 출발 알림)까지 미리 알 수 있고, 근거는 한 줄로 접어 필요할 때만 시트로 펼쳐요.',
  now: ['g9-final'],
  nowNote: '지금 사진은 다른 날 흐름이라 다선칼국수예요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 큰 사진 → 이름 → 회색 근거 상자(라벨·값 3줄) → 미리 알아둘 점 → 예약하기. 간격·글자·아이콘만 맞춰요',
      refs: 'R17 R34 H01',
      risk: '카드가 화면 한 장을 넘겨 예약하기 버튼이 아래로 밀려요',
      render: () => <Chat placeholder={PH}><Turn><AgentSays>{SAID}</AgentSays><FinalCardA /></Turn></Chat>,
    },
    {
      key: 'B',
      idea: '정한 곳(사진 64·이름) → 조건 점수 "조건 7/9" + 주황 "미리 알아둘 점 2개"와 알아둘 점 2줄 → 다음 할 일 3줄 → 예약 신청하기 → 근거 한 줄(누르면 시트)',
      refs: 'R17 R29 R34 W03, 네이버 버드 제안 카드(제목 + 할 일 3줄 + 꽉 찬 버튼, 참고만)',
      risk: '큰 사진이 작아져 "어떤 곳인지" 느낌이 줄어요. 사진은 상세에서 보여요',
      render: () => <B />,
      states: [
        {label: '네이버 예약 없음(전화)', render: () => <B noBooking />},
        {label: '조건 9/9(초록 체크, 알아둘 점 없음)', render: () => <B allOk />},
        {label: '사진 없음', render: () => <B noPhoto />},
        {label: '동행자 화면(버튼 없음)', render: () => <B isGuest />},
        {label: '근거 시트', render: () => <Chat placeholder={PH} overlay={<WhySheet />}><FinalCardB /></Chat>},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: SP.gutter}}><FinalCardB /></div></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '카드를 없애고 말 네 덩이로: 결론(굵게) → 근거 3줄 → "그래서" 할 일과 버튼 → 확인 못 한 것·자료 날짜 → 출처. 정한 곳은 위에 떠 있는 유리 알약으로 늘 보여요',
      refs: 'R33 R50, 네이버 버드 결과 순서·멈춤 안내(참고만)',
      risk: '사진과 카드 모양이 없어 "정해졌다"는 느낌이 약해요. 떠 있는 알약이 대화 첫 줄을 가려요',
      render: () => <C />,
      states: [{label: '멈춤(나중에 이어서)', render: () => <C isStopped />}],
    },
  ],
  details: [
    '큰 사진(16:9, 카드 폭 가득) → 왼쪽 썸네일 64(모서리 8, 예약 확인 카드·가게 상세 B와 같은 크기) + "정한 곳" 13/18 파랑 + 정식 이름 18/24 + 메타 13/18',
    '근거 상자(투표 바·이동 시간·조건 칩·근거 글) → 이름 바로 아래 회색 상자 하나: 점수 줄 "조건 7/9"(14 굵게, 기본 글자색, 숫자 tabular) + 주황 warning 16 "미리 알아둘 점 2개"(--color-text-warning, 5.0:1). 모두 맞으면 "조건 9/9" 뒤에 초록 채운 checkCircle 16(--color-text-success, 4.7:1)만(재원 님), 그 아래 알아둘 점 2줄(info 16 + 14/22, 다른 화면 안내 행과 같은 IconLine). 맞아요·확인 필요·안 맞아요 건수 점은 없앰(재원 님)',
    '카드 맨 아래 한 줄 "왜 여기로 정했나요" + "2표 · 가장 먼 분 44분"(13/18), chevronRightSmall 16, 높이 44. 조건은 위 상자에 있어 여기서 다시 말하지 않아요',
    '근거 자세히는 불투명 시트(78%): 투표 2줄 · 교대역까지 3명(subway/car 16) · 세 분 조건(카드와 같은 요약 상자를 그대로)',
    '새 묶음 "다음 할 일" 3줄: 번호 원 20(지금 할 일만 파랑) + 16/22 제목 + 13/18 보조',
    '"미리 알아둘 점" 목록(이모지 + 흰 칸) → 요약 상자 안 안내 행 2줄: "서연 님은 회·해산물을 원했어요. 이곳은 돼지국밥집이에요." / "서연 님 비공개 조건 1개는 확인이 필요해요." 모두 맞으면 점수 줄 "조건 9/9 ✓"만',
    '"예약하기" → "예약 신청하기"(가게가 확인한 뒤 확정되는 곳이라 신청이 맞아요)',
    '네이버 예약 없음: 막다른 띠 "가게에 직접 연락해 주세요" → 주 버튼 "가게에 전화하기"(phone 16) + 번호 13/18, 할 일 3줄도 전화 흐름으로',
    '동행자 화면: 버튼 없이 할 일 1번이 "재원 님이 예약을 신청해요"',
    '카드 안 묶음 사이 20(--pa-space-block), 줄 사이 12(--pa-space-component)',
    '날짜·시간 값 "12월 19일(토) 오후 7:00 · 3명", 말 속은 "토요일 저녁 7시"(C 알약)',
  ],
  remaining: [
    '"출발 30분 전에 알려 드릴게요"는 지금 앱이 예약 확정 뒤에만 출발 알림을 보여 줘요. 예약 전에 약속해도 되는지 확인이 필요해요',
    '320 너비 글자 크게(200%)에서 "예약 신청하기" 버튼 글이 잘려요. 큰 글자에서 버튼 두 줄 허용을 공통 Btn에서 정해야 해요',
    '근거 시트는 G6 추천 근거 시트와 합칠지 팀이 정해야 해요',
    '점수 줄 "조건 7/9"는 앱 칩 "조건 9개 중 7개 충족"(places.ts)과 표기가 달라요. 앱에 넣으려면 칩 글도 같이 바꿔야 해요',
    '버튼은 "예약 신청하기"(시안). 앱은 "예약하기"(VoteCards, chatButtons.ts, placeDetail)라 바꾸려면 버튼 목록과 서버 말을 같이 바꿔야 해요',
  ],
};
