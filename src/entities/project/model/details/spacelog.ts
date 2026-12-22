import type { ProjectDetail } from "../types.ts";

export const spacelog: ProjectDetail = {
  label: "원티드 AI Native Career Camp 2차 프로젝트 · 4인 팀",
  tagline: "흩어진 기록을 한곳에 모으고, 우주 화면 · 목록 · 검색으로 다시 찾고 AI로 정리하는 개인 기록 서비스",
  period: "2026.11.26 – 2026.12.01",
  facts: ["4인 팀", "웹 담당", "Vercel · Render"],
  links: [
    { label: "시연 영상", href: "#demo" },
    { label: "배포 사이트", href: "https://spacelog-test.vercel.app/" },
    { label: "GitHub", href: "https://github.com/elvinleeys/space-log" },
  ],
  heroAlt: "우주인과 그룹별 행성, 행성 궤도를 도는 기록 점이 떠 있는 Spacelog 우주 화면",
  alwaysDarkHero: true,
  overview: {
    lead: "여기저기 흩어진 기록을 한곳에 수집하고, three.js 우주 모드와 List 모드로 둘러보며, AI 분석과 그룹 추천으로 정리를 돕는 개인 기록 서비스입니다.",
    flows: [
      { label: "보기", steps: ["① 기록 수집", "② 우주 / List 모드", "③ 목록 / 검색", "④ AI 분석"] },
      { label: "분류", steps: ["① 분류 안 된 기록", "② AI 추천", "③ 알맞은 그룹 추천"] },
      { label: "챗봇", steps: ["① 어느 화면에서든", "② 사용법 / 기록 통계 묻기"] },
    ],
    points: [
      {
        term: "누구를 위한",
        desc: "메모, 링크, 파일을 여러 곳에 나눠 저장해 두고, 막상 다시 꺼내 쓸 때는 찾지 못해 다시 검색하거나 포기하는 사람",
      },
      {
        term: "왜 만들었나",
        desc: '설문한 36명 모두 저장은 잘하고 있었지만, 31명이 한 달 안에 저장한 자료를 못 찾거나 오래 걸렸습니다. 가장 큰 이유는 어디 뒀는지보다 "너무 많아서"였습니다.',
      },
      {
        term: "무엇이 다른가",
        desc: "저장은 몇 초로 끝내고 정리는 AI 그룹 추천으로 미룹니다. 같은 기록을 우주 모드와 List 모드로 둘러보고, MCP로 연결한 Claude에서도 저장하고 꺼내 쓸 수 있습니다.",
      },
    ],
    info: [
      { term: "기간", lines: ["2026.11.26 – 2026.12.01"] },
      { term: "인원", lines: ["4인 팀 ( 웹 담당 )"] },
      { term: "역할", lines: ["웹 전반", "협업 자동화", "배포"] },
      { term: "화면", lines: ["Next.js, TypeScript, Tailwind CSS v4, three.js"] },
      { term: "서버", lines: ["Next.js API Route ( MCP 서버 포함 )", "FastAPI ~~(팀원 구현)~~ : 데이터 가공 Worker"] },
      { term: "DB", lines: ["Supabase (DB, Storage, Auth), Qdrant (벡터)"] },
      { term: "AI", lines: ["OpenAI API"] },
      { term: "배포", lines: ["Vercel(화면) / Render(Worker 서버)"] },
    ],
  },
  screenShape: "wide",
  screens: [
    {
      image: "/images/spacelog/s1_add.webp",
      alt: "무엇을 넣을까요? 문구 아래 파일 올리기와 메모 쓰기 두 가지 선택지가 있는 기록 넣기 모달",
      title: "기록 넣기",
      desc: "파일을 끌어다 놓거나 메모를 써서 기록을 넣는 화면",
    },
    {
      image: "/images/spacelog/s2_list.webp",
      alt: "왼쪽 그룹 목록과 오른쪽 기록 목록, 상단 검색창과 기간 필터가 있는 List 모드 화면",
      title: "List · 목록",
      desc: "저장한 기록을 날짜순 목록으로 보고 검색 · 기간 · 그룹으로 좁히는 화면",
    },
    {
      image: "/images/spacelog/s3_detail.webp",
      alt: "기록 제목과 담은 글, AI 분석하기 버튼, 메모 입력란이 있는 기록 상세 화면",
      title: "기록 상세 · AI 분석",
      desc: "기록 내용과 메모를 확인하고 AI 분석을 요청하는 화면",
    },
    {
      image: "/images/spacelog/s4_space.webp",
      alt: "우주인 주변에 그룹별 행성과 기록 수가 떠 있는 Space 모드 화면",
      title: "Space · 우주",
      desc: "그룹을 행성으로 띄워 우주 공간에서 둘러보는 화면",
    },
    {
      image: "/images/spacelog/s5_group.webp",
      alt: "성운 행성을 눌러 열린 분류 안 된 기록 패널과 기간 탭, 기록 목록",
      title: "그룹 패널",
      desc: "행성을 눌러 그 그룹의 기록을 기간별로 모아 보는 화면",
    },
    {
      image: "/images/spacelog/s6_chat.webp",
      alt: "이번 주 기록 정리해줘 질문에 대한 챗봇 답변과 추천 질문이 있는 대화 화면",
      title: "AI 챗봇 · 물어보기",
      desc: "챗봇에게 사용법을 묻거나 지금까지의 기록 통계를 확인하는 화면",
    },
  ],
  demoCaption: "시연 영상 · 수집 → AI 정리 → 찾기 → 물어보기 흐름 (1분 21초)",
  role: {
    lead: "**결정과 검증은 직접**, 구현 초안은 **Claude Code**가 맡았습니다.",
    summary: "4인 팀에서 웹(apps/web) 전반을 맡았습니다.",
    team: "4인 팀 ( 웹 담당 )",
    ai: "Claude Code",
    columns: ["내가 결정하고 검토한 것", "Claude Code가 구현한 것"],
    rows: [
      {
        feature: "웹 화면",
        point: "구조, 기준 설계",
        mine: "웹 범위와 기술 스택(Next.js, TypeScript 등)을 선택하고 apps/web의 FSD 구조를 정함, CLAUDE.md에 디자인 시스템 참조 규칙(design.md, tokens.md, globals.css)을 지정, 파일 수정마다 ESLint로 FSD 규칙을 검증하도록 지시, 프롬프트마다 부족한 정보를 질문하게 해 선택지 중 방향을 직접 결정",
        ai: "정한 기준에 따라 코드와 문서 작성, ESLint의 FSD 세부 규칙 지정",
      },
      {
        feature: "메모 자동 저장",
        point: "문제 판단",
        mine: "질문 과정에서 자동 저장의 경쟁 상태(먼저 보낸 저장이 나중에 도착해 새 메모를 덮어쓰는 문제)를 없애야 한다고 판단",
        ai: "저장 요청을 promise 큐에 줄 세워 마지막 입력이 마지막에 저장되도록 코드 작성",
      },
      {
        feature: "협업 자동화",
        point: "필요성 판단",
        mine: "비개발 직군이 함께 있어 이슈, 보드, 인수인계 문서를 자동으로 관리할 도구가 필요하다고 판단해 스킬로 구성하도록 지시",
        ai: "이슈, 보드 자동 전환과 인수인계 문서 스킬 작성",
      },
      {
        feature: "비밀값 보호",
        point: "재발 방지",
        mine: "환경변수가 GitHub에 올라가지 않도록 hook 구성을 지시, 내 실수로 Worker 서버 URL과 비밀 키가 프롬프트에 들어간 뒤 비밀값을 교체하고 같은 실수를 막는 장치를 지시",
        ai: "환경변수 업로드를 막는 hook과, 환경변수 값, sk- 키, JWT 등이 든 프롬프트를 기록에서 제외하는 스크립트 작성",
      },
      {
        feature: "배포",
        point: "배포 구성",
        mine: "배포 플랫폼(웹은 Vercel, Worker 서버는 Render)을 직접 구성하고 배포 진행",
        ai: "빌드 실패 시 오류 문구 해석과 해결 방향 제시",
      },
    ],
    checks: ["결정 기록 **150건**", "**CLAUDE.md** 작업 전 기준", "**훅**으로 반복 실수 차단"],
  },
  stack: [
    {
      area: "화면 + 서버",
      name: "Next.js",
      reason:
        "화면과 API를 한 프로젝트에 두고, 기록 생성, 가공 요청, 챗봇, MCP 서버, OAuth 동의 화면까지 함께 처리하기 위해",
    },
    {
      area: "공통",
      name: "TypeScript",
      reason: "수집 앱과 웹 등 여러 창구에서 들어오는 기록을 하나의 저장 형식에 맞추기 위해",
    },
    {
      area: "스타일",
      name: "Tailwind CSS v4",
      reason: "유틸리티 클래스로 스타일을 빠르게 쓰고, 색과 간격 값은 globals.css의 CSS 변수로 한곳에서 관리하기 위해",
    },
    {
      area: "데이터 저장, 인증",
      name: "Supabase",
      reason:
        "여러 종류의 기록을 정해진 형식으로 저장하고 RLS로 본인 기록만 접근하게 하며, 원본 파일은 Storage에, 자체 회원가입과 Google 로그인 연동은 Auth로 처리",
    },
    {
      area: "우주 화면",
      name: "three.js",
      reason: "우주 모드 시안이 3D여서, 브라우저에서 3D를 다루는 가장 널리 쓰이는 라이브러리를 선택",
    },
    {
      area: "벡터 검색",
      name: "Qdrant",
      reason: "기록을 모을 때 미리 임베딩해 저장해 두고, 챗봇이 질문과 의미가 가까운 기록을 빠르게 찾기 위해",
    },
    {
      area: "단위 테스트",
      name: "Vitest",
      reason: "API 라우트와 공용 로직(lib), 기능별 API 함수가 바뀌어도 동작이 유지되는지 확인하기 위해",
    },
  ],
  metrics: [
    { label: "배포", before: "화면 · Worker 서버 분리", after: "Vercel + Render" },
    { label: "이슈 · 보드 관리", before: "수동", after: "자동 전환", replaced: true },
    { label: "인수인계 문서 검사", before: "새로 적용", after: "node --test 7개 통과" },
    { label: "FSD 규칙", before: "문서에만 존재", after: "ESLint 에러로 차단", replaced: true },
  ],
  retrospective: { good: "[작성]", bad: "[작성]", next: "[작성]" },
};
