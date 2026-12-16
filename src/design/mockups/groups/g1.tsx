/**
 * G1 소개(A02, 참여자가 처음 보는 화면). 첫 채팅 화면(A01)과 시나리오 창은 G20으로 옮겼습니다.
 * 세 안 모두 지금 앱의 연구 고지(국민대학교 연구, 참여 동의 안내, 개인정보)와 토스페이스 출처 표시를 남깁니다.
 * A 지금 틀 + 세부, B 정보 순서 바꾸기(무엇 → 이번 약속 → 약속 세 가지 → 동의), C 넘겨 보는 세 장.
 */
import type {ReactNode} from 'react';
import {AppIcon, type AppIconName} from '../../index';
import {Btn, Col, InfoRow, Row, SP, T} from '../_shared/parts';
import type {Group} from '../types';
import scenarioArt from '../../../assets/onboarding/scenario.webp';
import {Screen, Spinner} from './_polish';

/* 지금 앱 문구(설문 켠 판) */
const EYEBROW = '플레이스 에이전트 사용성 조사';
const RESEARCH = '국민대학교 테크노디자인전문대학원에서 플레이스 에이전트로 약속을 정하는 과정을 연구하고 있어요.';
const CONSENT = '참여에 동의하시면 시작하기를 눌러 주세요.';
/** 라이선스 표기일 수 있어 지금 문구 그대로 둬요(해요체 안은 remaining). */
const CREDIT = '이 페이지에는 토스팀에서 제공한 토스페이스가 적용되어 있습니다.';
const ART_ALT = '저녁에 식당 앞에서 만난 세 친구';

const Credit = () => <T role="micro" tone="secondary" isMultiline as="p">{CREDIT}</T>;

