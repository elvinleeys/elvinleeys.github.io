import type { Architecture } from "../types.ts";

export const oneul: Architecture = {
  title: "오늘 · 게시글과 이미지가 저장되는 흐름",
  width: 1340,
  height: 450,
  groups: [],
  nodes: [
    { x: 40, y: 200, width: 200, icon: "user", title: "사용자", lines: ["브라우저"] },
    { x: 330, y: 200, width: 220, icon: "browser", title: "클라이언트", lines: ["React · Vercel"] },
    { x: 670, y: 200, width: 220, icon: "server", title: "API 서버", lines: ["Express · Render"] },
    { x: 1080, y: 160, width: 236, icon: "database", title: "MongoDB", lines: ["유저 · 게시글", "댓글 · 리액션"] },
    { x: 1080, y: 320, width: 236, icon: "image", title: "Cloudinary", lines: ["프로필 이미지"] },
  ],
  edges: [
    { points: "240,233 330,233" },
    { points: "550,233 670,233" },
    { points: "890,214 1080,214" },
    { points: "890,250 985,250 985,353 1080,353", tone: "sub" },
    { points: "440,266 440,410 1198,410 1198,386", tone: "sub", dashed: true },
  ],
  labels: [
    { x: 285, y: 214, step: 1, text: "화면 접속" },
    { x: 610, y: 214, step: 2, text: "API 요청 · JWT" },
    { x: 985, y: 214, step: 3, text: "조회·저장" },
    { x: 985, y: 302, step: 4, text: "이미지 업로드" },
    { x: 800, y: 410, step: 5, text: "이미지 URL로 조회" },
  ],
};
