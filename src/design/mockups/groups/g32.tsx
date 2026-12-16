/**
 * G32 설문 끝·불러오기 화면(SurveyGate의 done·ended·불러오는 중·불러오기 실패).
 * 문항은 없고 안내 글만 있는 화면입니다. "참여해 주셔서 감사해요", "답변을 모두 제출했어요. 이제 창을 닫아도 돼요."는 지금 글을 그대로 씁니다.
 */
import {mascotMedia} from '../../../assets';
import {sections, sequence} from '../../../survey/study';
import {AppIcon} from '../../index';
import {AgentSays, Btn, Col, MockCard, Row, SP, T, Toast} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, LargeText, Screen, Spinner, Turn} from './_polish';
import {FailLine, IconDisc} from './_survey';

type Kind = 'done' | 'ended' | 'loading' | 'failed';
const COUNT: Record<string, number> = {connect: 3, region: 3, merge: 3, picks: 3, remind: 3, post: 5};
const SENT_AT = '오후 7:42';

/* ---------- A 지금 가운데 정렬 다듬기 ---------- */

function CenterA({kind}: {kind: Kind}) {
  const body = {
    done: {icon: <IconDisc icon="checkCircle" tone="onAccent" size={56} />, title: '참여해 주셔서 감사해요', sub: '답변을 모두 제출했어요. 이제 창을 닫아도 돼요.'},
    ended: {icon: <IconDisc icon="flag" size={56} />, title: '이번 조사는 여기서 마칠게요', sub: '참여해 주셔서 감사해요. 이제 창을 닫아도 돼요.'},
    loading: {icon: <Spinner size={24} />, title: '설문을 불러오고 있어요', sub: ''},
    failed: {icon: <IconDisc icon="error" size={56} />, title: '설문을 불러오지 못했어요', sub: '지금까지 답한 내용은 그대로 있어요.\n연결을 확인하고 다시 불러와 주세요.'},
  }[kind];
  return (
    <Screen top="0" footer={kind === 'failed' ? <Btn label="다시 불러오기" size="lg" /> : undefined}>
      <Col gap="block" style={{flex: 1, alignItems: 'center', justifyContent: 'center', textAlign: 'center'}}>
        {body.icon}
        <Col gap="text" style={{alignItems: 'center'}}>
          <T role="title" weight="bold" as="h1">{body.title}</T>
          {body.sub && <T role="body" tone="secondary" isMultiline>{body.sub}</T>}
        </Col>
      </Col>
    </Screen>
  );
}

/* ---------- B 큰 캐릭터 + 결과 한 줄 + 보낸 답변 요약 ---------- */

function SentList() {
  return (
    <div style={{borderRadius: 'var(--radius-page, 16px)', backgroundColor: 'var(--color-background-muted)', padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
      <Row style={{justifyContent: 'space-between', flexWrap: 'wrap', rowGap: SP.tight, columnGap: SP.chips}}>
        <T role="label" weight="bold" style={{whiteSpace: 'nowrap'}}>보낸 답변</T>
        <T role="caption" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`20문항 · ${SENT_AT}`}</T>
      </Row>
      <Col gap="chips">
        {sequence.map((s) => (
          <Row key={s} gap="chips">
            <AppIcon name="check" size="sm" tone="positive" />
            <T role="body" style={{flex: 1}}>{s === 'post' ? '사후 설문' : `${sections[s]} 설문`}</T>
            <T role="body" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`${COUNT[s]}/${COUNT[s]}`}</T>
          </Row>
        ))}
      </Col>
    </div>
  );
}

/** 캐릭터 그림은 흰 바탕(254)이 깔린 정사각형이라, 가장자리를 둥글게 흐려(마스크) 네모 테두리가 보이지 않게 합니다. */
const FEATHER = 'radial-gradient(circle at 50% 50%, #000 58%, transparent 71%)';

function HeroB({kind}: {kind: Kind}) {
  const img = kind === 'failed' ? mascotMedia.Tired : kind === 'loading' ? mascotMedia.Thinking : mascotMedia.Enjoying;
  /* 글은 지금 SurveyGate 글 그대로: 제목은 늘 "참여해 주셔서 감사해요", 아래 줄만 끝난 까닭에 따라 바뀝니다. */
  const text = {
    done: ['참여해 주셔서 감사해요', '답변을 모두 제출했어요. 이제 창을 닫아도 돼요.'],
    ended: ['참여해 주셔서 감사해요', '이번 조사는 여기서 마칠게요.'],
    loading: ['설문을 불러오는 중', ''],
    failed: ['설문을 불러오지 못했어요', '지금까지 답한 내용은 그대로 있어요.\n연결을 확인하고 다시 불러와 주세요.'],
  }[kind];
  return (
    <Screen top="calc(var(--pa-space-section) * 3)" footer={kind === 'failed' ? <Btn label="다시 불러오기" size="lg" /> : undefined}>
      <Col gap="block" style={{alignItems: 'center', textAlign: 'center'}}>
        <img src={img.image} alt="" width={128} height={128} style={{display: 'block', WebkitMaskImage: FEATHER, maskImage: FEATHER}} />
        <Col gap="text" style={{alignItems: 'center'}}>
          <T role="display" weight="bold" as="h1" isMultiline>{text[0]}</T>
          {text[1] && <T role="body" tone="secondary" isMultiline>{text[1]}</T>}
        </Col>
        {kind === 'loading' && <Spinner size={20} />}
      </Col>
      {kind === 'done' && <div style={{marginTop: SP.section}}><SentList /></div>}
    </Screen>
  );
}