/** 버튼 자리: 보내는 중이면 같은 크기 회색 칸에 도는 표시, 실패면 버튼 위에 안내(안 된 것 → 바뀐 것 없음 → 다시 하기). */
function StartButton({state, label = '시작하기'}: {state?: 'busy' | 'failed'; label?: string}) {
  if (state === 'busy') {
    return (
      <div role="status" aria-label="시작하는 중" style={{height: 52, borderRadius: 'var(--pa-radius-button-lg)', backgroundColor: 'var(--color-background-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: SP.chips}}>
        <Spinner size={20} />
        <T role="label" weight="bold" tone="secondary">시작하는 중이에요</T>
      </div>
    );
  }
  return (
    <>
      {state === 'failed' && (
        <Row gap="chips" align="flex-start">
          <AppIcon name="error" size="sm" tone="critical" style={{marginTop: 3, flexShrink: 0}} />
          <T role="body" tone="critical" isMultiline as="p">동의를 저장하지 못했어요. 아직 아무것도 시작되지 않았어요. 연결을 확인하고 다시 눌러 주세요.</T>
        </Row>
      )}
      <Btn label={state === 'failed' ? '다시 시작하기' : label} size="lg" />
    </>
  );
}

/* ---------- A 지금 틀 + 세부 ---------- */

/** 지금 번호 원 32px(악센트 옅은 바탕) → 24px, 제목 xl(20) → label(16) 굵게, 설명 lg(18) → body(16). */
function Numbered({n, title, children}: {n: number; title: string; children: ReactNode}) {
  return (
    <Row gap="component" align="flex-start">
      <span aria-hidden style={{width: 24, height: 24, borderRadius: 24, flexShrink: 0, backgroundColor: 'var(--color-accent-muted)', color: 'var(--color-accent)', fontSize: 'var(--pa-text-caption-size)', lineHeight: 'var(--pa-text-caption-leading)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>{n}</span>
      <Col gap="tight">
        <T role="label" weight="bold" as="h2">{title}</T>
        <T role="body" tone="secondary" isMultiline as="p">{children}</T>
      </Col>
    </Row>
  );
}

function IntroA({state, isLarge}: {state?: 'busy' | 'failed'; isLarge?: boolean}) {
  return (
    <Screen top={isLarge ? SP.component : SP.section} footer={<>{state !== 'failed' && <T role="body" tone="secondary" style={{textAlign: 'center'}}>{CONSENT}</T>}<StartButton state={state} /></>}>
      <Col gap="chips" style={{marginTop: 'auto'}}>
        <T role="caption" weight="bold" tone="accent">{EYEBROW}</T>
        <T role="display" weight="bold" as="h1">{'친구들과 만날 곳을\n함께 정해 보세요'}</T>
        <T role="body" tone="secondary" isMultiline as="p" style={{marginTop: SP.tight}}>{RESEARCH}</T>
      </Col>
      <Col gap="block" style={{marginTop: SP.block, paddingTop: SP.block, borderTop: '1px solid var(--color-border)'}}>
        <Numbered n={1} title="약속 정하기">만날 지역과 식당을 고르면서 간단한 설문에 답해 주세요.</Numbered>
        <Numbered n={2} title="가상 예약 안내">네이버 기록과 친구들의 답변은 가상이에요. 실제 예약은 진행되지 않아요.</Numbered>
        <Numbered n={3} title="개인정보 보호">설문 답변과 이용 기록은 연구에만 사용해요. 개인을 식별할 수 있는 정보는 공개하지 않아요.</Numbered>
      </Col>
      <div style={{marginTop: 'auto', paddingTop: SP.section}}><Credit /></div>
    </Screen>
  );
}

/* ---------- B 정보 순서 바꾸기 ---------- */

/** 회색 면 카드(불투명): 아이콘 20 + 굵은 제목 + 회색 한두 줄. */
function Promise({icon, title, children}: {icon: AppIconName; title: string; children: ReactNode}) {
  return (
    <Row gap="component" align="flex-start" style={{padding: SP.component, borderRadius: 'var(--pa-radius-notice, 12px)', backgroundColor: 'var(--color-background-muted)'}}>
      <AppIcon name={icon} size="md" tone="secondary" style={{flexShrink: 0, marginTop: 1}} />
      <Col gap="tight">
        <T role="label" weight="bold" as="h3">{title}</T>
        <T role="body" tone="secondary" isMultiline as="p">{children}</T>
      </Col>
    </Row>
  );
}

/** 이번 약속 카드. 지금은 시나리오 창(첫 채팅에서 자동으로 열림)에만 있는 사실을 소개에서 먼저 보여 줘요. */
function MeetingCard() {
  return (
    <div style={{border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', padding: SP.component, display: 'flex', flexDirection: 'column', gap: SP.chips}}>
      <T role="caption" weight="bold" tone="secondary" as="h2">이번에 해 볼 약속</T>
      <InfoRow icon="calendar" label="언제" value="12월 19일(토) 오후 7:00" />
      <InfoRow icon="people" label="누구와" value="민지·서연 님, 3명" />
      <InfoRow icon="restaurant" label="정할 것" value="만날 지역, 식당, 예약" />
    </div>
  );
}

function IntroB({state, isLarge}: {state?: 'busy' | 'failed'; isLarge?: boolean}) {
  return (
    <Screen top={isLarge ? SP.component : SP.section} footer={<>{state !== 'failed' && !isLarge && <T role="caption" tone="secondary" isMultiline style={{textAlign: 'center'}}>{CONSENT}</T>}<StartButton state={state} /></>}>
      <Col gap="chips">
        <T role="caption" weight="bold" tone="accent">{EYEBROW}</T>
        <T role="display" weight="bold" as="h1">{'그린이가 세 사람 조건을 모아\n만날 곳을 찾아 줘요'}</T>
      </Col>
      <div style={{marginTop: SP.block}}><MeetingCard /></div>
      <Col gap="chips" style={{marginTop: SP.block}}>
        <Promise icon="info" title="실제로 예약되지 않아요">네이버 기록과 친구들의 답변은 가상이에요.</Promise>
        <Promise icon="checkCircle" title="답변은 연구에만 써요">개인을 식별할 수 있는 정보는 공개하지 않아요.</Promise>
        <Promise icon="edit" title="중간에 짧은 설문이 열려요">접으면 방금 본 화면을 다시 볼 수 있어요.</Promise>
      </Col>
      <Col gap="chips" style={{marginTop: 'auto', paddingTop: SP.block}}>
        <T role="caption" tone="secondary" isMultiline as="p">{RESEARCH}</T>
        {isLarge && <T role="caption" tone="secondary" isMultiline as="p">{CONSENT}</T>}
        <Credit />
      </Col>
    </Screen>
  );
}

/* ---------- C 넘겨 보는 세 장 ---------- */

function Dots({at}: {at: number}) {
  return (
    <Row gap="tight" style={{justifyContent: 'center'}}>
      <span role="img" aria-label={`3장 중 ${at + 1}장`} style={{display: 'contents'}}>
        {[0, 1, 2].map((i) => <span key={i} aria-hidden style={{width: i === at ? 16 : 6, height: 6, borderRadius: 6, backgroundColor: i === at ? 'var(--color-text-primary)' : 'var(--color-border-emphasized, #d1d5db)'}} />)}
      </span>
    </Row>
  );
}

function PageC({at, state}: {at: 0 | 1 | 2; state?: 'busy' | 'failed'}) {
  const footer = (
    <>
      <Dots at={at} />
      {at < 2 ? <Btn label="다음 보기" size="lg" kind="secondary" /> : <StartButton state={state} label="동의하고 시작하기" />}
    </>
  );
  return (
    <Screen top={SP.section} footer={footer}>
      {at === 0 && (
        <>
          <img src={scenarioArt} alt={ART_ALT} style={{width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 'var(--pa-radius-photo)', display: 'block'}} />
          <Col gap="chips" style={{marginTop: SP.block}}>
            <T role="caption" weight="bold" tone="accent">{EYEBROW}</T>
            <T role="display" weight="bold" as="h1">{'토요일 저녁 7시,\n민지·서연 님과 만나요'}</T>
            <T role="article" tone="secondary" isMultiline as="p">채팅에서 내 조건을 알려 주면 그린이가 세 사람이 만날 지역과 식당을 골라 예약까지 도와줘요.</T>
          </Col>
        </>
      )}
      {at === 1 && (
        <>
          <div style={{marginTop: 'auto'}} />
          <T role="display" weight="bold" as="h1">{'해 보기 전에\n알아 두세요'}</T>
          <Col gap="block" style={{marginTop: SP.section}}>
            <Big icon="info" title="모두 체험용이에요">네이버 기록과 친구들의 답변은 가상이에요. 실제 예약은 진행되지 않아요.</Big>
            <Big icon="edit" title="중간에 짧은 설문이 열려요">접으면 방금 본 화면을 다시 볼 수 있어요.</Big>
          </Col>
          <div style={{marginTop: 'auto'}} />
        </>
      )}
      {at === 2 && (
        <>
          <div style={{marginTop: 'auto'}} />
          <T role="display" weight="bold" as="h1">{'연구 참여에\n동의해 주세요'}</T>
          <T role="article" tone="secondary" isMultiline as="p" style={{marginTop: SP.component}}>{RESEARCH}</T>
          <Col gap="block" style={{marginTop: SP.section}}>
            <Big icon="checkCircle" title="연구에만 써요">설문 답변과 이용 기록은 연구에만 사용해요.</Big>
            <Big icon="people" title="누구인지 공개하지 않아요">개인을 식별할 수 있는 정보는 공개하지 않아요.</Big>
          </Col>
          <div style={{marginTop: 'auto', paddingTop: SP.block}}><Credit /></div>
        </>
      )}
    </Screen>
  );
}
/** 큰 안내 줄(아이콘 24 + 제목 + 설명). 넘겨 보는 장마다 2개만. */
function Big({icon, title, children}: {icon: AppIconName; title: string; children: ReactNode}) {
  return (
    <Row gap="component" align="flex-start">
      <AppIcon name={icon} size="lg" tone="accent" style={{flexShrink: 0}} />
      <Col gap="tight">
        <T role="subtitle" weight="bold" as="h2">{title}</T>
        <T role="body" tone="secondary" isMultiline as="p">{children}</T>
      </Col>
    </Row>
  );
}

export const group: Group = {
  id: 'g1',
  title: '소개',
  pick: 'B',
  chosen: 'B',
  chosenNote: 'B 구조에 기존 제목 "친구들과 만날 곳을 함께 정해 보세요"를 두고, 국민대학교 테크노디자인전문대학원 연구 문장을 제목 바로 아래로 올려요. 토스페이스 문구는 빼요. 보기 쉽게, 다른 화면과 같은 모양으로(재원 님).',
  why: '지금은 날짜·사람(시나리오)이 소개 다음 단계의 창에만 나와요. B는 "무엇을 하는지 → 이번 약속 → 약속 세 가지 → 동의" 순서라 한 화면에서 참여 판단에 필요한 사실이 다 보여요. 동의 안내는 지금처럼 버튼 바로 위에 남겨요.',
  now: ['g1-intro'],
  nowNote: '첫 채팅 화면(g1-entry)은 G20 시작 화면에서 비교해요.',
  caution: '연구 고지·동의 문구 자리를 옮기면(B는 연구 기관 줄을 아래로, C는 셋째 장으로) 연구 쪽 확인이 먼저예요. 동의 문구 자체는 세 안 모두 그대로예요.',
  details: [
    '제목 "친구들과 만날 곳을 함께 정해 보세요"(26~32px clamp) → "그린이가 세 사람 조건을 모아 만날 곳을 찾아 줘요"(display 26/35): 무엇을 하는 서비스인지 한 줄로',
    '"이번에 해 볼 약속" 카드 새로 둠: 언제 12월 19일(토) 오후 7:00 · 누구와 민지·서연 님, 3명 · 정할 것 만날 지역, 식당, 예약(지금은 시나리오 창에만 있음)',
    '번호 3줄(번호 원 32px, 제목 xl 20, 설명 lg 18) → 회색 면 카드 3장(아이콘 20 info·checkCircle·edit, 제목 label 16 굵게, 설명 body 16), 카드 사이 --pa-space-chips',
    '"가상 예약 안내" 제목 → "실제로 예약되지 않아요": 결론을 제목에',
    '"개인정보 보호" → "답변은 연구에만 써요", 설명은 지금 문장 뒤 절반만',
    '"중간에 짧은 설문이 열려요. 접으면 방금 본 화면을 다시 볼 수 있어요."를 시나리오 창에서 소개로 앞당김(설문이 갑자기 열려 놀라지 않게)',
    '연구 기관 줄 lg 18 회색(제목 바로 아래) → caption 13 회색(아래쪽, 출처 표시 위)',
    '토스페이스 출처 문구는 라이선스 표기일 수 있어 원래대로 두고, 크기만 sm 14 → micro 12',
    '동의 안내 "참여에 동의하시면 시작하기를 눌러 주세요."(medium 16, 가운데) → caption 13 가운데, 버튼 바로 위 그대로',
    '바깥 여백 24 → --pa-space-gutter(지금 다른 화면과 같게), 덩어리 사이 24 → --pa-space-block',
    '시작하기 누른 뒤: 지금은 버튼만 꺼짐 → 같은 크기 회색 칸에 도는 표시 + "시작하는 중이에요"',
    '동의 저장 실패: 지금은 화면 위 배너 "보내지 못했어요" + 서버 오류 글 → 버튼 위 한 줄 "동의를 저장하지 못했어요. 아직 아무것도 시작되지 않았어요. 연결을 확인하고 다시 눌러 주세요." + 버튼 "다시 시작하기"',
  ],
  remaining: [
    'B의 "이번에 해 볼 약속" 카드와 G20 시작 화면 B의 약속 카드가 겹쳐요. 둘 다 고르면 G20 쪽을 줄이거나 소개 쪽을 뺄지 정해야 해요.',
    '토스페이스 출처 문구는 라이선스 표기일 수 있어 원래대로 뒀어요. 바꾸려던 해요체 안은 "이 페이지에는 토스팀에서 제공한 토스페이스가 적용되어 있어요."이고, 라이선스 안내에서 문구를 바꿔도 되는지 확인한 뒤에 적용해요.',
    '설문을 끈 판(survey off)의 소개는 그리지 않았어요. 연구가 끝난 뒤 공개용이면 따로 정해요.',
  ],
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로(머리말 → 번호 3줄 → 동의 + 시작하기), 번호 원·글자 크기·간격·실패 상태만 다듬음',
      refs: 'R01, R02, R48',
      risk: '날짜·사람은 여전히 다음 단계 창에서야 보여요',
      render: () => <IntroA />,
      states: [
        {label: '시작하는 중', render: () => <IntroA state="busy" />},
        {label: '동의 저장 실패', render: () => <IntroA state="failed" />},
      ],
    },
    {
      key: 'B',
      idea: '무엇을 하는지 한 줄 → 이번 약속 카드 → 약속 세 가지(회색 카드) → 동의 + 시작하기',
      refs: 'R01, R09, 버드 07·08(참고만)',
      risk: '연구 기관 줄이 위에서 아래로 내려가요(연구 쪽 확인)',
      render: () => <IntroB />,
      states: [
        {label: '시작하는 중', render: () => <IntroB state="busy" />},
        {label: '동의 저장 실패', render: () => <IntroB state="failed" />},
      ],
    },
    {
      key: 'C',
      idea: '넘겨 보는 세 장: 이번 약속(그림) → 알아 둘 것 → 연구 동의, 마지막 장에서만 "동의하고 시작하기"',
      refs: 'R02, R05, 버드 07·08(참고만)',
      risk: '탭이 두 번 늘고, 동의를 셋째 장에서야 봐요',
      render: () => <PageC at={0} />,
      states: [
        {label: '둘째 장', render: () => <PageC at={1} />},
        {label: '셋째 장(동의)', render: () => <PageC at={2} />},
      ],
    },
  ],
};
