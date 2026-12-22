import type { Project } from "./types.ts";

export const spacelog: Project = {
  slug: "spacelog",
  name: "Spacelog",
  startDate: "2026.11",
  category: "기록 관리",
  summary: "흩어진 기록을 모아 우주 화면 · 검색으로 다시 찾고 AI로 정리하는 서비스",
  team: "4인 팀",
  roles: ["웹 담당"],
  heroImage: "/images/spacelog/hero@2x.webp",
  heroImageMobile: "/images/spacelog/hero-mobile.webp",
  video: {
    src: "/videos/spacelog-demo.mp4",
    poster: "/videos/spacelog-poster.webp",
    previewStart: 22,
    previewLength: 20,
  },
};
