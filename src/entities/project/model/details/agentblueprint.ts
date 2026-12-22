import type { ProjectDetail } from "../types.ts";

export const agentblueprint: ProjectDetail = {
  label: "AI Native Career Camp 1차 프로젝트 · 개인",
  tagline: "AI 에이전트가 코드를 쓰기 전에 컴포넌트 구조를 먼저 설계하는 도구",
  period: "2026.10.21 – 고도화 진행 중",
  facts: ["개인 프로젝트", "기획 · 프론트엔드 · 배포", "AI 설계 도구"],
  links: [
    { label: "시연 영상", href: "#demo" },
    { label: "배포 사이트", href: "https://agent-blueprint-cpvq.vercel.app/" },
    { label: "GitHub", href: "https://github.com/elvinleeys/agent_blueprint" },
  ],
  heroAlt:
    "스펙 입력, 화면 구조, 구조 검사 오류, 지시서 패널을 설계도 격자 위에 순서대로 겹쳐 놓은 AgentBlueprint 화면 구성",
  alwaysDarkHero: true,
  overview: {
    lead: "화면 스펙이나 화면 이미지를 넣으면 AI가 컴포넌트 구조 초안을 만들고, 사용자가 트리에서 고친 뒤 규칙 검사를 거쳐 AI 에이전트에게 줄 작업 지시서로 내보내는 서비스입니다.",
    flows: [{ steps: ["① 스펙 입력", "② AI 초안", "③ 보기 · 편집", "④ 구조 검사", "⑤ 지시서"] }],
    points: [
      { term: "누구를 위한", desc: "AI 코딩 에이전트에게 스펙이나 시안을 주고 화면 구현을 맡기는 프론트엔드 개발자" },
      {
        term: "왜 만들었나",
        desc: "에이전트로 짧은 시간에 많은 코드를 만들 수 있게 됐지만, 컴포넌트 책임과 상태, 파일 위치를 에이전트가 추측해 만든 코드를 읽고 검토하고 고치는 데 오히려 더 많은 시간이 들었습니다.",
      },
      {
        term: "무엇이 다른가",
        desc: "코드를 쓰기 전에 컴포넌트 구조를 먼저 설계하고, 규칙 20개로 검사한 뒤 화면 규칙 파일과 작업 지시서로 넘깁니다. 판정은 코드가 맡고 AI는 초안만 만들어, 같은 설계도면 항상 같은 검사 결과가 나옵니다.",
      },
    ],
    info: [
      { term: "기간", lines: ["2026.10.21 – 10.26 개발(이후 고도화 중)"] },
      { term: "인원", lines: ["개인 프로젝트"] },
      { term: "역할", lines: ["기획부터 배포까지"] },
      { term: "화면", lines: ["Next.js, TypeScript, React Flow, Zustand"] },
      { term: "서버", lines: ["Next.js API Route (Zod 검증)"] },
      { term: "DB", lines: ["Neon PostgreSQL, Neon Auth (GitHub 로그인)"] },
      { term: "AI", lines: ["OpenAI API"] },
      { term: "배포", lines: ["Vercel"] },
      { term: "소속", lines: ["AI Native Career Camp 1차 프로젝트"] },
    ],
  },
  screenShape: "wide",
  screens: [
    {
      image: "/images/agentblueprint/a1_spec.webp",
      alt: "왼쪽 스펙 입력에 상품 이미지를 첨부하고 가운데에 AI가 설계도를 만드는 중이라는 진행 상태가 보이는 화면",
      title: "스펙 입력 → AI 초안",
      desc: "스펙 7개 항목이나 화면 이미지로 컴포넌트 구조 초안을 만드는 화면",
    },
    {
      image: "/images/agentblueprint/a2_edit.webp",
      alt: "ProductPage 구조 미리보기에서 ProductTabs 노드를 고르고 오른쪽 노드 편집에서 책임과 상태를 고치는 화면",
      title: "미리보기 · 트리 편집",
      desc: "배치 미리보기, 트리, 편집 패널로 구조를 고치는 화면",
    },
    {
      image: "/images/agentblueprint/a3_check.webp",
      alt: "ProductInfo 노드에 빨간 오류 표시가 생기고 아래 검사 결과에 R-02 상태 중복 선언 오류가 나온 화면",
      title: "구조 검사",
      desc: "규칙 20개로 오류와 경고를 표시하는 화면",
      zoom: { scale: 1.3, origin: "18% 94%" },
    },
    {
      image: "/images/agentblueprint/a4_ins.webp",
      alt: "상품 상세 화면 구현 지시서 내용과 복사, .md 내려받기 버튼이 있는 지시서 화면",
      title: "작업 지시서",
      desc: "검사를 마친 설계도를 템플릿 지시서로 내보내는 화면",
    },
  ],
  demoCaption: "시연 영상 · 스펙 입력 → AI 초안 → 직접 수정 → 구조 검사 → 지시서 흐름 (1분 30초)",
  role: {
    lead: "기획과 흐름은 **직접 설계하고**, 구현은 **Claude Code**가 맡았습니다.",
    summary: "개인 프로젝트로 설계부터 배포까지 혼자 맡았습니다.",
    team: "개인 프로젝트",
    ai: "Claude Code",
    columns: ["내가 결정하고 검토한 것", "Claude Code가 구현한 것"],
    rows: [
      {
        feature: "AI 초안 처리",
        point: "사용 흐름 설계",
        mine: "스펙이나 화면 이미지 중 하나만 넣어도 구조 초안 → 검사, 수정 → 지시서로 이어지는 흐름을 설계, 제안받은 기술 중 사용할 기술을 선택",
        ai: "흐름을 구체화해 스키마 검증 → 자동 보정 → 1회 재시도 → 실패 항목 표시로 보완, 코드 작성, 기술 스택 제안",
      },
      {
        feature: "설계도 데이터",
        point: "버전 관리 판단",
        mine: "수정할수록 지시서 버전이 달라지므로 원본을 유지하려면 데이터 스키마 관리가 필요하다고 판단, 제안받은 스키마 구조를 확인한 뒤 구현 지시",
        ai: "평면 배열과 부모 id로 저장하고 배치 책임을 부모에 두는 스키마 제안, 구현",
      },
      {
        feature: "구조 검사, 지시서",
        point: "일관성 확보",
        mine: "같은 입력에도 AI 결과가 달라져 지시서를 템플릿으로 만들도록 결정, Next.js와 React 코드 규칙 일부를 제안하고 보완된 규칙이 적절한지 검토, 한 프로젝트에 여러 화면을 만들거나 기존 프로젝트에 화면을 추가하는 경우를 고려해 CLAUDE.md 하나 대신 구조 규칙과 지시서로 나눠 내보내도록 수정 요청",
        ai: "코드 규칙 20개로 보완, 구조 규칙과 지시서로 나누는 수정 적용",
      },
      {
        feature: "AI 에이전트 통제",
        point: "작업 순서 설계",
        mine: "생산량이 많은 코드를 의도대로 만들었는지 매번 검토하기 어려워, CLAUDE.md와 agent-skills 플러그인으로 스펙 → 계획 → 승인 → 구현 순서를 설계하고 승인 후에만 구현하게 함, 기획 의도와 다르게 구현되지 않도록 CLAUDE.md를 함부로 고치지 못하게 막는 hook을 지시",
        ai: "정한 순서대로 단계마다 보고하고 구현, CLAUDE.md 수정을 막는 hook 구현",
      },
      {
        feature: "테스트",
        point: "검증 기준 지시",
        mine: "커밋 전에 타입 검사와 기획 의도대로 구현됐는지 테스트하도록 지시, 실험이 의도와 다르게 흘러가면 질문으로 방향 수정",
        ai: "테스트 1,019개 작성, 변이 실험으로 테스트가 의도대로 검증하는지 확인",
      },
    ],
    checks: ["테스트 **1,019개**", "**변이 실험**으로 테스트 효과 확인", "**훅**으로 금지 명령 차단"],
  },
  stack: [
    {
      area: "화면 + 서버",
      name: "Next.js",
      reason: "한 저장소에서 화면, GitHub 로그인, OpenAI 호출을 함께 처리하고, API 키는 서버에만 두기 위해",
    },
    {
      area: "공통",
      name: "TypeScript",
      reason: "노드와 연결, 규칙이 얽힌 설계도 데이터 구조를 타입으로 정의해 안전하게 다루기 위해",
    },
    { area: "형식 검사", name: "Zod", reason: "AI가 만든 초안이 설계도 형식에 맞는지 실행 중에 검사하기 위해" },
    {
      area: "데이터 저장",
      name: "Neon",
      reason:
        "설계도 버전, 설계도, 지시서 기록을 서로 연결된 SQL 데이터로 관리하고, Supabase 무료 프로젝트 한도로 Neon으로 옮김",
    },
    {
      area: "구조 초안",
      name: "OpenAI",
      reason:
        "긴 스펙을 읽고 구조 초안을 만드는 범용 작업에 충분하다고 판단했고, 개발에 쓰는 Claude와 다른 모델을 쓰기 위해",
    },
    {
      area: "배포",
      name: "Vercel",
      reason:
        "Next.js를 만든 회사의 플랫폼이라 설정 없이 배포되고, 무료 플랜은 한도를 넘어도 과금 대신 일시 중지돼 비용 걱정이 없음",
    },
  ],
  metrics: [
    { label: "client 아래 server 오류", before: "3/4", after: "0", replaced: true },
    { label: "초안 첫 반응", before: "14초+", after: "0.6초", replaced: true },
    { label: "디자인 시스템 '읽지 못함'", before: "54개", after: "0개", replaced: true },
    { label: "초안 1회 비용", before: "Terra 모델 · 기대 항목 14/14", after: "$0.012~0.019" },
  ],
  retrospective: { good: "[작성]", bad: "[작성]", next: "[작성]" },
};
