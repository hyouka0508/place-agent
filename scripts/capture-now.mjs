/**
 * '지금' 화면을 흐름 순서대로 찍습니다(화면 시안 비교용, 2026-12-16).
 *
 * 개발 서버의 메모리 API(npm run dev)에 새 응답자를 만들고, 행동을 차례로 보내며
 * 화면 묶음(G1~G13)마다 지금 화면을 402×874 @2x로 찍습니다. 방 상태(JSON)도 함께 남깁니다.
 * 친구 일(서연 조건 60초 등)은 실제 시간을 기다리므로 3분쯤 걸립니다.
 *
 *   npm run dev
 *   CHROME_PATH=... node scripts/capture-now.mjs --out shots/now
 *
 * 배포 사이트는 찍지 않습니다(localhost만 받습니다).
 */
import {mkdir, writeFile} from 'node:fs/promises';
import puppeteer from 'puppeteer-core';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i === -1 ? fallback : process.argv[i + 1];
}
const base = arg('base', 'http://localhost:5173');
const out = arg('out', 'shots/now');
const chrome = arg('chrome', process.env.CHROME_PATH);
if (!/^http:\/\/(localhost|127\.0\.0\.1)/.test(base)) throw new Error('로컬 개발 서버만 찍습니다.');
if (!chrome) throw new Error('CHROME_PATH가 없습니다.');
await mkdir(out, {recursive: true});

const json = (r) => r.json();
const {sid} = await fetch(`${base}/api/session`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'}).then(json);
const getRoom = () => fetch(`${base}/api/room?sid=${sid}`).then(json);
async function post(action) {
  const res = await fetch(`${base}/api/room`, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({sid, user: 'me', action})});
  const body = await res.json();
  if (!res.ok) throw new Error(`${action.type}: ${JSON.stringify(body).slice(0, 200)}`);
  return body;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function waitUntil(test, ms = 90_000) {
  const end = Date.now() + ms;
  for (;;) {
    const room = await getRoom();
    if (test(room)) return room;
    if (Date.now() > end) throw new Error('기다리는 상태가 오지 않았습니다.');
    await sleep(1000);
  }
}
const lastCard = (room, kind) => [...room.people.me.feed].reverse().find((e) => e.card?.kind === kind)?.card;

const browser = await puppeteer.launch({executablePath: chrome, args: ['--no-sandbox', '--font-render-hinting=none']});
const page = await browser.newPage();
await page.setViewport({width: 402, height: 874, deviceScaleFactor: 2, isMobile: true, hasTouch: true});
await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}]);

/** 카드를 비교하려고 설문 패널은 숨기고, 대화는 맨 아래로 내립니다(survey: true면 패널을 펼쳐 둡니다). */
async function tidy({survey = false, toBottom = true} = {}) {
  await page.evaluate(({survey, toBottom}) => {
    for (const dialog of document.querySelectorAll('[role="dialog"]')) {
      if (!/설문/.test(dialog.getAttribute('aria-label') ?? '')) continue;
      if (survey) dialog.querySelector('[aria-label="설문 펼치기"]')?.click();
      else dialog.style.display = 'none';
    }
    if (!toBottom) return;
    for (const node of document.querySelectorAll('*')) {
      const style = getComputedStyle(node);
      if (['auto', 'scroll'].includes(style.overflowY) && node.scrollHeight > node.clientHeight) node.scrollTop = node.scrollHeight;
    }
  }, {survey, toBottom});
  await sleep(700);
}

async function shot(name, {reload = true, wait = 2500, before, survey = false, toBottom = true} = {}) {
  if (reload) await page.goto(`${base}/?s=${sid}`, {waitUntil: 'networkidle0'});
  await sleep(wait);
  await tidy({survey, toBottom});
  if (before) await before();
  await page.screenshot({path: `${out}/${name}.png`});
  await writeFile(`${out}/${name}.json`, JSON.stringify(await getRoom(), null, 1));
  console.log('[ok]', name);
}
async function clickText(text) {
  const ok = await page.evaluate((t) => {
    const el = [...document.querySelectorAll('button, [role="button"]')].find((b) => b.textContent?.trim().includes(t));
    el?.click();
    return Boolean(el);
  }, text);
  if (!ok) console.warn('[warn] 버튼 없음:', text);
  await sleep(1500);
}

