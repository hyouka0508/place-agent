/**
 * 시안 비교 페이지(mockups.html)의 모든 묶음을 HTML 파일 하나로 묶습니다.
 * 서버 없이 더블클릭으로 열리고, 사진은 파일 안에 WebP(base64)로 들어갑니다.
 * 개발 서버를 먼저 켭니다(npm run dev). 배포 사이트는 찍지 않습니다.
 *
 *   node scripts/build-mockups-html.mjs --out docs/design/mockups-compare.html
 *   node scripts/build-mockups-html.mjs --mode chosen --out docs/design/mockups-chosen.html   # 고른 안만 흐름 순서로
 *   --scale 2(기본, 선명) / 1.5(작은 파일), --quality 80(기본)
 *   CHROME_PATH 는 scripts/capture.mjs 설명과 같습니다.
 */
import {mkdir, writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import puppeteer from 'puppeteer-core';

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const next = process.argv[i + 1];
  return next === undefined || next.startsWith('--') ? true : next;
}
const base = arg('base', 'http://localhost:5173');
if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(base)) throw new Error('로컬 개발 서버만 찍습니다.');
const out = arg('out', 'docs/design/mockups-compare.html');
const scale = Number(arg('scale', 2));
const quality = Number(arg('quality', 80));
const chrome = arg('chrome', process.env.CHROME_PATH);
const mode = arg('mode', 'compare');
if (!['compare', 'chosen'].includes(mode)) throw new Error('--mode 는 compare 또는 chosen 입니다.');
if (!chrome) throw new Error('CHROME_PATH 또는 --chrome 이 필요합니다.');

const browser = await puppeteer.launch({executablePath: chrome, args: ['--no-sandbox', '--font-render-hinting=none']});
const page = await browser.newPage();
await page.emulateMediaFeatures([{name: 'prefers-reduced-motion', value: 'reduce'}]);
await page.setViewport({width: 402, height: 874, deviceScaleFactor: scale});
await page.goto(`${base}/mockups.html#/`, {waitUntil: 'networkidle0'});
if (!(await page.waitForFunction(() => window.__MOCKUPS__?.[0]?.title, {timeout: 15000}).catch(() => null))) {
  await page.reload({waitUntil: 'networkidle0'});
  await page.waitForFunction(() => window.__MOCKUPS__?.[0]?.title, {timeout: 15000});
}
const groups = await page.evaluate(() => window.__MOCKUPS__);
/** 고른 안(없으면 추천안). 'now'는 지금 화면 그대로. */
const selOf = (g) => (g.chosen && g.chosen !== 'now' ? g.chosen : g.pick);
const chosenLabel = (g) => (g.chosen === 'now' ? '지금 그대로' : g.chosen ? `${g.chosen}안` : `추천 ${g.pick}(미정)`);

/** 지금 사진(개발 서버가 주는 WebP)을 그대로 data URL로 바꿉니다. */
async function nowData(url) {
  if (!url) return null;
  return page.evaluate(async (u) => {
    const blob = await (await fetch(u)).blob();
    return new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
  }, url);
}
async function shot(hash, wide) {
  await page.setViewport({...(wide ? {width: 1280, height: 800} : {width: 402, height: 874}), deviceScaleFactor: wide ? 1 : scale});
  await page.goto(`${base}/mockups.html${hash}`, {waitUntil: 'networkidle0'});
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 400));
  return 'data:image/webp;base64,' + (await page.screenshot({type: 'webp', quality, encoding: 'base64'}));
}

let count = 0;
for (const g of groups) {
  for (const n of g.now) n.data = await nowData(n.url);
  for (const v of g.variants) {
    if (mode === 'chosen' && (g.chosen === 'now' || v.key !== selOf(g))) { v.stateData = []; continue; }
    v.data = await shot(`#/${g.id}/${v.key}`, g.wide);
    v.stateData = [];
    for (let i = 0; i < v.states.length; i++) v.stateData.push(await shot(`#/${g.id}/${v.key}/${i + 1}`, g.wide));
    count += 1 + v.states.length;
  }
  process.stdout.write(`${g.id} `);
}
await browser.close();

const NAME = {A: 'A 다듬기', B: 'B 구조 재편', C: 'C 대담'};
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const today = new Date().toISOString().slice(0, 10);

