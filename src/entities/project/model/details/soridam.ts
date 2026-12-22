import type { ProjectDetail } from "../types.ts";

export const soridam: ProjectDetail = {
  label: "kakao X goorm Deepdive 해커톤 최우수상 · 2024.12",
  award: true,
  tagline: "소음 측정 데이터로 조용한 공간을 찾는 지도 서비스",
  period: "2024.12 – 2026.06",
  facts: ["개인", "지도 · 측정"],
  links: [
    { label: "시연 영상", href: "#demo" },
    { label: "배포 사이트", href: "https://sorisoop-fe.vercel.app" },
    { label: "GitHub", href: "https://github.com/elvinleeys/sorisoop_fe" },
    {
      label: "Storybook",
      href: "https://68b18c520a82ac63f9524bc5-rueqmotjmh.chromatic.com/?path=/docs/configure-your-project--docs",
    },
  ],
  heroAlt: "소음 측정 화면과 장소 상세 화면을 보여주는 휴대폰 두 대와 지도 위 소음 마커",
  overview: {
    lead: "주변 소음을 직접 측정해 기록하고, 그 기록을 지도 위에서 모아 보면서 조용한 장소를 찾을 수 있는 웹 서비스입니다.",
    flows: [{ steps: ["① 소음 측정", "② 기록 저장", "③ 지도에서 비교", "④ 장소 저장"] }],
    points: [
      {
        term: "누구를 위한",
        desc: "공부나 화상회의처럼 조용한 공간이 필요한 사람 ( 예시 : 카페/음식점을 고르는 사람 )",
      },
      {
        term: "왜 만들었나",
        desc: "카페·식당 정보에는 맛과 분위기는 있어도 소음 정보가 없어, 얼마나 조용한지는 직접 가 봐야 알 수 있었습니다. 2024년 12월 설문(44명)에서 85%가 공공장소 소음으로 불편을 겪었고, 70%가 소음 정보가 있으면 유용하다고 답했습니다.",
      },
      {
        term: "무엇이 다른가",
        desc: "주관적인 리뷰 대신 사용자가 직접 측정한 데시벨(dB) 데이터로 조용한 공간을 찾습니다. 측정이 쌓일수록 지도가 갱신되고, 시간대별 소음 변화도 비교할 수 있습니다.",
      },
    ],
    info: [
      { term: "기간", lines: ["2024.12 – 2026.06"] },
      { term: "인원", lines: ["5인 팀 → 개인 프로젝트로 전환"] },
      { term: "역할", lines: ["프론트엔드 전담 → 전환 후 재설계"] },
      { term: "화면", lines: ["Next.js 15, TypeScript, Zustand, React Query, Storybook, Kakao Maps SDK"] },
      { term: "서버", lines: ["Next.js API Route (Kakao Local API 연동)"] },
      { term: "DB", lines: ["MongoDB"] },
      { term: "배포", lines: ["Vercel"] },
      { term: "수상", lines: ["kakao X goorm Deepdive 해커톤 최우수상"] },
    ],
  },
  screenShape: "phone",
  screens: [
    {
      image: "/images/soridam/soridam-measure.webp",
      alt: "측정 중인 소음 34dB과 평균 24, 최대 40, 조용함 상태가 표시된 측정 화면",
      title: "소음 측정",
      desc: "마이크로 주변 소음을 실시간 측정하고 차트로 보여주는 화면",
    },
    {
      image: "/images/soridam/soridam-map.webp",
      alt: "카카오 지도 위에 측정 장소 마커가 표시된 소음 지도 화면",
      title: "소음 지도",
      desc: "측정 기록을 지도 위 마커로 모아 장소별 소음을 비교하는 화면",
    },
    {
      image: "/images/soridam/soridam-detail.webp",
      alt: "왕곡동 611 장소의 시간대별 소음 그래프와 한줄평이 보이는 장소 상세 화면",
      title: "장소 상세",
      desc: "한 장소의 평균 소음과 시간대별 통계를 보는 화면",
    },
    {
      image: "/images/soridam/soridam-save.webp",
      alt: "저장한 측정 기록의 위치, 평균 35, 최대 70, 한줄평이 보이는 저장 화면",
      title: "저장",
      desc: "소음을 측정한 장소 기록을 저장하고 다시 찾아보는 화면",
    },
  ],
  demoCaption: "시연 영상 · 측정 → 장소 기록 → 소음 지도 → 필터 → 검색 → 내 기록 흐름 (1분 29초)",
  role: {
    lead: "문제와 해결 방향은 **직접 정하고**, AI는 **후보 제시와 코드 초안**에 활용했습니다.",
    summary: "해커톤 5인 팀에서 프론트엔드를 전담했고, 이후 개인 프로젝트로 전체를 다시 설계했습니다.",
    team: "5인 팀 → 개인 전환",
    ai: "생성형 AI",
    phases: [
      {
        label: "PHASE 1 · 5인 팀",
        title: "프론트엔드 전담",
        desc: "기획·디자인 각 1명, 백엔드 2명과 함께한 5인 팀에서 프론트엔드를 혼자 맡아 전체 화면을 구현했습니다.",
      },
      {
        label: "PHASE 2 · 개인 전환",
        title: "전체 재설계",
        desc: "첫 협업에서 화면에 필요한 데이터와 로직을 직접 검증해 고도화 기준을 세우고, 수상작을 완성하려 혼자 재설계했습니다. Bovo의 성질별 폴더 구조에서 기능을 찾기 어려웠던 경험으로 화면 전체를 FSD 기능별 구조로 바꿨습니다.",
      },
    ],
    rows: [
      {
        feature: "실시간 측정 화면",
        point: "측정 설계",
        mine: "측정에 필요한 상태(현재, 평균, 최대 dB, 경과 시간, 측정 시각 고정)를 정하고, 마이크 입력을 스피커로 내보내지 않고 분석만 하는 Web Audio API 구조를 선택, MDN 문서로 로직 검증",
        ai: "데시벨 환산에 쓸 API 후보 제시, 측정 코드 초안 작성",
      },
      {
        feature: "소음 지도",
        point: "예외 상황 정의",
        mine: "직접 써 보며 미세 이동 시 재로드, 마커 표시 반경, 제자리 버튼(디자인에 없던 기능), 필터 기본값, 위치 실패 시 기본 위치를 정하고 SDK 1회 로드, 마커 이미지 캐시, 화면 영역 기준 요청을 선택",
        ai: "예외별 처리 방법 후보 제안, 코드 초안 작성",
      },
      {
        feature: "장소 통계 구조",
        point: "원인 진단, 구조 변경",
        mine: "스켈레톤이 오래 남는 문제를 발견하고, AI가 낸 원인 후보를 검증해 스키마 문제로 좁힌 뒤 통계 필드를 저장 시점에 갱신하는 반정규화를 제안, 콘솔과 네트워크 탭으로 오류 확인",
        ai: "원인 후보 목록 제시, 코드 초안 작성",
      },
      {
        feature: "성능 개선",
        point: "LCP 단축",
        mine: "Lighthouse로 LCP 지연을 찾고, 통계 구조 개선 뒤 빌드 후 10회 측정한 LCP 평균으로 18~20초에서 2.4~3.3초로 줄어든 것을 확인, 측정이 맞는지 네트워크 Timing으로 데이터 응답 지연도 점검",
        ai: "측정을 교차 확인할 방법으로 네트워크 Timing 점검 추천",
      },
      {
        feature: "컴포넌트 문서화",
        point: "Storybook",
        mine: "UI 컴포넌트를 직접 구성하고 문서화해 배포",
        ai: "오류가 났을 때 해결 방법 제시",
      },
    ],
    principle: "AI가 만든 코드는 MDN 문서와 개발자 도구(콘솔, 네트워크, Lighthouse)로 직접 확인한 뒤 적용했습니다.",
  },
  stack: [
    { area: "화면 + 서버", name: "Next.js 15", reason: "화면과 API를 한 프로젝트에서 만들고 Vercel로 함께 배포" },
    {
      area: "공통",
      name: "TypeScript",
      reason: "API 응답 타입을 DTO로 한곳에 모아 쓰고, 카카오 지도 SDK와 좌표 범위도 타입으로 다루기 위해",
    },
    {
      area: "상태 관리",
      name: "Zustand",
      reason: "측정 진행 상태와 필터의 임시 값, 적용 값을 Provider 없이 여러 화면에서 공유",
    },
    {
      area: "서버 데이터",
      name: "React Query",
      reason: "지도 영역과 필터별로 마커를 캐시하고 이전 요청은 취소, 장소 상세는 5분간 다시 요청하지 않음",
    },
    {
      area: "문서화",
      name: "Storybook",
      reason: "공용 UI 컴포넌트를 문서화해 다른 팀원도 바로 쓰고, 디자인 변경에 대비하기 위해",
    },
    { area: "지도", name: "Kakao Maps SDK, Local API", reason: "해커톤(kakao x goorm) 지정 조건" },
  ],
  metrics: [
    { label: "지도 초기 로딩 LCP", before: "18~20초", after: "2.4~3.3초", replaced: true },
    { label: "마커 API 응답", before: "최대 2.9초", after: "20~30ms", replaced: true },
    { label: "지도 TBT", before: "2~3초", after: "330~700ms", replaced: true },
    { label: "장소 상세 서버 처리", before: "O(N)", after: "약 30% 감소 · O(1)", replaced: true },
  ],
  retrospective: { good: "[작성]", bad: "[작성]", next: "[작성]" },
};
