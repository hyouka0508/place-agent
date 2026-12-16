/**
 * 화면 시안 페이지(mockups.html)만 따로 묶어 정적 파일로 만듭니다. 배포용이 아니라, 눌러 보는 흐름(#/flow)을 올려 보여 줄 때 씁니다.
 * npx vite build --config vite.mockups.config.ts --outDir <폴더>  (가게 사진은 scripts/copy-mockup-photos.mjs로 쓰는 것만 복사)
 */
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {rollupOptions: {input: 'mockups.html'}, outDir: 'dist-mockups', emptyOutDir: true, chunkSizeWarningLimit: 4000},
});
