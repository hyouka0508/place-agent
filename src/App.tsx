import {VStack} from '@astryxdesign/core/Stack';
import {lazy, Suspense} from 'react';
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
 * 높이는 브라우저 높이를 채우고, 너비는 창에 따라 늘어나되 글을 읽기 좋게 최대 600px(--pa-frame-width)까지만 늘립니다.
 * 휴대폰에서는 화면을 꽉 채웁니다.
 *
 * 인라인 스타일 두 곳은 일부러 넣었습니다. Astryx에는 화면 틀의 배경을 정하는 속성이 없어서
 * 토큰 값만 가져다 씁니다. 안쪽 틀의 position: relative는 헤더(src/components/AppHeader.tsx)를
 * 대화 위에 겹쳐 놓는 기준이 됩니다.
 */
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
    <VStack
      hAlign="center"
      vAlign="center"
      minHeight="100dvh"
      style={{backgroundColor: 'var(--color-background-muted)'}}>
      <VStack
        width="var(--pa-frame-width)"
        maxWidth="100%"
        height="100dvh"
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-background-body)',
          overflow: 'hidden',
        }}>
        {/* 앱 안 설문(C6)이 응답자 화면을 감쌉니다. ?survey=off면 앱만 보입니다. */}
        <SurveyGate>
          <Participant me="me" />
        </SurveyGate>
      </VStack>
    </VStack>
  );
}
