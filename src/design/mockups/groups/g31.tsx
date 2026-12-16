/**
 * G31 사후 설문(SurveyGate 사후 단계, FeatureVote) — 배치·간격·버튼·안내 글만.
 * 문항 글과 보기(기능 다섯 개, 척도 1~5와 양 끝 이름)는 src/survey/study.ts를 그대로 씁니다.
 * 기능 예시 카드의 제목·줄 글은 src/survey/FeatureVote.tsx와 같은 글입니다.
 */
import {questions} from '../../../survey/study';
import type {SurveyItem} from '../../../survey/types';
import {motion} from 'motion/react';
import {AppIcon} from '../../index';
import {Swap} from '../_shared/motion';
import {Btn, Chip, Col, InfoRow, Mark, MockCard, Row, SP, T, Tag} from '../_shared/parts';
import type {Group} from '../types';
import {IconLine, LargeText, Screen} from './_polish';
import {FailLine, FEATURE_LOOK, IconDisc, PageHead, Pair, Scale5, useTap, WrapButton} from './_survey';

const POST = questions('post');
const MULTI = POST[0];
const LIKERT = POST.slice(1);
const OPTIONS = MULTI.options ?? [];

/** 머리: G4 A 헤더와 같은 높이(위 8 + 줄 56)에 제목 title 20 + 쪽 번호, 아래 칸 진행 막대. */
const Head = ({page, total = 2, title = '사후 설문'}: {page: number; total?: number; title?: string}) => <PageHead title={title} page={page} total={total} />;
const TOP = 'var(--pa-space-between-chips)';

const qTitle = (item: SurveyItem, n: number) => `${n}. ${item.ko}`;

/** 2쪽 문항 하나: 번호+문항 글, 가로 5칸(높이 48). 빠진 문항은 빨간 안내 한 줄. */
function LikertItem({item, n, picked, isMissing}: {item: SurveyItem; n: number; picked?: number; isMissing?: boolean}) {
  return (
    <Col gap="component">
      <T role="label" weight="bold" as="h2" isMultiline>{qTitle(item, n)}</T>
      <Scale5 item={item} picked={picked} height={48} />
      {isMissing && <Row gap="text"><AppIcon name="error" size="sm" tone="critical" /><T role="caption" tone="critical">이 문항에 답해 주세요</T></Row>}
    </Col>
  );
}

function Page2({picked = [], missing, busy, error, isLarge}: {picked?: (number | undefined)[]; missing?: number; busy?: boolean; error?: boolean; isLarge?: boolean}) {
  const done = picked.filter(Boolean).length;
  return (
    <Screen top={TOP} footer={
      <>
        {error && <FailLine what="설문을 제출하지 못했어요." kept="고른 답은 그대로 있어요." how="연결을 확인하고 다시 눌러 주세요." />}
        <Row gap="chips"><Pair prev="이전" main={error ? '다시 제출하기' : '설문 제출하기'} isDisabled={done < LIKERT.length && missing === undefined} isBusy={busy} isStacked={isLarge} /></Row>
      </>
    }>
      <Head page={2} />
      <Col gap="section">
        {LIKERT.map((item, i) => (
          <Col key={item.id} gap="section">
            <LikertItem item={item} n={i + 2} picked={picked[i]} isMissing={missing === i} />
          </Col>
        ))}
      </Col>
    </Screen>
  );
}

/* ---------- A 지금 두 쪽 그대로 다듬기(예시 카드는 옆으로 넘김) ---------- */

function ExampleCard({feature}: {feature: string}) {
  const look = FEATURE_LOOK[feature];
  return (
    <MockCard style={{flex: 1, minWidth: 0}}>
      <Col gap="component">
        <Row gap="chips"><IconDisc icon={look.icon} size={32} /><Tag label={feature} tone="accent" /></Row>
        <T role="label" weight="bold">{look.example}</T>
        <Col gap="text">
          <InfoRow label="출발지" value="잠실역" />
          <InfoRow label="예산" value="2~3만 원" />
        </Col>
      </Col>
    </MockCard>
  );
}

