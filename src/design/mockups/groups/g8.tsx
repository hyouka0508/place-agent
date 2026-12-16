/**
 * G8 투표(VotingCandidates·VoteToggle·VoteFooter·VoteResultCard). 명세 §4 G8, 추천 B.
 * 실제 흐름처럼 후보 5곳(추가로 찾은 2곳 포함)에서 여러 곳을 고르고, 투표 중에는 입력창 자리에 아래 고정 버튼이 와요.
 * 결과는 fixture 값(유성옥 2표 재원·민지, 다선칼국수 1표 서연)을 씁니다.
 */
import type {ReactNode} from 'react';
import {AppIcon} from '../../index';
import {Bar} from '../_shared/motion';
import {CANDIDATES, photo, type Candidate} from '../_fixtures/data';
import {NewTag, josa} from '../_shared/candidate';
import {AgentSays, Avatar, Btn, Chip, Col, Hairline, Mark, MockCard, Photo, RankDot, Row, SP, StatusBand, T, TextBtn, Toast, type Who} from '../_shared/parts';
import type {Group} from '../types';
import {Chat, LargeText} from './_polish';

const PH = '고른 곳을 말해도 투표돼요';
const PPL: {who: Who; name: string; letter: string}[] = [
  {who: 'me', name: '재원', letter: '재'},
  {who: 'minji', name: '민지', letter: '민'},
  {who: 'seoyeon', name: '서연', letter: '서'},
];
const ID = {yu: 'gyodae-05', da: 'gyodae-09'} as const;
const MY: string[] = [ID.yu, ID.da];
type Tally = {c: Candidate; who: string[]};
/** 투표 줄 메타: 모두 교대역이라 역 이름을 빼고 한 줄에 들어가게("역에서 2분 · 1인 2만~3만 원"). */
const rowMeta = (c: Candidate) => `역에서 ${c.walk}분 · ${c.price}`;
/** 결과: 유성옥 2표(재원·민지), 다선칼국수 1표(서연), 나머지 0표. 동점: 다선칼국수에 민지 님도 골라 2표. */
const RESULT: Tally[] = CANDIDATES.map((c) => ({c, who: c.id === ID.yu ? ['재원', '민지'] : c.id === ID.da ? ['서연'] : []}));
const TIE: Tally[] = CANDIDATES.map((c) => ({c, who: c.id === ID.yu ? ['재원', '민지'] : c.id === ID.da ? ['민지', '서연'] : []}));

