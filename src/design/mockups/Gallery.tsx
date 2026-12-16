/**
 * 시안 비교 페이지. 묶음마다 '지금(실제 앱 사진) | A | B | C'를 같은 크기로 나란히 놓고,
 * 아래에 추천안의 다른 상태를 놓습니다. 찍기용 한 장 주소도 여기서 풉니다.
 */
import {useEffect, useState, type ReactNode} from 'react';
import {GROUPS} from './groups';
import {Flow} from './flow/Flow';
import type {Group, VariantKey} from './types';

const nowShots = import.meta.glob<string>('./now/*.webp', {eager: true, query: '?url', import: 'default'});
const nowSrc = (name: string) => nowShots[`./now/${name}.webp`];

const NAME: Record<VariantKey, string> = {A: 'A 다듬기', B: 'B 구조 재편', C: 'C 대담', D: 'D 새 안'};

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean);
}

function Phone({children, wide, isPick}: {children: ReactNode; wide?: boolean; isPick?: boolean}) {
  return <div className={`mk-phone${wide ? ' is-wide' : ''}${isPick ? ' mk-pick' : ''}`}>{children}</div>;
}

function Index() {
  return (
    <div className="mk-wrap" style={{display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 1100}}>
      <h1 style={{fontSize: 26, lineHeight: '35px', fontWeight: 700}}>화면 시안 비교</h1>
      <p style={{fontSize: 14, lineHeight: '22px'}}><a href="#/flow"><b>고른 안을 한 흐름으로 눌러 보기 →</b></a> 버튼을 누르면 정한 움직임(정한 것 15)으로 다음 화면이 와요. 움직임 견본 탭에서 시트·서랍·토스트·핀·투표를 직접 눌러 볼 수 있어요.</p>
      <p style={{fontSize: 14, lineHeight: '22px', color: 'var(--color-text-secondary)'}}>
        묶음을 열면 지금 화면(개발 서버에서 찍은 실제 앱) 옆에 A 다듬기, B 구조 재편, C 대담을 같은 크기로 놓았어요. 파란 테두리가 명세가 고른 추천안이고, 아래 줄은 추천안의 다른 상태예요.
        값은 개발 서버에서 흐름을 돌려 나온 실제 값(교대, 유성옥 돼지국밥 등)이에요. 자세한 설명은 docs/design/mockups.md에 있어요.
      </p>
      <table className="mk-table">
        <thead><tr><th>묶음</th><th>화면</th><th>고름</th><th>추천</th><th>이유</th></tr></thead>
        <tbody>
          {GROUPS.map((g) => (
            <tr key={g.id}>
              <td><a href={`#/${g.id}`}>{g.id.toUpperCase()}</a></td>
              <td>{g.title}</td>
              <td><b>{g.chosen === 'now' ? '지금' : g.chosen ?? '-'}</b></td>
              <td>{g.pick}</td>
              <td>{g.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GroupPage({group}: {group: Group}) {
  const index = GROUPS.indexOf(group);
  const prev = GROUPS[index - 1];
  const next = GROUPS[index + 1];
  const sel = group.chosen && group.chosen !== 'now' ? group.chosen : group.pick;
  const pick = group.variants.find((v) => v.key === sel);
  const chosenLabel = group.chosen === 'now' ? '지금 화면 그대로' : group.chosen ? `${group.chosen}안` : '아직 안 정함';
  return (
    <>
      <div className="mk-top">
        <a href="#/">목록</a>
        {prev && <a href={`#/${prev.id}`}>← {prev.id.toUpperCase()}</a>}
        {next && <a href={`#/${next.id}`}>{next.id.toUpperCase()} →</a>}
        <span style={{marginLeft: 'auto', fontSize: 14, fontWeight: 700}}>{group.id.toUpperCase()} {group.title}</span>
      </div>
      <div className="mk-wrap" style={{display: 'flex', flexDirection: 'column', gap: 24}}>
        <p style={{fontSize: 14, lineHeight: '22px', maxWidth: 900}}>
          <b>고른 안: {chosenLabel}.</b> {group.chosenNote}<br />
          <b>추천 {group.pick}.</b> {group.why}
          {group.caution && <><br /><span style={{color: 'var(--pa-color-critical)'}}>{group.caution}</span></>}
        </p>
        <div className="mk-row mk-zoom">
          <div className="mk-col">
            <Phone wide={group.wide}>
              {nowSrc(group.now[0]) ? <img src={nowSrc(group.now[0])} alt={`${group.title} 지금 화면`} /> : <p style={{padding: 16}}>지금 화면 사진이 없어요.</p>}
            </Phone>
            <div className="mk-caption"><b>지금</b> {group.nowNote ?? '개발 서버에서 찍은 실제 앱'}</div>
          </div>
          {group.variants.map((v) => (
            <div className="mk-col" key={v.key}>
              <Phone wide={group.wide} isPick={v.key === sel}>{v.render()}</Phone>
              <div className="mk-caption">
                <b>{NAME[v.key]}</b>{v.key === group.chosen && <span className="mk-badge">고름</span>}{v.key === group.pick && <span className="mk-badge" style={{background: 'var(--color-background-muted)', color: 'var(--color-text-secondary)'}}>추천</span>} <a href={`#/${group.id}/${v.key}`}>한 장 보기</a>
                <br />{v.idea}<br />근거 {v.refs} · 위험 {v.risk}
              </div>
            </div>
          ))}
        </div>
        {(group.now.length > 1 || pick?.states?.length) && (
          <>
            <h2 style={{fontSize: 18, lineHeight: '24px', fontWeight: 700}}>{sel}안의 다른 상태</h2>
            <div className="mk-row mk-zoom">
              {pick?.states?.map((s, i) => (
                <div className="mk-col" key={s.label}>
                  <Phone wide={group.wide}>{s.render()}</Phone>
                  <div className="mk-caption"><b>{s.label}</b> <a href={`#/${group.id}/${sel}/${i + 1}`}>한 장 보기</a></div>
                </div>
              ))}
              {group.now.slice(1).map((name) => (
                <div className="mk-col" key={name}>
                  <Phone wide={group.wide}><img src={nowSrc(name)} alt={`${name} 지금 화면`} /></Phone>
                  <div className="mk-caption"><b>지금</b> {name}</div>
                </div>
              ))}
            </div>
          </>
        )}
        {!!group.details?.length && (
          <div style={{maxWidth: 900}}>
            <h2 style={{fontSize: 18, lineHeight: '24px', fontWeight: 700}}>세부 변경(지금 → {sel}안)</h2>
            <ul style={{fontSize: 14, lineHeight: '22px', paddingLeft: 20}}>{group.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        )}
        {!!group.remaining?.length && (
          <div style={{maxWidth: 900}}>
            <h2 style={{fontSize: 18, lineHeight: '24px', fontWeight: 700}}>남은 문제</h2>
            <ul style={{fontSize: 14, lineHeight: '22px', paddingLeft: 20}}>{group.remaining.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        )}
      </div>
    </>
  );
}

/** 찍기 스크립트(scripts/capture-mockups.mjs)가 읽는 목록입니다. */
declare global {
  interface Window {
    __MOCKUPS__?: {
      id: string; title: string; pick: VariantKey; why: string; chosen?: VariantKey | 'now'; chosenNote?: string; caution?: string; wide?: boolean;
      now: {name: string; url?: string}[]; nowNote?: string; details: string[]; remaining: string[];
      variants: {key: VariantKey; idea: string; refs: string; risk: string; states: string[]}[];
    }[];
  }
}
window.__MOCKUPS__ = GROUPS.map((g) => ({
  id: g.id, title: g.title, pick: g.pick, why: g.why, chosen: g.chosen, chosenNote: g.chosenNote, caution: g.caution, wide: g.wide, details: g.details ?? [], remaining: g.remaining ?? [],
  now: g.now.map((name) => ({name, url: nowSrc(name)})), nowNote: g.nowNote,
  variants: g.variants.map((v) => ({key: v.key, idea: v.idea, refs: v.refs, risk: v.risk, states: (v.states ?? []).map((s) => s.label)})),
}));

export function MockupGallery() {
  const [id, key, state] = useHash();
  if (id === 'flow' || id === 'motion') return <Flow />;
  const group = GROUPS.find((g) => g.id === id);
  if (group && key) {
    const variant = group.variants.find((v) => v.key === key);
    const frame = state ? variant?.states?.[Number(state) - 1]?.render() : variant?.render();
    // key: 한 장마다 새로 그려야 움직임 부품이 앞 장의 상태에서 이어 움직이지 않아요(찍기·점검이 움직이는 중간을 재지 않게).
    return <div key={`${id}/${key}/${state ?? ''}`} className={`mk-solo${group.wide ? ' is-wide' : ''}`}>{frame ?? <p>없는 시안이에요.</p>}</div>;
  }
  return <div className="mk-page">{group ? <GroupPage group={group} /> : <Index />}</div>;
}
