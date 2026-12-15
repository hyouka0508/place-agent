import {VStack} from '@astryxdesign/core/Stack';
import {lazy, Suspense, type CSSProperties} from 'react';
import {Spinner} from '@astryxdesign/core/Spinner';
import Participant from './pages/Participant';
import SurveyGate from './survey/SurveyGate';

const AdminPage = lazy(() => import('./pages/AdminPage'));

/**
 * 화면을 고릅니다(2판).
 * - ?user=admin: 진행자 화면 (넓은 화면). ?s=세션 으로 응답자 한 명의 기록을 봅니다.
 * - 그 밖: 응답자 화면(주최자 한 명). 공개 링크 하나로 들어오면 서버가 응답자 세션을 만듭니다(src/state/room.tsx).
 *
 * 화면 틀입니다(2026-12-05 팀 요청으로 브라우저에 꽉 차게 바꿈).
 * 높이는 보이는 화면 높이를 채우고(아래 PAGE), 너비는 창에 따라 늘어나되 글을 읽기 좋게 최대 600px(--pa-frame-width)까지만 늘립니다.
 * 휴대폰에서는 화면을 꽉 채웁니다.
 *
 * 인라인 스타일 두 곳은 일부러 넣었습니다. Astryx에는 화면 틀의 배경을 정하는 속성이 없어서
 * 토큰 값만 가져다 씁니다. 안쪽 틀의 position: relative는 헤더(src/components/AppHeader.tsx)를
 * 대화 위에 겹쳐 놓는 기준이 됩니다.
 */
/**
 * 응답자 화면의 바깥 틀입니다. 문서 대신 창(보이는 화면)에 붙여서 화면 높이를 브라우저가 정확히 정하게 합니다(2026-12-16 설문 준비).
 * - 전에는 높이를 100dvh로 정했는데, iOS 26 사파리는 100dvh를 실제 보이는 높이보다 작게 계산해서 화면 아래에 빈 띠가 생겼습니다.
 *   그래서 아래 고정 버튼(투표 완료, 사후 설문 등)이 화면 바닥에서 떠 보였습니다(Apple 개발자 포럼 803987, WebKit 버그 297779).
 *   position: fixed와 inset: 0은 보이는 화면을 그대로 채우므로 iOS 15~26과 데스크톱에서 모두 바닥에 붙습니다.
 * - 문서가 넘어가지 않으므로 사파리가 화면 전체를 끌어당겨 튕기거나(고무줄) 주소창이 접히며 버튼이 같이 움직이지 않습니다.
 */
const PAGE: CSSProperties = {position: 'fixed', inset: 0, backgroundColor: 'var(--color-background-muted)'};
// data-pa-frame: 팀 테마가 이 틀 안의 넘기는 영역에서 스크롤 막대를 숨깁니다(데스크톱 크롬의 회색 막대).
const FRAME: CSSProperties = {position: 'relative', backgroundColor: 'var(--color-background-body)', overflow: 'hidden'};

export default function App() {
  const user = new URLSearchParams(window.location.search).get('user');
  if (user === 'admin' || /^\/admin\/?$/.test(window.location.pathname)) {
    return (
      <VStack hAlign="center" minHeight="100dvh" style={{backgroundColor: 'var(--color-background-muted)'}}>
        <Suspense fallback={<Spinner label="진행자 화면 불러오는 중" />}>
          <AdminPage />
        </Suspense>
      </VStack>
    );
  }
  return (
    <VStack hAlign="center" style={PAGE}>
      <VStack width="var(--pa-frame-width)" maxWidth="100%" height="100%" data-pa-frame="" style={FRAME}>
        {/* 앱 안 설문(C6)이 응답자 화면을 감쌉니다. ?survey=off면 앱만 보입니다. */}
        <SurveyGate>
          <Participant me="me" />
        </SurveyGate>
      </VStack>
    </VStack>
  );
}