/** 투표 중 아래 고정 영역(입력창 자리). 안내 한 줄 + lg 52 버튼. */
function Dock({n, label, hint = '여러 곳을 골라도 돼요'}: {n: number; label?: string; hint?: string}) {
  return (
    <div style={{position: 'absolute', insetInline: 0, bottom: 0, zIndex: 3, padding: SP.gutter, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', display: 'flex', flexDirection: 'column', gap: SP.chips, backgroundColor: 'var(--color-background-body, #fff)', borderTop: '1px solid var(--color-border)'}}>
      <T role="caption" tone="secondary" style={{textAlign: 'center'}}>{n ? hint : '한 곳 이상 골라 주세요'}</T>
      <Btn size="lg" label={label ?? (n ? `${n}곳에 투표하기` : '투표하기')} isDisabled={n === 0} />
    </div>
  );
}

/** 사람 셋의 상태(28 원 + 이름). 끝낸 사람은 파랑 체크. */
function People({done}: {done: string[]}) {
  return (
    <Row gap="component" style={{flexShrink: 0}}>
      <span role="img" aria-label={`투표한 사람: ${done.join(', ') || '없음'}`} style={{display: 'contents'}}>
        {PPL.map((p) => (
          <Col key={p.who} gap="tight" style={{alignItems: 'center'}}>
            <Avatar who={p.who} letter={p.letter} size={28} isWaiting={!done.includes(p.name)} isDone={done.includes(p.name)} />
            <T role="micro" tone={done.includes(p.name) ? 'primary' : 'secondary'}>{p.name}</T>
          </Col>
        ))}
      </span>
    </Row>
  );
}

/* =================== B 추천: 한 카드가 투표 → 기다림 → 결과로 바뀌어요 =================== */

/** 후보 한 줄 이유: 다른 점("~달라요")은 주황 warning 12, 맞는 점은 초록 checkCircle 12(정한 것 14). 파랑은 고름에만. */
function Reason({text}: {text: string}) {
  const isDiff = /달라요$/.test(text);
  return (
    <Row gap="tight">
      <AppIcon name={isDiff ? 'warning' : 'checkCircle'} size="xs" tone={isDiff ? 'caution' : 'positive'} />
      <T role="caption" weight="medium" tone={isDiff ? 'caution' : 'positive'}>{text}</T>
    </Row>
  );
}

/** 후보 한 줄: 왼쪽 고르기(44), 가운데 정보(누르면 상세), 오른쪽 화살표. 줄 높이 72. */
function BallotRow({c, rank, isOn, isLocked, isLarge}: {c: Candidate; rank: number; isOn: boolean; isLocked?: boolean; isLarge?: boolean}) {
  return (
    <Row gap="chips" style={{minHeight: 72}}>
      <span
        role={isLocked ? undefined : 'checkbox'}
        aria-checked={isLocked ? undefined : isOn}
        aria-label={isLocked ? (isOn ? '내가 고른 곳' : undefined) : `${c.short} 고르기`}
        style={{width: 'var(--pa-touch-target)', height: 'var(--pa-touch-target)', display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-start', flexShrink: 0}}
      >
        {isLocked ? (isOn ? <AppIcon name="checkCircle" size="lg" tone="accent" isFilled /> : null) : <Mark isOn={isOn} />}
      </span>
      <div role="button" aria-label={`${c.name} 자세히 보기`} style={{flex: 1, minWidth: 0, minHeight: 'var(--pa-touch-target)', display: 'flex', alignItems: 'center', gap: SP.component}}>
        {!isLarge && (
          <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={48} radius="8px">
            <RankDot n={rank} style={{position: 'absolute', left: 4, top: 4}} />
          </Photo>
        )}
        <Col gap="tight" style={{flex: 1}}>
          <Reason text={c.reason} />
          <Row gap="text" style={{flexWrap: 'wrap'}}><T role="label" weight="bold">{c.short}</T>{c.isNew && <NewTag />}</Row>
          <T role="caption" tone="secondary">{rowMeta(c)}</T>
        </Col>
        <AppIcon name="chevronRightSmall" size="sm" tone="secondary" />
      </div>
    </Row>
  );
}

function BallotB({picked, done = [], isLocked, foot, isLarge}: {picked: string[]; done?: string[]; isLocked?: boolean; foot?: ReactNode; isLarge?: boolean}) {
  const left = PPL.filter((p) => !done.includes(p.name)).map((p) => p.name);
  const title = isLocked ? `3명 중 ${done.length}명이 투표했어요` : '가고 싶은 곳을 모두 골라 주세요';
  const guide = !isLocked ? undefined : left.length === 1 ? `${left[0]} 님만 남았어요. 투표하면 바로 결과를 보여 드릴게요` : `${left.join('·')} 님이 투표하면 결과를 보여 드릴게요`;
  return (
    <MockCard>
      <Col gap="component">
        <Row gap="component" style={{justifyContent: 'space-between'}} align="flex-start">
          <Col gap="tight" style={{flex: 1}}>
            <T role="subtitle" weight="bold" as="h3">{title}</T>
            {guide && (
              <Row gap="text" align="flex-start">
                {left.length === 1 && <span aria-hidden style={{width: 6, height: 6, borderRadius: 3, marginTop: 8, flexShrink: 0, backgroundColor: 'var(--color-accent)'}} />}
                <T role="body" tone="secondary" isMultiline as="p">{guide}</T>
              </Row>
            )}
          </Col>
          {isLocked && <People done={done} />}
        </Row>
        <Col>
          {CANDIDATES.map((c, i) => (
            <Col key={c.id}>
              {i > 0 && <Hairline style={{marginInlineStart: 'calc(var(--pa-touch-target) + var(--pa-space-between-chips))'}} />}
              <BallotRow c={c} rank={i + 1} isOn={picked.includes(c.id)} isLocked={isLocked} isLarge={isLarge} />
            </Col>
          ))}
        </Col>
        {foot}
      </Col>
    </MockCard>
  );
}

/** 결과(같은 카드 자리): 표 많은 순, 0표는 한 줄로 접기. */
function ResultB({rows, isGuest}: {rows: Tally[]; isGuest?: boolean}) {
  const sorted = [...rows].sort((a, b) => b.who.length - a.who.length);
  const shown = sorted.filter((r) => r.who.length);
  const zero = sorted.length - shown.length;
  const max = shown[0].who.length;
  const tops = shown.filter((r) => r.who.length === max);
  const a = tops[0].c.short;
  const isTie = tops.length > 1;
  const b = isTie ? tops[1].c.short : '';
  return (
    <MockCard>
      <Col gap="block">
        <Row gap="component" style={{justifyContent: 'space-between'}} align="flex-start">
          <Col gap="tight" style={{flex: 1}}>
            <T role="subtitle" weight="bold" as="h3">{isTie ? `${a}${josa(a, '과', '와')} ${b}${josa(b, '이', '가')} ${max}표씩 같아요` : `${a}${josa(a, '이', '가')} ${max}표로 가장 많아요`}</T>
            <T role="body" tone="secondary" isMultiline as="p">{isGuest ? '재원 님이 정하면 알려 드릴게요' : isTie ? '한 곳을 골라 정해 주세요' : '3명이 모두 투표했어요'}</T>
          </Col>
          <People done={['재원', '민지', '서연']} />
        </Row>
        <Col gap="component">
          {shown.map((r) => {
            const isTop = r.who.length === max;
            return (
              <Row key={r.c.id} gap="component">
                <Photo src={photo(r.c.id)} alt={`${r.c.name} 사진`} size={48} radius="8px" />
                <Col gap="text" style={{flex: 1}}>
                  <Row style={{justifyContent: 'space-between'}} gap="chips">
                    <T role="label" weight={isTop ? 'bold' : 'medium'}>{r.c.short}</T>
                    <T role="label" weight="bold" tone={isTop ? 'accent' : 'primary'} style={{fontVariantNumeric: 'tabular-nums'}}>{r.who.length}표</T>
                  </Row>
                  <div aria-hidden><Bar value={r.who.length / 3} tone={isTop ? 'var(--color-accent)' : 'var(--pa-color-radio-border)'} /></div>
                  <T role="caption" tone="secondary">{r.who.join(', ')}</T>
                </Col>
              </Row>
            );
          })}
          {zero > 0 && <TextBtn label={`표를 받지 않은 ${zero}곳 보기`} tone="secondary" icon="chevronDown" center={false} />}
        </Col>
        {isGuest ? null : isTie ? (
          <Col gap="chips">
            <Btn label={`${a}${josa(a, '으로', '로')} 정하기`} kind="secondary" />
            <Btn label={`${b}${josa(b, '으로', '로')} 정하기`} kind="secondary" />
          </Col>
        ) : (
          <Col gap="tight">
            <Btn label={`${a}${josa(a, '으로', '로')} 정하기`} />
            <TextBtn label="다른 곳으로 정하기" tone="secondary" />
          </Col>
        )}
      </Col>
    </MockCard>
  );
}

const say = <AgentSays>세 분 조건으로 고른 5곳이에요. 가고 싶은 곳에 투표해 주세요.</AgentSays>;

/* =================== A 다듬기: 지금 틀(줄마다 투표하기, 기다림 띠, 결과 카드) =================== */

function BallotA({picked}: {picked: string[]}) {
  return (
    <MockCard>
      <Col gap="component">
        {CANDIDATES.map((c, i) => {
          const isOn = picked.includes(c.id);
          return (
            <Col key={c.id} gap="component">
              {i > 0 && <Hairline />}
              <Row gap="component">
                <Photo src={photo(c.id)} alt={`${c.name} 사진`} size={48} radius="8px">
                  <RankDot n={i + 1} style={{position: 'absolute', left: 2, top: 2}} />
                </Photo>
                <Col gap="tight" style={{flex: 1}}>
                  <T role="label" weight="bold">{c.short}</T>
                  <T role="caption" tone="secondary">{c.price}</T>
                </Col>
                <Btn size="sm" full={false} kind={isOn ? 'primary' : 'outline'} icon={isOn ? 'check' : undefined} label={isOn ? '투표함' : '투표하기'} />
              </Row>
            </Col>
          );
        })}
      </Col>
    </MockCard>
  );
}
function WaitA() {
  return (
    <MockCard>
      <StatusBand hasRule={false} icon="people" result="3명 중 2명이 투표했어요" guide="서연 님만 남았어요" isUrgent />
      <div style={{marginTop: SP.component}}><Btn label="투표 바꾸기" kind="outline" /></div>
    </MockCard>
  );
}

/* =================== C 입력창 자리의 칩으로 투표 =================== */

function DockC({picked}: {picked: string[]}) {
  return (
    <div style={{position: 'absolute', insetInline: 0, bottom: 0, zIndex: 3, paddingTop: SP.component, paddingBottom: 'calc(var(--pa-space-gutter) + 8px)', display: 'flex', flexDirection: 'column', gap: SP.component, backgroundColor: 'var(--color-background-body, #fff)', borderTop: '1px solid var(--color-border)'}}>
      <Row style={{justifyContent: 'space-between', paddingInline: SP.gutter}}>
        <T role="label" weight="bold">어디에 투표할까요?</T>
        <T role="caption" tone="secondary">여러 곳 가능</T>
      </Row>
      <div role="group" aria-label="투표할 곳" style={{display: 'flex', gap: SP.chips, overflowX: 'auto', paddingInline: SP.gutter, paddingBlock: 4, scrollbarWidth: 'none'}}>
        {CANDIDATES.map((c, i) => <Chip key={c.id} label={`${i + 1} ${c.short}`} isSelected={picked.includes(c.id)} />)}
      </div>
      <div style={{paddingInline: SP.gutter}}><Btn size="lg" label={picked.length ? `${picked.length}곳에 투표하기` : '투표하기'} isDisabled={!picked.length} /></div>
    </div>
  );
}
function ListC() {
  return (
    <MockCard>
      <Col gap="component">
        {CANDIDATES.map((c, i) => (
          <Row key={c.id} gap="component">
            <RankDot n={i + 1} />
            <T role="label" weight="bold" style={{flex: 1}}>{c.short}</T>
            <T role="caption" tone="secondary">{c.category}</T>
          </Row>
        ))}
      </Col>
    </MockCard>
  );
}
function ResultC() {
  return (
    <Col gap="component">
      <AgentSays>유성옥이 2표로 가장 많아요. 유성옥으로 정할까요?</AgentSays>
      <div role="img" aria-label="유성옥 2표, 다선칼국수 1표" style={{display: 'flex', gap: 2, height: 8, borderRadius: 4, overflow: 'hidden'}}>
        <span style={{flex: 2, backgroundColor: 'var(--color-accent)'}} />
        <span style={{flex: 1, backgroundColor: 'var(--pa-color-radio-border)'}} />
      </div>
      <Row gap="component" style={{flexWrap: 'wrap'}}>
        <T role="caption" weight="bold" tone="accent">유성옥 2표 · 재원, 민지</T>
        <T role="caption" tone="secondary">다선칼국수 1표 · 서연</T>
      </Row>
      <Row gap="chips"><Chip label="유성옥으로 정하기" isSelected /><Chip label="다시 고르기" /></Row>
    </Col>
  );
}

export const group: Group = {
  id: 'g8',
  title: '투표',
  pick: 'B',
  chosen: 'B',
  chosenNote: '추천대로(재원 님).',
  why: '투표·기다림·결과가 한 카드 자리에서 바뀌어 5곳을 두 번 훑지 않아도 돼요. 고르기(왼쪽 원)와 자세히 보기(가운데·화살표)를 나눠 잘못 누르는 일이 줄고, 결과에서 0표 3곳은 접어 정할 곳만 남겨요.',
  now: ['g8-vote', 'g8-vote-wait', 'g8-vote-result'],
  nowNote: '지금 사진은 다른 날 흐름이라 다선칼국수가 2표예요. 시안은 fixture 값(유성옥 2표)을 써요.',
  variants: [
    {
      key: 'A',
      idea: '지금 틀 그대로: 줄마다 투표하기 토글, 아래 고정 버튼, 따로 쌓이는 기다림 띠와 결과 카드. 버튼 글·간격·누르는 영역만 다듬어요',
      refs: 'R23 R26',
      risk: '카드가 세 장 쌓여 결과를 보려면 위로 많이 올려야 해요',
      render: () => <Chat placeholder={PH} composer={<Dock n={2} />}>{say}<BallotA picked={MY} /></Chat>,
      states: [{label: '투표 뒤 기다림 띠', render: () => <Chat placeholder={PH}><BallotA picked={MY} /><WaitA /></Chat>}],
    },
    {
      key: 'B',
      idea: '한 카드가 상태를 바꿔요: 고르기(왼쪽 원) → 내 표 잠금과 사람 상태 → 표 많은 순 결과. 0표는 접고, 정하기는 1등 하나만 주 버튼',
      refs: 'R23 R25 R26 R27 R28 W01 W02 W03',
      risk: '앞 카드가 결과로 바뀌어 "아까 그 목록"을 찾는 사람이 헷갈릴 수 있어요. 결과 제목이 바뀐 걸 알려 줘요',
      render: () => <Chat placeholder={PH} composer={<Dock n={2} />}>{say}<BallotB picked={MY} /></Chat>,
      states: [
        {label: '고르기 전(버튼 꺼짐)', render: () => <Chat placeholder={PH} composer={<Dock n={0} />}>{say}<BallotB picked={[]} /></Chat>},
        {label: '내 투표 끝 + 토스트', render: () => <Chat placeholder={PH} overlay={<Toast text="2곳에 투표했어요" />}><BallotB picked={MY} done={['재원']} isLocked foot={<TextBtn label="투표 바꾸기" tone="secondary" />} /><div style={{height: 32}} /></Chat>},
        {label: '한 명 남음(파랑 점)', render: () => <Chat placeholder={PH}><BallotB picked={MY} done={['재원', '민지']} isLocked foot={<TextBtn label="투표 바꾸기" tone="secondary" />} /></Chat>},
        {label: '투표 바꾸는 중', render: () => <Chat placeholder={PH} composer={<Dock n={1} label="1곳으로 다시 투표하기" hint="새로 고른 곳으로 바뀌어요" />}><BallotB picked={[ID.yu]} /></Chat>},
        {label: '결과(0표 3곳 접음)', render: () => <Chat placeholder="정한 곳을 말해도 돼요"><ResultB rows={RESULT} /></Chat>},
        {label: '동점(두 버튼 같은 무게)', render: () => <Chat placeholder="정한 곳을 말해도 돼요"><ResultB rows={TIE} /></Chat>},
        {label: '동행자 화면(정하기 없음)', render: () => <Chat><ResultB rows={RESULT} isGuest /></Chat>},
        {label: '글자 크게(200%)', render: () => <LargeText><div style={{padding: SP.gutter}}><BallotB picked={MY} isLarge /></div></LargeText>},
      ],
    },
    {
      key: 'C',
      idea: '고르기를 입력창 자리의 칩 줄로 옮겨요. 위 후보 카드는 추천 그대로 두고, 결과는 한 줄 막대와 말 한 줄, 칩 두 개로',
      refs: 'R24 W02',
      risk: '칩에는 사진·이유가 없어 위 카드를 다시 봐야 해요. 320px에서는 칩 5개를 옆으로 넘겨야 보여요',
      render: () => <Chat composer={<DockC picked={MY} />}>{say}<ListC /><div style={{height: 96}} /></Chat>,
      states: [{label: '결과 한 줄', render: () => <Chat placeholder="정한 곳을 말해도 돼요"><ListC /><ResultC /></Chat>}],
    },
  ],
  details: [
    '후보 한 줄 이유 13/18 파랑 → 다른 점("~달라요")은 주황 warning 12 + caution 글자, 맞는 점은 초록 checkCircle 12 + positive 글자(정한 것 14, 파랑은 고름에만)',
    '투표 카드 3장(투표·기다림·결과) → 한 카드가 상태를 바꿔요. 화면 높이 약 1.8장 → 1장',
    '줄마다 "상세보기"·"투표하기" 두 버튼 → 왼쪽 고르기 원(Mark 24, 누르는 영역 44×44) + 사진·글·chevronRightSmall 16 전체가 상세 열기(줄 높이 72)',
    '후보 사진 → 줄 썸네일 48(모서리 8, 결과 줄도 같은 48) + 순위 원 20, 추가로 찾은 2곳은 이름 옆 "새로 찾은 곳" 이름표(높이 22)',
    '메타 "교대역 6번 출구 2분 · 1인 2만~3만 원"(두 줄로 넘침) → "역에서 2분 · 1인 2만~3만 원" 13/18 한 줄, 출구는 상세에서',
    '후보 이름 긴 정식 이름 → 짧은 이름(유성옥) 16/22 label, 정식 이름은 상세에서',
    '줄 사이 선을 고르기 원 오른쪽부터 들여 그어 5곳이 한 무리로 읽혀요',
    '아래 고정 영역: 안내 13/18 caption + lg 52 버튼, 위 선 1px, 안쪽 위 12·옆 16·아래 24',
    '"1곳 투표 완료하기" → "2곳에 투표하기", 고르기 전엔 "투표하기"(꺼짐) + "한 곳 이상 골라 주세요"',
    '"3명 중 2명 투표 완료 / 서연 대기 중" → 제목 "3명 중 2명이 투표했어요"(18/24) + "서연 님만 남았어요. 투표하면 바로 결과를 보여 드릴게요"(14/22) + 파랑 점 6(한 명 남았을 때만)',
    '사람 상태: 28 원 3개(기다리면 점선, 끝나면 파랑 체크 14) + 이름 12/16, 카드 머리 오른쪽',
    '투표 뒤 내 표는 checkCircle 24 파랑(채움), 안 고른 줄은 빈칸이라 다시 누를 수 없어요',
    '"투표 바꾸기" outline 버튼 → 회색 글 버튼(높이 44), 바꾸는 중엔 아래 버튼 "1곳으로 다시 투표하기" + "새로 고른 곳으로 바뀌어요"',
    '결과 줄마다 "정하기" 버튼 → 1등 하나만 주 버튼 "유성옥으로 정하기" + 회색 글 "다른 곳으로 정하기"',
    '결과 줄: 사진 40 + 이름 16/22 + 표 수 오른쪽(1등 파랑, 숫자 고정폭) + 막대 6(1등 파랑, 나머지 회색) + 고른 사람 13/18',
    '0표 3곳은 "표를 받지 않은 3곳 보기"(chevronDown 16)로 접어요',
    '동점: "유성옥과 다선칼국수가 2표씩 같아요" + 같은 무게 secondary 버튼 둘(조사는 받침에 맞춰요)',
    '동행자 화면: 정하기 버튼 없이 "재원 님이 정하면 알려 드릴게요"',
    '글자 크게(200%)에서는 후보 사진 48을 빼고 글에 자리를 줘요(넘침 없음)',
    '토스트: 어두운 유리 알약 44, voted 16 + "2곳에 투표했어요"',
    '움직임: 후보 줄·체크 누름 Press card 0.985(100ms), 체크 켜짐 CheckPop(150ms), 아래 버튼 글 "2곳에 투표하기" 숫자 Swap(200ms)',
    '움직임: 투표 반영 순서 버튼 바탕 150 → 표 수 Swap 200 → 결과 막대 Bar 250 → 내 얼굴 동그라미 pop. 친구 표는 그 줄 옅은 파랑이 1초에 빠짐',
    '움직임: 모두 투표하면 결과 카드 한 번 400ms(emphasis), 축하 그림 없음. 내 투표 토스트는 MotionToast(입력창 위 250ms, 3초 뒤 200ms)',
    '움직임: "표를 받지 않은 3곳 보기" Expand 250 + Chevron 200, 움직임 줄이기는 공통 부품이 투명도 150ms로 바꿈',
  ],
  remaining: [
    '투표 중 남이 고른 곳을 숨길지(지금 시안) 실시간으로 보일지 팀이 정해야 해요. 보이면 표가 한쪽으로 쏠려요',
    '"서연 님에게 알리기" 같은 재촉 버튼은 넣지 않았어요. 메시지를 보내는 일이라 운영 규칙부터 정해야 해요',
    '투표 마감 시간이 없어 한 명이 끝내 안 하면 어떻게 닫을지(진행자가 먼저 정하기) 정해야 해요',
    '지금 사진(다선칼국수 2표)과 fixture(유성옥 2표)가 달라요. 통합 담당에게 알렸어요',
  ],
};