function Page1A({picked = []}: {picked?: string[]}) {
  return (
    <Screen top={TOP} footer={<Btn label="다음 문항 보기" size="lg" isDisabled={!picked.length} />}>
      <Head page={1} />
      <Col gap="block">
        <T role="subtitle" weight="bold" as="h2" isMultiline>{qTitle(MULTI, 1)}</T>
        <Col gap="component">
          <Row style={{justifyContent: 'space-between'}}>
            <T role="caption" weight="bold" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>기능 예시 1/5</T>
            <Row>
              {(['이전 예시', '다음 예시'] as const).map((l, i) => (
                <button key={l} type="button" aria-label={l} disabled={i === 0} style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 0, opacity: i === 0 ? 0.3 : 1}}>
                  <AppIcon name="chevronRight" size="md" tone="secondary" style={{transform: i === 0 ? 'rotate(180deg)' : undefined}} />
                </button>
              ))}
            </Row>
          </Row>
          <div style={{display: 'flex', gap: SP.chips}}>
            <ExampleCard feature={OPTIONS[0]} />
            <div aria-hidden style={{width: 24, flexShrink: 0, borderRadius: '16px 0 0 16px', border: '1px solid var(--color-border)', borderRight: 0, opacity: 0.5}} />
          </div>
        </Col>
        <Col gap="text">
          <T role="caption" tone="secondary">여러 개 골라도 돼요</T>
          <Row gap="chips" style={{flexWrap: 'wrap', rowGap: SP.chips}}>
            {OPTIONS.map((o) => <Chip key={o} label={o} isSelected={picked.includes(o)} />)}
          </Row>
        </Col>
      </Col>
    </Screen>
  );
}

/* ---------- B 시작 화면 + 예시를 보기 줄 안에(넘김 없음) ---------- */

function StartB() {
  return (
    <Screen top="calc(var(--pa-space-section) * 3)" footer={<Btn label="사후 설문 시작하기" size="lg" />}>
      <Col gap="block">
        <IconDisc icon="edit" tone="accent" size={56} />
        <Col gap="text">
          <T role="title" weight="bold" as="h1" isMultiline>{'마지막으로\n사후 설문이 남았어요'}</T>
          <T role="body" tone="secondary" isMultiline>오늘 써 본 기능을 돌아보는 질문이에요.</T>
        </Col>
        <Col gap="component">
          {[
            ['calendar', '2쪽, 1분 정도 걸려요'],
            ['checkCircle', '다섯 문항 모두 답해야 제출돼요'],
            ['refresh', '제출 전에는 앞 쪽으로 돌아가 고칠 수 있어요'],
          ].map(([icon, text]) => <IconLine key={text} icon={icon as 'calendar'} tone="primary">{text}</IconLine>)}
        </Col>
      </Col>
    </Screen>
  );
}

/** 기능 한 줄(누르는 곳 전체 64). 글자 크게에서는 예시 글이 아이콘 원 아래까지 넓게 흐르도록 두 단으로 내립니다. */
function FeatureRow({feature, isOn, isLast, isLarge}: {feature: string; isOn: boolean; isLast?: boolean; isLarge?: boolean}) {
  const look = FEATURE_LOOK[feature];
  const example = <T role="caption" tone="secondary" isMultiline>{`예: “${look.example}”`}</T>;
  const tap = useTap('card');
  return (
    <motion.div role="checkbox" aria-checked={isOn} aria-label={`${feature}, 예: ${look.example}`} whileTap={tap}
      style={{minHeight: 64, paddingBlock: SP.component, display: 'flex', flexDirection: 'column', gap: SP.tight, borderBottom: isLast ? undefined : '1px solid var(--color-border)'}}>
      <Row gap="component">
        <IconDisc icon={look.icon} tone={isOn ? 'accent' : 'secondary'} />
        <Col gap="tight" style={{flex: 1, minWidth: 0}}>
          <T role="label" weight="bold" isMultiline>{feature}</T>
          {!isLarge && example}
        </Col>
        <Mark isOn={isOn} />
      </Row>
      {isLarge && example}
    </motion.div>
  );
}

