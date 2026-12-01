# floor-preview 작업 규칙 (중요)

이 저장소는 코드 압축(minify) 구조다. 반드시 지켜라.

## 원본과 압축본
- 원본(사람이 읽는 코드)은 `src/` 안에만 있다: `src/index.html`, `src/products.js`,
  `src/refine.js`, `src/orient.js`, `src/camera.js`, `src/samcut.js`
- 루트의 `index.html`, `products.js`, `refine.js`, `orient.js`, `camera.js`, `samcut.js`는
  빌드로 생성된 **압축본**이다. 손으로 고치지 마라. 다음 빌드에서 덮어써진다.
- 에셋(fonts, tiles, tiles4, models, brand, planks, thumbs, sample)은 루트에 그대로 둔다. 압축 안 함.

## 수정 방법
1. `src/` 안의 해당 파일을 고친다.
2. 버전을 바꿨으면 `src/index.html`의 `const VERSION="..."`만 고친다 (version.txt는 빌드가 맞춤).
3. 루트에서 `./build.sh` 실행 → 루트에 압축본 생성 + version.txt 갱신.
   (terser, html-minifier-terser를 npx로 받아 씀. 네트워크 필요.)
4. `git add -A && git commit && git push` 로 배포. 커밋에 src/와 압축본이 같이 들어가야 한다.
5. `gh run list -R ds4eqm-lgtm/floor-preview -L 1` 로 배포 확인.

## 배포 확인
- Pages가 루트(main)를 서빙. `.nojekyll` 있음(지우지 마라).
- 커스텀 도메인: www.serogochimguide.com (CNAME 파일). 기존 github.io 주소도 리다이렉트됨.

## 커밋 서명
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01BGqePryQZJy6PENTDoZnm5
