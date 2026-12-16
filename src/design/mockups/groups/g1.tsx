/**
 * G1 소개(A02)·첫 화면(A01). 명세 §4 G1, 추천 A.
 * 지금 앱의 연구 고지(국민대학교 연구, 참여 동의 안내)와 토스페이스 출처 표시는 세 안 모두 남깁니다(라이선스·연구 동의).
 */
import {Btn, Chip, Col, Face, Row, SP, T} from '../_shared/parts';
import {PEOPLE} from '../_fixtures/data';
import type {Group} from '../types';
import scenarioArt from '../../../assets/onboarding/scenario.webp';
import {Chat, ChatHeader, IconLine, LargeText, Screen, Step} from './_polish';

const RESEARCH = '국민대학교 테크노디자인전문대학원의 연구예요. 참여에 동의하면 시작하기를 눌러 주세요.';
const TOSSFACE = '이 페이지에는 토스팀에서 제공한 토스페이스가 적용되어 있습니다.';
const LONG_NAME = '플레이스초보탐험가12';

const Eyebrow = () => <T role="caption" weight="bold" tone="accent">플레이스 에이전트 사용성 조사</T>;
const Credit = () => <T role="micro" tone="secondary" isMultiline as="p">{TOSSFACE}</T>;

/* ---------- A 다듬기 ---------- */

/** 그림은 지금 앱의 시나리오 그림(팀이 준 그림)을 한 장만 씁니다. 글자 크게면 연구 안내를 내용 안으로 옮겨 버튼이 가려지지 않게 합니다. */
function IntroA({isLarge}: {isLarge?: boolean}) {
  const research = <T role="caption" tone="secondary" isMultiline as="p" style={{textAlign: isLarge ? undefined : 'center'}}>{RESEARCH}</T>;
  return (
    <Screen top={SP.block} footer={<>{!isLarge && research}<Btn label="시작하기" size="lg" /></>}>
      {!isLarge && <img src={scenarioArt} alt="세 친구가 휴대폰으로 식당을 고르는 그림" style={{width: '100%', aspectRatio: '3 / 2', objectFit: 'cover', borderRadius: 'var(--pa-radius-photo)', display: 'block'}} />}
      <Col gap="chips" style={{marginTop: isLarge ? 0 : SP.block}}>
        <Eyebrow />
        <T role="display" weight="bold" as="h1">{'토요일 모임,\n만날 곳을 함께 정해 봐요'}</T>
      </Col>
      <T role="article" tone="secondary" isMultiline as="p" style={{marginTop: SP.component}}>만날 지역과 식당을 고르고 예약까지 해 볼 거예요. 중간에 짧은 설문이 열려요.</T>
      <Col gap="component" style={{marginTop: SP.block, paddingTop: SP.block, borderTop: '1px solid var(--color-border)'}}>
        <IconLine icon="people">민지·서연 님과 네이버 기록은 체험용이에요. 실제로 예약되지 않아요.</IconLine>
        <IconLine icon="info">답변은 연구에만 쓰고, 누구인지 알 수 있는 정보는 공개하지 않아요.</IconLine>
        {isLarge && research}
      </Col>
      <div style={{marginTop: 'auto', paddingBottom: SP.component}}><Credit /></div>
    </Screen>
  );
}

function EntryA({name = PEOPLE.me.name}: {name?: string}) {
  return (
    <Chat anchor="top" placeholder="누구와 언제 만나는지 알려 주세요">
      <Col gap="block" style={{paddingTop: SP.block}}>
        <T role="display" weight="bold" as="h1">{`${name} 님,\n어디서 만날까요?`}</T>
        <Col gap="component">
          <Row><Chip label="토요일 모임 장소 정하기" isSelected /></Row>
          <T role="body" tone="secondary" isMultiline as="p">이렇게 말해도 돼요: 잠실역 근처 카페 찾아 줘</T>
        </Col>
      </Col>
    </Chat>
  );
}

/* ---------- B 구조 재편: 소개와 첫 화면을 한 화면으로 ---------- */

