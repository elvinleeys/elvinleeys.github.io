# YOUNGSUB+ 포트폴리오 구현 키트

Claude Design 캔버스의 시안을 VS Code에서 Next.js 사이트로 옮기기 위한 재료입니다.

## 폴더 구성

```
youngsub-portfolio-kit/
├─ CLAUDE.md                  구현 규칙 (Next.js, FSD, 디자인 시스템 참조, ESLint)
├─ brand.md                   브랜딩 (정체성, 문구, 강점, 말투)
├─ design.md                  디자인 규칙 (색, 글꼴, 레이아웃, 컴포넌트, 모션)
├─ prompt.md                  명령 스타일 요약 + 프롬프트 기록
├─ docs/위임로그/이영섭.md      위임로그 (목표, 프롬프트, 결과, 검증, 수정, 배운점)
├─ design-reference/
│  ├─ html/                   시안 58쪽 (메인 2, 프로젝트 상세 10, 에피소드 46)
│  └─ css/                    페이지별 CSS + tokens.css (색 토큰)
└─ public/                    Next.js public 폴더에 그대로 복사
   ├─ images/<프로젝트>/       히어로, 주요 화면 캡처 (webp)
   ├─ images/main/            3D 뇌 포스터 (다크, 라이트)
   ├─ videos/                 시연 영상 5개 (mp4) + 포스터 (webp)
   ├─ icons/                  Material Symbols 아이콘 8개 (svg)
   ├─ fonts/                  PretendardVariable.woff2
   └─ vendor/three.min.js     시안의 3D 뇌용 (구현 때는 npm three 사용)
```

## 시안 보는 법

`design-reference/html/Main.html`을 브라우저로 열면 메인부터 상세, 에피소드까지 링크로 이동할 수 있습니다. VS Code의 Live Server 같은 확장으로 열면 영상까지 잘 재생됩니다.

- **파일 이름:** `Light`가 붙은 파일이 라이트 톤입니다. 에피소드는 `Episode<프로젝트><화>.html`입니다 (소리담은 프로젝트 이름 없이 `Episode2.html`).
- **인라인 스타일:** 시안 HTML은 인라인 style이 많습니다. 구조와 값을 참고하고, 구현은 CLAUDE.md 규칙대로 Tailwind와 공용 컴포넌트로 다시 만드세요.
- **스크립트:** 시안의 인터랙션(3D 뇌, 캐러셀, 탭, 챕터 진행률, 더 보기)은 각 HTML 맨 아래 `class Component`에 있습니다. 동작을 옮길 때 참고하세요.
- **Google Fonts:** JetBrains Mono는 인터넷이 연결돼야 보입니다.

## 시작 순서 (제안)

1. `npx create-next-app@latest`로 TypeScript, App Router, Tailwind 프로젝트를 만듭니다.
2. 이 키트의 `public/`을 프로젝트의 `public/`에, 문서 5개를 프로젝트 루트에 복사합니다.
3. `design-reference/css/tokens.css`의 변수를 `src/app/globals.css`로 옮깁니다.
4. Claude Code에서 CLAUDE.md를 읽힌 뒤, 메인부터 FSD 구조로 하나씩 옮깁니다.

## 아직 채워야 할 것

- **이메일:** 사이트 연락처 `[이메일 주소]` (PDF에는 herjun802@naver.com)
- **LinkedIn 주소:** 시안과 프로필 기록이 서로 다릅니다 (brand.md 참고).
- **결과와 회고:** 각 프로젝트의 잘한 점, 아쉬운 점 `[작성]`
- **에피소드:** 핵심 코드 상자, 일부 배운 점 `[작성]`, 소리담 3화 측정값
- **확인 필요:** AgentBlueprint hook 내용(PDF와 역할 표가 다름), Bovo MUI 비중 16.7%와 16.87%
- **위임로그:** 배운점 칸
