import type { Project } from "./types.ts";

export const bovo: Project = {
  slug: "bovo",
  name: "Bovo",
  startDate: "2025.02",
  category: "실시간 토론",
  summary: "템플릿 독서 기록, 퀘스트, 실시간 토론방으로 독서 습관을 만드는 서비스",
  team: "8인 팀",
  roles: ["프론트엔드"],
  heroImage: "/images/bovo/hero@2x.webp",
  heroImageMobile: "/images/bovo/hero-mobile.webp",
  video: {
    src: "/videos/bovo-demo.mp4",
    poster: "/videos/bovo-poster.webp",
    previewStart: 22,
    previewLength: 22,
  },
};