/* ---------- C 대화 안에서 끝내기(화면을 바꾸지 않음) ---------- */

function ChatEndC({isToast}: {isToast?: boolean}) {
  return (
    <Chat placeholder="조사가 끝나 더 보낼 수 없어요" overlay={isToast ? <Toast text="답변을 모두 보냈어요" icon="check" /> : undefined}>
      <Turn>
        <AgentSays>오늘 약속은 교대역 근처 식당으로 정했어요. 저녁 6시 25분에 출발 알림을 보낼게요.</AgentSays>
      </Turn>
      <Turn>
        <MockCard>
          <Col gap="component">
            <Row gap="component">
              <IconDisc icon="checkCircle" tone="onAccent" />
              <Col gap="tight" style={{flex: 1}}>
                <T role="subtitle" weight="bold" as="h3">참여해 주셔서 감사해요</T>
                <T role="caption" tone="secondary" style={{fontVariantNumeric: 'tabular-nums'}}>{`설문 6개, 20문항 · ${SENT_AT} 제출`}</T>
              </Col>
            </Row>
            <T role="body" tone="secondary" isMultiline as="p">답변을 모두 제출했어요. 이제 창을 닫아도 돼요.</T>
          </Col>
        </MockCard>
        {isToast && <div aria-hidden style={{height: 56}} />}
      </Turn>
    </Chat>
  );
}

function ChatFailC() {
  return (
    <Chat placeholder="설문을 다시 불러와 주세요">
      <Turn>
        <FailLine what="설문을 불러오지 못했어요." kept="지금까지 답한 내용은 그대로 있어요." how="아래 버튼으로 다시 불러와 주세요." />
        <Btn label="다시 불러오기" kind="secondary" />
      </Turn>
    </Chat>
  );
}

