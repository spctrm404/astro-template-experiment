/*
  ════════════════════════════════════════════════════════════
  웹폰트 설정 — 폰트는 이 파일에서만 관리한다 (Adobe Fonts만 예외, 아래 "■ Adobe Fonts" 참고)
  ════════════════════════════════════════════════════════════

  ■ 폰트 바꾸는 법
    1. 아래 [예시 1~5] 중 폰트를 가져올 곳에 맞는 것을 고른다.
    2. 예시의 { … } 를 복사해 바로 아래 `export const fonts = [ … ]` 안에 붙여 넣는다.
       (예시 4처럼 항목이 두 개인 경우는 둘 다 붙여 넣는다)
    3. name(폰트 이름), 파일 경로 등을 내 폰트에 맞게 고친다.
    astro.config.mjs와 src/layouts/BaseLayout.astro는 이 목록을 자동으로 읽으므로 고치지 않는다.

  ■ 이 파일이 JS이고 styles 폴더에 있는 이유
    Astro 폰트 기능은 CSS가 아니라 JS 설정으로만 쓸 수 있다.
    그래도 스타일과 관련된 파일이므로 다른 스타일 파일과 함께 두었다.
    Astro 폰트 기능 문서: https://docs.astro.build/en/guides/fonts/

  ■ 이 파일의 값이 CSS로 이어지는 순서
    fonts.mjs (Astro)    →  tokens/primitives.css  →  tokens/semantic.css
    --astro-font-sans    →  --font-sans            →  --font-base   본문 글꼴
    --astro-font-mono    →  --font-mono            →  --font-code   코드 글꼴
    --astro-font-ko      한영 혼합(예시 4)에서 한글 폰트를 --astro-font-sans 안에 끼워 넣는 중간값.
                         primitives.css는 이 이름을 직접 읽지 않는다

    --astro-font-* 는 "Astro가 만든 값"이라는 뜻이다. 웹폰트 이름뿐 아니라 fallbacks에 적은
    시스템 글꼴까지 포함한 글꼴 목록 전체가 들어간다.
    cssVariable에는 위의 --astro-font-* 이름만 쓴다. primitives.css가 이 이름을 읽기 때문에
    다른 이름을 쓰면 연결되지 않는다. 등록하지 않은 역할은 primitives.css에 적힌 시스템 글꼴로 표시된다.

  ■ 용어
    웹폰트         사용자 컴퓨터에 없는 폰트를 웹사이트가 내려보내 표시하는 것
    가변 폰트      파일 하나에 여러 굵기가 들어 있는 폰트. 굵기를 "100 900"처럼 범위로 적는다
    서브셋         폰트에서 일부 글자만 골라 담은 파일. 한글 폰트는 전체가 수 MB라 나눠서 쓴다
    unicode-range  "이 파일에는 이 글자들이 들어 있다"는 표시. 브라우저는 페이지에 실제로 나온
                   글자가 든 파일만 받는다. 한글을 100개 안팎 조각으로 나누는 데 쓴다
    fallback       웹폰트를 받는 중이거나 없을 때 대신 쓸 글꼴. 앞에서부터 차례로 찾는다
    preload        페이지를 읽기 시작하자마자 폰트 파일을 미리 받게 하는 것
    provider       폰트를 어디서 가져올지. google(Google Fonts), npm(CDN), local(내 파일) 등

  ■ Astro가 알아서 해 주는 일
    - 웹에서 가져오는 폰트도 빌드할 때 내려받아 이 사이트에서 직접 제공한다 (방문자는 외부 서버에 접속하지 않음)
    - @font-face를 만들어 준다. 폰트 이름 뒤에 해시가 붙는다 (예: "Inter-e6eb2b00")
    - 대체 글꼴(Arial 등)의 크기를 웹폰트와 비슷하게 맞춰, 웹폰트로 바뀔 때 글자가 덜 흔들리게 한다
      (fallbacks 마지막에 sans-serif, monospace 같은 일반 글꼴 이름이 있을 때만)

  ■ 항목마다 쓰는 값
    provider     폰트를 가져올 곳 (위 용어 참고)
    name         폰트 이름. Google Fonts 등은 사이트에 적힌 이름 그대로, 내 파일(local)은 마음대로 지어도 됨
    cssVariable  위의 --astro-font-* 이름
    weights      쓸 굵기. 적지 않으면 400 하나만 받는다. 가변 폰트는 "100 900"처럼 범위로
    styles       "normal", "italic". 적지 않으면 둘 다 받으므로 italic을 안 쓰면 ["normal"]
    subsets      받을 문자 범위. 적지 않으면 ["latin"](영문)만 받는다. 한글 폰트는 ["korean"]
    fallbacks    대체 글꼴 목록. 마지막에는 일반 글꼴 이름(sans-serif, serif, monospace)을 둔다
    preload      true면 미리 받는다. 파일이 작은 영문 본문 폰트에만 쓴다.
                 한글 폰트는 파일이 크거나 조각이 많아 오히려 첫 화면이 늦어지므로 쓰지 않는다.
                 (Astro 설정에는 없는, 이 템플릿에서 추가한 값이다)

  ■ 한글 폰트와 영문 폰트의 차이
    설정 방법은 같다. 다른 점은 두 가지뿐이다.
      - 웹 서비스(Google Fonts 등)에서 가져올 때 subsets: ["korean"]을 넣는다
      - preload를 쓰지 않는다

  ■ Adobe Fonts — 이 파일에서 다루지 않는다
    이 파일의 방식(Astro가 폰트 파일을 받아 이 사이트에서 직접 제공)은 Adobe Fonts 약관이 금지한다.
    Adobe Fonts는 Adobe가 주는 임베드 코드로만 쓸 수 있으므로, 아래 두 곳을 직접 고친다.
      1. fonts.adobe.com에서 웹 프로젝트를 만들고, 임베드 코드(<link …use.typekit.net/○○○○.css>)를
         src/layouts/BaseLayout.astro의 <head> 안, 표시해 둔 자리에 붙여 넣는다.
      2. src/styles/tokens/primitives.css의 --font-sans에 웹 프로젝트에 표시된 CSS 이름을 적는다.
           --font-sans: "futura-pt", system-ui, sans-serif;
         한글은 Pretendard로 섞으려면, 이 파일에 Pretendard를 --astro-font-ko로 등록하고(예시 4의 한글 항목)
           --font-sans: "futura-pt", var(--astro-font-ko), system-ui, sans-serif;
    - Adobe Fonts는 Creative Cloud 구독자가 쓸 수 있다. 방문자는 구독이 필요 없다.
      구독이 끝나면 사이트의 폰트도 표시되지 않는다.
    - 웹 프로젝트 ID는 임베드 코드에 들어가 누구나 볼 수 있는 값이라 숨길 필요가 없다.
      Adobe 아이디·비밀번호는 코드 어디에도 넣지 않는다.
*/
import { fontProviders } from "astro/config";

