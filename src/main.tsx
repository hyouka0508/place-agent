import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import koKR from '@astryxdesign/core/locales/ko-KR.generated.js';
import {Theme} from '@astryxdesign/core/theme';

// 스타일은 이 순서대로 불러옵니다: Astryx 기본 → 팀 테마와 팀 글꼴(astryx-themes 안에서 불러옴)
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {defaultThemeSlug, themeModes, themes} from './astryx-themes';

import App from './App';
import {MapProvider} from './components/NaverMapView';

const queryClient = new QueryClient();

// Astryx의 한국어 글에 아직 없는 말을 채웁니다(예산 슬라이더의 두 손잡이 이름, 화면 읽기 프로그램만 읽음).
const koMessages = {
  ...koKR,
  '@astryx.slider.minimumThumb': '최소 금액',
  '@astryx.slider.maximumThumb': '최대 금액',
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* Astryx 부품의 숨은 안내 글(사진 크게 보기의 닫기, 이전, 다음 등)을 한국어로 씁니다. */}
      <InternationalizationProvider locale="ko-KR" messages={{'ko-KR': koMessages}}>
        <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
          <MapProvider>
            <App />
          </MapProvider>
        </Theme>
      </InternationalizationProvider>
    </QueryClientProvider>
  </StrictMode>,
);
