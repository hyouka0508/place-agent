/**
 * 움직임 견본(mockups.html#/flow → '움직임 견본'). 정한 것 15의 장면을 하나씩 실제로 눌러 봅니다.
 * 내용은 개발 서버에서 나온 값(교대, 유성옥 돼지국밥 등)을 씁니다. 모든 움직임은 _shared/motion.tsx 부품으로만 만듭니다.
 */
import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {uiImages} from '../../../assets';
import {AppIcon, GlassIconButton, LiquidGlass} from '../../index';
import {Avatar, Btn, Col, ConditionCount, MySays, Row, SP, T, Tag, type Who} from '../_shared/parts';
import {Bar, CheckPop, Chevron, DUR, Dots, EASE, Expand, MotionSheet, MotionToast, PopScale, Press, PushDrawer, ScreenTransition, Swap, useMotion, useScrollGlass, useWaitStage, type Transit} from '../_shared/motion';

function Spec({title, rule, children, height = 640}: {title: string; rule: string; children: ReactNode; height?: number}) {
  return (
    <section className="mk-spec">
      <h2>{title}</h2>
      <p>{rule}</p>
      <div className="mk-phone" style={{height}}>{children}</div>
    </section>
  );
}

const fill = {position: 'relative', height: '100%', overflow: 'hidden', background: 'var(--color-background-body, #fff)'} as const;

/* 1. 누름 */
function PressSpec() {
  const [n, setN] = useState(0);
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.block}}>
      <T role="caption" tone="secondary">눌러 보세요. 누르고 있는 채로 손을 밖으로 빼면 실행되지 않아요.</T>
      <Press kind="card" label="유성옥 돼지국밥 자세히 보기" onPress={() => setN((x) => x + 1)} style={{borderRadius: 16}}>
        <div style={{border: '1px solid var(--color-border)', borderRadius: 16, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.text}}>
          <T role="label" weight="bold">유성옥 돼지국밥</T>
          <ConditionCount ok={9} total={9} size="sm" />
          <T role="caption" tone="secondary">카드·줄은 0.985배</T>
        </div>
      </Press>
      <Press kind="button" label="투표하기" onPress={() => setN((x) => x + 1)} style={{borderRadius: 12}}>
        <div style={{height: 52, borderRadius: 12, background: 'var(--color-accent)', color: 'var(--color-on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16}}>투표하기</div>
      </Press>
      <Row gap="chips">
        {['조용한 곳', '주차', '2만~3만 원'].map((c) => (
          <Press key={c} kind="button" style={{borderRadius: 999}}>
            <span style={{display: 'inline-flex', alignItems: 'center', height: 36, paddingInline: 12, borderRadius: 999, border: '1px solid var(--color-border)', fontSize: 14}}>{c}</span>
          </Press>
        ))}
      </Row>
      <Row gap="component">
        <Press kind="icon" label="지도 크게 보기" style={{borderRadius: 44}}>
          <LiquidGlass tone="regular" shape="circle" elevation="resting" width={44} height={44} vAlign="center" hAlign="center">
            <AppIcon name="map" size="md" />
          </LiquidGlass>
        </Press>
        <T role="caption" tone="secondary">원형 아이콘은 0.92배 · 누른 횟수 <Swap k={n}>{n}</Swap></T>
      </Row>
    </div>
  );
}

/* 2. 시트 */
function SheetSpec() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
      <T role="article">교대 쪽 유성옥 돼지국밥으로 정했어요.</T>
      <Press kind="button" onPress={() => setOpen(true)} style={{borderRadius: 12}}>
        <div style={{height: 44, borderRadius: 12, border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>왜 여기로 정했나요</div>
      </Press>
      <T role="caption" tone="secondary">시트를 아래로 끌어 보세요. 4분의 1 넘게 내리거나 휙 내리면 닫혀요.</T>
      <MotionSheet open={open} onClose={() => setOpen(false)} title="왜 여기로 정했나요" height="66%" footer={<Btn label="좋아요" size="lg" />}>
        <ConditionCount ok={7} total={9} notes={2} />
        {['네 명 모두 30분 안에 와요', '2만~3만 원 사이예요', '조용히 이야기 나누기 좋아요', '주차는 가게에 확인이 필요해요'].map((r, n) => (
          <Row key={r} gap="text" align="flex-start">
            <AppIcon name={n === 3 ? 'warning' : 'check'} size="sm" tone={n === 3 ? 'caution' : 'positive'} />
            <T role="body">{r}</T>
          </Row>
        ))}
      </MotionSheet>
    </div>
  );
}

