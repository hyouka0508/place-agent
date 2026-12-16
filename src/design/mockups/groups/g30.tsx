/**
 * G30 중간 설문 패널(StudyPanel) — 배치·간격·버튼·안내 글만. 명세 §4 G12.
 * 문항 글, 보기 글, 척도 수(5), 순서는 src/survey/study.ts를 그대로 불러와 씁니다.
 * 오늘 실제 조사가 돌고 있어서 척도 방향(가로 1→5)을 바꾸는 안에는 risk에 비교 문제를 적습니다.
 */
import {questions, sections, type Section} from '../../../survey/study';
import {AppIcon} from '../../index';
import {AgentSays, Btn, Col, MySays, Row, SP, T} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, LargeText, Turn} from './_polish';
import {Behind, FailLine, HUB, Pair, PanelHead, Scale5, ScaleRows, Segments, Sheet} from './_survey';

type Opts = {section?: Section; index?: number; picked?: number; busy?: boolean; error?: boolean; isLarge?: boolean};
const mainLabel = (section: Section, index: number, error?: boolean) =>
  error ? '다시 제출하기' : index < 2 ? '다음' : section === 'remind' ? '사후 설문 시작하기' : '완료';

/* ---------- A 지금 시트 다듬기(가로 5칸 그대로) ---------- */

function BodyA({section = 'region', index = 0, picked, busy, error, isLarge}: Opts) {
  const item = questions(section)[index];
  return (
    <Sheet label={`${sections[section]} 설문`} top="auto" footer={<Pair prev={index > 0 ? '이전' : undefined} main={mainLabel(section, index, error)} isDisabled={!picked} isBusy={busy} isStacked={isLarge} />}>
      <PanelHead name={`${sections[section]} 설문`} at={index + 1} total={3} />
      <Col gap="block" style={{paddingInline: SP.gutter, paddingTop: SP.tight}}>
        <Col gap="text">
          <T role="subtitle" weight="bold" as="h2" isMultiline>{item.ko}</T>
          {index === 0 && !error && <T role="caption" tone="secondary" isMultiline>방금 본 화면을 떠올리며 골라 주세요. 접으면 다시 볼 수 있어요.</T>}
        </Col>
        <Scale5 item={item} picked={picked} />
        {error && <FailLine what="답변을 저장하지 못했어요." kept="고른 답은 그대로 있어요." how="연결을 확인하고 다시 제출해 주세요." />}
      </Col>
    </Sheet>
  );
}
const PanelA = (o: Opts) => (
  <div style={{position: 'relative', height: '100%'}}>
    <Behind isLarge={o.isLarge} />
    <BodyA {...o} />
  </div>
);

/** 접힌 상태: 시트가 머리 줄(44)만 남기고 내려가 방금 본 화면을 가리지 않습니다. 뒤를 어둡게 하지 않습니다. */
function FoldedA() {
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Behind />
      <div role="dialog" aria-label="중간 장소 설문" style={{position: 'absolute', insetInline: 0, bottom: 0, zIndex: 5, borderRadius: '24px 24px 0 0', backgroundColor: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-2)', paddingTop: 8, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)'}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, backgroundColor: 'var(--pa-color-radio-border)', margin: '0 auto'}} />
        <PanelHead name={`${sections.region} 설문`} at={1} total={3} isOpen={false} />
      </div>
    </div>
  );
}

/* ---------- B 질문을 위에, 답을 엄지 자리에(세로 척도) ---------- */

