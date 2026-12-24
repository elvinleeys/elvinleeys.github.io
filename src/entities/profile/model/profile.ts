// 이름, 소개 문구, 연락처, 수상, 이력은 전부 여기서 고친다. 메인 화면에 바로 반영된다.

export type CareerType = "학력" | "경력" | "교육";

export type Award = {
  kind: "award" | "certificate"; // 아이콘과 색이 달라진다 (트로피 / 자격증)
  meta: string;
  title: string;
  desc: string;
};

export type Career = {
  period: string;
  type: CareerType;
  title: string;
  org: string;
  desc?: string;
};

export type Contact = { icon: "email" | "github" | "velog" | "linkedin"; label: string; text: string; href: string };

export type Section = { id: string; nav: string; navSuffix?: string; navKo: string; eyebrow: string; title: string };

const contacts: Contact[] = [
  { icon: "email", label: "Email", text: "herjun802@naver.com", href: "mailto:herjun802@naver.com" },
  { icon: "github", label: "GitHub", text: "github.com/elvinleeys", href: "https://github.com/elvinleeys" },
  { icon: "velog", label: "velog", text: "velog.io/@herjun802", href: "https://velog.io/@herjun802" },
  {
    icon: "linkedin",
    label: "LinkedIn",
    text: "linkedin.com/in/youngsub-lee",
    href: "https://www.linkedin.com/in/youngsub-lee-2456b033a",
  },
];

const awards: Award[] = [
  { kind: "award", meta: "kakao X goorm Deepdive 해커톤 · 2024.12", title: "최우수상", desc: "소리담" },
  {
    kind: "award",
    meta: "goorm 2026 DEEP DIVE 해커톤 · 2026.04",
    title: "장려상",
    desc: "Trademind · 주식투자 심리 챗봇 (프론트엔드)",
  },
  { kind: "certificate", meta: "자격 · 2026.06", title: "정보처리기사", desc: "한국산업인력공단" },
];

// 오래된 순으로 적는다. 번호는 순서대로 붙는다.
const careers: Career[] = [
  { period: "2010.03 – 2020.08", type: "학력", title: "생화학 전공", org: "충북대학교" },
  {
    period: "2021.07 – 2022.10",
    type: "경력",
    title: "조제 파트장",
    org: "펜믹스",
    desc: "주사제 연속 공정 현장(조제·씰링·자동이물검사)에서 신제품 공정 안정화, 설비 트러블슈팅, 무균복 관리를 맡았습니다.",
  },
  {
    period: "2024.08 – 2025.03",
    type: "교육",
    title: "풀스택 개발자 양성 과정 수료",
    org: "인프런 x 구름 딥다이브",
    desc: "과정 중 kakao X goorm 해커톤에서 소리담으로 최우수상을 받았습니다.",
  },
  {
    period: "2026.10 – 2027.01",
    type: "교육",
    title: "AI Native Career Camp",
    org: "원티드 · 청년 일경험 프로그램 · 진행 중",
    desc: "1차 프로젝트로 AgentBlueprint(개인)를, 2차 프로젝트로 Spacelog(4인 팀, 웹 담당)를 만들었습니다.",
  },
];

// 메인 섹션의 메뉴 이름과 제목
const sections = {
  projects: { id: "projects", nav: "Projects", navKo: "프로젝트", eyebrow: "Projects", title: "주요 프로젝트" },
  awards: {
    id: "awards",
    nav: "Awards",
    navSuffix: "/Certificates", // 좁은 화면에서는 숨는다
    navKo: "수상/자격",
    eyebrow: "Awards & Certificates",
    title: "수상 & 자격",
  },
  experience: { id: "experience", nav: "Experience", navKo: "이력", eyebrow: "Experience", title: "이력" },
  contact: { id: "contact", nav: "Contact", navKo: "연락처", eyebrow: "Contact", title: "연락처" },
} satisfies Record<string, Section>;

export const profile = {
  name: "이영섭",
  nameEn: "YOUNGSUB LEE",
  siteTitle: "YOUNGSUB LEE 프론트엔드 개발자 포트폴리오",
  siteUrl: "https://elvinleeys.github.io",
  copyright: "© 2026 YOUNGSUB LEE. All rights reserved.",

  // 첫 화면
  hero: {
    label: "개발자 포트폴리오",
    greeting: "안녕하세요",
    highlight: "웹 개발자 이영섭", // 형광펜 표시가 들어가는 부분
    greetingEnd: "입니다.",
    intro: [
      "생화학 전공, 제약 공정 현장을 거쳐 개발자로 전향했습니다.",
      "처음 접하는 기술도 피하지 않고, 문제를 끝까지 파고들어 해결합니다.",
    ],
    chips: ["프로젝트 5개", "해커톤 수상 2회", "정보처리기사", "제약 공정 현장 15개월"],
    brainHint: "드래그해서 뇌 모형을 돌려 보세요",
  },

  // 이력서 PDF 경로. 비어 있으면 버튼은 보이지만 눌리지 않는다. (예: "/resume.pdf")
  resume: "/resume.pdf",

  sections,
  projectsHint: "왼쪽부터 오래된 순 · 스크롤하거나 드래그해서 둘러보고, 카드를 누르면 상세로 이동합니다.",
  careersIntro: "학력, 경력, 교육을 오래된 순으로 정리했습니다.",
  contactMessage: ["프론트엔드 또는 풀스택 개발자 자리를 찾고 있습니다.", "궁금한 점이 있으면 편하게 연락해 주세요."],

  awards,
  careers,
  contacts,
};
