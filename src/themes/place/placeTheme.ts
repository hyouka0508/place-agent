/**
 * 팀 테마입니다. 피그마 `12주차_화면`의 완성 화면에서 읽은 색, 모서리, 높이, 글꼴을 넣었습니다.
 * (값의 출처: docs/handoff-2026-12-05.md의 7번 "디자인 수치")
 *
 * 이 파일을 고친 다음에는 아래 명령으로 다시 빌드해야 화면에 반영됩니다.
 *   npm run theme:build
 *
 * 간격은 Astryx 기본값이 팀 값과 같아서 바꾸지 않았습니다.
 *   --spacing-3 = 12px (대화 항목 간격, 정보 줄 사이), --spacing-4 = 16px (카드 안쪽 여백, 화면 좌우 여백 = SEED global gutter)
 *
 * 피그마는 화면 묶음마다 버튼 글자 크기와 굵기가 조금씩 다릅니다(15 Bold, 16 SemiBold, 18 SemiBold).
 * 인계 문서 7번에 정리한 값(큰 버튼 16 SemiBold)으로 맞췄다가, 2026-12-07에 SEED에 맞춰 굵기 600을 700으로 바꿨습니다(아래 --font-weight-semibold).
 */
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';
import {placeIcons} from './icons';

/** 팀 화면은 밝은 화면만 있으므로, 휴대폰이 다크 모드여도 밝은 화면으로 보여 줍니다. */
export const colorModes = ['light'];

/**
 * 피그마에서 쓰는 글자 크기입니다. 데스크톱과 휴대폰에서 같은 값을 씁니다.
 * 이어받은 neutral 테마는 휴대폰(터치 화면, 너비 1024 미만)에서 글자를 iOS 기본 크기처럼 키우므로,
 * 아래 adaptations에서 같은 값을 한 번 더 넣어 피그마 크기로 되돌립니다.
 */
const fontSizes = {
  '--font-size-4xs': '0.375rem',
  '--font-size-3xs': '0.4375rem',
  '--font-size-2xs': '0.5rem',
  '--font-size-xs': '0.6875rem', // 11: 순위 칩, 사람 이름 아래 작은 글자
  '--font-size-sm': '0.75rem', // 12: 작은 글자, 상태 칩, 후보 카드 안 버튼
  '--font-size-base': '0.875rem', // 14: 본문, 선택 칩
  '--font-size-lg': '1rem', // 16: 후보 이름, 큰 버튼, 입력창
  '--font-size-xl': '1.25rem', // 20: 카드 제목
  '--font-size-2xl': '1.5rem',
  '--font-size-3xl': '1.8125rem',
  '--font-size-4xl': '2.1875rem',
  '--font-size-5xl': '2.625rem',
  '--text-supporting-size': '0.8125rem', // 13: 카드 설명 (Text type="supporting")
};

/**
 * 행간입니다. 2026-12-07에 SEED(당근 디자인 시스템) 타이포그래피에 맞췄습니다(전에는 글자 크기의 1.43~1.67배).
 * SEED의 글자 크기와 행간(px): 11/15, 12/16, 13/18, 14/19, 16/22, 18/24, 20/27, 22/30, 24/32, 26/35, 32/42
 * Astryx는 행간을 글자 크기에 곱하는 비율로 받으므로, 각 글자 종류의 기본 크기에서 SEED 행간이 나오는 비율을 넣었습니다.
 * Text의 size로 크기만 바꾼 글(예: 본문 16)도 같은 비율(약 1.36)을 써서 SEED 행간과 1px 안으로 맞습니다.
 * neutral 테마는 휴대폰에서 행간도 바꾸므로, 글자 크기처럼 adaptations에서 한 번 더 넣습니다.
 */
const leadings = {
  '--text-body-leading': '1.3571', // 14/19
  '--text-label-leading': '1.3571', // 14/19 (버튼, 칩)
  '--text-large-leading': '1.375', // 16/22
  '--text-supporting-leading': '1.3846', // 13/18
  '--text-heading-1-leading': '1.3333', // 24/32
  '--text-heading-2-leading': '1.35', // 20/27
  '--text-heading-3-leading': '1.375', // 16/22
  '--text-heading-4-leading': '1.3571', // 14/19
  '--text-heading-5-leading': '1.3333', // 12/16
  '--text-heading-6-leading': '1.3636', // 11/15
};