/* 3. 서랍 */
function DrawerSpec() {
  const [open, setOpen] = useState(false);
  const menu = (
    <div style={{height: '100%', padding: SP.gutter, paddingTop: 20, display: 'flex', flexDirection: 'column', gap: SP.block}}>
      <Row style={{justifyContent: 'space-between'}}>
        <T role="title" weight="bold">대화 기록</T>
        <GlassIconButton icon="search" label="기록 찾기" />
      </Row>
      <Col gap="tight">
        {[['조건 모으기', '오늘'], ['친구 요청 3명', '오늘'], ['투표', '어제']].map(([t, d], n) => (
          <div key={t} role="button" style={{padding: '12px 12px', borderRadius: 12, background: n === 0 ? 'var(--color-background-body, #fff)' : 'transparent', display: 'flex', justifyContent: 'space-between'}}>
            <T role="body" weight={n === 0 ? 'bold' : 'normal'}>{t}</T>
            <T role="caption" tone="secondary">{d}</T>
          </div>
        ))}
      </Col>
      <div style={{marginTop: 'auto'}}>
        <span role="button" style={{display: 'inline-flex', height: 44, alignItems: 'center', paddingInline: 16, borderRadius: 999, background: 'var(--color-background-body, #fff)', boxShadow: 'var(--pa-shadow-1)', fontWeight: 700}}>새 대화</span>
      </div>
    </div>
  );
  return (
    <PushDrawer open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} menu={menu}>
      <div style={fill}>
        <Row style={{position: 'absolute', top: 8, insetInline: 0, paddingInline: SP.gutter, justifyContent: 'space-between', zIndex: 2}}>
          <GlassIconButton icon="menu" label="대화 기록 열기" onClick={() => setOpen(true)} />
          <T role="micro" weight="bold" tone="secondary">그린이</T>
          <span style={{width: 44}} />
        </Row>
        <div style={{position: 'absolute', inset: 0, paddingTop: 80, paddingInline: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
          <T role="article">친구들 조건을 모으고 있어요. 지금 2명이 답했어요.</T>
          <MySays>나머지 한 명은 언제 답할까?</MySays>
          <T role="caption" tone="secondary">메뉴를 누르거나, 화면 왼쪽 끝에서 오른쪽으로 끌어 보세요.</T>
        </div>
      </div>
    </PushDrawer>
  );
}

/* 4. 토스트 */
function ToastSpec() {
  const [toast, setToast] = useState<{id: number; text: string; undo?: boolean} | null>(null);
  const done = useCallback(() => setToast(null), []);
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
      <Press kind="button" onPress={() => setToast({id: Date.now(), text: '투표했어요'})} style={{borderRadius: 12}}>
        <div style={{height: 52, borderRadius: 12, background: 'var(--color-accent)', color: 'var(--color-on-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>투표하기</div>
      </Press>
      <Press kind="button" onPress={() => setToast({id: Date.now(), text: '조건을 지웠어요', undo: true})} style={{borderRadius: 12}}>
        <div style={{height: 44, borderRadius: 12, border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>조건 지우기(되돌리기 있음)</div>
      </Press>
      <T role="caption" tone="secondary">연달아 누르면 옛 토스트가 바로 빠지고 새 것이 와요. 위로 밀어도 사라져요.</T>
      <MotionToast id={toast?.id ?? null} text={toast?.text ?? ''} icon={toast?.undo ? 'check' : 'voted'} onDone={done} action={toast?.undo ? {label: '되돌리기', onPress: done} : undefined} bottom={40} />
    </div>
  );
}

/* 5. 펼침 */
function ExpandSpec() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
      <div style={{border: '1px solid var(--color-border)', borderRadius: 16, overflow: 'hidden'}}>
        <div style={{padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.text}}>
          <T role="label" weight="bold">유성옥 돼지국밥</T>
          <ConditionCount ok={7} total={9} notes={2} size="sm" />
        </div>
        <Press kind="card" onPress={() => setOpen((o) => !o)} label={open ? '이유 접기' : '이유 펼치기'}>
          <Row style={{justifyContent: 'space-between', paddingInline: SP.gutter, height: 44, borderTop: '1px solid var(--color-border)'}}>
            <T role="body" weight="bold">왜 여기로 정했나요</T>
            <Chevron open={open} />
          </Row>
        </Press>
        <Expand open={open}>
          <Col gap="text" style={{padding: SP.gutter, paddingTop: 0}}>
            <T role="body">네 명 모두 지하철로 30분 안에 와요.</T>
            <T role="body">2만~3만 원 사이예요.</T>
            <Row gap="text"><AppIcon name="warning" size="sm" tone="caution" /><T role="body">주차는 가게에 확인이 필요해요.</T></Row>
          </Col>
        </Expand>
      </div>
      <T role="body" tone="secondary">아래 글은 카드가 펼쳐지는 만큼 부드럽게 밀려요.</T>
    </div>
  );
}

/* 6. 고름·체크 */
const PICKS = ['조용한 곳', '주차', '룸', '2만~3만 원', '역에서 가까움', '늦게까지'];
function SelectSpec() {
  const [on, setOn] = useState<string[]>(['조용한 곳']);
  const flip = (c: string) => setOn((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));
  const {tr} = useMotion();
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.block}}>
      <T role="label" weight="bold">꼭 맞았으면 하는 조건 <Swap k={on.length}><span style={{color: 'var(--color-text-accent)'}}>{on.length}개</span></Swap></T>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8}}>
        {PICKS.map((c) => {
          const sel = on.includes(c);
          return (
            <Press key={c} kind="button" isSelected={sel} onPress={() => flip(c)} style={{borderRadius: 999}}>
              <motion.span
                initial={false}
                animate={{backgroundColor: sel ? 'var(--color-accent-muted)' : 'var(--color-background-surface)', borderColor: sel ? 'var(--color-accent)' : 'var(--color-border)'}}
                transition={tr.standard(DUR.quick)}
                style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, height: 40, borderRadius: 999, border: '1.5px solid', fontSize: 14, fontWeight: sel ? 700 : 500, color: sel ? 'var(--color-text-accent)' : 'var(--pa-color-text-mid)'}}>
                <CheckPop on={sel} size="xs" />
                {c}
              </motion.span>
            </Press>
          );
        })}
      </div>
      <T role="caption" tone="secondary">바탕·선 색은 150ms, 체크는 0.6배에서 톡 나타나요.</T>
    </div>
  );
}

