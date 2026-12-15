/**
 * 화면을 휴대폰 크기로 찍습니다. 시안 작업에서 '지금 화면 + 시안' 비교 사진을 만들 때 씁니다.
 *
 * 준비(한 번만)
 *   npx @puppeteer/browsers install chrome-headless-shell@143.0.7499.4
 *   그러면 ./chrome-headless-shell/linux-143.0.7499.4/... 에 실행 파일이 생깁니다.
 *   CHROME_PATH 환경 변수에 그 경로를 넣거나 --chrome 으로 넘깁니다.
 *   맥이면 설치한 Chrome을 써도 됩니다:
 *   CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
 *
 * 실행(개발 서버를 먼저 켭니다: npm run dev)
 *   node scripts/capture.mjs --url http://localhost:5173/foundation.html --out shots/foundation.png --full
 *   node scripts/capture.mjs --url http://localhost:5173/ --out shots/home.png
 *
 * 선택
 *   --width 402 --height 874 (iPhone 16 Pro 기준) --scale 2
 *   --full          페이지 전체를 찍습니다
 *   --wait 800      찍기 전 기다리는 시간(ms)
 *   --contrast more 고대비 모드로 찍습니다(prefers-contrast)
 *   --reduced-transparency 투명도 줄이기로 찍습니다(prefers-reduced-transparency)
 *
 * 배포 사이트(place-agent.vercel.app)는 찍지 않습니다. 설문이 돌고 있을 수 있어서 로컬 개발 서버만 씁니다.
 */
import {mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import puppeteer from 'puppeteer-core';

function arg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);
  if (index === -1) return fallback;
  const next = process.argv[index + 1];
  return next === undefined || next.startsWith('--') ? true : next;
}

const url = arg('url', 'http://localhost:5173/foundation.html');
const out = arg('out', 'shots/capture.png');
const width = Number(arg('width', 402));
const height = Number(arg('height', 874));
const scale = Number(arg('scale', 2));
const wait = Number(arg('wait', 800));
const full = arg('full', false) === true;
const contrast = arg('contrast', null);
const reducedTransparency = arg('reduced-transparency', false) === true;
const chrome = arg('chrome', process.env.CHROME_PATH);

if (!chrome) {
  console.error('CHROME_PATH가 없습니다. 파일 맨 위 준비 방법을 보세요.');
  process.exit(1);
}
if (/vercel\.app/.test(String(url))) {
  console.error('배포 사이트는 찍지 않습니다. 로컬 개발 서버 주소를 쓰세요.');
  process.exit(1);
}

const browser = await puppeteer.launch({executablePath: chrome, args: ['--no-sandbox', '--font-render-hinting=none']});
try {
  const page = await browser.newPage();
  await page.setViewport({width, height, deviceScaleFactor: scale, isMobile: true, hasTouch: true});
  const features = [];
  if (contrast) features.push({name: 'prefers-contrast', value: String(contrast)});
  if (reducedTransparency) features.push({name: 'prefers-reduced-transparency', value: 'reduce'});
  // puppeteer의 emulateMediaFeatures는 prefers-contrast 등을 막아서 CDP로 바로 보냅니다.
  if (features.length) {
    const session = await page.createCDPSession();
    await session.send('Emulation.setEmulatedMedia', {features});
  }
  await page.goto(String(url), {waitUntil: 'networkidle0', timeout: 30000});
  await page.evaluate(() => document.fonts.ready);
  await new Promise((resolve) => setTimeout(resolve, wait));
  await mkdir(dirname(String(out)), {recursive: true});
  await page.screenshot({path: String(out), fullPage: full});
  console.log(`[ok] ${out}`);
} finally {
  await browser.close();
}
