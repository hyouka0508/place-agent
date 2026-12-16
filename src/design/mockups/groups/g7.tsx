/** G7 후보 카드(RecommendCard·CandidateCard). 명세 §4 G7. 추천 B. 후보는 실제 교대 추천 순서(유성옥·다선칼국수·가츠오, 추가 미테이블·바다사랑). */
import {CANDIDATES, photo, total} from '../_fixtures/data';
import {BigCandidate, NewTag, SmallCandidate, fitText, meta} from '../_shared/candidate';
import {AgentSays, Btn, ChatFrame, Chip, Col, Hairline, MockCard, Photo, RankDot, Row, T, TextBtn, Toast} from '../_shared/parts';
import type {Group} from '../types';

const top3 = CANDIDATES.slice(0, 3);
const PH = '더 조용한 곳처럼 말해도 돼요';

/* ---------- A 다듬기: 카드 3장 같은 무게, 문구만 ---------- */
function ListA() {
  return (
    <Col gap="component">
      <AgentSays>교대에서 세 분 조건에 맞는 후보 3곳을 찾았어요.</AgentSays>
      {top3.slice(0, 2).map((c, i) => (
        <MockCard key={c.id}>
          <Col gap="component">
            <Photo src={photo(c.id)} alt={`${c.name} 사진`}><RankDot n={i + 1} style={{position: 'absolute', left: 12, top: 12}} /></Photo>
            <Col gap="tight">
              <T role="subtitle" weight="bold" as="h3">{c.name}</T>
              <T role="body" tone="secondary">{meta(c)}</T>
              <T role="caption" tone="secondary">조건 {total(c)}개 중 {c.ok}개 맞아요</T>
            </Col>
            <TextBtn label="추천한 이유 보기" center={false} />
          </Col>
        </MockCard>
      ))}
      <Btn label="후보 3곳 비교하고 투표하기" />
      <TextBtn label="후보 더 받기" />
    </Col>
  );
}

/* ---------- B 구조 재편(추천): 1+2, 이유가 이름 위 ---------- */
function ListB({extra, noPhoto, removed}: {extra?: boolean; noPhoto?: boolean; removed?: boolean}) {
  const rest = removed ? [top3[2]] : top3.slice(1);
  return (
    <Col gap="component">
      <AgentSays>{extra ? '후보 2곳을 더 찾았어요.' : '교대에서 세 분 조건에 맞는 후보 3곳을 찾았어요.'}</AgentSays>
      <MockCard>
        <Col gap="component">
          <T role="caption" weight="medium" tone="secondary">{extra ? '앞의 3곳은 그대로예요. 새로 찾은 2곳을 아래에 더했어요.' : '가장 멀리서 오는 분 기준으로 가까운 순서예요.'}</T>
          {!extra && (
            <BigCandidate c={top3[0]} noPhoto={noPhoto} footer={<TextBtn label={`추천한 이유 보기 · ${fitText(top3[0])}`} center={false} />} />
          )}
          {(extra ? CANDIDATES.slice(0, 5) : rest).map((c, i) => (
            <Col key={c.id} gap="component">
              {(!extra || i > 0) && <Hairline />}
              <SmallCandidate c={c} rank={CANDIDATES.indexOf(c) + 1} noPhoto={noPhoto && i === 0} badge={c.isNew && extra ? <NewTag /> : undefined} photoSize={extra ? 56 : 72} />
            </Col>
          ))}
        </Col>
      </MockCard>
      <Btn label={`후보 ${extra ? 5 : removed ? 2 : 3}곳 비교하고 투표하기`} />
      <TextBtn label="후보 더 받기" />
    </Col>
  );
}

