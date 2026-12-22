// 메인 카드에 쓰는 내용
export type Project = {
  slug: string; // 주소(/projects/<slug>/)와 public/images/<slug>/ 폴더 이름
  name: string;
  startDate: string; // "2024.05" 형식. 메인 타임라인에 표시
  category: string;
  summary: string; // 메인 카드 한 줄 소개
  team: string;
  roles: string[]; // 메인 카드의 강조 태그
  heroImage: string;
  heroImageMobile: string; // 상세 페이지 첫 화면의 좁은 화면용 (4:3)
  video: {
    src: string;
    poster: string;
    // 메인 카드에 마우스를 올렸을 때 보여 줄 구간 (초)
    previewStart: number;
    previewLength: number;
  };
};

// 상세 페이지 내용. 문장 안에서 **글자**는 강조, ~~글자~~는 흐린 작은 글씨로 보인다.
export type ProjectDetail = {
  label: string; // 제목 위 한 줄
  award?: boolean; // 수상작이면 label을 금색으로 표시
  tagline: string;
  period: string;
  facts: string[];
  links: { label: string; href: string }[]; // 첫 번째가 강조 버튼. "#demo"는 아래 시연 영상으로 이동
  linkNote?: string;
  heroAlt: string;
  alwaysDarkHero?: boolean; // 대표 이미지가 어두우면 밝은 톤에서도 첫 화면을 어둡게 둔다
  overview: {
    lead: string;
    flows: { label?: string; steps: string[] }[];
    flowNote?: string;
    points: { term: string; desc: string }[];
    info: { term: string; lines: string[] }[];
  };
  screenShape: "phone" | "wide"; // 세로(9:16) / 가로(16:9) 화면
  screens: Screen[];
  demoCaption: string;
  role: {
    lead: string;
    summary: string;
    team: string;
    ai: string;
    phases?: { label: string; title: string; desc: string }[];
    columns?: [mine: string, ai: string]; // 표 제목. 없으면 "내가 한 일", "AI가 한 일"
    rows: { feature: string; point: string; mine: string; ai: string }[];
    principle?: string; // 표 아래 "원칙" 한 줄
    checks?: string[]; // 표 아래 "검증" 칩
  };
  stackNote?: string;
  stack: { area: string; name: string; reason: string }[];
  metrics: { label: string; before: string; after: string; replaced?: boolean }[]; // replaced: 이전 값에 취소선
  retrospective: { good: string; bad: string; next: string };
};

export type Screen = {
  image: string;
  alt: string;
  title: string;
  desc: string;
  zoom?: { scale: number; origin: string }; // 목록에서 일부만 확대해 보여 줄 때
};

// 시스템 구성도. 좌표는 width x height 도면 기준이고, 색과 글자 배경은 화면이 정한다.
export type Architecture = {
  title: string;
  width: number;
  height: number;
  teamLabel?: string; // team: true인 요소에 붙는 표시 (예: "팀원 구현")
  groups: { x: number; y: number; width: number; height: number; icon: DiagramIcon; title: string; team?: boolean }[];
  nodes: { x: number; y: number; width: number; icon: DiagramIcon; title: string; lines: string[]; team?: boolean }[]; // lines는 1~2줄
  edges: { points: string; tone?: "sub" | "team"; dashed?: boolean; bothWays?: boolean }[]; // points: "x,y x,y". tone이 없으면 주요 흐름
  labels: { x: number; y: number; step?: number; text: string }[]; // x, y는 가운데 위치
};

export type DiagramIcon =
  | "browser"
  | "cloud"
  | "location"
  | "microphone"
  | "map"
  | "api"
  | "pin"
  | "database"
  | "code"
  | "git"
  | "shield"
  | "key"
  | "ai"
  | "server"
  | "user"
  | "layers"
  | "send"
  | "chat"
  | "image"
  | "broadcast"
  | "lock"
  | "book"
  | "cycle"
  | "desktop"
  | "folder"
  | "vector";
