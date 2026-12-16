/**
 * 눌러 보는 흐름(mockups.html#/flow). 재원 님이 고른 안을 사용자가 만나는 순서로 이어 붙이고, 정한 것 15의 움직임으로 넘어갑니다.
 * - 화면 안의 버튼(누를 수 있는 것)을 누르면 다음 화면으로 갑니다. 뒤로·닫기는 앞 화면으로 돌아갑니다.
 * - 헤더의 메뉴(대화 기록 열기)를 누르면 버드식 서랍(PushDrawer)이 열립니다. 서랍 안 내용은 G21 고른 안입니다.
 * - 버튼이 아닌 곳을 누르면 누를 수 있는 곳이 잠깐 파랗게 표시됩니다.
 * - ← → 키, 오른쪽 목록으로도 옮깁니다. '움직임 줄이기'와 '느리게 보기(4배)'로 움직임을 자세히 볼 수 있습니다.
 * 시안 화면은 그림이라 화면 안의 작은 움직임(시트 끌기, 핀, 투표 숫자 등)은 '움직임 견본' 탭에서 실제로 눌러 봅니다.
 */
import {useCallback, useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import {GROUPS} from '../groups';
import type {Group} from '../types';
import {MotionPrefs, PushDrawer, ScreenTransition, type Transit} from '../_shared/motion';
import {Specimens} from './Specimens';

const nowShots = import.meta.glob<string>('../now/*.webp', {eager: true, query: '?url', import: 'default'});
const nowSrc = (name: string) => nowShots[`../now/${name}.webp`];

type Step = {id: string; gid: string; group: string; label: string; kind: Transit; wide?: boolean; render: () => ReactNode};

/** 묶음에 들어올 때의 전환. 없으면 오른쪽에서 밀려 들어옴(push). */
const ENTER: Record<string, Transit> = {
  g1: 'none',
  g20: 'fade', // 소개 → 시작은 같은 자리에서 겹쳐 바뀜
  g2: 'up', // 네이버 연결은 따로 떠 있는 흐름
  g3: 'down', // 연결을 마치고 대화로 내려와 돌아옴
  g4: 'fade', // 같은 대화 화면의 다른 상태
  g6: 'fade',
  g5: 'fade',
  g7: 'fade',
  g30: 'up', // 중간 설문 패널
  g31: 'up', // 사후 설문
  g32: 'fade',
  g33: 'fade',
  g34: 'fade',
};
/** 흐름에서 빼는 묶음. G21(서랍)은 메뉴를 누르면 열리는 층이라 따로 넣지 않습니다. */
const SKIP = new Set(['g21']);

function chosenOf(g: Group) {
  const key = g.chosen && g.chosen !== 'now' ? g.chosen : g.pick;
  return g.variants.find((v) => v.key === key);
}

function buildSteps(withStates: boolean): Step[] {
  const steps: Step[] = [];
  for (const g of GROUPS) {
    if (SKIP.has(g.id)) continue;
    const kind = ENTER[g.id] ?? 'push';
    if (g.chosen === 'now') {
      g.now.forEach((name, i) => {
        const src = nowSrc(name);
        if (!src || (i > 0 && !withStates)) return;
        steps.push({id: `${g.id}/now/${i}`, gid: g.id, group: `${g.id.toUpperCase()} ${g.title}`, label: i === 0 ? '지금 화면' : name, kind: i === 0 ? kind : 'fade', wide: g.wide, render: () => <img src={src} alt={`${g.title} 지금 화면`} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block'}} />});
      });
      continue;
    }
    const v = chosenOf(g);
    if (!v) continue;
    steps.push({id: `${g.id}/${v.key}`, gid: g.id, group: `${g.id.toUpperCase()} ${g.title}`, label: `${v.key}안`, kind, wide: g.wide, render: v.render});
    if (withStates) (v.states ?? []).forEach((s, i) => steps.push({id: `${g.id}/${v.key}/${i + 1}`, gid: g.id, group: `${g.id.toUpperCase()} ${g.title}`, label: s.label, kind: 'fade', wide: g.wide, render: s.render}));
  }
  return steps;
}

function backOf(kind: Transit): Transit {
  return kind === 'push' ? 'back' : kind === 'up' ? 'down' : kind === 'down' ? 'up' : kind;
}

const MENU = GROUPS.find((g) => g.id === 'g21');
function drawerMenu() {
  if (!MENU) return null;
  if (MENU.menu) return MENU.menu();
  const v = chosenOf(MENU);
  return v ? <div style={{width: 402, height: '100%'}}>{v.render()}</div> : null;
}

export function Flow() {
  const [withStates, setWithStates] = useState(false);
  const steps = useMemo(() => buildSteps(withStates), [withStates]);
  const [tab, setTabState] = useState<'flow' | 'motion'>(() => (window.location.hash.includes('motion') ? 'motion' : 'flow'));
  useEffect(() => {
    const on = () => setTabState(window.location.hash.includes('motion') ? 'motion' : 'flow');
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const setTab = (t: 'flow' | 'motion') => {
    window.location.hash = t === 'motion' ? '#/motion' : '#/flow';
  };
  const [i, setI] = useState(0);
  const [kind, setKind] = useState<Transit>('none');
  const [drawer, setDrawer] = useState(false);
  const [reduce, setReduce] = useState<boolean | undefined>(undefined);
  const [slow, setSlow] = useState(false);
  const [hint, setHint] = useState(false);
  const phone = useRef<HTMLDivElement>(null);
  const step = steps[Math.min(i, steps.length - 1)];
  const toggleStates = (on: boolean) => {
    // 지금 보던 화면을 새 목록에서도 그대로 보여 줘요.
    const next = buildSteps(on).findIndex((s) => s.id === step.id);
    setWithStates(on);
    setKind('none');
    setI(Math.max(0, next));
  };

  const go = useCallback(
    (to: number, how?: Transit) => {
      if (to < 0 || to >= steps.length || to === i) return;
      setDrawer(false);
      setKind(how ?? (to > i ? steps[to].kind : backOf(steps[i].kind)));
      setI(to);
    },
    [i, steps],
  );

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (tab !== 'flow') return;
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [go, i, tab]);

  /** 화면 안 누름을 흐름 이동으로 바꿉니다. 시안의 버튼은 그림이라 직접 동작이 없습니다. */
  const onPhoneClick = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-flow-ignore]')) return;
    const hit = target.closest('button, [role="button"], a, [role="radio"], [role="checkbox"], [role="tab"], [role="link"]');
    if (drawer) {
      // 서랍 안을 누르면 서랍이 닫혀요(기록 하나를 고른 것으로 봄).
      e.preventDefault();
      e.stopPropagation();
      if (hit) setDrawer(false);
      return;
    }
    if (!hit) {
      setHint(true);
      window.setTimeout(() => setHint(false), 700);
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    const label = `${hit.getAttribute('aria-label') ?? ''} ${hit.textContent ?? ''}`;
    if (/대화 기록/.test(label)) return setDrawer(true);
    if (/뒤로|닫기|이전/.test(label)) return go(i - 1);
    go(i + 1);
  };

  const groups = useMemo(() => {
    const out: {group: string; items: {s: Step; n: number}[]}[] = [];
    steps.forEach((s, n) => {
      const last = out[out.length - 1];
      if (last && last.group === s.group) last.items.push({s, n});
      else out.push({group: s.group, items: [{s, n}]});
    });
    return out;
  }, [steps]);

  const isReduced = reduce ?? false;
  return (
    <MotionPrefs reduce={reduce} slow={slow ? 4 : 1}>
      <div className="mk-page" style={{minHeight: '100vh'}}>
        <div className="mk-top" data-flow-ignore>
          <a href="#/">목록</a>
          <button type="button" className={`mk-tab${tab === 'flow' ? ' is-on' : ''}`} onClick={() => setTab('flow')}>고른 흐름 눌러 보기</button>
          <button type="button" className={`mk-tab${tab === 'motion' ? ' is-on' : ''}`} onClick={() => setTab('motion')}>움직임 견본</button>
          <span style={{marginLeft: 'auto', display: 'flex', gap: 16, alignItems: 'center', fontSize: 14}}>
            {tab === 'flow' && <label><input type="checkbox" checked={withStates} onChange={(e) => toggleStates(e.target.checked)} /> 다른 상태도 넣기</label>}
            <label><input type="checkbox" checked={isReduced} onChange={(e) => setReduce(e.target.checked ? true : undefined)} /> 움직임 줄이기</label>
            <label><input type="checkbox" checked={slow} onChange={(e) => setSlow(e.target.checked)} /> 느리게 보기(4배)</label>
          </span>
        </div>
        {tab === 'motion' ? (
          <Specimens />
        ) : (
          <div className="mk-flow">
            <div className="mk-flow-stage">
              <div
                ref={phone}
                className={`mk-phone mk-flow-phone${step.wide ? ' is-wide' : ''}${hint ? ' mk-hint' : ''}`}
                onClickCapture={onPhoneClick}>
                {step.wide ? (
                  <ScreenTransition id={step.id} kind={kind}>{step.render()}</ScreenTransition>
                ) : (
                  <PushDrawer open={drawer} onOpen={() => setDrawer(true)} onClose={() => setDrawer(false)} menu={drawerMenu()}>
                    <ScreenTransition id={step.id} kind={kind}>{step.render()}</ScreenTransition>
                  </PushDrawer>
                )}
              </div>
              <div className="mk-flow-nav" data-flow-ignore>
                <button type="button" onClick={() => go(i - 1)} disabled={i === 0}>← 이전</button>
                <span>{i + 1} / {steps.length} · {step.group} · {step.label}</span>
                <button type="button" onClick={() => go(i + 1)} disabled={i === steps.length - 1}>다음 →</button>
              </div>
            </div>
            <aside className="mk-flow-list" data-flow-ignore>
              <p className="mk-flow-help">
                화면 안의 버튼을 누르면 다음 화면으로 가요. 뒤로·닫기는 앞 화면으로, 왼쪽 위 메뉴는 버드처럼 뒤에서 드러나는 서랍을 열어요(밀린 화면을 누르거나 왼쪽으로 끌면 닫혀요).
                버튼이 아닌 곳을 누르면 누를 수 있는 곳이 잠깐 파랗게 보여요. ← → 키로도 넘길 수 있어요.
              </p>
              {groups.map(({group, items}) => (
                <div key={group} className="mk-flow-group">
                  <b>{group}</b>
                  {items.map(({s, n}) => (
                    <button type="button" key={s.id} className={n === i ? 'is-on' : ''} onClick={() => go(n, 'fade')}>
                      {s.label} <span>{s.kind === 'none' ? '' : n === items[0].n ? `· ${TRANSIT_NAME[s.kind]}` : ''}</span>
                    </button>
                  ))}
                </div>
              ))}
            </aside>
          </div>
        )}
      </div>
    </MotionPrefs>
  );
}

const TRANSIT_NAME: Record<Transit, string> = {push: '오른쪽에서', back: '뒤로', up: '아래에서', down: '내려감', fade: '겹쳐 바뀜', none: ''};