/**
 * 편집기가 값을 검사하고 자동 완성해 주도록 붙인 타입 표시(JSDoc). 지우지 않는다.
 * Astro 폰트 설정 항목의 타입에, 이 템플릿에서 추가한 preload를 더한 것이다.
 * @typedef {NonNullable<import("astro").AstroUserConfig<never, never, import("astro").FontProvider<any>[]>["fonts"]>[number] & { preload?: boolean }} FontEntry
 */

/* ════════════════════════════════════════════════════════════
   지금 쓰는 설정: 예시 2 (Pretendard)
   ════════════════════════════════════════════════════════════ */
/** @type {FontEntry[]} */
export const fonts = [
  {
    provider: fontProviders.npm(),
    name: "Pretendard Variable",
    cssVariable: "--astro-font-sans",
    weights: ["45 920"],
    styles: ["normal"],
    fallbacks: ["system-ui", "sans-serif"],
    options: {
      package: "pretendard",
      file: "dist/web/variable/pretendardvariable-dynamic-subset.css",
    },
  },
];

/* ════════════════════════════════════════════════════════════
   예시 모음 — 폰트를 가져올 곳별로 정리
   ════════════════════════════════════════════════════════════

   ── 어떤 예시를 쓸까 ─────────────────────────────────────────
   Google Fonts에 있는 폰트          → 예시 1
   Pretendard (한글 사이트 기본 추천) → 예시 2
   웹 라이선스와 함께 받은 폰트 파일  → 예시 3
   한글 속 영문만 다른 서체로         → 예시 4
   코드 글꼴                         → 예시 5 (본문 폰트 항목 옆에 추가)
   Adobe Fonts의 폰트                → 이 파일에서 다루지 않는다 (맨 위 "■ Adobe Fonts" 참고)


   ── [예시 1] Google Fonts ────────────────────────────────────
   fonts.google.com에 있는 폰트를 이름으로 가져온다.
   fontsource(), bunny(), fontshare()도 provider만 바꾸면 같은 모양으로 쓰인다.

   영문 폰트
  {
    provider: fontProviders.google(),
    name: "Inter",
    cssVariable: "--astro-font-sans",
    weights: ["100 900"],
    styles: ["normal"],
    fallbacks: ["system-ui", "sans-serif"],
    preload: true,
  },

   한글 폰트 — subsets: ["korean"]을 넣고 preload는 뺀다
   Google이 한글을 100개 안팎 조각으로 나눠 주어, 페이지에 나온 글자의 조각만 받는다.
   Google Fonts의 한글 폰트: Noto Sans KR, Noto Serif KR, Nanum Gothic, Nanum Myeongjo,
   IBM Plex Sans KR, Gowun Dodum, Gowun Batang 등.
   가변 폰트가 아닌 폰트(예: Nanum Gothic)는 weights를 [400, 700]처럼 하나씩 적는다.
  {
    provider: fontProviders.google(),
    name: "Noto Sans KR",
    cssVariable: "--astro-font-sans",
    weights: ["100 900"],
    styles: ["normal"],
    subsets: ["korean"],
    fallbacks: ["system-ui", "sans-serif"],
  },


   ── [예시 2] Pretendard (CDN의 서브셋) ← 지금 쓰는 설정 ─────────
   Pretendard는 한글 웹사이트에서 가장 많이 쓰는 폰트 중 하나지만 Google Fonts에는 없다.
   대신 jsDelivr CDN에 92개 조각으로 나눈 서브셋(dynamic subset)이 있고, 그것을 그대로 가져온다.
   - 92개 조각이 현대 한글 11,172자를 모두 담고 있다. 댓글처럼 어떤 글자가 나올지 모르는 페이지도
     나중에 새 글자가 나타나면 그 글자의 조각을 그때 받는다.
   - provider 이름이 npm이지만 패키지를 설치하지 않는다. 빌드할 때 CDN에서 파일을 받아 온다.
   - file은 Pretendard가 배포하는 CSS 파일 경로. 이 CSS에 적힌 조각 92개를 Astro가 읽는다.
   - weights "45 920"은 Pretendard 가변 폰트가 지원하는 굵기 범위.
   - 영문도 들어 있다. Pretendard의 영문은 Inter를 바탕으로 만들어져 Inter를 따로 쓸 필요가 없다.

  {
    provider: fontProviders.npm(),
    name: "Pretendard Variable",
    cssVariable: "--astro-font-sans",
    weights: ["45 920"],
    styles: ["normal"],
    fallbacks: ["system-ui", "sans-serif"],
    options: {
      package: "pretendard",
      file: "dist/web/variable/pretendardvariable-dynamic-subset.css",
    },
  },


   ── [예시 3] 내가 받은 폰트 파일 ──────────────────────────────
   폰트를 구입할 때 웹 라이선스와 함께 woff2 파일을 받은 경우. 주로 영문 폰트가 이렇게 제공된다.
   (한글 폰트는 파일이 수 MB라 보통 웹폰트 서비스나 CDN으로 제공된다 → 예시 1, 2)
   - 파일은 src/assets/fonts/ 에 넣는다. (public/ 에 넣으면 빌드 결과에 파일이 두 번 들어간다)
   - src 경로는 프로젝트 맨 위 폴더 기준. variants의 { } 하나가 @font-face 하나가 된다.

   가변 폰트 (파일 하나에 모든 굵기)
  {
    provider: fontProviders.local(),
    name: "Inter",
    cssVariable: "--astro-font-sans",
    fallbacks: ["system-ui", "sans-serif"],
    preload: true,
    options: {
      variants: [
        { src: ["./src/assets/fonts/InterVariable.woff2"], weight: "100 900", style: "normal" },
      ],
    },
  },

   굵기별 파일 (굵기마다 한 줄씩)
  {
    provider: fontProviders.local(),
    name: "Inter",
    cssVariable: "--astro-font-sans",
    fallbacks: ["system-ui", "sans-serif"],
    preload: true,
    options: {
      variants: [
        { src: ["./src/assets/fonts/Inter-Regular.woff2"], weight: 400, style: "normal" },
        { src: ["./src/assets/fonts/Inter-Bold.woff2"], weight: 700, style: "normal" },
      ],
    },
  },


   ── [예시 4] 한영 혼합 · 한글 속 영문만 다른 서체로 ──────────────
   한글 폰트에도 영문이 들어 있으므로 보통은 한글 폰트 하나로 충분하다.
   이 예시는 "한글은 Pretendard, 영문은 Space Grotesk"처럼 영문을 다른 서체로 보여 주고 싶을 때 쓴다.
   두 항목의 provider는 예시 1~3 중 어느 것으로 바꿔도 된다.

   원리: 브라우저는 글자 하나하나마다 글꼴 목록을 앞에서부터 찾아, 그 글자가 들어 있는 첫 폰트로 표시한다.
     목록: Space Grotesk → Pretendard
     "한글 like 영문"   한·글·영·문 → Space Grotesk에 없음 → Pretendard
                        l·i·k·e     → Space Grotesk에 있음 → Space Grotesk
     숫자와 마침표·쉼표 같은 기본 문장부호도 영문 폰트로 표시된다.

   - 순서가 중요하다. 영문 폰트가 앞이어야 한다.
     한글 폰트를 앞에 두면 그 안의 영문이 먼저 쓰여서 뒤의 영문 폰트는 쓰이지 않는다.
   - 최종적으로 쓰이는 것은 영문 항목의 --astro-font-sans 하나다.
     영문 항목의 fallbacks 맨 앞에 "var(--astro-font-ko)"를 넣으면, --astro-font-sans의 값이
       Space Grotesk → Pretendard → system-ui → sans-serif
     순서의 목록 하나가 된다. (Astro가 폰트 이름 뒤에 해시를 붙이므로 "Pretendard"처럼 이름으로는 이을 수 없다)
   - 한글 항목의 --astro-font-ko는 이 목록에 끼워 넣기 위한 중간값이고, fallbacks를 비운다([]).
     비우지 않으면 --astro-font-ko 안에 sans-serif가 들어가 목록 중간에 끼어든다.
     sans-serif는 모든 글자를 표시하므로, 그 뒤의 글꼴이 쓰이지 않게 된다.
   - 서체마다 같은 글자 크기에서도 영문 소문자 높이가 달라, 섞으면 영문이 커 보이거나 작아 보일 수 있다.
     서체를 고를 때 실제 문장으로 확인한다.

  {
    provider: fontProviders.google(),
    name: "Space Grotesk",
    cssVariable: "--astro-font-sans",
    weights: ["300 700"],
    styles: ["normal"],
    fallbacks: ["var(--astro-font-ko)", "system-ui", "sans-serif"],
    preload: true,
  },
  {
    provider: fontProviders.npm(),
    name: "Pretendard Variable",
    cssVariable: "--astro-font-ko",
    weights: ["45 920"],
    styles: ["normal"],
    fallbacks: [],
    options: {
      package: "pretendard",
      file: "dist/web/variable/pretendardvariable-dynamic-subset.css",
    },
  },


   ── [예시 5] 코드 글꼴 ───────────────────────────────────────
   <code>, <pre>에 쓰는 고정폭 글꼴. 본문 폰트 항목은 그대로 두고 이 항목을 목록에 하나 더 넣는다.
   provider는 예시 1~3 중 어느 것이든 되고, cssVariable만 --astro-font-mono로 한다.
   Nanum Gothic Coding은 한글이 들어 있는 코드 글꼴로, Google Fonts에서 조각으로 나눠 받는다.

  {
    provider: fontProviders.google(),
    name: "Nanum Gothic Coding",
    cssVariable: "--astro-font-mono",
    weights: [400, 700],
    styles: ["normal"],
    subsets: ["korean"],
    fallbacks: ["ui-monospace", "monospace"],
  },

   ════════════════════════════════════════════════════════════ */