/** 맨 위 '먼저 확인할 것'. 근거는 docs/design/mockups.md와 screen-specs.md §7. */
const CHECKS = [
  ['예약 동의(법무)', '예약 동의를 한 줄 체크 + 펼쳐 보기로 합치고 버튼을 "동의하고 예약 신청하기"로 바꾸는 안은 법무 확인이 필요해요. 확인 전까지 운영은 지금 문구 그대로이고, 시안에서만 그렸어요(G10).'],
  ['확정 안내 문구와 동작(운영)', '후보 다섯 곳은 모두 가게가 확인한 뒤 확정되는 곳이에요. 그런데 지금 앱은 지역 먼저 흐름(regionFirst)에서 "사장님 승인 후 네이버앱 알림으로 알려 드릴게요"라고 말한 뒤 바로 확정해요(src/shared/reducer.ts agreeBooking). 말과 동작이 달라서, 설문이 끝난 뒤 둘 중 하나로 맞추는 게 좋아요. 시안은 "가게 확인 후 확정"으로 그렸어요.'],
  ['설문 척도 세로 배치(G12)', '문항 글, 보기 글, 5점 척도는 지금 설문 그대로예요. 다만 가로 점수 줄을 세로 목록으로 바꾸면 응답 화면이 달라져, 이미 받은 응답과 비교할 때 차이가 생길 수 있어요. 설문 기간 중에는 바꾸지 않는 게 안전해요.'],
  ['지금 사진의 한계(G3)', '조건 화면은 연결 버튼 뒤에 온보딩 설문 문턱이 있어, 지금 사진은 설문 문턱을 보여 줘요.'],
  ['지금 사진과 시안 값 차이(G8~G10)', '지금 사진은 개발 서버를 한 번 돌린 결과라 다선칼국수가 2표로 최종이 됐어요. 시안은 실제 흐름 고정 값(유성옥 2표 최종)으로 그려서, 같은 칸의 가게 이름이 서로 달라요.'],
];

/** 화면 전체 규칙(docs/design/decisions.md 10). */
const RULES = [
  '금액은 맞춤법대로 "2만~3만 원"(재원 님 결정, 2026-12-16). 다만 설문 화면 글(FeatureVote 예시 "2~3만 원")은 오늘 설문과 같게 두려고 바꾸지 않았어요.',
  '간격은 --pa-space-* 토큰만(2·6·8·12·16·20·32), 글자는 8단계 역할만(26/35, 20/27, 18/24, 16/24, 16/22, 14/19·22, 13/18, 12/16).',
  '아이콘은 SEED 아이콘 하나로, 크기 12·16·20·24. 이모지는 축하·빈 상태 그림 자리 하나(Tossface)만, 글 속에는 넣지 않아요.',
  '누르는 것은 44×44 이상. 카드 버튼 40·칩 34는 보이는 크기를 두고 누르는 영역을 44로 늘려요.',
  '유리는 떠 있는 것(헤더 버튼, 입력창, 사진·지도 위 버튼, 토스트)에만. 카드·시트·설문은 불투명이에요.',
  '문구는 해요체, 버튼은 동사로 끝, 한 화면에 같은 설명 두 번 금지. 시간은 말 속 "저녁 7시", 값은 "오후 7:00", 날짜는 "12월 19일(토)".',
  '실패 안내는 무엇이 안 됐는지 → 바뀐 것 없음 → 다시 하는 방법 순서예요.',
  '앱은 라이트 고정이라 다크는 따로 그리지 않았어요. 320px 너비에서 넘침이 없는지 점검 스크립트로 확인했어요.',
  '대화 화면 헤더는 모든 묶음이 같아요: 왼쪽 메뉴, 가운데 그린이와 상태 한 줄, 오른쪽 "시나리오". 지역·후보 화면에만 있던 "토요일 모임" 제목 헤더는 지금 앱에 없는 모양이라 맞췄어요.',
  '입력창 자리 글은 단계마다 달라요(조건 "출발지나 예산을 말해 주세요", 지역 "다른 지역이 좋으면 말해 주세요", 후보 "더 조용한 곳처럼 말해도 돼요", 예약 "날짜나 인원을 바꿔 말해도 돼요").',
  '저장 기능이 없어서 사진 위 저장(북마크) 버튼은 어느 화면에도 두지 않았어요. 동의 체크는 처음엔 늘 꺼진 채예요.',
];
/** 레퍼런스 요약(자세한 목록은 docs/design/screen-specs.md 부록 R, docs/design/references). */
const REFS = [
  ['한국 앱', '토스, 카카오, 배달의민족, 캐치테이블, 화해, 뱅크샐러드, 필라이즈 등 화면 50여 장(명세 부록 R01~R50). 간격·위계·문구 판단의 근거예요.'],
  ['애플', 'iOS 리퀴드 글라스(떠 있는 것에만, 위치 일관), Human Interface Guidelines의 44pt 누르는 영역.'],
  ['네이버 에이전트 버드(참고만, 2026-12-16 출시)', '첫 제안 카드(제목+할 일 3줄+꽉 찬 확인 버튼), 실패 안내 순서, 유리는 탭바·뒤로 버튼에만 쓰는 점, 헤더 이름 아래 상태 한 줄(생각 중·오래 걸림·확인 필요), "여기까지 읽었어요" 줄, 대화 속 입력 폼이 보낸 뒤 정보 줄로 접히는 방식, 결과 순서(결론→항목→그래서→한계→근거), 멈춤·이어서 하기를 판단 근거로만 봤어요(G4에 반영). 캐릭터·그라데이션·로고·고유 문구는 쓰지 않았어요.'],
];

