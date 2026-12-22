import type { Architecture } from "../types.ts";

export const soridam: Architecture = {
  title: "소리담 · 소음 측정값이 지도에 쌓이는 흐름",
  width: 1450,
  height: 540,
  groups: [
    { x: 24, y: 100, width: 270, height: 240, icon: "browser", title: "브라우저 Web API" },
    { x: 450, y: 110, width: 660, height: 280, icon: "cloud", title: "Vercel · Next.js App Router  (빌드, 배포)" },
  ],
  nodes: [
    { x: 44, y: 140, width: 230, icon: "location", title: "Geolocation API", lines: ["현재 좌표"] },
    { x: 44, y: 240, width: 230, icon: "microphone", title: "Web Audio API", lines: ["마이크 소음 측정"] },
    { x: 44, y: 390, width: 250, icon: "map", title: "Kakao Map JS SDK", lines: ["지도 · 마커 렌더링"] },
    { x: 490, y: 200, width: 230, icon: "browser", title: "UI", lines: ["React · Zustand", "React Query"] },
    {
      x: 850,
      y: 200,
      width: 230,
      icon: "api",
      title: "API Routes",
      lines: ["auth · register · map", "location · search"],
    },
    { x: 1200, y: 150, width: 236, icon: "pin", title: "Kakao Local REST API", lines: ["좌표 → 주소", "장소 검색"] },
    { x: 1200, y: 300, width: 236, icon: "database", title: "MongoDB", lines: ["User · Measurement", "Place"] },
    { x: 490, y: 430, width: 190, icon: "code", title: "코드 변경", lines: ["commit"] },
    { x: 760, y: 430, width: 190, icon: "git", title: "GitHub", lines: ["저장소"] },
  ],
  edges: [
    { points: "274,173 340,173 340,215 490,215" },
    { points: "274,273 340,273 340,250 490,250" },
    { points: "294,423 360,423 360,274 490,274", tone: "sub" },
    { points: "720,242 850,242" },
    { points: "965,200 965,178 1200,178", tone: "sub" },
    { points: "1080,250 1140,250 1140,342 1200,342" },
    { points: "680,463 760,463", tone: "sub" },
    { points: "950,463 1020,463 1020,390", tone: "sub", dashed: true },
  ],
  labels: [
    { x: 415, y: 215, text: "좌표" },
    { x: 415, y: 250, text: "데시벨" },
    { x: 360, y: 360, text: "현재 위치 지도" },
    { x: 785, y: 223, text: "fetch · JWT 쿠키" },
    { x: 1100, y: 178, text: "주소·장소 조회" },
    { x: 1140, y: 300, text: "Mongoose" },
    { x: 720, y: 444, text: "push" },
    { x: 1172.2, y: 420, text: "Vercel Git Integration · push 감지" },
  ],
};
