# 이영섭(YOUNGSUB LEE) 포트폴리오

프론트엔드 개발자 이영섭의 포트폴리오 사이트입니다. 프로젝트 5개와, 각 프로젝트에서 문제를 해결한 과정을 에피소드 23화로 소개합니다.

**사이트:** https://elvinleeys.github.io

## 화면 구성

| 화면 | 주소 | 내용 |
|---|---|---|
| 메인 | `/` | 3D 뇌, 프로젝트 캐러셀과 타임라인, 수상과 자격, 이력, 연락처 |
| 프로젝트 상세 | `/projects/<프로젝트>/` | 소개, 주요 화면, 내 역할, 기술과 구조, 문제 해결, 결과와 회고 |
| 에피소드 | `/projects/<프로젝트>/episodes/<화>/` | 문제, 원인, 해결 과정, 결과, 배운 점 |
| 404 | 없는 주소 | 안내 문구, 이전 페이지와 메인으로 가는 버튼 |

다크와 라이트 톤, 모바일 화면을 지원합니다. 운영체제에서 동작 줄이기를 켜면 애니메이션이 꺼집니다.

## 소개하는 프로젝트

| 프로젝트 | 설명 | 인원 |
|---|---|---|
| 오늘 | 질문에 답하며 하루를 기록하고 공감을 나누는 다이어리 커뮤니티 | 4인 팀 |
| 소리담 | 소음을 직접 측정해 지도에 모으고, 조용한 장소를 찾는 웹 서비스 | 개인 (5인 팀에서 전환) |
| Bovo | 템플릿 독서 기록, 퀘스트, 실시간 토론방으로 독서 습관을 만드는 서비스 | 8인 팀 |
| AgentBlueprint | AI 에이전트가 코드를 쓰기 전에 컴포넌트 구조를 먼저 설계하는 도구 | 개인 |
| Spacelog | 흩어진 기록을 모아 우주 화면과 검색으로 다시 찾고 AI로 정리하는 서비스 | 4인 팀 |

## 기술 스택

- **화면:** Next.js 16 (App Router, 정적 export), React 19, TypeScript
- **스타일:** Tailwind CSS v4, CSS 변수로 다크와 라이트 전환
- **3D:** three.js
- **코드 검사:** ESLint, Prettier, Node.js 기본 테스트 도구
- **배포:** GitHub Actions, GitHub Pages

## 실행 방법

Node.js 24를 기준으로 합니다.

```bash
npm install
npm run dev      # http://localhost:3000
```

| 명령어 | 하는 일 |
|---|---|
| `npm run build` | 정적 파일을 `out/`에 생성 |
| `npm run start` | 빌드한 `out/`을 로컬에서 확인 |
| `npm run typecheck` | 타입 검사 |
| `npm run lint` | ESLint 검사 (FSD import 방향 포함) |
| `npm run format` | Prettier로 `src/` 정리 |
| `npm test` | 데이터와 더 보기 계산 테스트 |

## 내용 수정 방법

내용은 화면 코드와 나뉘어 있어 아래 데이터 파일만 고치면 됩니다.

| 바꿀 내용 | 파일 |
|---|---|
| 이름, 소개 문구, 연락처, 수상, 이력 | `src/entities/profile/model/profile.ts` |
| 프로젝트 카드 | `src/entities/project/model/<프로젝트>.ts` |
| 프로젝트 순서 | `src/entities/project/model/projects.ts` |
| 프로젝트 상세 내용 | `src/entities/project/model/details/<프로젝트>.ts` |
| 시스템 구성도 | `src/entities/project/model/architectures/<프로젝트>.ts` |
| 에피소드 | `src/entities/episode/model/<프로젝트>.ts` |

- **에피소드 추가:** 배열 뒤에 추가하면 페이지, 목록, 이전 화와 다음 화가 자동으로 만들어집니다. 6화부터는 "더 보기"로 나뉩니다.
- **이미지와 영상:** `public/`에 파일을 넣고 데이터에 `/images/...`처럼 경로를 적습니다.
- **이력서:** `profile.ts`의 `resume`에 PDF 경로를 적으면 버튼이 눌립니다.
- 수정한 뒤 `npm test`로 빠진 이미지나 잘못된 데이터가 없는지 확인합니다.

## 폴더 구조

FSD(Feature-Sliced Design)로 코드를 역할별 층으로 나눴습니다. 위 층은 아래 층만 가져다 쓸 수 있고, ESLint가 이를 검사합니다.

```
src/
├─ app/        라우트, 레이아웃, 전역 CSS
├─ views/      페이지 단위 화면
├─ widgets/    큰 화면 블록 (캐러셀, 이력, 구성도 등)
├─ features/   사용자 동작 (톤 전환, 더 보기, 영상 미리보기 등)
├─ entities/   프로젝트, 에피소드, 프로필 데이터
└─ shared/     공용 UI와 함수
```

## 배포

`main` 브랜치에 push하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다. 저장소의 Settings → Pages → Source가 "GitHub Actions"로 설정되어 있어야 합니다.

## 문서

- [design.md](design.md): 디자인 규칙
- [brand.md](brand.md): 브랜딩과 문구
- [CLAUDE.md](CLAUDE.md): AI와 작업할 때 지키는 규칙
- [prompt.md](prompt.md): AI에게 입력한 프롬프트 기록
- [위임로그](docs/위임로그/이영섭.md): AI에게 맡긴 작업과 검증, 수정 기록
