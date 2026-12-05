import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {Theme} from '@astryxdesign/core/theme';

// 스타일은 이 순서대로 불러옵니다: Astryx 기본 → 팀 테마와 팀 글꼴(astryx-themes 안에서 불러옴)
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {defaultThemeSlug, themeModes, themes} from './astryx-themes';

import App from './App';
import {MapProvider} from './components/NaverMapView';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
        <MapProvider>
          <App />
        </MapProvider>
      </Theme>
    </QueryClientProvider>
  </StrictMode>,
);
