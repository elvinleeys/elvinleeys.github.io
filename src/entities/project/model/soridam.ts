import type { Project } from "./types.ts";

export const soridam: Project = {
  slug: "soridam",
  name: "소리담",
  startDate: "2024.12",
  category: "소음 지도",
  summary: "소음을 직접 측정해 지도에 모으고, 조용한 장소를 찾는 웹 서비스",
  team: "개인",
  roles: ["화면", "서버"],
  heroImage: "/images/soridam/hero@2x.webp",
  heroImageMobile: "/images/soridam/hero-mobile.webp",
  video: {
    src: "/videos/soridam-demo.mp4",
    poster: "/videos/soridam-poster.webp",
    previewStart: 16.9,
    previewLength: 22,
  },
};
