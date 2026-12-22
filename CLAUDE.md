# CLAUDE.md

이영섭(YOUNGSUB LEE) 포트폴리오 사이트를 Next.js로 구현하는 프로젝트입니다.
디자인 시안은 구현을 마친 뒤 삭제했고, 이 문서는 구현할 때 지켜야 할 규칙입니다.

## 프로젝트 개요

- **목적:** 프론트엔드·풀스택 개발자 취업용 포트폴리오. 프로젝트 5개(소리담, 오늘, Bovo, AgentBlueprint, Spacelog)를 소개하고, 프로젝트마다 문제 해결 에피소드를 보여 줍니다.
- **화면 구성:** 메인(3D 뇌, 프로젝트 캐러셀, 타임라인, 수상과 자격, 이력, 연락처) → 프로젝트 상세(소개, 주요 화면, 내 역할, 기술과 구조, 문제 해결, 결과와 회고) → 에피소드 상세(문제, 원인, 해결 과정, 결과, 배운 점).
- **기술 스택:** Next.js(App Router), TypeScript, Tailwind CSS v4, three.js, 정적 export 후 GitHub Pages 배포 (main push → GitHub Actions).
- **참고 문서:** 브랜딩은 `brand.md`, 디자인 규칙은 `design.md`, 작업 기록은 `prompt.md`와 `docs/위임로그/이영섭.md`.

## 작업 방식

1. **계획 → 승인 → 구현 순서를 지킵니다.** 코드를 고치기 전에 무엇을 어떻게 바꿀지 먼저 보고하고, 승인을 받은 뒤 구현합니다.
2. **"검토", "보고", "계획"만 요청하면 코드를 고치지 않습니다.** 계획만 보고하고 멈춥니다.
3. **확인되지 않은 내용은 만들지 않습니다.** 수치, 기간, 역할, 기술 사용 여부를 추측해서 쓰지 않고 `[작성]` 같은 자리 표시를 남깁니다.
4. **부족한 정보는 질문합니다.** 프롬프트에서 정보가 부족하면 임의로 정하지 말고 선택지를 제시해 사용자가 고르게 합니다.
5. **수정 전에 파일을 다시 읽습니다.** 사용자가 직접 고친 내용이 있을 수 있으므로, 기억에 의존하지 않고 최신 파일을 읽은 뒤 수정합니다.
6. **답변은 한국어로, 핵심부터 씁니다.** 어려운 용어는 쉬운 말로 풀어 씁니다.
7. **작업이 끝나면 기록합니다.** 사용자가 입력한 프롬프트는 `prompt.md`에, 위임한 작업은 `docs/위임로그/이영섭.md`에 표 형식으로 추가합니다.

## 폴더 구조 (FSD)

FSD(Feature-Sliced Design)는 코드를 역할별 층(layer)으로 나누는 구조입니다. 위 층은 아래 층만 가져다 쓸 수 있습니다.

```
src/
├─ app/        Next.js 라우트, 레이아웃, globals.css만 둡니다 (화면 코드 없음)
├─ views/      페이지 단위 화면 (Next.js pages 폴더와 이름이 겹쳐 views로 씁니다)
├─ widgets/    여러 기능을 묶은 큰 화면 블록
├─ features/   사용자 동작 단위 기능
├─ entities/   데이터 모델과 그 데이터를 보여 주는 작은 UI
└─ shared/     어디서나 쓰는 공용 코드 (ui, lib, api, config)
```

**import 방향:** `app → views → widgets → features → entities → shared`
- 같은 층의 다른 슬라이스(slice)를 직접 import하지 않습니다.
- 슬라이스 밖에서는 그 슬라이스의 `index.ts`(public API)로만 가져옵니다.
- 서버에서만 실행되는 코드(`server-only`)는 `shared/api` 또는 `views/<page>/api`에 두고 클라이언트 컴포넌트에서 import하지 않습니다.

**슬라이스 안 구조:** `ui/`(컴포넌트), `model/`(타입, 상태, 데이터), `lib/`(순수 함수), `api/`(요청)

**이 사이트의 예시 배치**

