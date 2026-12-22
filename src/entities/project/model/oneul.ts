import type { Project } from "./types.ts";

export const oneul: Project = {
  slug: "oneul",
  name: "오늘",
  startDate: "2024.05",
  category: "커뮤니티",
  summary: "질문에 답하며 하루를 기록하고 공감을 나누는 다이어리 커뮤니티",
  team: "4인 팀",
  roles: ["화면", "서버"],
  heroImage: "/images/oneul/hero@2x.webp",
  heroImageMobile: "/images/oneul/hero-mobile.webp",
  video: {
    src: "/videos/oneul-demo.mp4",
    poster: "/videos/oneul-poster.webp",
    previewStart: 20.2,
    previewLength: 22,
  },
};
