// @ts-check
import { defineConfig } from 'astro/config';
import { fonts } from './src/styles/fonts.mjs';

// https://astro.build/config
export default defineConfig({
  // 웹폰트 설정은 src/styles/fonts.mjs에서만 관리한다. 이 줄은 고치지 않는다.
  // preload는 이 템플릿에서 추가한 값이라 Astro 설정에 그대로 넣으면 "모르는 키" 오류가 난다.
  // 그래서 Astro에 넘길 때는 preload만 빼고 넘기고, preload 값은 BaseLayout.astro가 따로 읽어 쓴다.
  fonts: fonts.map(({ preload, ...font }) => font),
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
      // 빌드의 대상 브라우저. 위 lightningcss.targets와 같은 버전으로 유지한다.
      // Astro가 빌드 타깃을 esnext로 바꾸므로, 지정하지 않으면 프리픽스가 빠진다.
      cssTarget: ['chrome138', 'edge138', 'firefox155', 'safari26.2', 'ios26.2'],
    },
  },
});
