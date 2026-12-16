/**
 * 시안 세부 점검. 추천안과 그 상태마다 화면을 열어 아래를 잽니다(개발 서버 필요, 배포 사이트는 열지 않음).
 *  - 글자: 크기·행간이 8단계 역할(--pa-text-*)과 버튼 글 크기 밖인 것
 *  - 터치: 누를 수 있는데 44×44보다 작은 것(--pa-touch-target)
 *  - 넘침: 화면 밖으로 나가거나 잘린 글
 *  - 아이콘: 12·16·20·24 밖 크기의 svg(지도·그림 같은 큰 것은 뺌)
 *  - 문구: ~습니다체, 이모지
 *
 *   node scripts/audit-mockups.mjs --out shots/audit.json [--width 320] [--all] [--only g20:D]
 */
import {readdir, readFile, writeFile} from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  return next === undefined || next.startsWith('--') ? true : next;
}
const base = arg('base', 'http://localhost:5173');
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error('로컬 개발 서버만 엽니다.');
const width = Number(arg('width', 402));
const height = width < 402 ? 568 : 874;
const chrome = arg('chrome', process.env.CHROME_PATH);
if (!chrome) throw new Error('CHROME_PATH 또는 --chrome 이 필요합니다.');

// 0) 코드에서 쓰는 토큰이 실제로 있는지(없는 토큰은 값이 조용히 빠짐: 예 --pa-space-chips)
const css = (await readFile('src/themes/place/place.css', 'utf8')) + (await readFile('node_modules/@astryxdesign/core/dist/astryx.css', 'utf8'));
const defined = new Set([...css.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((m) => m[1]));
const tokenIssues = [];
for (const dir of ['src/design/mockups/groups', 'src/design/mockups/_shared']) {
  for (const f of await readdir(dir)) {
    if (!f.endsWith('.tsx') && !f.endsWith('.ts')) continue;
    const src = await readFile(`${dir}/${f}`, 'utf8');
    for (const m of src.matchAll(/var\((--(?:pa|color|spacing|radius)-[a-zA-Z0-9-]+)\)/g)) if (!defined.has(m[1])) tokenIssues.push(`${f}: ${m[1]}`);
  }
}
if (tokenIssues.length) console.log('없는 토큰(값이 빠짐):', [...new Set(tokenIssues)].join(', '));

const browser = await puppeteer.launch({executablePath: chrome, args: ['--no-sandbox']});
const page = await browser.newPage();
await page.setViewport({width, height, deviceScaleFactor: 1});
await page.goto(`${base}/mockups.html#/`, {waitUntil: 'networkidle0'});
await page.waitForFunction(() => window.__MOCKUPS__, {timeout: 20000});
const list = await page.evaluate(() => window.__MOCKUPS__);

const report = [];
for (const g of list) {
  if (g.wide) continue;
  // 기본은 재원 님이 고른 안(고르지 않았으면 추천안). --all이면 모든 안.
  const sel = g.chosen && g.chosen !== 'now' ? g.chosen : g.pick;
  // --only g20:D 처럼 주면 그 안만 봅니다(쉼표로 여러 개).
  const only = typeof arg('only') === 'string' ? arg('only').split(',').map((x) => x.split(':')) : null;
  if (only && !only.some(([gid]) => gid === g.id)) continue;
  if (!only && g.chosen === 'now' && !arg('all')) continue;
  const variants = only
    ? g.variants.filter((v) => only.some(([gid, k]) => gid === g.id && (!k || k === v.key)))
    : arg('all') ? g.variants : g.variants.filter((v) => v.key === sel);
  for (const v of variants) {
    const frames = [[`${g.id}-${v.key}`, `#/${g.id}/${v.key}`], ...v.states.map((s, i) => [`${g.id}-${v.key}-${i + 1} ${s}`, `#/${g.id}/${v.key}/${i + 1}`])];
    for (const [name, hash] of frames) {
      await page.goto(`${base}/mockups.html${hash}`, {waitUntil: 'networkidle0'});
      await page.evaluate(() => document.fonts.ready);
      const found = await page.evaluate((vw) => {
        const out = [];
        const px = (v) => Math.round(parseFloat(v) * 10) / 10;
        const ROLES = new Set(['26/35', '20/27', '18/24', '16/24', '16/22', '14/19', '14/22', '13/18', '12/16', '18/24', '17/22', '15/20']);
        const say = (kind, el, detail) => out.push({kind, detail, text: (el.innerText || el.getAttribute?.('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40)});
        const root = document.querySelector('.mk-solo') ?? document.body;
        // 서랍이 열려 밀려난 화면(data-parked, inert)이나 숨겨 둔 서랍 메뉴(aria-hidden)는 일부러 화면 밖·작게 있으니 재지 않습니다.
        const parked = (el) => !!el.closest('[inert], [aria-hidden="true"], [data-parked="true"]');
        const seenFont = new Set();
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
          const t = walker.currentNode; const el = t.parentElement;
          if (!el || !t.textContent.trim()) continue;
          const cs = getComputedStyle(el);
          if (cs.visibility === 'hidden' || cs.display === 'none') continue;
          // 좁은 폰(360 미만)의 입력창 자리 글은 일부러 15/22로 줄였어요(mockups.css .mk-composer-ph).
          if (el.closest('.mk-composer-ph') && px(cs.fontSize) === 15) continue;
          const key = `${px(cs.fontSize)}/${cs.lineHeight === 'normal' ? 'normal' : px(cs.lineHeight)}`;
          if (!ROLES.has(key) && !seenFont.has(key + t.textContent.trim().slice(0, 10))) { seenFont.add(key + t.textContent.trim().slice(0, 10)); say('글자', el, key); }
          if (/(합니다|습니다|됩니다|십시오|하세요\.$)/.test(t.textContent) && !/습니다/.test('')) say('문구', el, '~습니다/하세요 끝맺음');
          if (/\p{Extended_Pictographic}/u.test(t.textContent)) say('이모지', el, '글 속 이모지');
        }
        for (const el of root.querySelectorAll('button, a, [role="button"], [role="radio"], [role="checkbox"], input, label[for]')) {
          if (parked(el)) continue;
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) continue;
          // 보이지 않게 늘린 누르는 영역(.mk-hit, ::after)이 있으면 그 높이로 잽니다.
          const hit = parseFloat(getComputedStyle(el, '::after').height);
          if (getComputedStyle(el, '::after').content !== 'none' && hit >= 43.5) continue;
          if (r.height < 43.5 && r.width < 200) say('터치', el, `${Math.round(r.width)}×${Math.round(r.height)}`);
          else if (r.height < 43.5) say('터치', el, `높이 ${Math.round(r.height)}`);
        }
        // 가로로 넘기게 만든 줄(overflow-x auto/scroll) 안은 화면 밖으로 이어지는 게 의도라 넘침으로 세지 않습니다.
        const inScroller = (el) => { for (let p = el.parentElement; p && p !== root; p = p.parentElement) { if (['auto', 'scroll'].includes(getComputedStyle(p).overflowX)) return true; } return false; };
        // 서랍이 열려 밀려난 화면(inert)이나 보이지 않게 둔 층(aria-hidden 서랍 메뉴)은 일부러 화면 밖에 있으니 넘침으로 세지 않습니다.
        for (const el of root.querySelectorAll('*')) {
          if (parked(el)) continue;
          const r = el.getBoundingClientRect();
          if (r.width && r.right > vw + 1 && getComputedStyle(el).position !== 'fixed' && !inScroller(el)) { say('넘침', el, `오른쪽 ${Math.round(r.right - vw)}px 나감`); }
          if (el.children.length === 0 && el.scrollWidth > el.clientWidth + 1 && ['hidden', 'clip'].includes(getComputedStyle(el).overflowX) && el.innerText) say('잘림', el, `${el.scrollWidth}>${el.clientWidth}`);
        }
        for (const svg of root.querySelectorAll('svg')) {
          if (parked(svg)) continue;
          const r = svg.getBoundingClientRect();
          if (!r.width || r.width > 40) continue;
          // 글자 크게(zoom) 화면은 확대된 크기라, 확대 배율로 나눈 원래 크기로 봅니다.
          let zoom = 1;
          for (let p = svg.parentElement; p; p = p.parentElement) zoom *= parseFloat(getComputedStyle(p).zoom) || 1;
          const s = Math.round(r.width / zoom);
          if (![12, 16, 20, 24].includes(s)) say('아이콘', svg.parentElement ?? svg, `${s}×${Math.round(r.height)}`);
        }
        return out;
      }, width);
      // 같은 화면 안 같은 지적은 한 번만
      const uniq = [...new Map(found.map((f) => [f.kind + f.detail + f.text, f])).values()];
      if (uniq.length) report.push({frame: name, issues: uniq});
    }
  }
}
await browser.close();
await writeFile(arg('out', 'shots/audit.json'), JSON.stringify({tokenIssues, frames: report}, null, 1));
const count = {};
for (const r of report) for (const i of r.issues) count[i.kind] = (count[i.kind] ?? 0) + 1;
console.log(`화면 ${report.length}곳, 지적`, count);