/** 이름(aria-label)으로 버튼을 찾아 누릅니다(글 없는 아이콘 버튼). */
async function clickLabel(labels) {
  const hit = await page.evaluate((ls) => {
    const all = [...document.querySelectorAll('button, [role="button"]')];
    for (const l of ls) {
      const el = all.find((b) => [b.getAttribute('aria-label'), b.getAttribute('title'), b.textContent].some((v) => (v ?? '').trim().includes(l)));
      if (el) { el.click(); return l; }
    }
    return null;
  }, labels);
  if (!hit) console.warn('[warn] 이름으로 버튼 없음:', labels.join(', '));
  await sleep(1500);
}

await shot('g1-intro');
await post({type: 'goOnboarding', step: 'intro'});
await post({type: 'goOnboarding', step: 'connect'});
await shot('g2-connect');
// 연결 단계는 화면 안 상태라 버튼을 직접 눌러 다음 쪽(조건)으로 넘깁니다.
await shot('g3-conditions', {toBottom: false, before: async () => { await clickText('서비스 연결하기'); await sleep(5000); }});
await post({type: 'setConditions', conditions: {start: 'jamsil', transport: 'transit', budget: '2~3만원', foods: ['한식', '고기'], avoid: ['시끄러운 곳'], hidden: ['avoid']}});
await post({type: 'finishOnboarding'});
await shot('g1-entry');
// 시작 화면의 '시나리오' 창(g20). 왼쪽 위 메뉴(대화 기록, g21)는 대화가 시작된 뒤에 생겨서 g4 다음에 찍습니다.
await shot('g20-scenario', {toBottom: false, before: () => clickText('시나리오')});

await post({type: 'say', text: '토요일 저녁 모임 장소 정해 줘'});
await shot('g6-aggregate');
await shot('g4-chat', {toBottom: false});
// 왼쪽 위 메뉴를 눌러 대화 기록 서랍을 연 모습(g21).
await shot('g21-menu', {toBottom: false, before: () => clickLabel(['대화 기록 열기', '메뉴'])});
// --stop menu: 여기까지만 찍고 끝냅니다(시작·메뉴 사진만 다시 찍을 때).
if (arg('stop', '') === 'menu') { await browser.close(); process.exit(0); }
await post({type: 'requestRecommend'});
await shot('g5-region');
const region = lastCard(await getRoom(), 'region');
await post({type: 'chooseRegion', region: region?.hubs?.[0]?.hub ?? 'sadang'});
await shot('g7-candidates');
await waitUntil((room) => Boolean(lastCard(room, 'friendRequest')));
await post({type: 'answerRequest', accept: true});
await shot('g7-candidates-final');
await shot('g11-detail', {before: async () => { await clickText('상세보기'); await page.evaluate(() => document.querySelectorAll('*').forEach((n) => { n.scrollTop = 0; })); }});
await post({type: 'startVote'});
const ballot = (await getRoom()).ballot;
await post({type: 'toggleVote', place: ballot[0]});
await shot('g8-vote');
await post({type: 'finishVote'});
await shot('g8-vote-wait', {wait: 800});
const done = await waitUntil((room) => Boolean(lastCard(room, 'voteResult')));
await shot('g8-vote-result');
await post({type: 'chooseFinal', place: lastCard(done, 'voteResult').top[0]});
await shot('g9-final');
await post({type: 'startReservation', where: 'final_card'});
await shot('g10-booking');
await post({type: 'agreeBooking'});
await waitUntil((room) => room.reservation?.status !== 'requested', 20_000).catch(() => null);
await shot('g10-booking-status');
await post({type: 'viewReservation'});
await shot('g10-reserved', {before: () => clickText('예약 내역')});
await shot('g12-survey', {survey: true, toBottom: false});
await page.goto(`${base}/?user=admin`, {waitUntil: 'networkidle0'});
await sleep(1000);
// 개발 서버는 비밀번호를 요구하지 않으므로 아무 글이나 넣고 들어갑니다(ADMIN_PASSWORD가 있으면 그 값을 --admin으로 줍니다).
await page.type('input', arg('admin', 'dev'));
await page.keyboard.press('Enter');
await shot('g13-admin', {reload: false, toBottom: false});
await browser.close();
console.log('sid', sid);
