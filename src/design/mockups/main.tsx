/**
 * 화면 시안 비교 페이지의 시작점입니다(개발용, 배포 안 됨). npm run dev 후 /mockups.html.
 * 주소 #/g5 는 지금·A·B·C를 나란히, #/g5/B 는 한 장만(찍기용), #/g5/B/1 은 그 안의 상태 한 장입니다.
 */
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {defaultThemeSlug, themeModes, themes} from '../../astryx-themes';
import './mockups.css';
import {MockupGallery} from './Gallery';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
      <MockupGallery />
    </Theme>
  </StrictMode>,
);