const img = (src, alt, cls = '') => src ? `<button class="shot ${cls}" data-full aria-label="${esc(alt)} 크게 보기"><img src="${src}" alt="${esc(alt)}" loading="lazy"></button>` : `<div class="shot empty">사진 없음</div>`;

function section(g) {
  const sel = selOf(g);
  const pick = g.variants.find((v) => v.key === sel);
  const cols = [
    `<figure class="col">${img(g.now[0]?.data, `${g.title} 지금 화면`, g.wide ? 'wide' : '')}<figcaption><b>지금</b> ${esc(g.nowNote ?? '개발 서버에서 찍은 실제 앱')}</figcaption></figure>`,
    ...g.variants.map((v) => `<figure class="col${v.key === sel && g.chosen !== 'now' ? ' pick' : ''}">${img(v.data, `${g.title} ${NAME[v.key]}`, g.wide ? 'wide' : '')}<figcaption><b>${NAME[v.key]}</b>${v.key === g.chosen ? '<span class="badge">고름</span>' : ''}${v.key === g.pick ? '<span class="badge soft">추천</span>' : ''}<br>${esc(v.idea)}<br><span class="dim">위험 ${esc(v.risk)} · 근거 ${esc(v.refs)}</span></figcaption></figure>`),
  ];
  const states = [
    ...(pick?.states ?? []).map((label, i) => `<figure class="col small">${img(pick.stateData[i], `${g.title} ${sel} ${label}`)}<figcaption><b>${esc(label)}</b></figcaption></figure>`),
    ...g.now.slice(1).map((n) => `<figure class="col small">${img(n.data, `${g.title} 지금 ${n.name}`)}<figcaption><b>지금</b> ${esc(n.name)}</figcaption></figure>`),
  ];
  return `<section id="${g.id}">
  <h2><span class="gid">${g.id.toUpperCase()}</span> ${esc(g.title)} <span class="pickTag">고름 ${esc(chosenLabel(g))}</span><span class="pickTag soft">추천 ${g.pick}</span></h2>
  ${g.chosenNote ? `<p class="why"><b>고른 안:</b> ${esc(g.chosenNote)}</p>` : ''}
  <p class="why"><b>추천 이유:</b> ${esc(g.why)}</p>${g.caution ? `\n  <p class="caution">${esc(g.caution)}</p>` : ''}
  <div class="row">${cols.join('')}</div>${states.length ? `\n  <h3>${sel}안의 다른 상태</h3>\n  <div class="row">${states.join('')}</div>` : ''}${g.details?.length ? `\n  <h3>세부 변경(지금 → ${sel}안)</h3>\n  <ul class="list">${g.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}${g.remaining?.length ? `\n  <h3>남은 문제</h3>\n  <ul class="list rem">${g.remaining.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
  <a class="top" href="#top">맨 위로</a>
</section>`;
}


/** 고른 안만 흐름 순서로 잇는 페이지(--mode chosen). 묶음마다 고른 안 + 그 안의 상태 + 지금 대비 바꾼 것. */
function chosenSection(g, i) {
  const sel = selOf(g);
  const v = g.variants.find((x) => x.key === sel);
  const frames = g.chosen === 'now'
    ? g.now.map((n) => `<figure class="col">${img(n.data, `${g.title} 지금 ${n.name}`, g.wide ? 'wide' : '')}<figcaption><b>지금 그대로</b> ${esc(n.name)}</figcaption></figure>`)
    : [
        `<figure class="col pick">${img(v.data, `${g.title} ${sel}안`, g.wide ? 'wide' : '')}<figcaption><b>${sel}안 첫 화면</b></figcaption></figure>`,
        ...v.states.map((label, k) => `<figure class="col">${img(v.stateData[k], `${g.title} ${label}`, g.wide ? 'wide' : '')}<figcaption><b>${esc(label)}</b></figcaption></figure>`),
      ];
  return `<section id="${g.id}">
  <h2><span class="gid">${i + 1}. ${g.id.toUpperCase()}</span> ${esc(g.title)} <span class="pickTag">${esc(chosenLabel(g))}</span></h2>
  ${g.chosenNote ? `<p class="why">${esc(g.chosenNote)}</p>` : ''}
  <div class="row">${frames.join('')}</div>${g.chosen !== 'now' && g.details?.length ? `\n  <details><summary>지금 화면에서 바꾼 것 ${g.details.length}가지</summary><ul class="list">${g.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>` : ''}${g.remaining?.length ? `\n  <details><summary>남은 문제 ${g.remaining.length}가지</summary><ul class="list rem">${g.remaining.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>` : ''}
  <a class="top" href="#top">맨 위로</a>
</section>`;
}

const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${mode === 'chosen' ? '고른 화면 흐름' : '화면 시안 비교'}</title>
<meta name="claude:search" content="모바일 앱 화면 시안을 묶음별로 비교하는 한 장짜리 페이지예요. 묶음마다 지금 화면과 A·B·C 세 안을 나란히 보고, 추천안과 이유, 세부 변경, 남은 문제를 읽어요. 위쪽에는 먼저 확인할 것과 화면 전체 규칙이 있어요. 디자인 리뷰 보드, 시안 비교표와 비슷해요.">
<style>
:root{--text:#191f28;--sub:#4e5968;--dim:#8b95a1;--line:#e5e8eb;--bg:#f2f4f6;--card:#fff;--blue:#3182f6;--red:#e42939;--blueBg:#e8f3ff}
*{box-sizing:border-box}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard","Noto Sans KR",sans-serif;color:var(--text);background:var(--bg);font-size:14px;line-height:22px}
header{padding:32px 24px 8px;max-width:1240px;margin:0 auto}
h1{font-size:26px;line-height:35px;margin:0 0 8px}
.lead{color:var(--sub);margin:0;max-width:880px}
nav{position:sticky;top:0;z-index:5;background:rgba(242,244,246,.94);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}
nav .in{max-width:1240px;margin:0 auto;padding:10px 24px;display:flex;gap:6px;overflow-x:auto}
nav a{flex:none;text-decoration:none;color:var(--text);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 12px;font-size:13px;white-space:nowrap}
nav a.b{border-color:var(--blue);color:var(--blue)}
main{max-width:1240px;margin:0 auto;padding:8px 24px 64px}
.box{background:var(--card);border-radius:16px;padding:20px 24px;margin:16px 0}
.box h2{font-size:18px;line-height:26px;margin:0 0 12px}
.checks{margin:0;padding-left:20px}.checks li{margin:6px 0}
table{border-collapse:collapse;width:100%}
th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-size:13px;color:var(--sub);font-weight:600}
th:nth-child(-n+4),td:nth-child(-n+4){white-space:nowrap}
td a{color:var(--blue);text-decoration:none;font-weight:600}
td.k{font-weight:700;white-space:nowrap}
section{background:var(--card);border-radius:16px;padding:20px 24px;margin:16px 0;scroll-margin-top:60px}
section h2{font-size:20px;line-height:28px;margin:0 0 6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.gid{color:var(--dim);font-weight:600}
.pickTag{font-size:13px;line-height:20px;background:var(--blueBg);color:var(--blue);border-radius:999px;padding:1px 10px;font-weight:600}
.why{margin:0 0 4px;max-width:900px}
.caution{margin:4px 0 0;color:var(--red);max-width:900px}
h3{font-size:15px;margin:20px 0 8px}
.row{display:flex;gap:16px;overflow-x:auto;padding:12px 2px 8px}
.col{flex:none;width:260px;margin:0}
.col.small{width:190px}
.shot{display:block;width:100%;padding:0;border:1px solid var(--line);border-radius:20px;overflow:hidden;background:#fff;cursor:zoom-in}
.shot img{display:block;width:100%;height:auto}
.shot.wide{border-radius:10px}
.col:has(.shot.wide){width:520px}
.col.pick .shot{outline:3px solid var(--blue);outline-offset:2px}
.shot.empty{display:grid;place-items:center;aspect-ratio:402/874;color:var(--dim)}
figcaption{font-size:12px;line-height:18px;margin-top:8px;color:var(--sub)}
figcaption b{color:var(--text)}
.dim{color:var(--dim)}
.badge.soft,.pickTag.soft{background:var(--line);color:var(--sub)}
.badge{display:inline-block;margin-left:6px;background:var(--blue);color:#fff;border-radius:999px;padding:0 8px;font-size:11px;line-height:18px;font-weight:600}
.list{margin:0;padding-left:20px;max-width:900px}.list li{margin:3px 0}.rem li::marker{color:var(--red)}
details{margin-top:12px;max-width:900px}details summary{cursor:pointer;font-weight:600;font-size:14px}
.top{display:inline-block;margin-top:8px;font-size:12px;color:var(--dim);text-decoration:none}
footer{color:var(--dim);font-size:12px;max-width:1240px;margin:0 auto;padding:0 24px 40px}
#lb{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;z-index:10;cursor:zoom-out;padding:24px}
#lb.on{display:flex}
#lb img{max-width:100%;max-height:100%;border-radius:16px;background:#fff}
@media (max-width:640px){header,main,nav .in{padding-left:16px;padding-right:16px}.col{width:200px}.col.small{width:150px}section,.box{padding:16px}}
</style>
</head>
<body>
<header id="top">
  <h1>${mode === 'chosen' ? '고른 화면 흐름' : '화면 시안 비교'}</h1>
  ${mode === 'chosen' ? `<p class="lead">재원 님이 묶음마다 고른 안만 앱 흐름 순서(소개 → 시작 → 연결 → 조건 → 대화 → 지역 → 후보 → 투표 → 최종 → 예약 → 설문 → 진행자)로 이었어요. 묶음마다 첫 화면과 그 안의 다른 상태를 옆으로 넘겨 봐요. 세 안 비교는 mockups-compare.html에 있어요.</p>` : `<p class="lead">${groups.length}묶음마다 지금 화면(개발 서버에서 찍은 실제 앱)과 A 다듬기, B 구조 재편, C 대담을 같은 휴대폰 크기로 나란히 놓았어요. 파란 테두리가 추천안이고, 아래 줄은 추천안의 다른 상태예요. 사진을 누르면 크게 보여요. 값은 개발 서버에서 흐름을 돌려 나온 실제 값(교대, 유성옥 돼지국밥, 12월 19일 오후 7시)이에요.</p>`}
</header>
<nav aria-label="묶음 목차"><div class="in">${groups.map((g) => `<a href="#${g.id}" class="b">${g.id.toUpperCase()} ${esc(g.title)} · ${esc(chosenLabel(g))}</a>`).join('')}</div></nav>
<main>
  <div class="box">
    <h2>먼저 확인할 것</h2>
    <ul class="checks">${CHECKS.map(([k, v]) => `<li><b>${esc(k)}</b>: ${esc(v)}</li>`).join('')}</ul>
  </div>
  <div class="box">
    <h2>화면 전체 규칙</h2>
    <ul class="checks">${RULES.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
  </div>
${mode === 'chosen' ? groups.map(chosenSection).join('\n') : `  <div class="box">
    <h2>묶음별 고른 안</h2>
    <table><thead><tr><th>묶음</th><th>화면</th><th>고름</th><th>추천</th><th>고른 안·추천 이유</th></tr></thead><tbody>
${groups.map((g) => `      <tr><td><a href="#${g.id}">${g.id.toUpperCase()}</a></td><td>${esc(g.title)}</td><td class="k">${esc(chosenLabel(g))}</td><td>${g.pick}</td><td>${g.chosenNote ? esc(g.chosenNote) + '<br>' : ''}<span class="dim">${esc(g.why)}</span></td></tr>`).join('\n')}
    </tbody></table>
  </div>
${groups.map(section).join('\n')}`}
</main>
<div class="box" style="max-width:1192px;margin:16px auto">
  <h2>레퍼런스</h2>
  <ul class="checks">${REFS.map(([k, v]) => `<li><b>${esc(k)}</b>: ${esc(v)}</li>`).join('')}</ul>
</div>
<footer>place-agent 브랜치 design/mockups, ${today}에 scripts/build-mockups-html.mjs로 만들었어요. 시안 ${count}장. 자세한 설명은 docs/design/mockups.md, 명세는 docs/design/screen-specs.md에 있어요.</footer>
<div id="lb" role="dialog" aria-label="크게 보기"><img alt=""></div>
<script>
const lb=document.getElementById('lb'),lbi=lb.querySelector('img');
document.addEventListener('click',e=>{const b=e.target.closest('[data-full]');if(b){const i=b.querySelector('img');lbi.src=i.src;lbi.alt=i.alt;lb.classList.add('on');return}if(e.target.closest('#lb'))lb.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')lb.classList.remove('on')});
</script>
</body>
</html>
`;
await mkdir(dirname(out), {recursive: true});
await writeFile(out, html);
console.log(`\n${out} (${(html.length / 1024 / 1024).toFixed(1)}MB, 시안 ${count}장)`);
