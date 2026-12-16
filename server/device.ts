/**
 * 진행자 화면에 보일 접속 기기 이름을 만듭니다(2026-12-16 팀 요청으로 'iPhone · iOS'보다 자세히).
 *
 * 웹 브라우저는 아이폰의 정확한 모델 이름을 알려 주지 않습니다. 그래서 아이폰은 화면 크기(CSS 픽셀과 배율)로
 * 같은 크기의 모델을 묶어 후보로 보여 주고, iOS 버전으로 그 버전을 깔 수 없는 예전 모델을 뺍니다.
 * 안드로이드 크롬은 화면이 사용자 에이전트 힌트(userAgentData)로 읽은 모델 번호를 함께 보냅니다.
 * 휴대폰의 '확대(디스플레이 확대)' 설정을 켜면 화면 크기가 한 단계 작은 모델처럼 보일 수 있습니다.
 *
 * 원본 사용자 에이전트나 기기 식별자는 저장하지 않습니다. 만든 이름만 방에 둡니다.
 */

/** 화면이 GET /api/room에 함께 보내는 값입니다(머리글 x-screen, x-model, x-platform-version). */
export type DeviceHints = {screen?: string; model?: string; platformVersion?: string};

type Phone = {name: string; maxIos?: number};

/** 세로 화면의 CSS 너비×높이@배율 → 그 크기의 아이폰입니다. maxIos는 그 모델이 받을 수 있는 마지막 iOS입니다. */
const IPHONES: Record<string, Phone[]> = {
  '320x568@2': [{name: 'iPhone 5s', maxIos: 12}, {name: 'iPhone SE (1세대)', maxIos: 15}],
  '375x667@2': [
    {name: 'iPhone 6', maxIos: 12}, {name: 'iPhone 6s', maxIos: 15}, {name: 'iPhone 7', maxIos: 15},
    {name: 'iPhone 8', maxIos: 16}, {name: 'iPhone SE (2세대)'}, {name: 'iPhone SE (3세대)'},
  ],
  '414x736@3': [
    {name: 'iPhone 6 Plus', maxIos: 12}, {name: 'iPhone 6s Plus', maxIos: 15}, {name: 'iPhone 7 Plus', maxIos: 15},
    {name: 'iPhone 8 Plus', maxIos: 16},
  ],
  '375x812@3': [
    {name: 'iPhone X', maxIos: 16}, {name: 'iPhone XS', maxIos: 18}, {name: 'iPhone 11 Pro'},
    {name: 'iPhone 12 mini'}, {name: 'iPhone 13 mini'},
  ],
  '414x896@2': [{name: 'iPhone XR', maxIos: 18}, {name: 'iPhone 11'}],
  '414x896@3': [{name: 'iPhone XS Max', maxIos: 18}, {name: 'iPhone 11 Pro Max'}],
  '390x844@3': [
    {name: 'iPhone 12'}, {name: 'iPhone 12 Pro'}, {name: 'iPhone 13'}, {name: 'iPhone 13 Pro'},
    {name: 'iPhone 14'}, {name: 'iPhone 16e'},
  ],
  '428x926@3': [{name: 'iPhone 12 Pro Max'}, {name: 'iPhone 13 Pro Max'}, {name: 'iPhone 14 Plus'}],
  '393x852@3': [{name: 'iPhone 14 Pro'}, {name: 'iPhone 15'}, {name: 'iPhone 15 Pro'}, {name: 'iPhone 16'}],
  '430x932@3': [{name: 'iPhone 14 Pro Max'}, {name: 'iPhone 15 Plus'}, {name: 'iPhone 15 Pro Max'}, {name: 'iPhone 16 Plus'}],
  '402x874@3': [{name: 'iPhone 16 Pro'}, {name: 'iPhone 17'}, {name: 'iPhone 17 Pro'}],
  '420x912@3': [{name: 'iPhone Air'}],
  '440x956@3': [{name: 'iPhone 16 Pro Max'}, {name: 'iPhone 17 Pro Max'}],
};

/** 삼성 모델 번호 앞부분(SM-S928N → S928) → 이름입니다. 없는 번호는 모델 번호만 씁니다. */
const GALAXY: Record<string, string> = {
  S901: 'Galaxy S22', S906: 'Galaxy S22+', S908: 'Galaxy S22 Ultra', S711: 'Galaxy S23 FE',
  S911: 'Galaxy S23', S916: 'Galaxy S23+', S918: 'Galaxy S23 Ultra', S721: 'Galaxy S24 FE',
  S921: 'Galaxy S24', S926: 'Galaxy S24+', S928: 'Galaxy S24 Ultra',
  S931: 'Galaxy S25', S936: 'Galaxy S25+', S938: 'Galaxy S25 Ultra', S937: 'Galaxy S25 Edge',
  F936: 'Galaxy Z Fold4', F946: 'Galaxy Z Fold5', F956: 'Galaxy Z Fold6', F966: 'Galaxy Z Fold7',
  F721: 'Galaxy Z Flip4', F731: 'Galaxy Z Flip5', F741: 'Galaxy Z Flip6', F761: 'Galaxy Z Flip7',
  A346: 'Galaxy A34', A356: 'Galaxy A35', A366: 'Galaxy A36', A546: 'Galaxy A54', A556: 'Galaxy A55', A566: 'Galaxy A56',
};

/** 머리글 값은 짧은 영문·숫자만 받습니다. */
function clean(value: string | undefined, max = 40): string | undefined {
  if (!value) return undefined;
  let text = value;
  try {
    text = decodeURIComponent(value);
  } catch {
    // 잘못 인코딩된 값은 그대로 거릅니다.
  }
  text = text.replace(/[^\w .+()-]/g, '').trim().slice(0, max);
  return text || undefined;
}

