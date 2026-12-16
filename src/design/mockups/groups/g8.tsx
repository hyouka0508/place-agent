/** G8 투표(VotingCandidates·VoteToggle·VoteFooter·VoteResultCard). 명세 §4 G8. 추천 B. 결과는 실제 흐름(유성옥 2표 재원·민지, 다선칼국수 1표 서연). */
import {CANDIDATES, VOTES} from '../_fixtures/data';
import {SmallCandidate, josa} from '../_shared/candidate';
import {AgentSays, Avatar, Btn, ChatFrame, Col, Hairline, MockCard, Photo, Row, SheetFrame, StatusBand, T, TextBtn, Toast, type Who} from '../_shared/parts';
import {photo} from '../_fixtures/data';
import type {Group} from '../types';

const ballot = CANDIDATES.slice(0, 3);
const PH = '고른 곳을 말해도 투표돼요';
const ppl: {who: Who; name: string; letter: string}[] = [
  {who: 'me', name: '재원', letter: '재'},
  {who: 'minji', name: '민지', letter: '민'},
  {who: 'seoyeon', name: '서연', letter: '서'},
];

/* ---------- 투표 카드(A·B 공통 바탕) ---------- */
function Ballot({picked, isB}: {picked: string[]; isB?: boolean}) {
  const n = picked.length;
  return (
    <MockCard>
      <Col gap="component">
        <T role="caption" tone="secondary">여러 곳을 골라도 돼요</T>
        {ballot.map((c, i) => (
          <Col key={c.id} gap="component">
            {i > 0 && <Hairline />}
            {isB ? (
              <SmallCandidate c={c} rank={i + 1} mark isPicked={picked.includes(c.id)} photoSize={56} />
            ) : (
              <Row gap="component" style={{minHeight: 64}}>
                <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={48} radius="10px" />
                <Col gap="tight" style={{flex: 1}}><T role="label" weight="bold">{c.name}</T><T role="caption" tone="secondary">{c.price}</T></Col>
                <span aria-hidden style={{width: 24, height: 24, borderRadius: 24, border: picked.includes(c.id) ? 0 : '1.5px solid var(--pa-color-radio-border)', backgroundColor: picked.includes(c.id) ? 'var(--color-accent)' : undefined}} />
              </Row>
            )}
          </Col>
        ))}
        {n === 0 && <T role="caption" tone="secondary" style={{textAlign: 'center'}}>투표할 곳을 골라 주세요</T>}
        <Btn label={n ? `${n}곳에 투표하기` : '투표하기'} isDisabled={n === 0} />
      </Col>
    </MockCard>
  );
}

/* ---------- B 진행 띠 ---------- */
function Progress({done}: {done: Who[]}) {
  const left = ppl.filter((p) => !done.includes(p.who));
  const guide = left.length === 2 ? `${left.map((p) => p.name).join('·')} 님이 투표하면 결과를 보여 드릴게요` : left.length === 1 ? `${left[0].name} 님만 남았어요. 투표하면 바로 결과를 보여 드릴게요` : '모두 투표했어요. 결과를 보고 정해 주세요';
  return (
    <MockCard>
      <StatusBand hasRule={false} result={`3명 중 ${done.length}명이 투표했어요`} guide={guide} isUrgent={left.length === 1}>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={3} aria-valuenow={done.length} aria-label="투표한 사람 수" style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--pa-space-tight)'}}>
          {ppl.map((p, i) => <span key={p.who} style={{height: 4, borderRadius: 2, backgroundColor: i < done.length ? 'var(--color-accent)' : 'var(--color-border)'}} />)}
        </div>
      </StatusBand>
      <Row gap="component" style={{marginTop: 12, justifyContent: 'space-between'}}>
        <Row gap="component">
          {ppl.map((p) => (
            <Col key={p.who} gap="tight" style={{alignItems: 'center'}}>
              <Avatar who={p.who} letter={p.letter} size={24} isWaiting={!done.includes(p.who)} isDone={done.includes(p.who)} />
              <T role="micro" tone={done.includes(p.who) ? 'primary' : 'secondary'}>{p.name}</T>
            </Col>
          ))}
        </Row>
        {left.length > 0 && <div style={{width: 96}}><TextBtn label="투표 바꾸기" /></div>}
      </Row>
    </MockCard>
  );
}

