/**
 * G7 후보 카드(RecommendCard·CandidateCard). 명세 §4 G7. 추천 B.
 * 후보는 실제 교대 추천 순서(유성옥·다선칼국수·가츠오, 더 받으면 미테이블·바다사랑).
 * 세 안은 구조가 다릅니다: A 지금 틀(지도 + 같은 무게 카드 3장) 다듬기 / B 1순위 크게 + 2·3순위 줄 한 묶음 / C 카드를 옆으로 넘기며 이유를 그 자리에서 펼치기.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {AgentProgressLine, AgentSays, Btn, Chip, Col, Hairline, MockCard, MySays, Photo, RankDot, Row, T, Tag} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, ChatHeader, LargeText, Turn} from './_polish';
import {CANDIDATES, LONG_NAME, PIN_XY, type Candidate} from './places/data';
import {photo} from '../_fixtures/data';
import {PlacesMap} from './places/map';
import {CandRow, CardError, FOR_WHOM, FitLine, NewBadge, PageDots, PeekEdge, PhotoPill, PressRow, Skel, SnackBar, clamp2, metaLine} from './places/ui';

const top3 = CANDIDATES.slice(0, 3);
const [YU, , GATSU, MITABLE] = CANDIDATES;
const PH = '더 조용한 곳처럼 말해도 돼요';
const Frame = ({children, anchor, overlay}: {children: ReactNode; anchor?: 'top' | 'bottom'; overlay?: ReactNode}) => (
  <Chat placeholder={PH} anchor={anchor} overlay={overlay}><Turn>{children}</Turn></Chat>
);

/* ================= A: 지금 틀 다듬기 ================= */

/** 지금 CandidateCard: 사진 왼쪽(min(32%,120) → 108) + 오른쪽 글. */
function CardA({c, rank}: {c: Candidate; rank: number}) {
  return (
    <MockCard style={{flexShrink: 0}}>
      <Row gap="component" align="flex-start">
        <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={108} />
        <Col gap="text" style={{flex: 1}}>
          <Row gap="text">
            <Tag label={`${rank}순위`} tone={rank === 1 ? 'solid' : 'neutral'} />
            <T role="caption" tone="secondary">{c.category}</T>
          </Row>
          <T role="label" weight="bold" style={clamp2}>{c.name}</T>
          <T role="body" tone="secondary" isMultiline>{FOR_WHOM[c.id]}</T>
          <FitLine c={c} role="caption" />
        </Col>
      </Row>
      <Row gap="chips" style={{marginTop: 'var(--pa-space-component)'}}>
        <div style={{flex: 1}}><Btn label="자세히 보기" kind="outline" size="sm" /></div>
        <div style={{flex: 1}}><Btn label="추천한 이유" kind="secondary" size="sm" /></div>
      </Row>
    </MockCard>
  );
}

const pinsFor = (list: Candidate[], on?: number) =>
  list.map((c, i) => ({n: i + 1, at: PIN_XY[c.id], name: c.short, isOn: on === i + 1}));

function ListA({end}: {end?: boolean}) {
  return (
    <>
      {!end && (
        <>
          <AgentSays>교대역 근처에서 세 분 조건에 맞는 곳 3곳을 찾았어요.</AgentSays>
          <PlacesMap mode="places" label="교대역과 후보 3곳 위치를 나타낸 지도" pins={pinsFor(top3)} expandLabel="후보 지도 크게 보기" />
        </>
      )}
      {top3.map((c, i) => (!end || i > 0) && <CardA key={c.id} c={c} rank={i + 1} />)}
      {end && (
        <>
          <Btn label="후보 3곳 비교하고 투표하기" size="lg" />
          <div><Chip label="후보 더 받기" /></div>
        </>
      )}
    </>
  );
}

/* ================= B: 1순위 크게 + 2·3순위 줄 (고른 안) ================= */

