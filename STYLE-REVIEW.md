# src/styles 검토 기준과 진행 상황

`src/styles`의 CSS를 한 파일씩 검토할 때 따르는 원칙. 다른 환경에서 이어서 검토할 때도 이 문서를 기준으로 삼는다.

## 1. 원본 저장소와 기준

`src/styles`의 일부 파일은 주석에 `[원본 A]`, `[원본 B]`, `[원본 C]`로 출처를 표시해 둠.

| 라벨 | 저장소 | 성격 |
|---|---|---|
| A | [williamhzo/astro-cube](https://github.com/williamhzo/astro-cube) | Astro 스타터, 순수 CSS |
| B | [Set-Creative-Studio/cube-boilerplate](https://github.com/Set-Creative-Studio/cube-boilerplate) | CUBE CSS를 만든 쪽의 공식 뼈대. Eleventy, 토큰 JSON + Tailwind |
| C | [harrycresswell/cu](https://github.com/harrycresswell/cu) (cu.css) | 개인 프레임워크, SCSS + Utopia. 취향이 담긴 요소 기본 모양이 많음 |

- **B가 기준.** B와 다른 부분은 근거가 있어야 유지함.
- **A**는 이 프로젝트가 Astro 기반이라는 점에서 의미가 있을 때만 채택함.
- **C**는 근거가 있을 때만 채택함.
- 출처와 상관없이 **어느 프로젝트에나 맞는 값**이면 B에 없어도 채택함 (예: reset의 video·canvas 블록 처리).

### B를 대조할 때 주의

- B는 Tailwind를 쓰지만 `tailwind.config.js`에서 `corePlugins.preflight: false`라 **Preflight(Tailwind 리셋)를 쓰지 않음.** `src/css/global.css`의 `@import 'tailwindcss/base'`는 사실상 아무것도 출력하지 않음.
- B의 실제 기본값은 `src/css/global/reset.css`(Andy Bell의 "A (more) modern CSS reset")와 `src/css/global/global-styles.css`의 body 규칙 하나뿐.
- B는 모양 대부분을 Tailwind가 토큰으로 생성하는 유틸리티 클래스로 붙임. 이 프로젝트는 클래스를 붙일 수 없는 Astro 마크다운 콘텐츠도 다뤄야 하므로, 클래스 없는 요소의 기본 모양을 global.css가 맡는 것이 A를 채택할 Astro 근거가 됨.

## 2. 파일 역할

- **base/reset.css**: 어느 프로젝트에서나 쓰는 기본값. 영문 기준. 토큰(`var(--…)`)을 쓰지 않음.
- **base/global.css**: 이 프로젝트에 한정한 선택. 다만 들어 있는 값 대부분은 일반적인 기본값임. 토큰을 써야 하는 값과 한국어 조정(사실상 reset에 준하지만 특정 언어 환경이라 여기에 둠)이 이 파일에 옴.
- reset의 값을 global이 덮어쓰는 것은 **의도한 계층 구조**이고 충돌이 아님.

## 3. 최신 CSS 기능

- **2026년 12월 기준 4대 브라우저(Chrome·Edge·Firefox·Safari)가 지원하는 기능은 무조건 씀.** 같은 일을 하는 옛 방식(눈대중 숫자, 우회 코드, JS)은 새 방식으로 바꿈.
  - 예: `font-size: 93%` → `font-size-adjust: from-font`, `clip` → `clip-path`
- 다만 **B에 없던 동작을 새로 더하는 기능은 이 규칙의 대상이 아님.** 디자인 선택이라 reset에 넣지 않음.
  - 예: textarea의 `field-sizing: content`(자동 확장)는 `min-height`의 새 방식이 아니라 새 동작이라 reset에서 뺌.
- 일부 브라우저만 지원하는 기능은 주석에 그렇다고 밝히고, 지원하지 않는 브라우저에서 무시되어도 괜찮은 경우에만 씀 (`interpolate-size`, `text-wrap: pretty`).
- 대상 브라우저와 접두사: `astro.config.mjs`의 Lightning CSS 설정이 빌드 때 접두사를 붙임. 접두사가 붙는지 확인하려면 프로젝트 폴더에서 `lightningcss`의 `transform()`을 같은 targets로 돌려 봄.

## 4. 주석 방식

- **reset.css, global.css, code.css**: `[원본 …]` 출처 표시 없이 **규칙의 목적만** 적음.
- 쉬운 말로 쓰고, 끝맺음은 "~도록", "~음", "~됨"으로 맞춤.
- 값을 일부러 정확하게 맞추지 않았거나 다른 방법을 고르지 않은 경우, 나중에 누가 "고치지" 않도록 그 이유를 남김 (예: textarea에서 box-sizing을 바꾸지 않은 이유).
- 아직 검토하지 않은 파일에는 `[원본 A/B/C]`, `[원본→최신]` 표시가 남아 있음. 검토하면서 위 방식으로 바꿈.

## 5. 검증 방식

- 원본과 대조할 때는 CSS 파일만 보지 않고 **설정 파일(tailwind.config.js, package.json 등)까지 확인**해서 실제 동작을 봄.
- 브라우저 동작이나 지원 범위는 **확인한 뒤에 단정**함. 확인하지 못한 것은 "확인 필요"로 밝힘.
- **추측을 근거로 쓰지 않음** (예: "원작자가 이런 이유로 뺐을 것").
- 수정 후에는 `npx stylelint <파일>`로 확인함. 속성 순서는 stylelint(recess-order)가 정함. 주석이 속성과 떨어지지 않게 주의함.

## 6. 진행 상황

### 검토 완료

| 파일 | 주요 결정 |
|---|---|
| base/reset.css | B 리셋 12개 항목 모두 포함. 미디어 블록 처리는 `img, picture, video, canvas`(svg는 인라인 아이콘 때문에 제외). `block-size: auto`는 `img, video`만. button에 `text-box: trim-both text`. textarea는 자동 확장 없이 `min-block-size: 6lh`(box-sizing은 바꾸지 않음) |
| base/global.css | body 글자 크기 `--step-1`(의도한 값). h4~h6은 `--step-1`(본문과 같은 크기, 굵기로 구분). 링크는 `a:any-link:not([class])`만 브랜드색, hover는 `@media (hover: hover)`. 한국어 조정에서 h1~h6·button·input·label 줄 간격 1.3 |
| base/code.css | 93% 대신 `:where(:not(pre):has(> code)) { font-size-adjust: from-font }`. 인라인 코드 여백은 `code:not(pre > *)`. `pre code`의 색 지정 삭제(Shiki 테마 색을 덮지 않도록) |
| fonts.mjs, astro.config.mjs, layouts/BaseLayout.astro, tokens/primitives.css의 폰트 부분 | 이전 커밋에서 검토 완료 |

### 검토 전

- **base**: forms.css, tables.css (C에서만 온 파일. 브라우저 기본값을 맞추는 것과 토큰 연결만 남기고, 짝수 행 배경 같은 디자인 결정은 빼는 방향으로 검토)
- **tokens**: scale.css, semantic.css, primitives.css의 폰트 외 부분
- **compositions**: cluster, flow, frame, grid, reel, region, repel, sidebar, switcher, wrapper (대부분 B와 겹침. reel·frame만 C)
- **blocks**: prose.css, skip-link.css
- **utilities**: text.css, visually-hidden.css, width.css
- **styles/global.css**: 레이어 선언과 import 목록

### 남은 확인 사항

- **button의 `text-box`가 실제로 적용되는지** 브라우저에서 확인 필요. global.css 한국어 조정 주석("버튼은 text-box로 잘라내므로 줄 간격을 넓혀도 커지지 않음")도 이 전제에 기댐.
- **input의 줄 간격 1.3에서 한글이 잘리지 않는지** 브라우저에서 확인 필요.
- **`text-size-adjust: none`**: B와 같은 값 유지. 2025년 6월 W3C CSS 작업 그룹에서 OS 글자 크기 설정과의 충돌이 논의됨(`<meta name="text-scale">` 제안). 표준이 정해지면 다시 검토.
