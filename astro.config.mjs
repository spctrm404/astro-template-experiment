// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    css: {
      // 개발 서버에서도 빌드와 같은 도구로 벤더 프리픽스를 추가한다. (Vite 실험적 옵션)
      transformer: 'lightningcss',
      // 개발 서버의 대상 브라우저. 아래 cssTarget과 같은 버전으로 유지한다.
      // Lightning CSS 형식: (주 버전 << 16) | (부 버전 << 8)
      lightningcss: {
        targets: {
          chrome: 138 << 16,
          edge: 138 << 16,
          firefox: 155 << 16,
          safari: (26 << 16) | (2 << 8),
          ios_saf: (26 << 16) | (2 << 8),
        },
      },
    },
    build: {
      // 빌드의 대상 브라우저. src/styles/global.css에 적은 최소 버전과 같다.
      // Astro가 빌드 타깃을 esnext로 바꾸므로, 지정하지 않으면 프리픽스가 빠진다.
      cssTarget: ['chrome138', 'edge138', 'firefox155', 'safari26.2', 'ios26.2'],
    },
  },
});