/** 1순위: 대표 사진 3:2 → 이유 → 이름 → 종류·위치·가격 → 조건 충족 줄(누르면 추천 근거). 사진·이름을 누르면 상세보기. */
function Big({c, noPhoto, name}: {c: Candidate; noPhoto?: boolean; name?: string}) {
  const n = name ?? c.name;
  return (
    <Col gap="component">
      <PressRow label={`1순위 ${n} 상세보기`} style={{display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 'var(--pa-space-component)'}}>
        <Photo src={noPhoto ? undefined : photo(c.id)} alt={`${n} 사진`} ratio="3 / 2">
          <RankDot n={1} style={{position: 'absolute', left: 12, top: 12}} />
        </Photo>
        <Col gap="tight">
          <T role="caption" weight="medium" tone="accent">{c.reason}</T>
          <T role="subtitle" weight="bold" as="h3" style={clamp2}>{n}</T>
          <T role="body" tone="secondary" style={{marginTop: 'var(--pa-space-tight)'}}>{`${c.category} · ${metaLine(c)}`}</T>
        </Col>
      </PressRow>
      <PressRow label={`${c.short} 추천 근거 보기`} style={{justifyContent: 'space-between', flexWrap: 'wrap', rowGap: 'var(--pa-space-tight)', minHeight: 'var(--pa-touch-target)', paddingInline: 'var(--pa-space-component)', paddingBlock: 'var(--pa-space-between-chips)', borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--color-background-muted)'}}>
        <div style={{flex: '1 1 160px', minWidth: 0}}><FitLine c={c} isStacked /></div>
        <Row gap="tight" style={{flexShrink: 0, marginInlineStart: 'auto', gap: 'var(--pa-icon-gap-sm)'}}>
          <T role="body" tone="secondary">추천 근거</T>
          <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
        </Row>
      </PressRow>
    </Col>
  );
}

type BProps = {list?: Candidate[]; noPhoto?: boolean; longName?: boolean; appendFrom?: number; isEmptyPhoto?: boolean};

function ListB({list = top3, noPhoto, longName, appendFrom = 0}: BProps) {
  const [first, ...rest] = list;
  const rows = appendFrom ? list.slice(appendFrom) : rest;
  const rankOf = (c: Candidate) => list.indexOf(c) + 1;
  return (
    <MockCard style={{flexShrink: 0}}>
      {!appendFrom && <Big c={first} noPhoto={noPhoto} name={longName ? LONG_NAME : undefined} />}
      {!appendFrom && <Hairline style={{marginTop: 'var(--pa-space-component)'}} />}
      <Col gap="tight">
        {rows.map((c, i) => (
          <div key={c.id}>
            {i > 0 && <Hairline />}
            <CandRow c={c} rank={rankOf(c)} noPhoto={noPhoto && i === 0} badge={appendFrom ? <NewBadge c={c} /> : undefined} />
          </div>
        ))}
      </Col>
      <div style={{marginTop: 'var(--pa-space-component)'}}>
        <Btn label={`후보 ${list.length}곳 비교하고 투표하기`} size="md" />
      </div>
    </MockCard>
  );
}

const saysB = (n = 3) => <AgentSays>{`교대에서 세 분 조건에 맞는 후보 ${n}곳을 찾았어요.`}</AgentSays>;
/** 이어서 할 수 있는 일(카드 밖 칩): 지도로 보기(G14) + 추가 후보 받기(앱 글). */
const MoreChip = ({more = true}: {more?: boolean}) => <Row gap="chips"><Chip label="지도로 보기" />{more && <Chip label="추가 후보 받기" />}</Row>;

function LoadingB() {
  return (
    <>
      <AgentProgressLine text="교대역 근처 25곳에서 세 분 조건을 맞춰 보고 있어요" />
      <MockCard style={{flexShrink: 0}}>
        <Skel w={180} h={14} style={{marginBottom: 'var(--pa-space-component)'}} />
        <Skel h="auto" r={12} style={{aspectRatio: '3 / 2'}} />
        <Col gap="text" style={{marginTop: 'var(--pa-space-component)'}}>
          <Skel w="50%" h={12} />
          <Skel w="70%" h={20} />
          <Skel w="60%" h={14} />
        </Col>
        <Hairline style={{marginBlock: 'var(--pa-space-component)'}} />
        {[0, 1].map((i) => (
          <Row key={i} gap="component" style={{minHeight: 80}}>
            <Skel w={64} h={64} r={8} />
            <Col gap="text" style={{flex: 1}}>
              <Skel w="50%" h={12} />
              <Skel w="70%" />
              <Skel w="60%" h={12} />
            </Col>
          </Row>
        ))}
      </MockCard>
    </>
  );
}

function ErrorB() {
  return (
    <>
      <MockCard>
        <CardError title="후보를 불러오지 못했어요" body={'교대역 근처 식당 정보를 받는 중에 연결이 끊겼어요.\n고른 지역과 조건은 그대로예요.'} action="다시 불러오기" />
      </MockCard>
    </>
  );
}

/* ================= C: 옆으로 넘기며 이유를 그 자리에서 ================= */

function CardC({c, rank, isOpen}: {c: Candidate; rank: number; isOpen?: boolean}) {
  return (
    <div style={{flex: 1, minWidth: 0, borderRadius: 'var(--radius-page, 16px)', border: '1px solid var(--color-border)', overflow: 'hidden', backgroundColor: 'var(--color-background-surface, #fff)'}}>
      <Photo src={photo(c.id)} alt={`${c.name} 사진`} ratio={isOpen ? '2 / 1' : '4 / 3'} radius="0">
        <RankDot n={rank} style={{position: 'absolute', left: 12, top: 12}} />
        <PhotoPill text={`${rank} / 3`} style={{right: 12, top: 10}} />
      </Photo>
      <Col gap="component" style={{padding: 'var(--pa-space-gutter)'}}>
        <Col gap="tight">
          <T role="caption" weight="medium" tone="accent">{c.reason}</T>
          <T role="title" weight="bold" as="h3" style={clamp2}>{c.short}</T>
          <T role="body" tone="secondary">{`${c.category} · ${metaLine(c)}`}</T>
        </Col>
        <Hairline />
        <PressRow label={isOpen ? '추천한 이유 접기' : '추천한 이유 펼치기'} style={{justifyContent: 'space-between'}}>
          <FitLine c={c} />
          <AppIcon name="chevronDown" size="sm" tone="secondary" style={isOpen ? {transform: 'rotate(180deg)'} : undefined} />
        </PressRow>
        {isOpen && (
          <Col gap="chips">
            {c.diffs.map((d) => (
              <Row key={d} gap="chips" align="flex-start">
                <span style={{paddingTop: 2}}><AppIcon name="info" size="sm" tone="secondary" /></span>
                <T role="body" isMultiline style={{flex: 1}}>{d}</T>
              </Row>
            ))}
            <T role="caption" tone="secondary">{`나머지 ${c.ok}개 조건은 맞아요. 비공개 조건은 내용을 보여 주지 않아요.`}</T>
          </Col>
        )}
      </Col>
    </div>
  );
}

function ListC({at = 0, isOpen}: {at?: number; isOpen?: boolean}) {
  const c = top3[at];
  const prev = top3[at - 1];
  const next = top3[at + 1];
  const edge = 'calc(var(--pa-space-gutter) * -1)';
  return (
    <>
      <AgentSays>세 분 조건에 맞는 곳 3곳이에요. 옆으로 넘겨 보세요.</AgentSays>
      <Row gap="chips" align="stretch" style={{marginInlineStart: prev ? edge : 0, marginInlineEnd: next ? edge : 0}}>
        {prev && <div style={{transform: 'scaleX(-1)'}}><PeekEdge c={prev} height="100%" /></div>}
        <CardC c={c} rank={at + 1} isOpen={isOpen} />
        {next && <PeekEdge c={next} height="100%" />}
      </Row>
      <PageDots count={3} at={at} />
      <Btn label="후보 3곳 비교하고 투표하기" size="lg" />
    </>
  );
}

/* ================= 묶음 ================= */

export const group: Group = {
  id: 'g7',
  title: '후보 카드',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '어디부터 볼지가 정해져 있어요. 1순위만 크게 보여 주고 2·3순위는 한 줄씩이라 화면 한 장에 세 곳과 투표 버튼이 다 들어와요. 이유가 이름 위에 있어 사진보다 먼저 판단 근거가 보이고, 채움 버튼은 하나뿐이에요.',
  now: ['g7-candidates', 'g7-candidates-final'],
  nowNote: '지금 사진은 두 분만 모였을 때 값(조건 7개)이에요. 교대 후보에 좌표가 없어 지금은 후보 지도가 그려지지 않아요.',
  variants: [
    {
      key: 'A',
      idea: '지금 배치 그대로: 후보 지도 → 같은 무게 카드 3장(사진 왼쪽) → 투표 버튼 → 후보 더 받기. 이유 문장·맞음 표시·버튼 이름만 다듬음',
      refs: 'R16 R19',
      risk: '카드마다 같은 무게라 비교하려면 위아래로 오가야 하고, 투표 버튼이 화면 밖으로 밀려요',
      render: () => <Frame anchor="top"><ListA /></Frame>,
      states: [{label: '아래로 내린 모습', render: () => <Frame><ListA end /></Frame>}],
    },
    {
      key: 'B',
      idea: '한 카드 안에 묶음: 제목·정렬 기준 → 1순위 큰 카드(이유 → 이름 → 메타 → 맞음 줄) → 2·3순위 줄(사진 72) → 투표 버튼 하나. 지도는 머리의 "지도" 글 버튼으로(G14)',
      refs: 'R16 R17 R19 H03 H07 K01, 버드 제안 탭(회색 면 + 굵은 제목 + 회색 한 줄)',
      risk: '2·3순위 사진이 작아져요. 카드 안 지도가 빠져 위치는 한 번 눌러야 보여요',
      render: () => <Frame>{saysB()}<ListB /><MoreChip /></Frame>,
      states: [
        {
          label: '추가 후보 받은 뒤(새로 찾은 곳만)',
          render: () => (
            <Frame>
              <AgentSays>후보 2곳을 더 찾았어요.</AgentSays>
              <T role="body" tone="secondary">앞의 3곳은 그대로예요. 새로 찾은 곳만 보여 드릴게요.</T>
              <ListB list={CANDIDATES} appendFrom={3} />
              <MoreChip />
            </Frame>
          ),
        },
        {
          label: '순위가 바뀌었을 때',
          render: () => (
            <Frame>
              <AgentSays>다선칼국수를 뺐어요. 다음 후보를 넣었어요.</AgentSays>
              <T role="body" tone="secondary">가츠오 순위가 내려갔어요.</T>
              <ListB list={[YU, MITABLE, GATSU]} />
              <MoreChip />
            </Frame>
          ),
        },
        {label: '사진 없음 + 긴 이름', render: () => <Frame>{saysB()}<ListB noPhoto longName /></Frame>},
        {label: '후보를 뺀 뒤(되돌리기)', render: () => <Frame overlay={<SnackBar text="다선칼국수를 뺐어요" action="되돌리기" icon="delete" />}><AgentSays>다선칼국수를 뺐어요. 이 지역에는 더 넣을 후보가 없어요.</AgentSays><ListB list={[YU, GATSU]} /><div style={{height: 56}} /></Frame>},
        {
          label: '더 찾을 후보가 없을 때',
          render: () => (
            <Chat placeholder={PH}>
              <Turn><MySays>후보 더 보여 줘</MySays></Turn>
              <Turn>
                <AgentSays>교대에서 조건에 맞는 곳은 여기까지예요. 다른 지역도 볼까요?</AgentSays>
                <Row gap="chips"><Chip label="다른 지역도 보여 줘" /></Row>
              </Turn>
            </Chat>
          ),
        },
        {label: '찾는 중', render: () => <Chat placeholder={PH} header={<ChatHeader status={{text: '생각 중이에요'}} isTyping />}><Turn><LoadingB /></Turn></Chat>},
        {label: '불러오지 못했을 때', render: () => <Frame><ErrorB /></Frame>},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: 'var(--pa-space-gutter)'}}><ListB /></div></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '후보를 한 장씩 크게 옆으로 넘겨요(다음 카드 끝자락이 보임). 추천한 이유는 시트를 열지 않고 카드 안에서 펼쳐져요. 투표 버튼은 카드 밖 하나',
      refs: 'R12 H04, 토스 카드 넘기기, 네이버 지도 장소 카드',
      risk: '세 곳을 한눈에 못 봐요. 넘기기를 모르면 1순위만 보고 끝날 수 있어요. 카드 높이가 펼침에 따라 바뀌어요',
      render: () => <Frame><ListC /></Frame>,
      states: [
        {label: '추천한 이유 펼침', render: () => <Frame><ListC isOpen /></Frame>},
        {label: '2순위로 넘긴 뒤', render: () => <Frame><ListC at={1} /></Frame>},
      ],
    },
  ],
  details: [
    '[B] 카드 3장 → 한 카드 안 묶음. 머리 "교대역 근처 후보 3곳"(라벨 16/22 굵게) + 정렬 기준 캡션 "세 분 조건에 많이 맞는 순서예요" + 오른쪽 "지도" 글 버튼(map 16, 44)',
    '[B] 1순위: 사진 왼쪽 108 → 위쪽 5:2(모서리 12) + 순위 원 20(1순위 파랑), 이름 lg → subtitle 18/24 굵게, 최대 2줄에서 자름',
    '[B] 순서 바꿈: 순위 칩·종류 → 이름 → 이유 순에서 이유(캡션 13/18 파랑) → 이름 → "종류 · 6번 출구 걸어서 2분 · 1인 2만~3만 원"(본문 14/19 회색)',
    '[B] 조건 칩 "조건 7개 중 7개 충족"(테두리 칩) → 회색 면 줄(높이 44, 모서리 12) 안에 체크 원 16(초록) + "조건 9개 중 7개 맞아요 · 확인 필요 1" + "이유 보기 ›". 줄 전체가 추천한 이유 시트를 엶',
    '[B] 버튼 "상세보기"(테두리) + "+3 추천 근거"(아이콘 무더기) 2개 → 없앰. 1순위 사진·이름 영역과 2·3순위 줄 전체를 누르면 상세, 이유는 맞음 줄로',
    '[B] 2·3순위 줄: 사진 72(모서리 12) + 순위 원 20 + 이유 캡션 파랑 1줄 + 이름 라벨 16/22 굵게 2줄 + 메타 캡션 1줄 + 꺾쇠 16, 줄 높이 88',
    '[B] 사진 위 유리 북마크(저장 기능 없음) 뺌',
    '[A·B·C] "충족" → "맞아요", "추가 후보 받기" → "후보 더 받기", "상세보기" → "자세히 보기"',
    '[A·B·C] 메타 순서 고정: 출구 → 걸어서 n분 → 1인 가격(지금은 카드마다 순서가 달랐음)',
    '[A] 이유 문장: "나 · 한식·고기 / 민지 · 국물"(가운뎃점과 빗금) → "재원 님 한식·고기, 민지 님 국물에 맞아요" 한 문장, 본문 14/22 회색',
    '[A] 순위 표시 StatusChip(회색 칩) → Tag 22, 1순위만 파랑 채움',
    '[A] 버튼 둘을 반반 sm 40(누르는 영역 44): "자세히 보기"(테두리) + "추천한 이유"(회색 채움), 아이콘 무더기 없앰',
    '[A] 후보 지도: 지금은 교대 후보 좌표가 없어 안 그려짐 → 역(초록 지하철 원) + 숫자 핀(1순위 파랑, 나머지 검정, 흰 테두리 2) + 짧은 이름표',
    '[상태] 더 받은 뒤: "새로 찾은 곳"(파랑 옅은 Tag 22) + 이유를 한 줄에, 말은 "새로 2곳을 찾았어요. 앞의 3곳은 그대로예요." 한 번만(지금은 두 문장 반복)',
    '[상태] 순위 바뀜: "X 순위가 내려갔어요" 문장 → 줄 안 "순위 내려감"(꺾쇠 12 + micro 12/16) + 말 한 줄로 이유',
    '[상태] 뺀 뒤 되돌리기: 유리 알약 토스트 → 불투명 어두운 면 48(모서리 12) + 지움 아이콘 16 + "다선칼국수를 뺐어요" + "되돌리기"(44, 옅은 파랑). 누를 것이 있어 읽기 쉬운 면으로',
    '[상태] 더 없을 때: 칩 "더 찾을 후보가 없어요"(눌리지 않는 칩) → 본문 "조건에 맞는 곳은 모두 보여 드렸어요. 조건을 넓히면 더 찾아볼게요." + 칩 "지역 넓히기"·"예산 넓히기"',
    '[상태] 불러오는 중: "교대역 근처 25곳에서 세 분 조건을 맞춰 보고 있어요"(반짝임) + B 모양 회색 막대',
    '[상태] 불러오지 못함: 경고 아이콘 24 + "후보를 불러오지 못했어요" + "고른 지역과 조건은 그대로예요." + "다시 불러오기"(refresh 16). 실패 순서(무엇 → 바뀐 것 없음 → 다시)',
    '[상태] 사진 없음: 회색 칸(--pa-color-photo-empty) + 식당 아이콘 24, 긴 이름은 2줄에서 말줄임',
    '[C] 카드 한 장 너비 = 화면 − 왼쪽 16 − 다음 카드 끝자락 20, 사진 4:3 + 오른쪽 위 "1 / 3" 알약(사진 개수 색), 아래 점 6(현재 16)',
    '[C] 추천한 이유를 카드 안에서 펼침: 다른 점마다 info 16 + 본문 14/22, 끝에 "나머지 7개 조건은 맞아요. 비공개 조건은 내용을 보여 주지 않아요."',
  ],
  remaining: [
    '정렬 기준 문구 "세 분 조건에 많이 맞는 순서예요"는 지금 추천 순서 규칙(rankCandidates)과 맞는지 확인이 필요해요. fixtures의 맞음 수(7·4·6)는 순서와 딱 맞지 않아요.',
    '"이유 보기" 줄이 여는 추천한 이유 시트는 G11(가게 상세) 담당 시안과 모양을 맞춰야 해요.',
    '"후보 더 받기"·"자세히 보기" 문구는 chatButtons.ts와 agent-prompt.ts stageText까지 바꿔야 실제 앱에 들어가요.',
    '후보 좌표가 앱 데이터에 없어요(PLACE_LOCATIONS에 교대 후보 없음). 지도는 출구와 걷는 시간으로 어림한 자리에 그렸어요. 실제 좌표를 넣어야 G14도 쓸 수 있어요.',
    'B 화면 한 장에 들어가려고 1순위 사진을 16:9 → 5:2로 줄였어요. 사진이 세로로 긴 가게는 잘릴 수 있어요.',
    'C의 넘기기·펼침 애니메이션은 정적 그림이에요.',
  ],
};
