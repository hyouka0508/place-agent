import {VStack} from '@astryxdesign/core/Stack';
import {isUserId} from './shared/people';
import AdminPage from './pages/AdminPage';
import Participant from './pages/Participant';
import StartPage from './pages/StartPage';

/**
 * 주소의 ?user= 값으로 화면을 고릅니다.
 * - ara, jaeyeon, jiwon: 참가자 화면 (휴대폰 틀)
 * - admin: 진행자 화면 (넓은 화면)
 * - 없음: 링크를 모은 첫 화면
 *
 * 휴대폰 화면 틀입니다.
 * 데스크톱 브라우저에서는 기준 크기(402×874)로 가운데에 보여 주고,
 * 휴대폰에서는 화면을 꽉 채웁니다.
 *
 * 인라인 스타일 두 곳은 일부러 넣었습니다. Astryx에는 화면 틀의 배경을 정하는 속성이 없어서
 * 토큰 값만 가져다 씁니다. 안쪽 틀의 position: relative는 헤더(src/components/AppHeader.tsx)를
 * 대화 위에 겹쳐 놓는 기준이 됩니다.
 */
export default function App() {
  const user = new URLSearchParams(window.location.search).get('user');
  if (user === 'admin') {
    return (
      <VStack hAlign="center" minHeight="100dvh" style={{backgroundColor: 'var(--color-background-muted)'}}>
        <AdminPage />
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
        height="min(100dvh, var(--pa-frame-height))"
        style={{
          position: 'relative',
          backgroundColor: 'var(--color-background-body)',
          overflow: 'hidden',
        }}>
        {isUserId(user) ? <Participant key={user} me={user} /> : <StartPage />}
      </VStack>
    </VStack>
  );
}