export const placeTheme = defineTheme({
  name: 'place',
  extends: neutralTheme,
  icons: placeIcons,

  typography: {
    scale: {base: 14, ratio: 1.2},
    body: {
      family: 'Pretendard Variable',
      // 글꼴 파일은 같은 폴더의 place.fonts.css가 npm 패키지 pretendard에서 불러옵니다.
      fallbacks: '-apple-system, BlinkMacSystemFont, system-ui, "Apple SD Gothic Neo", sans-serif',
    },
    heading: {weight: 'bold'},
  },

  tokens: {
    ...fontSizes,
    ...leadings,
    // SEED는 굵기를 400(regular), 500(medium), 700(bold) 세 가지만 씁니다. 600(semibold)을 쓰던 곳(버튼 글자, 정보 값 등)은 700으로 보입니다.
    '--font-weight-semibold': '700',

    // 글자
    '--color-text-primary': '#111111',
    // 2026-12-15(2판): 보조 글자가 흰 바탕에서 3.25:1이라 4.5:1 기준에 모자랐습니다. 흰 5.20, 회색 칸 #F5F6F8 4.81, 연파랑 #E8F1FF 4.57, 연주황 #FFF4E0 4.77로 맞췄습니다.
    '--color-text-secondary': '#686D76',
    '--color-icon-primary': '#111111',
    '--color-icon-secondary': '#8A8F98',

    // 주 색 (기본 버튼, 선택한 칩의 글자)
    // 2026-12-15(2판): 네이버 지도 앱 캡처(naver-05·07·28)의 주 파랑 #006CFF로 맞췄습니다. 흰 글자 대비 4.49 → 4.58.
    '--color-accent': '#006CFF',
    '--color-on-accent': '#FFFFFF',
    '--color-accent-muted': '#E8F1FF',
    // 파란 글자: 연파랑 #E8F1FF 위(추천 근거 버튼, 고른 칩)에서 4.5:1을 넘도록 주 파랑보다 조금 진하게 둡니다(3.95 → 4.84, 2026-12-15).
    '--color-text-accent': '#0060E6',
    '--color-icon-accent': '#006CFF', // --color-accent와 같은 값

    // 배경
    '--color-background-body': '#FFFFFF',
    '--color-background-surface': '#FFFFFF',
    '--color-background-card': '#FFFFFF',
    '--color-background-muted': '#F5F6F8',
    '--color-overlay': 'rgba(0, 0, 0, 0.35)', // 바텀 시트 뒤 배경

    // 선
    '--color-border': '#E5E7EB',
    '--color-border-emphasized': '#DADDE2', // 후보 카드 선
    '--border-width': '1px', // 카드와 칩의 선 두께(정한 것 13). 고른 것만 1.5px 강조색으로 따로 그립니다.

    // 주의
    // 2026-12-15(2판): 알림 띠 글자가 연주황 바탕에서 3.89:1이라 조금 진하게 했습니다(4.93).
    // 2026-12-16 사용자 요청: 알아둘 점은 느낌표 없이 #FF6600 글씨로만 나눕니다. 흰 바탕 대비는 2.9:1이라, 무엇이 다른지 글에 적고 꼭 읽어야 하는 안내에는 쓰지 않습니다.
    '--color-text-warning': '#FF6600',
    '--color-warning-muted': '#FFF4E0',
    '--color-on-warning-muted': '#BF4A00', // 옅은 주황 바탕 위 글씨(진행자 화면의 이름표, 알림 띠)

    // 모서리
    '--radius-element': '16px', // 큰 버튼
    '--radius-container': '16px', // 카드
    '--radius-page': '24px', // 바텀 시트 위쪽 (SEED bottom sheet, 2026-12-07 간격 QA로 28에서 바꿈)
    '--radius-chat': '24px', // 내 말풍선, 입력창

    // 버튼과 입력창 높이
    '--size-element-sm': '36px', // 후보 카드 안 작은 버튼, 선택 칩
    '--size-element-md': '44px', // 큰 버튼, 입력창
    '--size-element-lg': '52px', // 시트와 아래 고정 영역의 버튼

    // 본문 줄 높이 150%
  },

  /** Astryx 토큰에 없는 팀 값입니다. 화면 코드에서는 var(--pa-...)로 씁니다. */
  localTokens: {
    '--pa-scenario-bg': '#333333',
    '--pa-scenario-text': '#FFFFFF',
    '--pa-study-shadow': '0 0 12px rgba(0, 0, 0, .22)',
    '--pa-study-disabled': '#CCCCCC',
    '--pa-study-radius': '16px',
    '--pa-color-text-mid': '#444444', // 중간 글자 (선택 안 한 칩, 조건 칩)
    '--pa-color-text-tag': '#555555', // 캐릭터 이름표, 대기 칩의 글자
    '--pa-page-inset': '16px', // 화면 옆 마진. 폭이 늘어도 그대로입니다(정한 것 13).
    '--pa-chat-agent-width': '90%', // 에이전트 말풍선과 카드의 가장 넓은 폭(대화 폭 기준)
    '--pa-bubble-agent': '#F2F4F6',
    '--pa-bubble-user': '#D8F1FF',
    '--pa-color-bubble-me': 'var(--pa-bubble-user)',
    '--pa-drawer-width': 'calc(100% - clamp(48px, 17%, 80px))',
    '--pa-drawer-bg': '#F4F6F8',
    // 대화 위에 떠 있는 헤더의 높이입니다(위 여백 + 4 + 버튼 44 + 캐릭터가 넘치는 만큼). 대화 목록은 이만큼 비우고 시작해 헤더 뒤로 지나갑니다.
    '--pa-chat-head': 'calc(var(--pa-header-top) + 42px + var(--pa-mascot-size))',
    // 사이드바(대화 기록): 본 화면이 크기를 지킨 채 옆으로 밀리고 뒤에 깔린 메뉴가 드러납니다(2026-12-17).
    '--pa-drawer-open': '560ms',
    '--pa-drawer-close': '480ms',
    '--pa-drawer-ease': 'cubic-bezier(0.32, 0.72, 0, 1)',
    '--pa-drawer-page-radius': '40px',
    '--pa-drawer-shade': 'linear-gradient(to left, rgba(17, 34, 58, 0.17), rgba(17, 34, 58, 0.115) 10%, rgba(17, 34, 58, 0.075) 24%, rgba(17, 34, 58, 0.048) 44%, rgba(17, 34, 58, 0.03) 70%, rgba(17, 34, 58, 0.02))',
    '--pa-sky-active': 'radial-gradient(ellipse 87% 100% at 27% 0%, #8DC7FF, transparent 99%), radial-gradient(ellipse 87% 95% at 90% 0%, #7AEEDF, transparent 99%)',
    // 대화 글자: 에이전트가 하는 말과 내 말풍선입니다. SEED의 대화, 게시물 본문 글자(articleBody)와 같은 16/24, 굵기 400입니다(2026-12-07 팀 요청).
    // SEED는 자간을 따로 정하지 않으므로 0(글꼴 기본)으로 둡니다.
    '--pa-chat-text-size': 'var(--font-size-lg)', // 16 (SEED t5)
    '--pa-chat-text-leading': '1.5', // 24 (SEED line-height t6)
    '--pa-note-leading': '1.5714', // 22: 카드 아래 회색 글 14/22 (SEED articleNote, 2026-12-07)
    // 2026-12-15(2판): 파랑을 주 파랑 하나로 모았습니다. 1순위 칩의 흰 글자 대비 3.98 → 4.58.
    '--pa-color-selected-border': '#006CFF', // 선택 테두리, 1순위 칩 배경 (--color-accent와 같은 값)
    '--pa-color-chip-text': '#0060E6', // 상태 칩 글자 (--color-text-accent와 같은 값, 연파랑 위 3.50 → 4.84)
    '--pa-color-outline-border': '#CFCFCF', // 후보 카드 안 외곽선 버튼의 선
    '--pa-color-outline-text': '#484848', // 후보 카드 안 외곽선 버튼의 글자
    '--pa-color-button-neutral': '#F3F4F6', // 회색 버튼 (기다리기, 취소, 고치기)
    '--pa-color-map-center': '#00873A', // 지도 중심 이름표 바탕, 예약 완료 원. 흰 글자 대비 2.54 → 4.64(2026-12-15)

    // 음식점 상세(네이버 플레이스 캡처) 위에 겹치는 탭 줄. 캡처 속 탭과 같은 색과 크기입니다.
    '--pa-color-place-tab': '#707070', // 고르지 않은 탭 글자
    '--pa-color-place-tab-selected': '#000000', // 고른 탭 글자와 밑줄
    '--pa-color-place-tab-divider': '#E8E8E8', // 탭 줄 아래 선
    '--pa-font-size-place-tab': 'clamp(13px, 3.6vw, 15px)',
    '--pa-place-tab-padding': '2px',
    '--pa-detail-top': 'calc(60px + env(safe-area-inset-top, 0px))',

    // 누를 때 작아지는 비율입니다(카드, 목록 줄, Pressable). Astryx Button과 ToggleButton은 이미 0.98로 작아지므로 따로 정하지 않습니다.
    '--pa-press-scale-card': '0.985',

    // 음식점 상세 화면(네이버 플레이스 모양)의 색입니다. 캡처에서 재서 맞췄습니다.
    '--pa-place-text': '#222222', // 기본 글자
    '--pa-place-text-sub': '#777777', // 보조 글자 (분류, 날짜, 설명)
    '--pa-place-text-weak': '#A0A0A0', // 더 연한 글자 (광고 표시, 바닥 글자, 지난 날짜)
    '--pa-place-link': '#2D6CB5', // 파란 링크 글자 (지도, 복사, 가게 이름 링크)
    '--pa-place-accent': '#016BFD', // 진한 파란 버튼 (도착)
    '--pa-place-accent-soft': '#E7F0FF', // 연한 파란 버튼 (출발), 강조 띠
    '--pa-place-green': '#03C75A', // N예약, 네이버 초록
    '--pa-place-green-soft': '#E6F8EE', // 초록 띠 배경
    '--pa-place-star': '#F43821', // 별점 별
    '--pa-place-red': '#F04438', // 알림 표시, 유료 표시
    '--pa-place-new': '#E35454', // 새 메뉴의 '신규' 표시 (할머니의 부뚜막 메뉴 탭)
    '--pa-place-tag-gray': '#8F959F', // 회색 칩 바탕 (할머니의 부뚜막 정보 탭의 주차 '무료')
    '--pa-place-plus': '#4D6BFE', // place+ 표시
    '--pa-place-gap': '#F2F3F5', // 구역 사이 굵은 띠
    '--pa-place-line': '#EBEBEB', // 얇은 구분선, 칩 테두리
    '--pa-place-box': '#F5F6F8', // 회색 상자 (쿠폰, 주차장 안내)
    '--pa-place-stats-bg': '#F1F5FB', // place+ 결제 데이터 상자
    '--pa-place-bar': '#BFE3E6', // 리뷰 키워드 막대
    '--pa-place-bar-weak': '#EEF7F8', // 리뷰 키워드 막대 바탕
    '--pa-place-warm-bg': '#F7F4EE', // 정보 탭 소개 배경
    '--pa-place-text-mid': '#424242', // 중간 회색 글자 (주변 가게 리뷰 수와 거리), 골라진 칩 바탕
    '--pa-place-green-strong': '#009843', // 진한 초록 (소식의 알림·EVENT·공지, 쿠폰 글자)
    '--pa-place-green-deep': '#006E3C', // 더 진한 초록 (주변 가게의 예약·톡톡·쿠폰 표시)
    '--pa-place-teal': '#1D8486', // 리뷰 키워드 숫자, 참여 체크 표시
    '--pa-place-gold': '#B58911', // 리뷰 '점심에 방문'
    '--pa-place-slate': '#576074', // 리뷰 '저녁에 방문'
    '--pa-place-warm-white': '#FEFDF9', // 정보 탭 소개 말풍선 바탕
    '--pa-place-line-strong': '#DDDDDD', // 진한 테두리 ('대표' 표시)
    '--pa-place-gap-height': '8px', // 구역 사이 띠 높이
    '--pa-place-radius': '8px', // 사진, 상자 모서리
    '--pa-place-radius-sm': '4px', // 사진 위 작은 표시 모서리

    // 참가자 아바타 색 (D01 조건 취합 현황)
    '--pa-color-person-blue-bg': '#E8F1FF',
    // 2026-12-15(2판): 아바타 이름 글자가 바탕 위에서 4.5:1을 넘도록 진하게 했습니다(파랑 3.50 → 4.84, 초록 3.08 → 4.82, 주황 2.68 → 4.97).
    '--pa-color-person-blue-text': '#0060E6',
    '--pa-color-person-green-bg': '#E6F6EC',
    '--pa-color-person-green-text': '#137A43',
    '--pa-color-person-orange-bg': '#FFF0E0',
    '--pa-color-person-orange-text': '#9E5600',

    '--pa-radius-photo': '12px', // 후보 카드 사진
    // 근거·출처 칩(2판 C4, C2·C5도 씀): 네이버 'LACHA +1' 칩처럼 회색 알약, 굵지 않은 글자. 글자 대비 5.58(V3 TOKEN-CHECK §5)
    '--pa-cite-bg': '#F0F1F3',
    '--pa-cite-text': '#5C6068',
    // 서비스 아이콘 받침(2판 C4 연결 화면): 아이콘 모양이 달라도 같은 크기 둥근 사각에 담습니다.
    '--pa-service-tile-bg': '#F5F6F8',
    // 버튼 크기는 SEED Action Button(rootage action-button.yaml)과 같습니다(2026-12-07 팀 요청).
    // small: 높이 36, 좌우 14, 모서리 8, 글자 14/19 · medium: 높이 40, 좌우 16, 모서리 8, 글자 14/19
    // large: 높이 52, 좌우 20, 모서리 12, 글자 18/24 · 굵기는 모두 700, 아이콘과 글자 사이 4 / 6 / 8
    '--pa-button-sm-height': '36px', // 후보 카드 안 작은 버튼 (SEED Small)
    '--pa-button-sm-padding': '14px',
    '--pa-radius-button-sm': '8px',
    '--pa-button-md-height': '40px', // 카드 안 큰 버튼 (SEED Medium, 피그마는 높이 44, 모서리 16)
    '--pa-button-md-padding': '16px',
    '--pa-radius-button-md': '8px',
    '--pa-button-lg-height': '52px', // 시트와 아래 고정 영역의 버튼 (SEED Large)
    '--pa-button-lg-padding': '20px',
    '--pa-radius-button-lg': '12px',
    '--pa-button-lg-font-size': '1.125rem', // 18
    '--pa-button-lg-leading': '1.3333', // 18/24
    '--pa-radius-notice': '12px', // 알림 띠
    // 입력칸(요청 사항, 진행자 비밀번호): SEED Text Input large와 같은 높이 52, 모서리 12, 좌우 16, 글자 16/22 굵기 400입니다(2026-12-07 팀 요청).
    '--pa-radius-field': '12px',
    '--pa-field-height': '52px',
    '--pa-radius-full': '999px', // 칩, 원형 버튼

    // 헤더
    '--pa-header-gradient': 'linear-gradient(to bottom, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0))',
    // 헤더 뒤 흐림 층입니다. Astryx ChatLayout이 입력창 뒤에 까는 층(높이 100, 12px 흐림, 위쪽 36px에서 서서히 사라짐)을
    // 위아래로 뒤집어 헤더 뒤에도 깝니다(2026-12-07 팀 요청).
    '--pa-header-fog-height': 'calc(100px + var(--pa-header-top))',
    '--pa-header-fog-blur': 'blur(12px)',
    '--pa-header-fog-mask': 'linear-gradient(to top, transparent, black 36px)',
    '--pa-header-button-size': '44px', // 왼쪽과 오른쪽 원형 버튼
    '--pa-mascot-size': 'clamp(46px, 13vw, 56px)', // 캐릭터(그린이) 크기, 배경 없이 떠 있음
    '--pa-name-tag-height': '28px', // 캐릭터 이름표
    // 헤더의 유리 모양(메뉴 버튼, 캐릭터 원, 이름표)입니다(2026-12-07 팀 요청).
    // Liquid Glass UI(liquidglass.onemorethink.dev)의 clear GlassButton을 CSS로 옮겼습니다. 그 라이브러리는 WebGL로 그리므로 설치하지 않습니다.
    // - 바탕: 흰색 60%에 뒤를 3.5px 흐리고 색을 조금 진하게 합니다(입력창 유리와 같은 흐림).
    // - 그림자: 아래로 조금 내려온 부드러운 그림자, 가장자리의 아주 옅은 선입니다.
    // - 가장자리의 두께(안쪽 흰 선, 위쪽 빛, 안쪽 회색 음영)는 그리지 않습니다(2026-12-07 팀 요청으로 뺌).
    '--pa-glass-bg': 'rgba(255, 255, 255, 0.6)',
    '--pa-glass-backdrop': 'blur(3.5px) saturate(150%)',
    '--pa-glass-shadow': 'inset 0 0 0 1px rgba(255,255,255,.8), 0 2px 8px rgba(30,68,101,.08)',
    '--pa-shadow-tag': '0 0 12px rgba(0, 0, 0, 0.12)', // 캐릭터와 이름표 묶음 그림자

    // 입력창 (2026-12-07 팀 요청으로 바꿈)
    // 모양은 Liquid Glass UI(liquidglass.onemorethink.dev)의 GlassInput을 참고한 서리 낀 유리입니다:
    // 흰색 74% 바탕, 뒤를 3.5px 흐리고 색을 1.5배 진하게, 위쪽 안에 옅은 빛. 선은 팀 요청으로 그리지 않습니다.
    // 그림자와 안내 글자 색은 SEED(당근 디자인 시스템) 값입니다: 그림자 shadow.s2(떠 있는 요소), 안내 글자 fg.placeholder.
    '--pa-composer-bg': 'rgba(255, 255, 255, 0.74)',
    '--pa-composer-bg-entry': 'rgba(255, 255, 255, 0.85)', // 첫 화면(A01) 입력창 배경. 파란 그러데이션 위에서 떠 보이지 않도록 더 하얗게 둡니다(2026-12-05 팀 요청)
    '--pa-composer-backdrop': 'blur(3.5px) saturate(150%)',
    '--pa-composer-placeholder': '#686D76',
    '--pa-composer-shadow': '0 3px 16px rgba(26,55,81,.09), 0 0 0 1px rgba(40,78,108,.11)', // SEED shadow.s2 + 유리 위쪽 빛
    '--pa-send-button-size': '44px',
    '--pa-color-input-text': '#222222', // 입력창에 쓴 글자
    '--pa-color-contacts-bg': '#F5F6F8', // 초대 시트의 연락처 줄, 회색 정보 칸 바탕

    // 지역 카드, 선택 표시, 확정 카드
    '--pa-color-map-bg': '#EAF0F6', // 지역 카드 지도 바탕
    '--pa-color-map-water': '#D6E4F5', // 위치 그림의 한강 띠(G5 C)
    '--pa-color-map-road': '#FFFFFF', // 위치 그림의 길
    '--pa-map-height': '170px', // 지도 높이(지역 카드 피그마 737:1335와 같음)
    '--pa-color-map-route': '#2B7BF7', // 지역 카드 지도의 출발 점과 점선(피그마 737:1335)
    '--pa-map-dot-size': '16px', // 출발 점 지름
    '--pa-map-dot-center-size': '24px', // 만남 지역 점 지름
    '--pa-map-dot-border': '3px', // 점 둘레의 흰 테두리
    '--pa-color-radio-border': '#C3C8D1', // 고르지 않은 동그라미 선택 표시의 선
    '--pa-color-photo-count-bg': 'rgba(0, 0, 0, 0.5)', // 최종 확정 카드 사진 위 '1 / 5' 바탕
    '--pa-color-photo-empty': '#ECEEF2', // 사진이 없는 후보의 회색 칸
    '--pa-color-fit-text': '#00873A', // '나에게 맞는 점' 제목. 3.22 → 4.64(2026-12-15)
    '--pa-entry-gradient': 'linear-gradient(to bottom, rgba(255, 255, 255, 0), #CCDEFF)', // 서비스 진입(A01) 아래 그러데이션 (높이 380)
    // 글자 크기 단계에 없는 피그마 크기입니다.
    '--pa-font-size-intro': '2rem', // 32: 서비스 소개(A02) 제목
    '--pa-font-size-greeting': '1.625rem', // 26: 서비스 진입(A01) 인사
    '--pa-line-height-greeting': '2.1875rem', // 35 (SEED 26/35)
    '--pa-line-height-intro': '2.625rem', // 42 (SEED 32/42)
    '--pa-font-size-done': '1.375rem', // 22: 예약 완료(F03-3) 제목
    '--pa-font-size-title-sm': '1.125rem', // 18: 서비스 진입 제목, 시작하기 버튼, 최종 장소 이름
    '--pa-photo-size-sm': '72px', // 작은 후보 카드 사진

    '--pa-photo-size': '120px', // 후보 카드 사진
    // 데스크톱에서 화면 틀의 최대 너비입니다. 높이는 브라우저 높이를 채웁니다(2026-12-05 팀 요청). 피그마 기준 화면은 402×874입니다.
    '--pa-frame-width': '600px',
    // 상태 표시줄(52px) 그림을 그리지 않으므로 피그마(헤더 100, 대화 시작 165)보다 52px씩 올렸습니다.
    '--pa-header-height': '48px', // 헤더 높이
    '--pa-sheet-max-width': 'var(--pa-frame-width)', // 바텀 시트 너비 (데스크톱의 화면 틀 너비)
    // 헤더 위 여백: 화면 맨 위에 붙으면 원형 버튼과 캐릭터의 위쪽(그림자 포함)이 잘려 보여서 8을 띄웁니다(2026-12-07 팀 요청).
    // 휴대폰에서는 상태 표시줄과 노치 자리(안전 영역)를 더합니다.
    '--pa-header-top': 'calc(var(--spacing-2) + env(safe-area-inset-top, 0px))',
    '--pa-chat-top': 'calc(113px + var(--pa-header-top))', // 대화가 시작하는 위치 (캐릭터와 이름표가 헤더 아래로 넘침)
    '--pa-composer-height': '104px', // 입력 영역 높이 (위 16, 입력창 48, 아래 40)
    // 화면 아래 고정 버튼 영역의 아래 여백입니다(2026-12-16 설문 준비). 아이폰 홈 막대 자리(안전 영역)가 16보다 크면 그만큼, 아니면 16을 둡니다.
    // 대화 입력창, 투표 완료, 사후 설문, 예약 내역, 시트 버튼이 모두 이 값을 씁니다. 여백을 따로 더하지 않습니다.
    '--pa-cta-bottom': 'max(var(--spacing-4), env(safe-area-inset-bottom, 0px))',
    // 대화 밖 제안 칩(추가 후보 받기, 추천 문장): 네이버 플레이스 필터 칩처럼 흰 바탕에 1px 선, 높이 34, 글자 14 Medium.
    // 카드 안 버튼(모서리 8, 높이 40)과 모양으로 구분합니다(2026-12-16 설문 준비).
    '--pa-chip-height': '34px',

    // ── 디자인 기반(design/foundation, 2026-12-16) ─────────────────────────────
    // 아래 값은 새로 더한 것만 있습니다. 지금 화면은 이 값을 쓰지 않으므로 바뀌지 않습니다.
    // 화면 시안 작업이 이 값을 씁니다. 근거와 쓰는 법: docs/design/foundation/tokens.md

    // 간격 역할(SEED spacing-x/y). 숫자 단계는 Astryx --spacing-*(4px 단위)를 그대로 씁니다.
    '--pa-space-gutter': 'var(--spacing-4)', // 16 화면 좌우 여백(SEED global-gutter)
    '--pa-space-tight': '2px', // 목록 줄의 제목과 설명 사이
    '--pa-space-between-text': '6px', // 위아래로 놓은 글 사이(SEED between-text)
    '--pa-space-between-chips': 'var(--spacing-2)', // 8 칩 사이, 나란한 버튼 사이
    '--pa-space-component': 'var(--spacing-3)', // 12 부품 안 덩어리 사이(SEED component-default)
    '--pa-space-block': 'var(--spacing-5)', // 20 카드 안 큰 덩어리 사이, 헤더에서 제목까지(SEED nav-to-title)
    '--pa-space-section': 'var(--spacing-8)', // 32 화면 안 구역 사이
    '--pa-space-screen-bottom': '56px', // 넘기는 화면의 맨 아래 여백(SEED screen-bottom)

    // 글자 역할. 크기, 행간을 한 묶음으로 씁니다(SEED 타입 스케일, Pretendard). 굵기는 400, 500, 700만 씁니다.
    '--pa-text-display-size': '1.625rem', // 26 화면 제목(SEED screenTitle t10), 700
    '--pa-text-display-leading': '2.1875rem', // 35
    '--pa-text-title-size': '1.25rem', // 20 시트 제목, 결과 화면 제목(t7), 700
    '--pa-text-title-leading': '1.6875rem', // 27
    '--pa-text-subtitle-size': '1.125rem', // 18 카드 제목, 큰 버튼(t6), 700
    '--pa-text-subtitle-leading': '1.5rem', // 24
    '--pa-text-article-size': '1rem', // 16 대화, 긴 본문(SEED articleBody), 400
    '--pa-text-article-leading': '1.5rem', // 24
    '--pa-text-label-size': '1rem', // 16 목록 줄 제목, 입력칸 이름(t5), 500 또는 700
    '--pa-text-label-leading': '1.375rem', // 22
    '--pa-text-body-size': '0.875rem', // 14 카드 안 글, 버튼(t4), 400
    '--pa-text-body-leading': '1.1875rem', // 19
    '--pa-text-note-leading': '1.375rem', // 22 카드 아래 회색 글 14/22(SEED articleNote)
    '--pa-text-caption-size': '0.8125rem', // 13 목록 줄 설명, 메타 정보(t3), 400
    '--pa-text-caption-leading': '1.125rem', // 18
    '--pa-text-micro-size': '0.75rem', // 12 이름표, 순위(t2), 500 또는 700
    '--pa-text-micro-leading': '1rem', // 16

    // 아이콘(SEED 모노크롬 아이콘, src/design/icons.ts). 16은 Fill, 20·24는 Line이 기본입니다.
    '--pa-icon-xs': '12px',
    '--pa-icon-sm': '16px', // 칩, 버튼 안, 메타 정보
    '--pa-icon-md': '20px', // 목록 줄 앞, 입력칸 안
    '--pa-icon-lg': '24px', // 헤더, 지도 위 버튼, 보내기
    '--pa-icon-gap-sm': '4px', // 16 아이콘과 글자 사이
    '--pa-icon-gap-md': '6px', // 20
    '--pa-icon-gap-lg': '8px', // 24
    '--pa-touch-target': '44px', // 아이콘만 있는 버튼의 누를 수 있는 크기(최소 40)
    '--pa-color-critical': '#D92D20', // 오류, 지우기. 흰 바탕 글자 대비 4.8:1
    '--pa-color-check': '#00BC46', // 연결을 마친 체크(팀이 처음 정한 초록, 2026-12-16 사용자 요청). 글자에는 쓰지 않습니다.
    '--pa-color-positive': '#0B7A45', // 완료, 조건 충족. 흰 바탕 5.4:1, 회색 면(#F2F4F6) 4.9:1

    // 그림자(SEED elevation). 1 카드가 떠야 할 때, 2 떠 있는 버튼·입력창, 3 시트·다이얼로그
    '--pa-shadow-1': '0 1px 4px rgba(0, 0, 0, 0.08)',
    '--pa-shadow-2': '0 2px 10px rgba(0, 0, 0, 0.1)',
    '--pa-shadow-3': '0 4px 16px rgba(0, 0, 0, 0.12)',

    // 움직임(SEED motion). 200ms 이하는 누름·포커스 같은 작은 움직임, 그보다 길면 시트·화면 전환
    '--pa-duration-1': '50ms',
    '--pa-duration-2': '100ms',
    '--pa-duration-3': '150ms', // 색 바뀜, 누름
    '--pa-duration-4': '200ms', // 탭 밑줄, 다이얼로그 등장
    '--pa-duration-5': '250ms',
    '--pa-duration-6': '300ms', // 바텀 시트 등장
    '--pa-ease-standard': 'cubic-bezier(0.35, 0, 0.35, 1)',
    '--pa-ease-enter': 'cubic-bezier(0, 0, 0.15, 1)',
    '--pa-ease-exit': 'cubic-bezier(0.35, 0, 1, 1)',
    '--pa-ease-enter-expressive': 'cubic-bezier(0.03, 0.4, 0.1, 1)',

    // 리퀴드 글라스(src/design/LiquidGlass.tsx). 떠 있는 조작 요소(헤더 버튼, 입력창, 지도 위 버튼, 시트 머리)에만 씁니다.
    // CSS에는 빛의 굴절이 없으므로 Apple보다 흐림을 키우고 바탕을 더 하얗게 두어 글자를 읽히게 합니다.
    // 근거: docs/design/foundation/liquid-glass.md
    '--pa-lg-tint': 'rgba(255, 255, 255, 0.46)', // 기본: 흰 화면, 대화 위
    '--pa-lg-tint-strong': 'rgba(255, 255, 255, 0.86)', // 지도, 사진, 복잡한 배경 위
    '--pa-lg-tint-clear': 'rgba(0, 0, 0, 0.28)', // 어두운 사진 위(흰 아이콘)
    '--pa-lg-tint-accent': 'rgba(0, 108, 255, 0.92)', // 주 행동 하나만(브랜드 파랑 유리)
    '--pa-lg-blur': 'blur(18px) saturate(155%) brightness(1.04)',
    '--pa-lg-blur-sm': 'blur(12px) saturate(160%)',
    // 위쪽이 밝고 옆으로 갈수록 사라지는 1px 가장자리 빛(border-box 그러데이션)
    '--pa-lg-rim': 'linear-gradient(142deg, #fff 2%, rgba(255,255,255,.35) 31%, transparent 55%, rgba(255,255,255,.93) 90%)',
    '--pa-lg-rim-clear': 'linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.1) 40%, rgba(255, 255, 255, 0) 60%, rgba(255, 255, 255, 0.2))',
    '--pa-lg-highlight': 'inset 0 1px 0 rgba(255,255,255,.96), inset 0 -1px 1.5px rgba(255,255,255,.6), inset 1px 0 2px rgba(255,255,255,.45)',
    '--pa-lg-hairline': '0 0 0 .5px rgba(31,61,84,.12)',
    '--pa-lg-shadow': '0 1px 2px rgba(35,67,101,.045), 0 5px 14px rgba(35,67,101,.095)',
    '--pa-lg-shadow-float': '0 1px 4px rgba(20,54,94,.08), 0 6px 22px rgba(20,54,94,.1)', // 지도 위
    '--pa-lg-opaque': '#F7F8FA', // 흐림을 쓸 수 없을 때(투명도 줄이기, 오래된 브라우저)
  },

  adaptations: {
    rules: [
      {
        // 휴대폰에서도 피그마와 같은 글자 크기로 되돌립니다. (본문 14, 작은 글자 12, 카드 제목 20)
        // 휴대폰에서는 바텀 시트를 화면 너비로 엽니다.
        when: {width: {below: 'lg'}, pointer: 'coarse'},
        value: {
          tokens: {...fontSizes, ...leadings},
          localTokens: {'--pa-sheet-max-width': '100%'},
        },
      },
      {
        // iOS '대비 증가'와 같은 설정에서는 유리를 흐림 없는 흰 바탕과 진한 선으로 바꿉니다(design/foundation).
        // '투명도 줄이기'는 Safari가 알려 주지 않으므로 LiquidGlass가 브라우저가 알려 줄 때만 따로 처리합니다.
        when: {contrast: 'more'},
        value: {
          localTokens: {
            '--pa-lg-tint': '#FFFFFF',
            '--pa-lg-tint-strong': '#FFFFFF',
            '--pa-lg-tint-clear': 'rgba(0, 0, 0, 0.82)',
            '--pa-lg-blur': 'none',
            '--pa-lg-blur-sm': 'none',
            '--pa-lg-rim': 'linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55))',
            '--pa-lg-hairline': '0 0 0 1px rgba(0, 0, 0, 0.55)',
          },
        },
      },
    ],
  },

  components: {
    // 카드: 흰 배경, 선 1.5, 모서리 16, 안쪽 여백 16 (neutral 테마는 12)
    card: {
      base: {padding: 'var(--spacing-4)'},
      // 후보 카드: 선이 조금 더 진합니다.
      // Card는 default 말고 다른 종류에서 선을 그리지 않으므로 선 굵기와 모양도 함께 정합니다.
      'variant:candidate': {
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border-emphasized)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        // 기본 카드처럼 선을 포함해서 테두리에서 내용까지 16이 되게 합니다(2026-12-07 간격 QA, 전에는 17.5).
        padding: 'calc(var(--spacing-4) - var(--border-width))',
      },
      // 투표한 후보 카드: 연한 파란 배경과 파란 선
      'variant:voted': {
        backgroundColor: 'var(--color-accent-muted)',
        borderColor: 'var(--pa-color-selected-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        padding: 'calc(var(--spacing-4) - var(--border-width))',
      },
      // 알림 띠: 연한 주황 배경, 선 없음, 모서리 12, 안쪽 여백 위아래 10 좌우 14
      'variant:notice': {
        backgroundColor: 'var(--color-warning-muted)',
        borderColor: 'transparent',
        borderRadius: 'var(--pa-radius-notice)',
        padding: '10px 14px',
        color: 'var(--color-on-warning-muted)',
      },
      // 입력창 바탕: 서리 낀 유리, 알약 모양, 선 없음, SEED 그림자 s2, 안쪽 여백 위아래 8 좌우 8
      // 높이 48 = 여백 8 + 보내기 버튼 32 + 여백 8 (Liquid Glass UI 입력창 lg와 같은 높이)
      'variant:composer': {
        backgroundColor: 'var(--pa-composer-bg)',
        backdropFilter: 'var(--pa-composer-backdrop)',
        WebkitBackdropFilter: 'var(--pa-composer-backdrop)',
        borderColor: 'transparent',
        borderRadius: 'var(--pa-radius-full)',
        boxShadow: 'var(--pa-composer-shadow)',
        padding: '4px 5px 4px 11px',
      },
      // 회색 정보 칸 (주최자가 정한 조건, 예약 완료 요약): 회색 바탕, 선 없음
      'variant:muted': {
        backgroundColor: 'var(--pa-color-contacts-bg)',
        borderColor: 'transparent',
      },
      // 진행 상황 띠 (3명 중 2명이 조건을 보냈어요): 회색 바탕, 모서리 14, 안쪽 여백 12/14
      'variant:band': {
        backgroundColor: 'var(--pa-color-contacts-bg)',
        borderColor: 'transparent',
        borderRadius: '14px',
        padding: '12px 14px',
      },
      // 파란 알림 띠 (지원 님 조건이 도착해 추천을 다시 정리했어요)
      'variant:noticeInfo': {
        backgroundColor: 'var(--color-accent-muted)',
        borderColor: 'transparent',
        borderRadius: 'var(--pa-radius-notice)',
        padding: '10px 14px',
        color: 'var(--pa-color-chip-text)',
      },
      // 사람마다 다른 설명 칸 (아라 님에게 드리는 설명): 연한 파란 바탕, 선 없음
      'variant:explain': {
        backgroundColor: 'var(--color-accent-muted)',
        borderColor: 'transparent',
      },
      // 최종 확정 카드: 흰 바탕에 파란 선
      'variant:final': {
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--pa-color-selected-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        padding: 'calc(var(--spacing-4) - var(--border-width))',
      },
      // 초대 시트의 '연락처 불러오기' 줄: 회색 바탕, 선 없음, 높이 64, 모서리 16, 좌우 16
      'variant:contacts': {
        backgroundColor: 'var(--pa-color-contacts-bg)',
        borderColor: 'transparent',
        minHeight: '64px',
        justifyContent: 'center',
        paddingBlock: 'var(--spacing-3)',
        paddingInline: 'var(--spacing-4)',
      },
      // 위 줄의 아이콘 칸: 흰 바탕 36×36, 모서리 10, 아이콘 24는 가운데
      'variant:iconSlot': {
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'transparent',
        borderRadius: '10px',
        width: '36px',
        height: '36px',
        flexShrink: '0',
      },
    },

    button: {
      base: {
        fontWeight: 'var(--font-weight-bold)',
      },
      // 크기별 값은 SEED Action Button과 같습니다(위 --pa-button-* 토큰).
      // 작은 버튼 (상세보기, 추천 근거, 투표하기): SEED Small
      'size:sm': {
        height: 'var(--pa-button-sm-height)',
        paddingInline: 'var(--pa-button-sm-padding)',
        gap: 'var(--spacing-1)',
        borderRadius: 'var(--pa-radius-button-sm)',
        fontSize: 'var(--font-size-base)',
        lineHeight: 'var(--text-label-leading)',
      },
      // 카드 안 버튼 (초대하기, 예약하기, 비교하고 투표하기): SEED Medium
      'size:md': {
        height: 'var(--pa-button-md-height)',
        paddingInline: 'var(--pa-button-md-padding)',
        gap: 'var(--spacing-1-5)',
        borderRadius: 'var(--pa-radius-button-md)',
        fontSize: 'var(--font-size-base)',
        lineHeight: 'var(--text-label-leading)',
      },
      // 시트와 화면 아래 고정 버튼 (시작하기, 투표 완료하기, 확인): SEED Large
      'size:lg': {
        height: 'var(--pa-button-lg-height)',
        paddingInline: 'var(--pa-button-lg-padding)',
        gap: 'var(--spacing-2)',
        borderRadius: 'var(--pa-radius-button-lg)',
        fontSize: 'var(--pa-button-lg-font-size)',
        lineHeight: 'var(--pa-button-lg-leading)',
      },
      // 주 버튼 비활성: 연한 파랑 위 흰 글자 대신 회색 면에 선명한 글자로 대비(6.0:1)를 확보합니다.
      'variant:primary': {
        ':is(:disabled, [aria-disabled="true"])': {
          backgroundColor: 'var(--color-border)',
          color: 'var(--pa-color-text-tag)',
          opacity: '1',
        },
      },
      // 회색 버튼 (기다리기, 취소, 고치기). variant를 적지 않은 버튼도 이 모양입니다.
      'variant:secondary': {
        backgroundColor: 'var(--pa-color-button-neutral)',
        color: 'var(--color-text-primary)',
      },
      // 큰 외곽선 버튼 (조건 고치기, 다른 지역 보기, 투표 바꾸기)
      'variant:outline': {
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        color: 'var(--pa-color-text-mid)',
      },
      // 후보 카드 안 작은 외곽선 버튼 (상세보기): 선과 글자 색이 큰 외곽선 버튼과 다릅니다.
      'size:sm+variant:outline': {
        borderColor: 'var(--pa-color-outline-border)',
        borderWidth: '1px',
        color: 'var(--pa-color-outline-text)',
      },
      // 연한 파란 버튼 (추천 근거)
      'variant:soft': {
        backgroundColor: 'var(--color-accent-muted)',
        color: 'var(--color-text-accent)',
      },
      // 칩 모양의 작은 버튼 (다시 알리기): 높이 25, 흰 바탕에 선, 글자 12 Medium. 늘 작은 크기(sm)로 씁니다.
      'size:sm+variant:chip': {
        height: '25px',
        paddingInline: '10px',
        borderRadius: 'var(--pa-radius-full)',
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        color: 'var(--pa-color-text-mid)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-medium)',
      },
      // 글자만 있는 파란 버튼 (후보 1곳 더 보기): 글자 12 Bold. 늘 작은 크기(sm)로 씁니다.
      'size:sm+variant:more': {
        backgroundColor: 'transparent',
        color: 'var(--color-text-accent)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-bold)',
      },
      // 대화 밖 제안 칩 (추가 후보 받기, 추천 문장): 알약 모양, 높이 34, 흰 바탕에 1px 선, 글자 14 Medium(2026-12-16).
      // 카드 안에서 카드 내용에 대해 하는 일은 모서리 8의 버튼(sm·md)으로, 대화를 이어 가는 선택은 이 칩으로 씁니다.
      // 늘 작은 크기(sm)로 씁니다(ActionChip). 크기 값은 크기와 겹치는 규칙에 둡니다.
      'size:sm+variant:suggest': {
        height: 'var(--pa-chip-height)',
        paddingInline: '14px',
        borderRadius: 'var(--pa-radius-full)',
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: '1px',
        borderStyle: 'solid',
        color: 'var(--color-text-primary)',
        fontSize: 'var(--font-size-base)',
        fontWeight: 'var(--font-weight-medium)',
      },
      // 헤더의 원형 유리 버튼 (메뉴): 지름 48. 유리 모양은 위의 --pa-glass-* 값입니다(2026-12-07 팀 요청).
      'variant:float': {
        backgroundColor: 'var(--pa-glass-bg)',
        backdropFilter: 'var(--pa-glass-backdrop)',
        WebkitBackdropFilter: 'var(--pa-glass-backdrop)',
        color: 'var(--color-icon-primary)',
        borderRadius: 'var(--pa-radius-full)',
        boxShadow: 'var(--pa-glass-shadow)',
        width: 'var(--pa-header-button-size)',
        height: 'var(--pa-header-button-size)',
      },
      // 원형 버튼은 작은 크기로 쓰지 않지만, 두 규칙이 겹칠 때 어느 모서리를 쓸지 정해 둡니다.
      'size:sm+variant:float': {height: 'var(--pa-header-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
      'size:md+variant:float': {height: 'var(--pa-header-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
      'size:lg+variant:float': {height: 'var(--pa-header-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
      // 입력창의 보내기 버튼: 지름 32. 파란 원과 화살표는 피그마 그림(src/assets/ui/send-*.svg)에 들어 있습니다.
      'variant:send': {
        backgroundColor: 'transparent',
        borderRadius: 'var(--pa-radius-full)',
        width: 'var(--pa-send-button-size)',
        height: 'var(--pa-send-button-size)',
        padding: '0',
        flexShrink: '0',
      },
      'size:sm+variant:send': {height: 'var(--pa-send-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
      'size:md+variant:send': {height: 'var(--pa-send-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
      'size:lg+variant:send': {height: 'var(--pa-send-button-size)', paddingInline: '0', borderRadius: 'var(--pa-radius-full)'},
    },

    // 상태 칩: 모서리 999, 글자 12 Bold, 안쪽 여백 위아래 4 좌우 10
    token: {
      // 칩은 줄이 좁아져도 글자를 자르지 않습니다(flexShrink 0). 대신 옆의 글이 줄어듭니다.
      base: {
        flexShrink: '0',
        borderRadius: 'var(--pa-radius-full)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-bold)',
        paddingInline: '10px',
      },
      // 상태 칩(완료, 대기 등): 높이 22
      'size:md': {height: '22px'},
      // 순위 칩: 높이 22(2026-12-07 간격 QA로 상태 칩과 맞춤, 피그마는 19), 글자 11, 좌우 8
      'size:sm': {height: '22px', fontSize: 'var(--font-size-xs)', paddingInline: 'var(--spacing-2)'},
      // 완료, 수락, 반영, 순위 올라감
      'color:blue': {backgroundColor: 'var(--color-accent-muted)', color: 'var(--pa-color-chip-text)'},
      // 대기
      'color:gray': {backgroundColor: 'var(--color-border)', color: 'var(--pa-color-text-tag)'},
      // 1순위
      'color:accent': {backgroundColor: 'var(--pa-color-selected-border)', color: 'var(--color-on-accent)'},
      // 주의: 후보 3곳 중 2곳
      'color:warning': {
        backgroundColor: 'var(--color-warning-muted)',
        color: 'var(--color-on-warning-muted)',
        fontWeight: 'var(--font-weight-medium)',
      },
      // 헤더의 캐릭터 이름표: 유리 바탕(메뉴 버튼과 같음), 높이 28, 좌우 12, 글자 12 Bold #555
      'color:tag': {
        backgroundColor: 'var(--pa-glass-bg)',
        backdropFilter: 'var(--pa-glass-backdrop)',
        WebkitBackdropFilter: 'var(--pa-glass-backdrop)',
        color: 'var(--pa-color-text-tag)',
        boxShadow: 'var(--pa-glass-shadow)',
      },
      // 이름표는 늘 큰 크기(lg)로 씁니다. 높이 28, 좌우 여백 12
      'size:lg+color:tag': {height: 'var(--pa-name-tag-height)', paddingInline: 'var(--spacing-3)'},
      // 조건 충족 칩: 흰 배경에 선
      'color:outline': {
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        color: 'var(--pa-color-text-mid)',
        fontWeight: 'var(--font-weight-medium)',
      },
      // 불러온 내 취향 (조용한 곳, 견과류 제외): 연한 파랑, 글자 11 Bold, 높이 22(2026-12-07 간격 QA로 맞춤, 피그마는 25)
      'color:pref': {backgroundColor: 'var(--color-accent-muted)', color: 'var(--pa-color-chip-text)'},
      'size:sm+color:pref': {height: '22px', paddingInline: '10px'},
      // 근거·출처 칩(2판): 회색 알약, 높이 22, 글자 12 Medium, 좌우 8. 서비스 아이콘 14를 icon으로 넣습니다.
      'color:source': {
        backgroundColor: 'var(--pa-cite-bg)',
        color: 'var(--pa-cite-text)',
        fontWeight: 'var(--font-weight-medium)',
        paddingInline: 'var(--spacing-2)',
      },
      // 꺼 둔 서비스의 근거 칩: 바탕 없이 점선
      'color:sourceOff': {
        backgroundColor: 'transparent',
        borderColor: 'var(--color-border-emphasized)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'dashed',
        color: 'var(--pa-cite-text)',
        fontWeight: 'var(--font-weight-medium)',
        paddingInline: 'var(--spacing-2)',
      },
      // 조건 충족 칩: 선까지 합쳐서 높이 22(2026-12-07 간격 QA로 상태 칩과 맞춤, 피그마는 25)
      'size:md+color:outline': {height: '22px'},
      // 지도 위 이름표 (출발지, 후보 지역): 흰 바탕에 그림자, 글자 12 Bold #111, 높이 24
      // 파란 선은 고른 지역과 헷갈려 화면 시안 G5 C대로 뺐습니다(2026-12-16). 실제 지도에서는 그림자와 얇은 회색 선으로 구분합니다.
      'color:map': {
        backgroundColor: 'var(--color-background-surface)',
        color: 'var(--color-text-primary)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        boxShadow: 'var(--pa-shadow-tag)',
      },
      // 지도 위 만날 지역 이름표 (강남): 초록 바탕, 흰 글자, 그림자
      'color:mapCenter': {
        backgroundColor: 'var(--pa-color-map-center)',
        color: 'var(--color-on-accent)',
        boxShadow: 'var(--pa-shadow-tag)',
      },
      // 후보 지도의 1순위 이름표: 파란 바탕, 흰 글자, 그림자(2026-12-07 팀 요청으로 초록에서 바꿈)
      'color:mapFirst': {
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-on-accent)',
        boxShadow: 'var(--pa-shadow-tag)',
      },
      'size:sm+color:map': {height: '24px', fontSize: 'var(--font-size-sm)', paddingInline: 'var(--spacing-2)'},
      'size:sm+color:mapFirst': {height: '24px', fontSize: 'var(--font-size-sm)', paddingInline: 'var(--spacing-2)'},
      'size:sm+color:mapCenter': {height: '24px', fontSize: 'var(--font-size-sm)', paddingInline: 'var(--spacing-2)'},
    },

    // 입력칸 (예약 요청 사항, 진행자 비밀번호): 피그마 F03-2(738:1967)처럼 선 없는 회색 칸입니다. 크기는 SEED Text Input large(높이 52, 모서리 12, 좌우 16, 글자 16/22 굵기 400)입니다.
    // 대화 입력창(ChatInput)은 controlStyle로 배경과 선을 따로 지웁니다.
    'text-input': {
      base: {
        backgroundColor: 'var(--color-background-muted)',
        borderColor: 'transparent',
        borderRadius: 'var(--pa-radius-field)',
        paddingInline: 'var(--spacing-4)',
        minHeight: 'var(--pa-field-height)',
        fontWeight: 'var(--font-weight-regular)',
        '--text-body-size': 'var(--font-size-lg)',
        '--text-body-leading': 'var(--text-large-leading)',
      },
    },

    // 선택 칩: 높이 36, 모서리 999, 좌우 14, 글자 14
    'toggle-button-group': {base: {gap: 'var(--spacing-2)', flexWrap: 'wrap'}},
    // 고를 수 있는 카드 (서비스 연결, 조건 조정, 다시 투표): 흰 바탕, 선 1.5 #E5E7EB, 모서리 12
    // 고르면 연한 파란 바탕에 파란 선으로 바뀝니다.
    'selectable-card': {
      base: {
        // 누를 때 살짝 작아집니다(2026-12-07). Astryx가 누르는 동안 붙이는 data-astryx-press와 마우스의 :active에 겁니다.
        ':is([data-astryx-press], :active):not(:disabled, [aria-disabled="true"])': {transform: 'scale(var(--pa-press-scale-card))'},
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        borderRadius: 'var(--pa-radius-notice)',
        boxShadow: 'none',
      },
      // SelectableCard는 data-selected에 'true' 또는 'false'를 씁니다. 그래서 키를 'selected:true'로 적습니다.
      'selected:true': {
        backgroundColor: 'var(--color-accent-muted)',
        borderColor: 'var(--pa-color-selected-border)',
      },
    },

    'toggle-button': {
      base: {
        height: 'var(--size-element-sm)',
        borderRadius: 'var(--pa-radius-full)',
        paddingInline: '14px',
        backgroundColor: 'var(--color-background-surface)',
        borderColor: 'var(--color-border)',
        borderWidth: 'var(--border-width)',
        borderStyle: 'solid',
        color: 'var(--pa-color-text-mid)',
        fontSize: 'var(--font-size-base)',
        fontWeight: 'var(--font-weight-medium)',
      },
      // 묶음(ToggleButtonGroup) 안에서는 Astryx가 모서리와 글자 크기를 바꾸므로 피그마 값으로 되돌립니다.
      grouped: {
        height: 'var(--size-element-sm)',
        borderRadius: 'var(--pa-radius-full)',
        paddingInline: '14px',
        fontSize: 'var(--font-size-base)',
      },
      // ToggleButton은 data-is-pressed에 'true' 또는 'false'를 씁니다.
      'isPressed:true': {
        // 고른 칩은 하늘색 바탕에 파란 선입니다. 꽉 찬 파랑은 버튼에만 씁니다(2026-12-16 사용자 요청).
        backgroundColor: 'var(--color-accent-muted)',
        borderColor: 'var(--pa-color-selected-border)',
        boxShadow: 'inset 0 0 0 0.5px var(--pa-color-selected-border)',
        color: 'var(--color-text-accent)',
        fontWeight: 'var(--font-weight-bold)',
      },
    },

    // 참가자 아바타: 지름 36, 이름 첫 글자 13 Bold. 색은 감싼 곳에서 --pa-avatar-bg와 --pa-avatar-text로 정합니다.
    'avatar-fallback': {
      base: {
        backgroundColor: 'var(--pa-avatar-bg, var(--pa-color-person-blue-bg))',
        color: 'var(--pa-avatar-text, var(--pa-color-person-blue-text))',
        fontSize: '0.8125rem',
        fontWeight: 'var(--font-weight-bold)',
      },
    },

    // 진행 막대: 높이 6, 모서리 3, 바탕 #E5E7EB
    'progress-bar-track': {base: {height: '6px', borderRadius: '3px', backgroundColor: 'var(--color-border)'}},
    'progress-bar-fill': {base: {borderRadius: '3px'}},

    // 바텀 시트: 위쪽 모서리 28, 손잡이 40×4
    'bottom-sheet': {
      // 데스크톱에서는 화면 틀(최대 600) 너비로 열고, 휴대폰에서는 화면 너비로 엽니다(--pa-sheet-max-width).
      base: {
        borderTopLeftRadius: 'var(--radius-page)',
        borderTopRightRadius: 'var(--radius-page)',
        maxWidth: 'var(--pa-sheet-max-width)',
        // 시트는 화면 틀 밖(문서 맨 끝)에 그려지므로 틀의 규칙(아래 stack)을 받지 못합니다. 시트는 응답자 화면에만 있어 바로 숨깁니다.
        scrollbarWidth: 'none',
        ':is(*) *': {scrollbarWidth: 'none'},
        ':is(*)::-webkit-scrollbar': {display: 'none'},
        ':is(*) *::-webkit-scrollbar': {display: 'none'},
      },
    },

    // 헤더는 대화 위에 떠 있습니다. 대화는 헤더 높이만큼 비우고 시작하고, 넘기면 헤더 뒤로 흐려지며 지나갑니다.
    // 목록 안쪽에 Astryx가 넣는 여백 16을 뺀 값입니다(ChatLayout density가 balanced일 때).
    'chat-message-list': {
      base: {
        paddingBlockStart: 'var(--pa-chat-head)',
        paddingInline: 'calc(var(--pa-page-inset) - var(--spacing-4))',
      },
    },

    // 음식점 상세 화면의 누를 수 있는 줄, 카드, 칩(Pressable)입니다. data-astryx-pressable이 붙은 Stack에만 겁니다.
    stack: {
      base: {
        // 넘기는 영역의 스크롤 막대: 응답자 화면 틀(src/App.tsx의 data-pa-frame) 안에서는 막대를 숨기고 넘기기는 그대로 둡니다.
        // 데스크톱 브라우저에서 600px 틀 안에 회색 막대가 보이던 문제(2026-12-16). 진행자 화면은 틀 밖이라 막대가 보입니다.
        ':is([data-pa-composer]) input::placeholder': {fontSize: 'clamp(13px, 4.1vw, 16px)', color: 'var(--pa-composer-placeholder)'},
        ':is([data-pa-frame]) *': {scrollbarWidth: 'none'},
        ':is([data-pa-frame]) *::-webkit-scrollbar': {display: 'none'},
        ':is([data-astryx-press], :active):is([data-astryx-pressable]):not(:disabled)': {transform: 'scale(var(--pa-press-scale-card))'},
      },
    },

    // 음식점 상세 화면의 탭 줄(이 앱에서 TabList는 이 화면에만 씁니다). 캡처 속 네이버 플레이스 탭과 같은 모양입니다.
    'tab-list': {
      base: {backgroundColor: 'var(--color-background-surface)'},
    },
    tab: {
      base: {
        color: 'var(--pa-color-place-tab)',
        fontSize: 'var(--pa-font-size-place-tab)',
        fontWeight: 'var(--font-weight-medium)',
        paddingInline: 'var(--pa-place-tab-padding)',
      },
      'selected:true': {color: 'var(--pa-color-place-tab-selected)', fontWeight: 'var(--font-weight-bold)'},
    },
    'tab-indicator': {
      // 밑줄이 서서히 나타나지 않고 바로 바뀌게 합니다. 새 밑줄이 옆으로 미끄러지는 움직임은 PlaceDetailScreen이 그립니다(2026-12-07).
      base: {backgroundColor: 'var(--pa-color-place-tab-selected)', transition: 'none'},
    },

    // 발화자의 방향으로 아래쪽 모서리를 작게 둡니다.
    'chat-message-bubble': {
      'sender:user': {
        backgroundColor: 'var(--pa-color-bubble-me)',
        color: 'var(--color-text-primary)',
        fontSize: 'var(--pa-chat-text-size)',
        lineHeight: 'var(--pa-chat-text-leading)',
        fontWeight: 'var(--font-weight-regular)',
        letterSpacing: '0',
        padding: 'var(--spacing-3) var(--spacing-4)',
        borderRadius: '20px 20px 5px 20px',
        wordBreak: 'keep-all',
        overflowWrap: 'anywhere',
      },
    },
  },
});