| 층 | 슬라이스 예시 |
|---|---|
| app | `/`, `/projects/[slug]`, `/projects/[slug]/episodes/[no]` |
| views | `home`, `project-detail`, `episode-detail`, `not-found` |
| widgets | `site-header`, `hero-brain`, `project-carousel`, `timeline`, `awards`, `experience`, `contact`, `project-hero`, `role-table`, `tech-stack`, `arch-diagram`, `episode-list`, `episode-chapters` |
| features | `theme-toggle`, `episode-pagination`(5화씩 더 보기), `video-preview`(카드 hover 미리보기), `scroll-reveal` |
| entities | `project`(프로젝트 데이터), `episode`(에피소드 데이터) |
| shared | `ui`(Button, Chip, GlowCard, SectionHeading, CompareBars, CompareTable), `lib`(smoothScroll, prefersReducedMotion), `config` |

**콘텐츠와 화면 분리:** 프로젝트와 에피소드 내용은 `entities/project/model/projects.ts`, `entities/episode/model/episodes.ts`에 데이터로 두고, 화면은 데이터를 받아 그리기만 합니다. 에피소드가 6화 이상이 되어도 데이터만 추가하면 목록, "더 보기", 이전 화와 다음 화가 자동으로 맞춰져야 합니다.

## 디자인 시스템

스타일링 작업 시 반드시 아래 파일들을 참조할 것:
- 디자인 가이드: `design.md`, 브랜딩: `brand.md` (둘이 다르면 현재 구현된 화면과 같은 쪽을 따른다)
- CSS 변수: `src/app/globals.css`

새 컴포넌트 생성 시 `design.md`와 `globals.css`의 규칙을 따르며 `globals.css`의 변수를 함께 업데이트한다.

- 색은 `globals.css`의 CSS 변수로만 씁니다. 컴포넌트에 색상 코드를 직접 쓰지 않습니다.
- 다크·라이트는 `<html data-theme="dark|light">`와 CSS 변수로 바꿉니다. 시안은 다크와 라이트가 별도 페이지지만, 구현은 한 페이지에서 테마만 바꿉니다.
- 시안 HTML은 인라인 style로 되어 있습니다. 그대로 옮기지 말고 Tailwind 클래스와 공용 컴포넌트로 바꿉니다.

## 코드 규칙 (ESLint로 강제)

- `any` 금지 (`@typescript-eslint/no-explicit-any: error`)
- JSX의 `style` 속성 금지. 동적 값이 꼭 필요하면 CSS 변수만 넘깁니다 (예: 진행률 `--p`).
- FSD import 방향 위반은 에러로 처리합니다 (`eslint.config.mjs`의 `no-restricted-imports`).
- 파일을 수정할 때마다 Prettier → ESLint를 실행해 FSD 규칙을 검증합니다.
- 커밋 전에 타입 검사(`tsc --noEmit`)와 테스트를 실행합니다.

## 자산과 성능

- 정적 자산은 `public/`에 있습니다: `images/<project>/`, `videos/<project>/`(`demo.mp4`, `poster.webp`, `episode-<화>.mp4`), `fonts/`, `icons/`.
- three.js는 npm `three` 패키지를 쓰고, 3D 뇌는 클라이언트 컴포넌트에서 동적 import로 불러옵니다.
- 이미지는 `next/image`, 시연 영상은 `poster`와 `preload="metadata"`를 쓰고 화면에 보일 때 불러옵니다.
- 폰트는 `public/fonts/PretendardVariable.woff2`를 `next/font/local`로 불러옵니다.

## 접근성과 모션

- 클릭할 수 있는 것은 `<button>` 또는 `<a href>`로 만듭니다. 아이콘만 있는 버튼에는 `aria-label`을 붙입니다.
- 터치 영역은 44px 이상, 글자 대비는 4.5:1 이상을 지킵니다.
- 모든 애니메이션은 `prefers-reduced-motion: reduce`에서 꺼집니다.

## 글쓰기 규칙

- 흐름과 칩(태그)에는 `·`를 쓰지 않고 쉼표나 `/`를 씁니다.
- 수치는 직접 측정했거나 포트폴리오 PDF에 있는 값만 씁니다.
- 내가 한 일과 AI가 한 일을 구분합니다. 판단, 설계, 검증은 "내가 한 일", 코드 작성과 후보 제안은 "AI가 한 일"로 씁니다.