/** '393x852@3' 모양을 세로 기준(짧은 쪽 x 긴 쪽)으로 맞춥니다. 배율은 소수 한 자리까지 둡니다. */
function screenKey(screen: string | undefined): string | undefined {
  const match = /^(\d{2,4})x(\d{2,4})@(\d+(?:\.\d+)?)$/.exec(screen ?? '');
  if (!match) return undefined;
  const [a, b] = [Number(match[1]), Number(match[2])];
  const ratio = Math.round(Number(match[3]) * 10) / 10;
  return `${Math.min(a, b)}x${Math.max(a, b)}@${ratio}`;
}

const version = (text: string) => text.replaceAll('_', '.').replace(/\.0$/, '');

/**
 * iOS 버전입니다. iOS 26의 사파리는 사용자 에이전트의 'iPhone OS'를 18_6에 묶어 두므로, 사파리 버전(Version/26.1)을 먼저 봅니다.
 * 다른 브라우저에서 18.6이 보이면 그보다 높을 수 있어 '이상'을 붙입니다.
 */
function iosVersion(ua: string): {label: string; major: number} | undefined {
  const safari = /Version\/(\d+(?:\.\d+)?)/.exec(ua);
  const os = /OS (\d+(?:_\d+)*) like Mac OS X/.exec(ua);
  if (safari && Number(safari[1]) >= 13) return {label: version(safari[1]), major: Math.floor(Number(safari[1]))};
  if (!os) return undefined;
  const label = version(os[1]);
  return {label: label === '18.6' ? '18.6 이상' : label, major: Math.floor(Number(label.split(' ')[0]))};
}

function iphoneLabel(ua: string, hints: DeviceHints): string {
  const ios = iosVersion(ua);
  const os = ios ? `iOS ${ios.label}` : 'iOS';
  const key = screenKey(hints.screen);
  const sized = key ? IPHONES[key] : undefined;
  if (!sized) return key ? `iPhone (화면 ${key.split('@')[0]}) · ${os}` : `iPhone · ${os}`;
  // 깔 수 없는 iOS 버전이면 그 모델은 뺍니다. 하나도 남지 않으면(버전을 잘못 읽은 경우) 모두 보여 줍니다.
  const fits = sized.filter(phone => !ios || phone.maxIos === undefined || phone.maxIos >= ios.major);
  const names = (fits.length ? fits : sized).map(phone => phone.name);
  if (names.length === 1) return `${names[0]} · ${os}`;
  // 'iPhone 15 · 15 Pro · 16 중 하나'처럼 두 번째부터는 'iPhone'을 뺍니다.
  return `${names[0]} · ${names.slice(1).map(name => name.replace(/^iPhone /, '')).join(' · ')} 중 하나 · ${os}`;
}

function androidLabel(ua: string, hints: DeviceHints): string {
  const mobile = /Mobile/i.test(ua);
  const model = clean(hints.model);
  // 크롬은 사용자 에이전트를 'Android 10; K'로 줄여 보내므로, 그때는 힌트의 버전만 씁니다.
  const fromUa = /Android (\d+(?:\.\d+)?)/.exec(ua)?.[1];
  const reduced = /Android 10; K\)/.test(ua);
  const hinted = clean(hints.platformVersion, 12)?.split('.')[0];
  const os = hinted ? `Android ${hinted}` : fromUa && !reduced ? `Android ${fromUa}` : 'Android';
  if (!model) return `${mobile ? '스마트폰' : '태블릿'} · ${os}`;
  const galaxy = /^SM-([A-Z]\d{3})/.exec(model)?.[1];
  const name = galaxy && GALAXY[galaxy] ? `${GALAXY[galaxy]} (${model})` : model;
  return `${name} · ${os}`;
}

/** 크롬 계열이 알려 주는 운영체제 버전입니다. Windows는 13 이상이 Windows 11입니다. */
function desktopVersion(kind: 'mac' | 'windows', hints: DeviceHints): string | undefined {
  const hinted = clean(hints.platformVersion, 12);
  if (!hinted) return undefined;
  const [major, minor] = hinted.split('.').map(Number);
  if (kind === 'windows') return major >= 13 ? '11' : major > 0 ? '10' : undefined;
  return minor ? `${major}.${minor}` : String(major);
}

export function deviceLabel(ua = '', touch = false, hints: DeviceHints = {}): string | undefined {
  if (/iPad/i.test(ua) || (touch && /Macintosh/i.test(ua))) {
    const ios = iosVersion(ua);
    return `iPad · iPadOS${ios ? ' ' + ios.label : ''}`;
  }
  if (/iPhone|iPod/i.test(ua)) return iphoneLabel(ua, hints);
  if (/Android/i.test(ua)) return androidLabel(ua, hints);
  if (/Windows/i.test(ua)) {
    const windows = desktopVersion('windows', hints);
    return `PC · Windows${windows ? ' ' + windows : ''}`;
  }
  if (/Macintosh/i.test(ua)) {
    // 사파리는 macOS 버전을 10.15.7에 묶어 두어 알 수 없습니다. 크롬 계열일 때만 버전을 씁니다.
    const mac = desktopVersion('mac', hints);
    return `Mac · macOS${mac ? ' ' + mac : ''}`;
  }
  if (/CrOS/i.test(ua)) return 'PC · ChromeOS';
  if (/Linux/i.test(ua)) return 'PC · Linux';
  return undefined;
}

/** 요청 머리글에서 힌트를 읽습니다. api/room.ts와 개발 서버가 같이 씁니다. */
export function deviceHints(header: (name: string) => string | null | undefined): DeviceHints {
  return {
    screen: header('x-screen') ?? undefined,
    model: header('x-model') ?? undefined,
    platformVersion: header('x-platform-version') ?? undefined,
  };
}