/* 7. 지도 핀 */
const SPOTS = [
  {name: '유성옥 돼지국밥', x: 0.3, y: 0.38, ok: 9},
  {name: '교대곱창', x: 0.62, y: 0.3, ok: 8},
  {name: '서초 칼국수', x: 0.5, y: 0.6, ok: 7},
  {name: '봉피양 교대점', x: 0.78, y: 0.55, ok: 7},
];
function PinSpec() {
  const [sel, setSel] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const lock = useRef(0);
  const {isReduced} = useMotion();
  const pick = (n: number) => {
    setSel(n);
    lock.current = performance.now();
    const el = list.current?.children[n] as HTMLElement | undefined;
    if (el && list.current) list.current.scrollTo({left: el.offsetLeft - 16, behavior: isReduced ? 'auto' : 'smooth'});
  };
  const onScroll = () => {
    if (performance.now() - lock.current < 450 || !list.current) return; // 지도가 시킨 스크롤이면 따르지 않아요
    const box = list.current;
    const n = Math.round(box.scrollLeft / ((box.children[0] as HTMLElement).offsetWidth + 8));
    if (n !== sel && n >= 0 && n < SPOTS.length) setSel(n);
  };
  const spot = SPOTS[sel];
  return (
    <div style={fill}>
      <motion.div
        initial={false}
        animate={{x: `${(0.5 - spot.x) * 40}%`, y: `${(0.4 - spot.y) * 40}%`}}
        transition={isReduced ? {duration: 0} : {duration: DUR.large, ease: EASE.standard}}
        style={{position: 'absolute', inset: '-20%', background: 'var(--pa-color-map-bg)', backgroundImage: 'linear-gradient(rgba(0,0,0,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.05) 1px, transparent 1px)', backgroundSize: '24px 24px'}}>
        {SPOTS.map((s, n) => (
          <div key={s.name} style={{position: 'absolute', left: `${20 + s.x * 60}%`, top: `${20 + s.y * 60}%`, transform: 'translate(-50%, -100%)', zIndex: n === sel ? 2 : 1}}>
            <PopScale selected={n === sel}>
              <button type="button" aria-label={`${s.name} 고르기`} aria-pressed={n === sel} onClick={() => pick(n)} style={{appearance: 'none', border: 0, background: 'none', padding: 0, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <span style={{minWidth: 28, height: 28, paddingInline: 8, borderRadius: 999, background: n === sel ? 'var(--color-accent)' : '#fff', color: n === sel ? '#fff' : 'var(--color-text-primary)', boxShadow: 'var(--pa-shadow-1)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, transition: `background-color ${DUR.quick}s, color ${DUR.quick}s`}}>{n + 1}</span>
                <span style={{width: 2, height: 6, background: n === sel ? 'var(--color-accent)' : '#fff'}} />
              </button>
            </PopScale>
          </div>
        ))}
      </motion.div>
      <div style={{position: 'absolute', insetInline: 0, bottom: 0, background: 'var(--color-background-body, #fff)', borderRadius: '24px 24px 0 0', boxShadow: 'var(--pa-shadow-2)', paddingBlock: 12}}>
        <div aria-hidden style={{width: 36, height: 5, borderRadius: 5, background: 'var(--pa-color-radio-border)', margin: '0 auto 12px'}} />
        <div ref={list} onScroll={onScroll} style={{display: 'flex', gap: 8, overflowX: 'auto', scrollSnapType: 'x mandatory', paddingInline: 16, scrollbarWidth: 'none'}}>
          {SPOTS.map((s, n) => (
            <div key={s.name} onClick={() => pick(n)} style={{flex: '0 0 78%', scrollSnapAlign: 'start', border: n === sel ? '1.5px solid var(--color-accent)' : '1px solid var(--color-border)', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 4, transition: `border-color ${DUR.quick}s`}}>
              <Row gap="text"><Tag label={`${n + 1}`} tone={n === sel ? 'solid' : 'neutral'} /><T role="label" weight="bold">{s.name}</T></Row>
              <ConditionCount ok={s.ok} total={9} notes={s.ok === 9 ? 0 : 1} size="sm" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 8. 투표 */
const VOTE: {name: string; who: Who[]}[] = [{name: '유성옥 돼지국밥', who: []}, {name: '교대곱창', who: ['minji']}, {name: '서초 칼국수', who: []}];
function VoteSpec() {
  const [votes, setVotes] = useState(VOTE.map((v) => v.who));
  const [mine, setMine] = useState<number | null>(null);
  const [flash, setFlash] = useState<number | null>(null);
  const total = 3;
  const {tr, isReduced} = useMotion();
  const vote = (n: number) => {
    setVotes((vs) => vs.map((w, k) => (k === n ? [...w.filter((x) => x !== 'me'), 'me'] : w.filter((x) => x !== 'me'))));
    setMine(n);
  };
  const friend = () => {
    setVotes((vs) => vs.map((w, k) => (k === 0 && !w.includes('seoyeon') ? [...w, 'seoyeon'] : w)));
    setFlash(0);
    window.setTimeout(() => setFlash(null), 1000);
  };
  const count = votes.reduce((a, w) => a + w.length, 0);
  const done = count >= total;
  return (
    <div style={{...fill, padding: SP.gutter, display: 'flex', flexDirection: 'column', gap: SP.component}}>
      <Row style={{justifyContent: 'space-between'}}>
        <T role="label" weight="bold">어디로 갈까요</T>
        <T role="caption" tone="secondary"><Swap k={count}>{count}</Swap>/{total}명 투표</T>
      </Row>
      {VOTE.map((v, n) => (
        <Press key={v.name} kind="card" isSelected={mine === n} onPress={() => vote(n)} style={{borderRadius: 16}}>
          <motion.div
            initial={false}
            animate={{backgroundColor: flash === n ? 'var(--color-accent-muted)' : mine === n ? 'var(--color-accent-muted)' : 'var(--color-background-surface)', borderColor: mine === n ? 'var(--color-accent)' : 'var(--color-border)'}}
            transition={flash === n ? {duration: 0} : tr.standard(flash === null && mine !== n ? 1 : DUR.quick)}
            style={{border: '1.5px solid', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 8}}>
            <Row style={{justifyContent: 'space-between'}}>
              <T role="body" weight="bold">{v.name}</T>
              <T role="body" weight="bold"><Swap k={votes[n].length}>{votes[n].length}</Swap>표</T>
            </Row>
            <Bar value={votes[n].length / total} />
            <Row gap="tight" style={{minHeight: 24}}>
              <AnimatePresence initial={false}>
                {votes[n].map((w) => (
                  <motion.span key={w} initial={{scale: isReduced ? 1 : 0.6, opacity: 0}} animate={{scale: 1, opacity: 1, transition: tr.pop()}} exit={{scale: isReduced ? 1 : 0.6, opacity: 0, transition: tr.exit(DUR.quick)}}>
                    <Avatar who={w} letter={w === 'me' ? '나' : w === 'minji' ? '민' : '서'} size={24} />
                  </motion.span>
                ))}
              </AnimatePresence>
            </Row>
          </motion.div>
        </Press>
      ))}
      <Press kind="button" onPress={friend} style={{borderRadius: 12}}>
        <div style={{height: 44, borderRadius: 12, border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700}}>친구 표 들어오기(흉내)</div>
      </Press>
      <AnimatePresence initial={false}>
        {done && (
          <motion.div key="result" initial={{opacity: 0, y: isReduced ? 0 : 12}} animate={{opacity: 1, y: 0, transition: tr.enter(DUR.emphasis, EASE.expressive)}} style={{padding: 14, borderRadius: 16, background: 'var(--color-background-muted)'}}>
            <T role="body" weight="bold">모두 투표했어요. 가장 많이 고른 곳으로 정할게요.</T>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* 9. 헤더 유리 */
function HeaderSpec() {
  const scroller = useRef<HTMLDivElement>(null);
  const v = useScrollGlass(scroller);
  return (
    <div style={fill}>
      <div style={{position: 'absolute', top: 0, insetInline: 0, height: 64, zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div aria-hidden style={{position: 'absolute', inset: 0, background: 'linear-gradient(#fff 40%, rgba(255,255,255,0))', opacity: 1 - v}} />
        <div aria-hidden style={{position: 'absolute', inset: 0, background: 'rgba(255,255,255,.72)', backdropFilter: 'blur(20px) saturate(1.6)', WebkitBackdropFilter: 'blur(20px) saturate(1.6)', opacity: v, borderBottom: v >= 1 ? '0.5px solid var(--color-border)' : '0.5px solid transparent'}} />
        <T role="label" weight="bold" style={{position: 'relative'}}>교대 근처 후보</T>
      </div>
      <div ref={scroller} style={{position: 'absolute', inset: 0, overflowY: 'auto', paddingTop: 72, paddingInline: SP.gutter, paddingBottom: 24, display: 'flex', flexDirection: 'column', gap: 12}}>
        <T role="caption" tone="secondary">아래로 스크롤해 보세요. 24px 내리는 동안 유리가 짙어지고 다 짙어지면 선이 생겨요.</T>
        {Array.from({length: 12}, (_, n) => (
          <div key={n} style={{border: '1px solid var(--color-border)', borderRadius: 16, padding: 16, background: n % 3 === 0 ? 'var(--color-accent-muted)' : '#fff'}}>
            <T role="body" weight="bold">{['유성옥 돼지국밥', '교대곱창', '서초 칼국수', '봉피양 교대점'][n % 4]}</T>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 10. 기다림·보내기 */
type Msg = {id: number; me: boolean; text: string; failed?: boolean};
function WaitSpec() {
  const [msgs, setMsgs] = useState<Msg[]>([{id: 0, me: false, text: '어떤 곳이면 좋겠어요?'}]);
  const [busy, setBusy] = useState(false);
  const [slowServer, setSlowServer] = useState(false);
  const [fail, setFail] = useState(false);
  const stage = useWaitStage(busy);
  const {tr, isReduced} = useMotion();
  const send = () => {
    if (busy) return;
    const id = Date.now();
    setMsgs((m) => [...m, {id, me: true, text: '조용하고 2만~3만 원이면 좋겠어'}]);
    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      if (fail) setMsgs((m) => m.map((x) => (x.id === id ? {...x, failed: true} : x)));
      else setMsgs((m) => [...m, {id: id + 1, me: false, text: '좋아요. 조용하고 2만~3만 원인 곳으로 찾을게요.'}]);
    }, slowServer ? 7500 : 1600);
  };
  const status = stage === 'long' ? '조금 오래 걸리고 있어요' : stage === 'dots' ? '생각 중이에요' : '';
  return (
    <div style={fill}>
      <div style={{position: 'absolute', top: 8, insetInline: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, zIndex: 2}}>
        <T role="micro" weight="bold" tone="secondary">그린이</T>
        <div style={{height: 16}} aria-live="polite">{status && <Swap k={status}><T role="micro" tone="secondary">{status}</T></Swap>}</div>
      </div>
      <div style={{position: 'absolute', inset: 0, paddingTop: 56, paddingBottom: 132, paddingInline: SP.gutter, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 12}}>
        <AnimatePresence initial={false}>
          {msgs.map((m) => (
            <motion.div
              key={m.id}
              initial={m.me ? {opacity: 0, scale: isReduced ? 1 : 0.92, y: isReduced ? 0 : 6} : {opacity: 0, y: isReduced ? 0 : 10}}
              animate={{opacity: 1, scale: 1, y: 0, transition: m.me ? tr.pop() : tr.enter(0.32)}}
              style={{transformOrigin: 'bottom right', display: 'flex', justifyContent: m.me ? 'flex-end' : 'flex-start', alignItems: 'center', gap: 6}}>
              {m.me ? (
                <>
                  <AnimatePresence initial={false}>
                    {m.failed && (
                      <motion.button key="retry" type="button" onClick={() => { setMsgs((x) => x.map((y) => (y.id === m.id ? {...y, failed: false} : y))); setFail(false); }} initial={{opacity: 0}} animate={{opacity: 1, transition: tr.enter(DUR.quick)}} style={{appearance: 'none', border: 0, background: 'none', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', color: 'var(--pa-color-critical)', fontSize: 12, fontWeight: 700}}>
                        <AppIcon name="warning" size="xs" tone="critical" />다시 보내기
                      </motion.button>
                    )}
                  </AnimatePresence>
                  <MySays>{m.text}</MySays>
                </>
              ) : (
                <T role="article">{m.text}</T>
              )}
            </motion.div>
          ))}
          {stage !== 'idle' && busy && (
            <motion.div key="dots" initial={{opacity: 0}} animate={{opacity: 1, transition: tr.enter(DUR.quick)}} exit={{opacity: 0, transition: tr.exit(DUR.quick)}}>
              <Dots />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 64}}>
        <LiquidGlass tone="regular" shape="pill" elevation="floating" isRow vAlign="center" paddingInline={4} height={48}>
          <span style={{flex: 1, paddingInline: 8, color: 'var(--pa-composer-placeholder)'}}>조용하고 2만~3만 원이면 좋겠어</span>
          <button type="button" aria-label="보내기" disabled={busy} onClick={send} style={{appearance: 'none', border: 0, width: 44, height: 44, borderRadius: 44, background: 'none', cursor: busy ? 'default' : 'pointer', opacity: busy ? 0.4 : 1, transition: `opacity ${DUR.quick}s`}}>
            <img src={uiImages.sendActive} alt="" width={32} height={32} style={{display: 'block', margin: '0 auto'}} />
          </button>
        </LiquidGlass>
      </div>
      <div style={{position: 'absolute', insetInline: SP.gutter, bottom: 16, display: 'flex', gap: 16, fontSize: 12}} data-flow-ignore>
        <label><input type="checkbox" checked={slowServer} onChange={(e) => setSlowServer(e.target.checked)} /> 7초 걸리게</label>
        <label><input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} /> 보내기 실패</label>
      </div>
    </div>
  );
}

/* 11. 화면 전환 */
function TransitSpec() {
  const [n, setN] = useState(0);
  const [kind, setKind] = useState<Transit>('none');
  const go = (k: Transit, to: number) => {
    setKind(k);
    setN(to);
  };
  const screens = [
    {title: '모인 조건', bg: '#fff'},
    {title: '후보 세 곳', bg: '#fff'},
    {title: '중간 설문', bg: 'var(--color-background-muted)'},
  ];
  const s = screens[n % screens.length];
  return (
    <div style={{...fill, display: 'flex', flexDirection: 'column'}}>
      <div style={{flex: 1, position: 'relative'}}>
        <ScreenTransition id={`${n}`} kind={kind}>
          <div style={{height: '100%', background: s.bg, padding: SP.gutter, paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 12}}>
            <T role="title" weight="bold">{s.title}</T>
            {[0, 1, 2].map((k) => <div key={k} style={{height: 64, borderRadius: 16, border: '1px solid var(--color-border)', background: '#fff'}} />)}
          </div>
        </ScreenTransition>
      </div>
      <div style={{padding: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, borderTop: '1px solid var(--color-border)'}} data-flow-ignore>
        <button type="button" className="mk-mini" onClick={() => go('push', (n + 1) % 2)}>앞으로</button>
        <button type="button" className="mk-mini" onClick={() => go('back', (n + 1) % 2)}>뒤로</button>
        <button type="button" className="mk-mini" onClick={() => go('fade', n === 0 ? 1 : 0)}>상태 바뀜</button>
        <button type="button" className="mk-mini" onClick={() => go('up', 2)}>설문 올라옴</button>
        <button type="button" className="mk-mini" onClick={() => go('down', 0)}>설문 내려감</button>
      </div>
    </div>
  );
}

export function Specimens() {
  useEffect(() => {
    document.title = '움직임 견본';
  }, []);
  return (
    <div className="mk-wrap mk-specs">
      <Spec title="누름" rule="누르는 동안 카드 0.985, 버튼·칩 0.97, 원형 아이콘 0.92배로 100ms 만에 줄고 4% 어두워져요. 떼면 150ms.">
        <PressSpec />
      </Spec>
      <Spec title="시트" rule="아래에서 300ms(강조 곡선), 뒤 막 32%. 끌면 따라오고 25% 넘거나 휙 내리면 닫혀요. 닫힘 200ms. Esc·뒤 막으로도 닫혀요.">
        <SheetSpec />
      </Spec>
      <Spec title="서랍(버드식)" rule="메뉴가 뒤에 깔리고 대화 화면이 오른쪽으로 밀리며 0.94배·모서리 24·24% 어두워져요. 열림 300, 닫힘 250ms. 밀린 화면 누르기·왼쪽 끌기·Esc로 닫혀요.">
        <DrawerSpec />
      </Spec>
      <Spec title="토스트" rule="입력창 위에서 12px 올라오며 250ms. 3초(되돌리기가 있으면 5초) 뒤 200ms로 사라져요. 한 번에 하나.">
        <ToastSpec />
      </Spec>
      <Spec title="카드 펼침" rule="높이 250ms, 안의 글은 50ms 늦게 200ms. 꺾쇠 180도 200ms. 닫힘 200ms.">
        <ExpandSpec />
      </Spec>
      <Spec title="고름·체크" rule="바탕·선 150ms, 체크는 0.6배에서 톡. 고른 수는 위로 바뀌어요(200ms).">
        <SelectSpec />
      </Spec>
      <Spec title="지도 핀과 시트" rule="핀을 누르면 1.15배로 톡 커지고 아래 목록이 그 가게로 300ms 스크롤돼요. 목록을 넘기면 지도가 300ms로 그 핀 쪽으로 움직여요.">
        <PinSpec />
      </Spec>
      <Spec title="투표 반영" rule="버튼 150 → 숫자 200 → 막대 250 → 얼굴 톡. 친구 표는 그 줄 옅은 파랑이 1초에 빠져요. 모두 투표하면 결과가 400ms로 한 번.">
        <VoteSpec />
      </Spec>
      <Spec title="스크롤 헤더 유리" rule="맨 위에서는 흰 그라데이션, 24px 내리는 동안 유리가 짙어지고 끝에 0.5px 선이 생겨요.">
        <HeaderSpec />
      </Spec>
      <Spec title="보내는 중·생각 중" rule="내 말은 바로 나타나요. 300ms 안에 답이 오면 표시 없음, 넘으면 점 세 개와 '생각 중이에요', 6초 넘으면 '조금 오래 걸리고 있어요'. 실패하면 '다시 보내기'.">
        <WaitSpec />
      </Spec>
      <Spec title="화면 전환" rule="앞으로 오른쪽에서 300, 뒤로 250. 설문처럼 따로 뜨는 흐름은 아래에서 올라오고 내려가요. 같은 화면 상태 바뀜은 200ms 겹침.">
        <TransitSpec />
      </Spec>
    </div>
  );
}