/* ---------- C 대담: 비교표 ---------- */
function TableC() {
  const rows: {label: string; v: (i: number) => string}[] = [
    {label: '역에서', v: (i) => `${top3[i].walk}분`},
    {label: '1인', v: (i) => top3[i].price.replace('1인 ', '')},
    {label: '맞는 조건', v: (i) => `${top3[i].ok}/${total(top3[i])}`},
    {label: '확인 필요', v: (i) => `${top3[i].check + top3[i].no}개`},
  ];
  return (
    <Col gap="component">
      <AgentSays>교대 후보 3곳을 표로 놓아 볼게요.</AgentSays>
      <MockCard>
        <Col gap="component">
          <div style={{display: 'grid', gridTemplateColumns: '64px repeat(3, 1fr)', gap: 8, alignItems: 'center'}}>
            <span />
            {top3.map((c, i) => (
              <Col key={c.id} gap="tight" style={{alignItems: 'center'}}>
                <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={72} radius="12px"><RankDot n={i + 1} style={{position: 'absolute', left: 4, top: 4}} /></Photo>
                <T role="caption" weight="bold" style={{textAlign: 'center'}}>{c.name.split(' ')[0]}</T>
              </Col>
            ))}
            {rows.map((r) => [
              <T key={r.label} role="caption" tone="secondary">{r.label}</T>,
              ...top3.map((c, i) => <T key={r.label + c.id} role="label" weight="bold" style={{textAlign: 'center'}}>{r.v(i)}</T>),
            ])}
          </div>
          <T role="caption" tone="secondary">글자가 13보다 작아지지 않게 이름은 앞 낱말만 보여요.</T>
          <Btn label="이 표로 투표하기" />
        </Col>
      </MockCard>
    </Col>
  );
}

function NoMore() {
  return (
    <Col gap="component">
      <AgentSays>조건에 맞는 곳은 모두 보여 드렸어요.</AgentSays>
      <Row gap="chips"><Chip label="지역 넓히기" /><Chip label="예산 넓히기" /></Row>
    </Col>
  );
}

export const group: Group = {
  id: 'g7',
  title: '후보 카드',
  pick: 'B',
  why: '1순위만 크게, 2·3순위는 줄로 놓아 어디부터 볼지 정해지고, 이유가 이름 위에 있어 사진보다 먼저 판단 근거가 보여요. 채움 버튼은 묶음 아래 하나뿐이에요.',
  now: ['g7-candidates', 'g7-candidates-final'],
  variants: [
    {key: 'A', idea: '카드 3장 그대로, "충족"→"맞아요", "추천 근거"→"추천한 이유 보기", 카드 전체 누르면 상세', refs: 'R16 R19', risk: '카드마다 같은 무게라 비교는 여전히 위아래로 오가야 해요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ListA /></ChatFrame>},
    {
      key: 'B',
      idea: '정렬 기준 한 줄 → 1순위 큰 카드(이유·이름·메타·건수) → 2·3순위 작은 줄 → 버튼 하나',
      refs: 'R16 R17 R19 H03 H07 K01',
      risk: '2·3순위 사진이 작아져요. 소규모 UT 권장',
      render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ListB /></ChatFrame>,
      states: [
        {label: '후보 더 받기 뒤(새로 찾은 곳 2곳)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ListB extra /></ChatFrame>},
        {label: '사진 없는 후보', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ListB noPhoto /></ChatFrame>},
        {label: '후보를 뺀 뒤(되돌리기)', render: () => <ChatFrame title="토요일 모임" placeholder={PH} overlay={<Toast text="다선칼국수를 뺐어요 · 되돌리기" icon="delete" />}><ListB removed /><div style={{height: 56}} /></ChatFrame>},
        {label: '더 찾을 곳이 없을 때', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><NoMore /></ChatFrame>},
      ],
    },
    {key: 'C', idea: '후보 3곳을 열로 놓은 비교표', refs: 'R18 R12', risk: '402 너비에서 글이 작아지고, 투표 카드와 역할이 겹쳐요. 설문 picks 비교가 어려워 UT 필수', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><TableC /></ChatFrame>},
  ],
};
