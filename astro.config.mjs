// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    css: {
      // 개발 서버에서도 빌드와 같은 도구로 벤더 프리픽스를 추가한다. (Vite 실험적 옵션)
      // 대상 브라우저는 Vite 기본값이며 아래 cssTarget과 같다.
      transformer: 'lightningcss',
    },
    build: {
      // Vite 기본 목록(Baseline Widely available)과 같은 값.
      // Astro가 빌드 타깃을 esnext로 바꾸므로, 지정하지 않으면 프리픽스가 빠진다.
      // 이 목록을 바꾸면 css.lightningcss.targets도 함께 지정해야 개발 서버와 일치한다.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