/* ---------- 결과 카드 ---------- */
function Result({tie, isA}: {tie?: boolean; isA?: boolean}) {
  const rows = tie ? [{...VOTES[0]}, {...VOTES[1], n: 2, who: '서연·민지'}, VOTES[2]] : VOTES;
  const max = Math.max(...rows.map((r) => r.n));
  const a = rows[0].c.short;
  const b = rows[1].c.short;
  return (
    <MockCard>
      <Col gap="block">
        <Col gap="tight">
          <T role="subtitle" weight="bold" as="h3">{tie ? `${a}${josa(a, '과', '와')} ${b}${josa(b, '이', '가')} 2표씩 같아요` : `${a}${josa(a, '이', '가')} 2표로 가장 많아요`}</T>
          {tie && <T role="body" tone="secondary">한 곳을 골라 정해 주세요</T>}
        </Col>
        <Col gap="component">
          {rows.map((r) => (
            <Col key={r.c.id} gap="tight">
              <Row gap="chips" style={{justifyContent: 'space-between'}}>
                <T role="body" weight={r.n === max ? 'bold' : 'normal'}>{r.c.name}</T>
                <T role="label" weight="bold">{r.n}표</T>
              </Row>
              <div aria-hidden style={{height: isA ? 6 : 8, borderRadius: 4, backgroundColor: 'var(--color-background-muted)'}}>
                <div style={{width: `${(r.n / 3) * 100}%`, height: '100%', borderRadius: 4, backgroundColor: r.n === max ? 'var(--color-accent)' : 'var(--color-border)'}} />
              </div>
              {!isA && r.who && <T role="micro" tone="secondary">{r.who}</T>}
            </Col>
          ))}
        </Col>
        {tie ? (
          <Col gap="chips"><Btn label={`${a}${josa(a, '으로', '로')} 정하기`} kind="secondary" /><Btn label={`${b}${josa(b, '으로', '로')} 정하기`} kind="secondary" /></Col>
        ) : (
          <Col gap="chips"><Btn label={`${a}${josa(a, '으로', '로')} 정하기`} /><TextBtn label="다른 곳으로 정하기" /></Col>
        )}
      </Col>
    </MockCard>
  );
}

/* ---------- A 다듬기 ---------- */
function ScreenA() {
  return (
    <Col gap="component">
      <AgentSays>투표가 시작됐어요.</AgentSays>
      <Ballot picked={['gyodae-05']} />
      <T role="body" tone="secondary">3명 중 1명 투표했어요 · 민지·서연 님 기다리는 중</T>
    </Col>
  );
}

/* ---------- C 대담: 시트 안 큰 카드 넘기기 ---------- */
function SheetC() {
  const c = ballot[0];
  return (
    <SheetFrame title="어디가 좋아요?" height="82%" footer={<Btn label="1곳에 투표하기" size="lg" />}>
      <T role="caption" tone="secondary">옆으로 넘겨 보고 마음에 드는 곳을 눌러요 · 1 / 3</T>
      <div style={{display: 'flex', gap: 12, marginRight: -16}}>
        {[c, ballot[1]].map((x, i) => (
          <div key={x.id} style={{flex: 'none', width: 300}}>
            <Col gap="component">
              <Photo src={photo(x.id)} alt={`${x.name} 사진`} ratio="4 / 3" />
              <T role="caption" weight="medium" tone="accent">{x.reason}</T>
              <T role="title" weight="bold">{x.name}</T>
              <T role="body" tone="secondary">{x.price}</T>
              <Btn label={i === 0 ? '골랐어요' : '고르기'} kind={i === 0 ? 'primary' : 'secondary'} />
            </Col>
          </div>
        ))}
      </div>
    </SheetFrame>
  );
}

export const group: Group = {
  id: 'g8',
  title: '투표',
  pick: 'B',
  why: '"지금 상태"와 "다음에 일어날 일"을 나눠 기다리는 이유가 분명해지고, 남은 사람이 1명일 때만 강조해 재촉하지 않아요. 동점이면 두 버튼을 같은 무게로 둬요.',
  now: ['g8-vote', 'g8-vote-wait', 'g8-vote-result'],
  variants: [
    {key: 'A', idea: '줄 전체를 누르는 영역으로, 버튼 글에 고른 수, 진행 글 한 줄, 결과는 막대', refs: 'R23 R26', risk: '거의 없음. 상태와 기다림이 여전히 한 줄에 섞여요', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><ScreenA /></ChatFrame>},
    {
      key: 'B',
      idea: '후보 줄(이유·이름·메타) + 선택 원 + 버튼 하나, 투표 뒤 결과·가이드 띠 + 3칸 막대 + 사람 상태, 끝나면 알약 토스트',
      refs: 'R23 R25 R26 R27 R28 W01 W02 W03',
      risk: '투표 카드 아래 띠 카드가 하나 더 생겨요',
      render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>투표가 시작됐어요.</AgentSays><Ballot picked={['gyodae-05', 'gyodae-09']} isB /></ChatFrame>,
      states: [
        {label: '고르기 전(버튼 꺼짐)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><AgentSays>투표가 시작됐어요.</AgentSays><Ballot picked={[]} isB /></ChatFrame>},
        {label: '내 투표 끝 + 토스트', render: () => <ChatFrame title="토요일 모임" placeholder={PH} overlay={<Toast text="2곳에 투표했어요" />}><Progress done={['me']} /><div style={{height: 56}} /></ChatFrame>},
        {label: '한 명 남음(강조 점)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><Progress done={['me', 'minji']} /></ChatFrame>},
        {label: '결과', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><Progress done={['me', 'minji', 'seoyeon']} /><Result /></ChatFrame>},
        {label: '동점(두 버튼 같은 무게)', render: () => <ChatFrame title="토요일 모임" placeholder={PH}><Result tie /></ChatFrame>},
      ],
    },
    {key: 'C', idea: '투표를 시트 안 큰 카드 넘기기로, 결과는 전체 화면 축하', refs: 'R24 R33', risk: '시트·전체 화면 전환이 대화 흐름을 끊고 설문 picks·remind 위치가 바뀌어 UT 필수', render: () => <ChatFrame title="토요일 모임" overlay={<SheetC />}><AgentSays>투표가 시작됐어요.</AgentSays></ChatFrame>},
  ],
};
