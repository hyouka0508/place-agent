/**
 * 디자인 기반 미리보기 페이지의 시작점입니다(개발용, 배포 안 됨).
 * 앱과 같은 순서로 스타일과 테마를 불러와서, 실제 화면과 같은 값으로 보입니다.
 */
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {defaultThemeSlug, themeModes, themes} from '../../astryx-themes';
import {FoundationShowcase} from './FoundationShowcase';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
      <FoundationShowcase />
    </Theme>
  </StrictMode>,
);