function Page1B({picked = [], isLarge}: {picked?: string[]; isLarge?: boolean}) {
  return (
    <Screen top={TOP} footer={isLarge ? <WrapButton label="다음 문항 보기" isDisabled={!picked.length} /> : <Btn label="다음 문항 보기" size="lg" isDisabled={!picked.length} />}>
      <Head page={1} />
      <Col gap="text">
        <T role="subtitle" weight="bold" as="h2" isMultiline>{qTitle(MULTI, 1)}</T>
        {picked.length > 0 && <T role="caption" weight="bold" tone="accent" aria-live="polite"><Swap k={picked.length}>{`${picked.length}개 골랐어요`}</Swap></T>}
      </Col>
      <div role="group" aria-label={MULTI.ko} style={{marginTop: SP.component}}>
        {OPTIONS.map((o, i) => <FeatureRow key={o} feature={o} isOn={picked.includes(o)} isLast={i === OPTIONS.length - 1} isLarge={isLarge} />)}
      </div>
    </Screen>
  );
}

/* ---------- C 한 화면 한 문항 + 제출 전 확인 ---------- */

function OneC({n, picked}: {n: number; picked?: number}) {
  const item = LIKERT[n - 2];
  return (
    <Screen top={TOP} footer={<Row gap="chips"><Pair prev="이전" main="다음" isDisabled={!picked} /></Row>}>
      <Head page={n} total={5} />
      <Col style={{flex: 1}}>
        <T role="title" weight="bold" as="h2" isMultiline>{item.ko}</T>
        <span style={{flex: 1}} />
        <Scale5 item={item} picked={picked} height={56} endsOnTop />
      </Col>
    </Screen>
  );
}