function MergedB() {
  return (
    <Chat anchor="top" placeholder="누구와 언제 만나는지 알려 주세요" header={<ChatHeader hasDot={false} />}>
      <Col gap="block" style={{paddingTop: SP.chips}}>
        <Face emoji="🍽️" label="접시" />
        <T role="display" weight="bold" as="h1">{`${PEOPLE.me.name} 님,\n토요일 모임 장소를 정해 볼게요`}</T>
        <Col gap="component">
          <T role="caption" weight="bold" tone="secondary">이렇게 정해요</T>
          <Step n={1} title="조건 모으기" sub="출발지와 예산을 알려 주면 민지·서연 님 것과 모아요." />
          <Step n={2} title="지역과 식당 고르기" />
          <Step n={3} title="투표하고 예약하기" />
        </Col>
        <T role="caption" tone="secondary" isMultiline as="p">민지·서연 님과 네이버 기록은 체험용이에요. 실제로 예약되지 않아요. {RESEARCH}</T>
        <Row><Chip label="토요일 모임 장소 정하기" isSelected /></Row>
      </Col>
    </Chat>
  );
}

/* ---------- C 대담: 첫 말풍선이 곧 소개 ---------- */

function FirstMessageC() {
  return (
    <Chat anchor="top" header={<ChatHeader hasDot={false} />} placeholder="궁금한 걸 물어봐도 돼요">
      <Col gap="component" style={{paddingTop: SP.block}}>
        <T role="article" as="p" isMultiline>{`${PEOPLE.me.name} 님, 이번 주 토요일 저녁 7시 모임 장소를 같이 정해 볼게요. 민지·서연 님 조건도 제가 모을게요.`}</T>
        <T role="body" tone="secondary" isMultiline as="p">민지·서연 님과 네이버 기록은 체험용이고, 실제로 예약되지 않아요. 답변은 연구에만 써요.</T>
        <Col gap="chips" style={{marginTop: SP.chips}}>
          <Btn label="시작하기" size="lg" />
          <Btn label="먼저 어떻게 하는지 볼게요" kind="ghost" size="lg" />
        </Col>
      </Col>
    </Chat>
  );
}

export const group: Group = {
  id: 'g1',
  title: '소개·첫 화면',
  pick: 'A',
  why: '설문 참여자가 처음 보는 화면이라 흐름(소개 → 연결 → 첫 화면)은 두고, 안내 세 덩어리를 두 줄로 줄이고 첫 화면 칩을 하나만 채웠어요.',
  now: ['g1-intro', 'g1-entry'],
  caution: 'B·C는 연구 고지와 동의 안내 자리가 바뀌어 법무 확인이 먼저예요(명세 §7-1-3, 4).',
  variants: [
    {
      key: 'A',
      idea: '배치는 그대로, 그림 한 장 + 제목 한 줄로 할 일을 말하고 안내 세 덩어리는 아이콘 줄 2개로',
      refs: 'R01, R02, R48',
      risk: '거의 없음. 연구 기관 이름은 버튼 위 한 줄로 옮겼어요',
      render: () => <IntroA />,
      states: [
        {label: '첫 화면', render: () => <EntryA />},
        {label: '긴 이름(12자)', render: () => <EntryA name={LONG_NAME} />},
        {label: '글자 크게(200%)', render: () => <LargeText><IntroA isLarge /></LargeText>},
      ],
    },
    {
      key: 'B',
      idea: '소개와 첫 화면을 합쳐 탭 한 번 줄이고, 정하는 순서를 번호 3개로',
      refs: 'R01, R09, W04',
      risk: '소개 뒤 연결 순서가 바뀌어 오늘 설문과 비교가 어려워요',
      render: () => <MergedB />,
    },
    {
      key: 'C',
      idea: '빈 화면 없이 그린이가 먼저 말을 거는 첫 말풍선이 소개',
      refs: 'R02, R05, R07',
      risk: '연구 고지가 대화 안으로 들어가 법무 확인과 UT가 필요해요',
      render: () => <FirstMessageC />,
    },
  ],
};