function PanelB({section = 'region', index = 0, picked}: Opts) {
  const item = questions(section)[index];
  return (
    <div style={{position: 'relative', height: '100%'}}>
      <Behind />
      <Sheet label={`${sections[section]} 설문`} top={160} footer={<Pair prev={index > 0 ? '이전' : undefined} main={mainLabel(section, index)} isDisabled={!picked} />}>
        <Col gap="component" style={{paddingInline: SP.gutter, paddingTop: SP.tight}}>
          <Row style={{justifyContent: 'space-between'}}>
            <T role="caption" weight="bold" tone="secondary">{`${sections[section]} 설문 · ${index + 1}/3`}</T>
            <button type="button" aria-label="설문 접기" style={{minHeight: 'var(--pa-touch-target)', minWidth: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', background: 'none', border: 0, padding: 0}}>
              <AppIcon name="chevronDown" size="md" tone="secondary" />
            </button>
          </Row>
          <Segments total={3} done={index + 1} />
        </Col>
        <Col style={{flex: 1, paddingInline: SP.gutter, paddingTop: SP.section}}>
          <T role="title" weight="bold" as="h2" isMultiline>{item.ko}</T>
          <span style={{flex: 1}} />
          <ScaleRows item={item} picked={picked} />
        </Col>
      </Sheet>
    </div>
  );
}

/* ---------- C 대화 속 설문 카드: 답하면 정보 줄로 접혀 기록으로 남음 ---------- */

function AnsweredRows({section, upto, values}: {section: Section; upto: number; values: number[]}) {
  return (
    <Col gap="text" style={{padding: SP.component, borderRadius: 'var(--pa-radius-field)', backgroundColor: 'var(--color-background-muted)'}}>
      {questions(section).slice(0, upto).map((q, i) => (
        <Row key={q.id} gap="component" align="flex-start">
          <T role="caption" tone="secondary" style={{width: 32, flexShrink: 0, fontVariantNumeric: 'tabular-nums'}}>{`${i + 1}번`}</T>
          <T role="caption" tone="secondary" isMultiline style={{flex: 1}}>{q.ko}</T>
          <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{`${values[i]}점`}</T>
        </Row>
      ))}
    </Col>
  );
}

function CardC({section = 'region', index = 0, picked, values = [], isDone, error}: Opts & {values?: number[]; isDone?: boolean}) {
  const item = questions(section)[Math.min(index, 2)];
  return (
    <div role="group" aria-label={`${sections[section]} 설문`} style={{border: '1px solid var(--color-border)', borderRadius: 'var(--radius-page, 16px)', padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component, backgroundColor: 'var(--color-background-surface, #fff)'}}>
      <Row style={{justifyContent: 'space-between'}}>
        <Row gap="text"><AppIcon name="edit" size="sm" tone="secondary" /><T role="caption" weight="bold" tone="secondary">{sections[section]} 설문</T></Row>
        {isDone ? <T role="caption" weight="bold" tone="positive">3문항 답했어요</T> : <T role="caption" weight="bold" style={{fontVariantNumeric: 'tabular-nums'}}>{index + 1}/3</T>}
      </Row>
      {index > 0 && <AnsweredRows section={section} upto={isDone ? 3 : index} values={values} />}
      {!isDone && (
        <>
          <T role="label" weight="bold" as="h3" isMultiline>{item.ko}</T>
          <Scale5 item={item} picked={picked} height={44} />
          {error && <FailLine what="답변을 저장하지 못했어요." kept="고른 답은 그대로 있어요." how="다시 제출해 주세요." />}
          <Row gap="chips">
            {index > 0 && <div style={{flex: 1}}><Btn label="이전" kind="secondary" /></div>}
            <div style={{flex: 2}}><Btn label={mainLabel(section, index, error)} isDisabled={!picked} /></div>
          </Row>
        </>
      )}
    </div>
  );
}

function ChatC(o: Opts & {values?: number[]; isDone?: boolean; after?: boolean}) {
  return (
    <Chat placeholder={o.isDone ? '다른 지역이 좋으면 말해 주세요' : '설문에 답하면 이어서 이야기해요'}>
      <Turn>
        <AgentSays>{`${HUB.name}로 모이면 세 분 모두 ${HUB.longest}분 안에 와요.`}</AgentSays>
      </Turn>
      <Row gap="component" aria-hidden>
        <span style={{flex: 1, height: 1, backgroundColor: 'var(--color-border)'}} />
        <T role="micro" tone="secondary">여기부터 설문이에요</T>
        <span style={{flex: 1, height: 1, backgroundColor: 'var(--color-border)'}} />
      </Row>
      <Turn>
        <T role="body" tone="secondary" isMultiline as="p">방금 본 중간 장소 추천을 떠올리며 답해 주세요.</T>
        <CardC {...o} />
      </Turn>
      {o.after && (
        <>
          <MySays>{`좋아요, ${HUB.name}로 할게요`}</MySays>
          <AgentSays>{`그럼 ${HUB.name} 근처 식당을 찾아볼게요.`}</AgentSays>
        </>
      )}
    </Chat>
  );
}

export const group: Group = {
  id: 'g30',
  title: '중간 설문 패널',
  pick: 'A',
  chosen: 'A',
  chosenNote: '추천대로(재원 님).',
  why: '오늘 실제 조사가 돌고 있어요. A는 척도 방향(가로 1→5)과 버튼 흐름이 지금과 같아 앞뒤 응답을 그대로 비교할 수 있으면서, 칸·글자·버튼·실패 안내의 거친 부분은 모두 고쳐요. C는 다음 회차에 시험해 볼 만한 과감한 안이에요.',
  now: ['g30-connect', 'g30-remind-last', 'g30-folded'],
  nowNote: '지금 패널은 머리 줄에 검은 포커스 테두리가 늘 보이고(열 때 접기 버튼에 포커스를 옮김), 척도 칸은 선 있는 흰 칸, 끝 이름은 13px예요.',
  variants: [
    {
      key: 'A',
      idea: '지금 시트 구조 그대로: 머리 줄 44 접기, 질문 18/24, 가로 5칸(회색 채움, 고르면 파랑), 이전 1 : 다음 2',
      refs: 'R(설문) HowWeFeel·Pillyze 한 문항 화면, 당근 5칸 탭, HIG 시트, 네이버 버드 실패 안내 순서',
      risk: '척도 방향·문항 순서·버튼 이름이 같아 비교 문제는 없어요. 시트가 화면 아래 절반을 가려 방금 본 카드는 접어야 다시 보여요.',
      render: () => <PanelA index={0} />,
      states: [
        {label: '고른 뒤', render: () => <PanelA index={0} picked={4} />},
        {label: '마지막 섹션 끝 문항', render: () => <PanelA section="remind" index={2} picked={5} />},
        {label: '접힘', render: () => <FoldedA />},
        {label: '보내는 중', render: () => <PanelA index={2} picked={3} busy />},
        {label: '저장 실패', render: () => <PanelA index={2} picked={3} error />},
        {label: '글자 크게(200%), 끝 문항', render: () => <LargeText><PanelA section="remind" index={2} picked={2} isLarge /></LargeText>},
      ],
    },
    {
      key: 'B',
      idea: '시트를 위로 올려 질문을 크게(20/27) 위에 두고, 답은 엄지가 닿는 아래쪽 세로 다섯 줄(5가 위). 진행은 세 칸 막대',
      refs: 'Planfit 엄지 영역 답, Pillyze 보기 줄, 토스 한 화면 한 질문',
      risk: '척도가 가로에서 세로로 바뀌고 5가 위로 가요. 오늘까지 모인 응답과 점수 분포를 바로 비교하기 어려워 이번 회차에는 쓰지 않는 게 좋아요. 시트가 화면 대부분을 가려요.',
      render: () => <PanelB index={0} />,
      states: [
        {label: '고른 뒤', render: () => <PanelB index={1} picked={4} />},
        {label: '마지막 문항', render: () => <PanelB section="remind" index={2} picked={5} />},
      ],
    },
    {
      key: 'C',
      idea: '설문을 시트 대신 대화 속 카드로: 방금 본 카드 바로 아래에서 답하고, 답한 문항은 회색 정보 줄(1번 · 4점)로 접혀 기록으로 남아요',
      refs: '네이버 버드 대화 속 입력 폼(보낸 뒤 정보 줄로 접힘)과 "여기까지 읽었어요" 구분선, Planfit',
      risk: '척도 방향은 그대로지만 화면을 가리지 않아 응답 맥락이 지금(시트)과 달라요. 입력창을 막아 두어야 설문을 건너뛰지 않아서, 설문 중엔 입력창 자리 글을 바꿔 안내해요.',
      render: () => <ChatC index={0} />,
      states: [
        {label: '둘째 문항(첫 답이 접힘)', render: () => <ChatC index={1} picked={4} values={[4]} />},
        {label: '셋째 문항 저장 실패', render: () => <ChatC index={2} picked={3} values={[4, 5]} error />},
        {label: '세 문항을 다 답한 뒤', render: () => <ChatC index={3} values={[4, 5, 3]} isDone after />},
      ],
    },
  ],
  caution: '문항 글과 척도 값(1~5, 양 끝 이름)은 study.ts 그대로예요. B는 척도 방향이 바뀌어 이번 회차 응답과 비교가 흔들려요.',
  details: [
    '[움직임] 패널 등장: 지역 카드의 다음 단계에서 시트가 아래에서 300ms(enter-expressive)로 올라오고 뒤 막 0→32%. 접기 버튼·아래로 끌기(높이 25% 또는 휙)면 200ms(exit)로 접힌 줄이 됨. 위로는 5%만 따라옴(MotionSheet와 같은 값)',
    '[움직임] 척도 칸: 누르는 동안 0.97배 100ms, 파랑 채움·흰 숫자 150ms. 다음 문항은 같은 패널 안에서 200ms 겹쳐 바뀌고, 칸 진행 막대 색도 150ms',
    '[움직임] 보내는 중: 300ms 안에 끝나면 진행 원이 안 보임. 6초 넘으면 버튼 위 한 줄이 "조금 오래 걸리고 있어요"(useWaitStage). 실패 안내 상자는 150ms로 나타남',
    '[움직임] 마지막 문항을 보내면 패널이 200ms로 내려가고 대화로 돌아옴. 움직임 줄이기면 위치 변화 없이 투명도 150ms만',
    '[2차] 뒤 화면: 옛 지역 카드(교대역 · 가장 먼 분 44분 + 사람 세 줄) → 고른 G5 C 모양(지도 232 + "교대역 근처 · 가장 먼 분 44분" 칸 + 사당 끝자락 + "교대로 정하기"), 값은 places/data 그대로',
    '[2차] 머리 줄: 줄 전체 버튼 + "접기" caption + chevron 16 → G4 A 시트 머리처럼 왼쪽 "중간 장소 설문 1/3"(caption 13 B), 오른쪽 글 버튼 "접기"(body 14 B 회색, 누르는 영역 44)',
    '[2차] 시트 그림자 --pa-shadow-3 → --pa-shadow-2(정한 것 13), 옆 마진 16',
    '[2차] 저장 실패 글: 제목 마침표 빼고 body 14 B 빨강, 아래 줄 caption 13 → body 14 회색(G4 A 대화 오류와 같은 짜임)',
    '[2차] 글자 크게(200%): "이전 | 사후 설문 시작하기" 한 줄 → 주 버튼 위·이전 아래로 쌓고 글은 두 줄까지(잘리던 "사후 설문 시작…" 고침)',
    '시트 바탕: 지금 흰 시트 그대로(정한 것 10, 유리 없음). 위 모서리 24, 손잡이 36×5, 뒤 어둡게 32%',
    '머리 줄 "중간 장소 설문 1/3"(전부 파랑 13 B) → 섹션 이름 caption 13/18 회색 B + 번호만 검정, 오른쪽에 글 버튼 "접기"',
    '머리 줄 높이 지금 약 40 → 44(--pa-touch-target). 펼칠 때 검은 포커스 테두리가 늘 보이던 것 → 키보드로 왔을 때만(:focus-visible)',
    '질문 글: --pa-font-size-title-sm 18에 행간 1.45(26) → subtitle 18/24 B(글자 역할)',
    '첫 문항 아래 안내 한 줄 추가(caption 13/18 회색): "방금 본 화면을 떠올리며 골라 주세요. 접으면 다시 볼 수 있어요." 문항 글은 그대로',
    '척도 칸: 흰 바탕+1px 선, 고르면 옅은 파랑 바탕+파랑 선 → 회색 채움(--color-background-muted)·선 없음·모서리 --pa-radius-field, 고르면 파랑 채움+흰 숫자. 높이 52 그대로, 칸 사이 8(--pa-space-between-chips), 숫자 label 16/22 B 고정폭 숫자',
    '양 끝 이름: 13 회색 → micro 12/16 회색, 칸 바로 아래 6(--pa-space-between-text). 가운데 점수에는 이름을 붙이지 않음(지금과 같음)',
    '문항과 척도 사이 지금 약 24 → 20(--pa-space-block), 척도와 버튼 사이 12(--pa-space-component), 버튼 아래 16+8',
    '버튼: "이전" 회색 1 : 주 버튼 파랑 2, 높이 52(lg). 첫 문항은 "다음" 하나를 꽉 차게. 답을 고르기 전엔 흐린 파랑(지금과 같음)',
    '보내는 중: 버튼 글이 그대로 남아 두 번 누를 수 있음 → 주 버튼 자리에 진행 원 20, 흐리게(60%)',
    '저장 실패: 버튼 위 빨간 글 한 줄 → 회색 칸(--color-background-muted)에 error 16(SEED) 빨강 + "답변을 저장하지 못했어요." 빨강 B + "고른 답은 그대로 있어요. 연결을 확인하고 다시 제출해 주세요."(안 된 것→바뀐 것 없음→다시 하기)',
    '접힘: 시트가 머리 줄만 남기고 내려가고 뒤를 어둡게 하지 않음. 오른쪽 글 버튼이 "펼치기"로 바뀜',
    '척도 접근성: role=radiogroup(이름=문항 글), 칸마다 role=radio, 읽는 이름 "4점", 양 끝은 "1점, 매우 싫어요"',
  ],
  remaining: [
    '글자 크게(200%) 상태에서 시트 뒤(어둡게 가린 곳) 입력창 자리 글 "다른 지역이 좋으면 말해 주세요"가 한 줄 말줄임으로 잘려요. 공통 입력창(_shared Composer)이 한 줄이라서이고, 큰 글자에서 두 줄을 허용할지는 통합 담당이 정할 일이에요.',
    '뒤 화면 지역 카드는 G5 C 코드를 옮겨 그렸어요(g5.tsx의 CardC가 내보내지지 않아서). 장소 작업이 CardC를 내보내 주면 그대로 불러 쓰게 바꿀 수 있어요.',
    '포커스 테두리 고침(:focus-visible)은 운영 StudyPanel.tsx를 고쳐야 해서 시안에서는 모양만 보여요.',
    '끝 이름 말투가 섞여 있어요(study.ts 해요체 "매우 그래요" / v2 items.json ~다 체). 문항 글이라 그대로 두었고 팀이 정할 것이에요.',
    '설문 중 뒤로 가기(useBackClose)는 지금처럼 접기로 두었어요. 시안에는 그리지 않았어요.',
    'C안은 설문 중 입력창을 막는 규칙이 필요해요. 막지 않으면 설문 없이 대화를 이어 갈 수 있어요.',
    '1판 사전 설문(SurveyScreen)·피드백 화면은 2판에서 열리지 않아 이번 시안에서 뺐어요.',
    '글자 크게(200%)에서는 버튼을 세로로 쌓고(주 버튼 위) 글이 두 줄로 늘어나게 그렸어요. 운영 Button(Astryx)은 한 줄 말줄임이라 "두 줄 허용"을 더해야 같은 모양이 나와요. 점검표의 아이콘 32·40 표시는 확대 때문에 생긴 것이라 실제 크기는 16·20이에요.',
  ],
};