export const group: Group = {
  id: 'g32',
  title: '설문 끝·불러오기 화면',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '끝 화면은 "정말 다 보냈나"가 가장 궁금한 순간이에요. B는 큰 결과 한 줄 아래에 보낸 설문 여섯 개를 체크로 보여 줘 안심하게 하고, 캐릭터로 지금 느낌을 지켜요. 불러오기 실패도 같은 틀이라 놀라지 않아요.',
  now: ['g32-done', 'g32-ended'],
  nowNote: '지금 끝 화면은 lucide 체크 아이콘 20과 18/14 글 두 줄이 화면 가운데에 작게 떠 있어요. 불러오는 중·불러오기 실패는 사진을 찍지 못했어요(SurveyGate의 Spinner·"다시 불러오기").',
  variants: [
    {
      key: 'A',
      idea: '지금 가운데 정렬 그대로: 아이콘 원 56(SEED checkCircle, 파랑 채움) + 제목 20/27 + 회색 한 줄, 실패만 아래 꽉 찬 버튼',
      refs: '토스 송금 완료(가운데 아이콘·한 줄), README §10',
      risk: '바꾸는 것이 적어요. 무엇을 보냈는지는 여전히 보이지 않아요.',
      render: () => <CenterA kind="done" />,
      states: [
        {label: '조사 끝남', render: () => <CenterA kind="ended" />},
        {label: '불러오는 중', render: () => <CenterA kind="loading" />},
        {label: '불러오기 실패', render: () => <CenterA kind="failed" />},
      ],
    },
    {
      key: 'B',
      idea: '큰 캐릭터 128 + 결과 26/35 + 다음 일 한 줄, 그 아래 "보낸 답변" 회색 판에 설문 여섯 개를 체크·문항 수로',
      refs: '네이버 버드 준비 완료 화면(큰 캐릭터, 결과 한 줄, 회색 설명), 토스 완료 화면의 요약 판',
      risk: '캐릭터 그림이 끝 화면마다 들어가 무거워 보일 수 있어요. 보낸 시각은 서버 저장 시각을 써야 해요.',
      render: () => <HeroB kind="done" />,
      states: [
        {label: '조사 끝남', render: () => <HeroB kind="ended" />},
        {label: '불러오는 중', render: () => <HeroB kind="loading" />},
        {label: '불러오기 실패', render: () => <HeroB kind="failed" />},
        {label: '글자 크게(200%)', render: () => <LargeText><HeroB kind="done" /></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '화면을 바꾸지 않고 대화 맨 아래에 끝 카드와 토스트(어두운 유리 알약)를 띄우고, 입력창 자리 글로 끝났음을 알림',
      refs: '네이버 버드 대화 속 결과 카드, §2-7 완료 토스트',
      risk: '대화가 이어지는 것처럼 보여 참여자가 더 입력하려 할 수 있어요. 진행자가 다음 사람을 받을 때 화면을 초기화해야 해요.',
      render: () => <ChatEndC isToast />,
      states: [
        {label: '토스트가 사라진 뒤', render: () => <ChatEndC />},
        {label: '불러오기 실패', render: () => <ChatFailC />},
      ],
    },
  ],
  details: [
    '[움직임] 불러오는 중 → 끝·실패 화면은 같은 자리에서 200ms 겹쳐 바뀜. 300ms 안에 불러오면 불러오는 중 화면을 아예 안 보여 주고, 6초 넘으면 아래 줄이 "조금 오래 걸리고 있어요"',
    '[움직임] 끝 화면 체크 원은 pop(0.6→1, 250ms, 살짝 튐) 한 번만. 축하 그림·폭죽 없음. 창을 닫으면 아래로 내려감(down 250ms)',
    '[움직임] 대화 안 끝 토스트(C)는 MotionToast: 입력창 위에서 12px 올라오며 250ms, 3초 뒤 200ms로 사라짐',
    '[2차] 글을 지금 SurveyGate 글로 되돌림: 조사 끝남 제목 "이번 조사는 여기서 마칠게요" → "참여해 주셔서 감사해요" + 아래 줄 "이번 조사는 여기서 마칠게요.", 불러오는 중 "설문을 불러오고 있어요" + "잠시만 기다려 주세요." → "설문을 불러오는 중"(새 글 뺌)',
    '[2차] 캐릭터 128: 흰 바탕 네모가 보이던 것(mix-blend) → 가장자리를 둥글게 흐리는 마스크(원 58%~71%)로 네모 테두리를 지움',
    '[2차] 간격: 캐릭터와 제목 32 → 20, 제목과 설명 12 → 6, 보낸 답변 줄 사이 6 → 8(정한 것 13)',
    '끝 아이콘: lucide CircleCheck 20 파랑 → SEED checkCircle 20을 파랑 채움 원 56 안에(A) / 캐릭터 Enjoying 128(B)',
    '제목: 18 B → title 20/27 B(A), display 26/35 B(B). 마침표 없는 제목형으로("이번 조사는 여기서 마칠게요")',
    '설명: 14 회색 → body 14/22 회색 두 줄 이내, 제목 아래 6(--pa-space-between-text)',
    '조사 끝남: 제목만 있고 설명이 없음 → "참여해 주셔서 감사해요. 이제 창을 닫아도 돼요." 한 줄 추가, 아이콘 flag',
    '보낸 답변 판(B): 회색 채움(--color-background-muted) 모서리 16, 안쪽 16. 줄마다 check 16 초록 + "온보딩 설문" body + "3/3" 회색 고정폭 숫자, 머리 "보낸 답변" + "20문항 · 오후 7:42"(정보 줄 시간 표기)',
    '불러오는 중: Spinner + "설문을 불러오는 중" → 캐릭터 Thinking + 같은 글 "설문을 불러오는 중" + 진행 원 20',
    '불러오기 실패: "설문을 불러오지 못했어요." + 버튼 → 안 된 것("설문을 불러오지 못했어요") → 바뀐 것 없음("지금까지 답한 내용은 그대로 있어요.") → 다시 하기("연결을 확인하고 다시 불러와 주세요." + 아래 꽉 찬 "다시 불러오기" 52)',
    '가운데 정렬 덩어리를 화면 정중앙 → 위에서 96(--pa-space-section ×3)부터 시작해 엄지 쪽 버튼과 겹치지 않게(B)',
  ],
  remaining: [
    '보낸 시각과 설문별 문항 수는 시안 값이에요. 운영에서는 저장된 기록에서 읽어야 해요.',
    '창 닫기는 브라우저가 막는 경우가 많아 버튼을 두지 않았어요. 진행자가 다음 사람을 받는 방법은 G33·G34(진행자 화면)에서 다뤄요.',
    '캐릭터 그림(mascotMedia)은 흰 바탕이 깔린 정사각형이라 시안에서는 마스크로 가장자리를 흐렸어요. 운영에서는 바탕 없는 그림(투명 PNG)을 쓰는 게 깔끔해요.',
    'C의 토스트는 2.4초 뒤 사라지는 움직임이라 정지 그림 두 장으로 나눠 그렸어요.',
  ],
};
