/**
 * 시안 비교 페이지(mockups.html)의 시안을 한 장씩 휴대폰 크기로 찍습니다.
 * 개발 서버를 먼저 켭니다(npm run dev). 배포 사이트는 찍지 않습니다.
 *
 *   node scripts/capture-mockups.mjs --out shots/mockups            모든 묶음
 *   node scripts/capture-mockups.mjs --out shots/mockups --only g5,g7 일부만
 *   --contrast more / --reduced-transparency 로 접근성 설정을 켜고 찍습니다.
 *   CHROME_PATH 는 scripts/capture.mjs 설명과 같습니다.
 *
 * 파일 이름: g5-B.png(안), g5-B-1.png(추천안 상태 1번), g5-page.png(비교 페이지 전체, --page 일 때)
 */
import {mkdir, writeFile} from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  return next === undefined || next.startsWith('--') ? true : next;
}
const base = arg('base', 'http://localhost:5173');
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error('로컬 개발 서버만 찍습니다.');
const out = arg('out', 'shots/mockups');
const only = arg('only', '') ? String(arg('only')).split(',') : null;
const scale = Number(arg('scale', 2));
const chrome = arg('chrome', process.env.CHROME_PATH);
if (!chrome) throw new Error('CHROME_PATH 또는 --chrome 이 필요합니다.');
await mkdir(out, {recursive: true});

const browser = await puppeteer.launch({executablePath: chrome, args: ['--no-sandbox', '--font-render-hinting=none']});
const page = await browser.newPage();
const features = [{name: 'prefers-reduced-motion', value: 'reduce'}];
if (arg('contrast')) features.push({name: 'prefers-contrast', value: String(arg('contrast'))});
if (arg('reduced-transparency')) features.push({name: 'prefers-reduced-transparency', value: 'reduce'});
// puppeteer의 emulateMediaFeatures는 prefers-contrast를 받지 않아서, 브라우저(CDP)에 직접 넘깁니다.
const cdp = await page.createCDPSession();
await cdp.send('Emulation.setEmulatedMedia', {features});
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

await page.setViewport({width: 402, height: 874, deviceScaleFactor: scale});
await page.goto(`${base}/mockups.html#/`, {waitUntil: 'networkidle0'});
// 개발 서버가 의존성을 다시 묶으면(504 Outdated Optimize Dep) 한 번 새로 고칩니다.
if (!(await page.waitForFunction(() => window.__MOCKUPS__, {timeout: 15000}).catch(() => null))) {
  await page.reload({waitUntil: 'networkidle0'});
  await page.waitForFunction(() => window.__MOCKUPS__, {timeout: 15000}).catch(() => null);
}
const list = await page.evaluate(() => window.__MOCKUPS__);
if (!list) throw new Error('목록을 읽지 못했어요: ' + errors.join(' / '));
const shots = [];
for (const g of list) {
  if (only && !only.includes(g.id)) continue;
  const size = g.wide ? {width: 1280, height: 800} : {width: 402, height: 874};
  await page.setViewport({...size, deviceScaleFactor: g.wide ? 1 : scale});
  for (const v of g.variants) {
    const targets = [[`${g.id}-${v.key}`, `#/${g.id}/${v.key}`], ...v.states.map((_, i) => [`${g.id}-${v.key}-${i + 1}`, `#/${g.id}/${v.key}/${i + 1}`])];
    for (const [name, hash] of targets) {
      await page.goto(`${base}/mockups.html${hash}`, {waitUntil: 'networkidle0'});
      await page.evaluate(() => document.fonts.ready);
      await new Promise((r) => setTimeout(r, 400));
      await page.screenshot({path: `${out}/${name}.png`});
      shots.push(name);
    }
  }
  if (arg('page')) {
    await page.setViewport({width: 1800, height: 1000, deviceScaleFactor: 1});
    await page.goto(`${base}/mockups.html#/${g.id}`, {waitUntil: 'networkidle0'});
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({path: `${out}/${g.id}-page.png`, fullPage: true});
  }
}
await writeFile(`${out}/errors.txt`, errors.join('\n'));
console.log(`찍은 장수 ${shots.length}, 오류 ${errors.length}`);
await browser.close();
