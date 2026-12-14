import {VStack} from '@astryxdesign/core/Stack';
import {userFromLink} from './shared/people';
import {lazy, Suspense} from 'react';
import {Spinner} from '@astryxdesign/core/Spinner';
import Participant from './pages/Participant';
import StartPage from './pages/StartPage';

const AdminPage = lazy(() => import('./pages/AdminPage'));

/**
 * 주소의 ?user= 값으로 화면을 고릅니다. 참가자는 p1, p2, p3이고, 예전 링크(ara, jaeyeon, jiwon)도 읽습니다.
 * - ara, jaeyeon, jiwon: 참가자 화면 (휴대폰 틀)
 * - admin: 진행자 화면 (넓은 화면)
 * - 없음: 링크를 모은 첫 화면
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
  const me = userFromLink(user);
  if (user === 'admin') {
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
        {me ? <Participant key={me} me={me} /> : <StartPage />}
      </VStack>
    </VStack>
  );
}