function ReviewC() {
  const vals = [4, 5, 3, 5];
  return (
    <Screen top={TOP} footer={<Btn label="설문 제출하기" size="lg" />}>
      <Head page={5} total={5} title="답한 내용 확인" />
      <Col gap="component">
        <T role="body" tone="secondary" isMultiline>고칠 문항을 누르면 그 문항으로 돌아가요.</T>
        <MockCard padding={false}>
          {[{n: 1, q: MULTI.ko, a: '중간 장소 추천 외 1개'}, ...LIKERT.map((q, i) => ({n: i + 2, q: q.ko, a: `${vals[i]}점`}))].map((r, i, all) => (
            <Row key={r.n} gap="component" style={{minHeight: 56, paddingInline: SP.gutter, paddingBlock: SP.component, borderBottom: i === all.length - 1 ? undefined : '1px solid var(--color-border)'}}>
              <T role="caption" weight="bold" tone="secondary" style={{width: 16, fontVariantNumeric: 'tabular-nums'}}>{r.n}</T>
              <T role="body" tone="secondary" isMultiline style={{flex: 1}}>{r.q}</T>
              <T role="body" weight="bold" style={{fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{r.a}</T>
              <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
            </Row>
          ))}
        </MockCard>
      </Col>
    </Screen>
  );
}

const TWO = ['중간 장소 추천', '출발 알림'];

export const group: Group = {
  id: 'g31',
  title: '사후 설문',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '지금은 기능 예시 다섯 장을 옆으로 넘겨야 해서 2~5번 예시를 못 보고 고르기 쉬워요. B는 예시 제목을 보기 줄 안에 넣어 한눈에 고르게 하고, 시작 화면으로 "2쪽, 1분"을 먼저 알려 줘요. 보기 글과 순서는 그대로예요.',
  now: ['g31-post-1', 'g31-post-2'],
  variants: [
    {
      key: 'A',
      idea: '지금 두 쪽 그대로: 머리에 칸 진행 막대, 예시 카드는 옆으로 넘기고, 기능은 칩으로 고름. 2쪽 문항 사이 32, 칸 높이 48',
      refs: 'R(설문) Pillyze 쪽 번호, 당근 5칸 탭, README §10 "리커트 5칸 h48 gap8"',
      risk: '바꾸는 것이 가장 적어 이번 회차 응답과 비교하기 좋아요. 대신 예시 2~5장은 넘겨야 보이는 문제가 남아요.',
      render: () => <Page1A />,
      states: [
        {label: '1쪽 고른 뒤', render: () => <Page1A picked={TWO} />},
        {label: '2쪽', render: () => <Page2 picked={[4, 5]} />},
      ],
    },
    {
      key: 'B',
      idea: '시작 화면("2쪽, 1분 정도 걸려요")을 먼저 두고, 1쪽은 기능 다섯 줄에 아이콘·예시 제목·체크를 한 줄로(넘김 없음)',
      refs: '네이버 버드 시작 안내(짧은 회색 설명, 아래 꽉 찬 버튼), README §10 시작 화면 "2쪽, 1분", Pillyze 보기 줄',
      risk: '예시가 한꺼번에 보여 지금(넘김)보다 2~5번 기능이 더 많이 골릴 수 있어요. 회차 중간에 바꾸면 1번 응답 분포가 달라져서 다음 회차부터 쓰는 게 좋아요. 시작 화면이 한 번 더 누르게 해요.',
      render: () => <StartB />,
      states: [
        {label: '1쪽', render: () => <Page1B />},
        {label: '1쪽 고른 뒤', render: () => <Page1B picked={TWO} />},
        {label: '2쪽 빠진 문항', render: () => <Page2 picked={[4, undefined, 3, 5]} missing={1} />},
        {label: '2쪽 제출 중', render: () => <Page2 picked={[4, 5, 3, 5]} busy />},
        {label: '2쪽 제출 실패', render: () => <Page2 picked={[4, 5, 3, 5]} error />},
        {label: '1쪽 글자 크게(200%)', render: () => <LargeText><Page1B picked={TWO} isLarge /></LargeText>},
        {label: '2쪽 글자 크게(200%)', render: () => <LargeText><Page2 picked={[4, 5, 3, 5]} isLarge /></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '다섯 문항을 한 화면에 하나씩(1/5~5/5), 척도는 아래쪽 큰 칸 56, 마지막에 "답한 내용 확인" 목록에서 고치고 제출',
      refs: 'HowWeFeel 한 문항 화면, Planfit 엄지 영역 답, 토스 송금 전 확인 화면',
      risk: '쪽 수가 2쪽에서 5쪽+확인으로 바뀌어 걸리는 시간과 응답 흐름이 달라져요. 척도 방향은 가로 그대로예요. 한 문항씩이라 앞 답을 잊기 쉬워 확인 화면이 꼭 있어야 해요.',
      render: () => <OneC n={2} />,
      states: [
        {label: '고른 뒤', render: () => <OneC n={3} picked={4} />},
        {label: '제출 전 확인', render: () => <ReviewC />},
      ],
    },
  ],
  caution: '문항 글·보기 글·척도 값과 순서는 study.ts 그대로예요. B와 C는 1번을 보는 방식이 바뀌어 이번 회차 안에서 바꾸면 응답 분포를 비교하기 어려워요.',
  details: [
    '[움직임] 사후 설문은 따로 뜬 흐름이라 아래에서 300ms로 올라옴(ScreenTransition up). 시작→1쪽→2쪽은 오른쪽에서 300ms(push), 이전은 250ms(back)',
    '[움직임] 기능 줄: 누르는 동안 0.985배, 아이콘 원 색과 동그라미 150ms, "N개 골랐어요" 숫자는 위로 바뀜 200ms(Swap). 척도 칸은 G30과 같음(0.97배, 색 150ms)',
    '[움직임] 빠진 문항 안내는 150ms로 나타나고 그 문항으로 300ms 스크롤. 제출 중 기다림은 G30과 같고, 제출되면 끝 화면(G32)으로 200ms 겹쳐 바뀜',
    '[2차] 머리: 위 20부터 시작 → G4 A 헤더와 같은 자리(위 8 + 줄 56)에 "사후 설문" title 20 + 쪽 번호, 아래 칸 진행 막대',
    '[2차] 1쪽 "여러 개 골라도 돼요": 문항 글("모두 골라 주세요")과 같은 말이라 뺌(지금 FeatureVote도 두지 않음). 고른 뒤에만 "2개 골랐어요"(caption 13 B 파랑)',
    '[2차] 시작 화면 제목 display 26 → title 20(정한 것 13: display는 소개·설문 끝 제목만), 안내 세 줄 label 16 + 아이콘 20 → 다른 화면 안내 줄과 같은 아이콘 16 + body 14(IconLine)',
    '[2차] 글자 크게(200%): 기능 줄의 예시 글을 아이콘 원 아래로 내려 넓게, 2쪽 버튼은 "설문 제출하기" 위·"이전" 아래로 쌓음',
    '[2차] 제출 실패 글: 제목 마침표 빼고 body 14 B 빨강 + body 14 회색(G4 A 대화 오류와 같은 짜임)',
    '머리: 제목 "사후 설문" 18 + 파랑 "1/2" → title 20/27 B + 회색 caption "1/2"(고정폭 숫자) + 칸 진행 막대 2칸(높이 4, 사이 4)',
    '머리와 첫 문항 사이 지금 약 24 → 20(--pa-space-block), 문항 사이 32(--pa-space-section)',
    '1번 문항: 18/26 → subtitle 18/24 B, 아래에 "여러 개 골라도 돼요"(caption 13/18 회색) → 고른 뒤 "2개 골랐어요"로 바뀜',
    '기능 예시: 옆으로 넘기는 카드 5장(lucide Wallet·MapPin·Users·Utensils·Bell) → 보기 줄 안에 SEED 아이콘 원 40(link·pin·people·restaurant·bell) + 이름 label 16/22 B + 예시 제목 caption 13/18 회색',
    '기능 고르기: 칩 36(누르는 영역 36) → 줄 높이 64 전체를 누름, 오른쪽 동그라미 24(Mark). 고르면 아이콘 원이 옅은 파랑',
    '"기능 예시 1 / 5" + ghost 아이콘 버튼 36 → (A만) caption "기능 예시 1/5" + chevron 20 버튼 44, 첫 장에서 이전은 흐리게',
    '2쪽 척도: 칸 52·흰 바탕·선 → 높이 48·회색 채움·선 없음, 고르면 파랑 채움. 끝 이름 13 → micro 12/16',
    '2쪽 문항 번호 "2. …" 그대로, 문항 글 label 16/22 B(지금 18은 네 문항이 한 화면에 안 들어가 16으로)',
    '빠진 문항: 지금은 제출 버튼이 흐려지기만 해 무엇이 빠졌는지 모름 → 제출을 누르면 빠진 문항으로 스크롤하고 error 16 + "이 문항에 답해 주세요"(caption 빨강)',
    '제출 중: 버튼 글 그대로 → 진행 원 20, 흐리게. 제출 실패: 회색 칸에 빨간 error 16 + "설문을 제출하지 못했어요." + "고른 답은 그대로 있어요. 연결을 확인하고 다시 눌러 주세요." + 버튼 "다시 제출하기"',
    '시작 화면(B): 아이콘 원 56(edit, 옅은 파랑) + display 26/35 "마지막으로 사후 설문이 남았어요" + body 회색 한 줄 + 안내 세 줄(calendar·checkCircle·refresh 20)',
    '아래 버튼: 높이 52(lg), 1쪽 "다음 문항 보기" 하나, 2쪽 "이전" 1 : "설문 제출하기" 2',
  ],
  remaining: [
    '예시 카드의 정보 줄 값은 시안에서 첫 예시(출발지 잠실역, 예산 2~3만 원)만 그렸어요. 운영에서는 FeatureVote.tsx 예시 글을 그대로 씁니다.',
    '시작 화면(B)을 넣으려면 SurveyGate에 단계를 하나 더 두어야 해서, 진행자 화면의 "n/20문항" 세는 법은 그대로 두어야 해요.',
    '빠진 문항으로 스크롤하는 동작은 그림이 아니라 운영 코드에서 정해야 해요.',
    '시작 화면 글("마지막으로 사후 설문이 남았어요", "오늘 써 본 기능을 돌아보는 질문이에요.", 안내 세 줄)은 앱에 없던 새 글이라 재원 님께 여쭤 추천 글로 정했어요(12-16).',
    '글자 크게(200%)에서는 버튼을 세로로 쌓고(주 버튼 위) 글이 두 줄로 늘어나게 그렸어요. 운영 Button(Astryx)은 한 줄 말줄임이라 "두 줄 허용"을 더해야 같은 모양이 나와요. 점검표의 아이콘 32·40 표시는 확대 때문에 생긴 것이라 실제 크기는 16·20이에요.',
  ],
};
