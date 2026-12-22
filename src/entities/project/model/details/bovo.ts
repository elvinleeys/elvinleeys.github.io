import type { ProjectDetail } from "../types.ts";

export const bovo: ProjectDetail = {
  label: "Kakao X Goorm 부트캠프 · 8인 팀",
  tagline: "템플릿 독서 기록, 퀘스트, 실시간 독서 토론방으로 독서 습관을 만드는 서비스",
  period: "2025.02 – 2025.06",
  facts: ["8인 팀 (FE 3 · BE 5)", "프론트엔드 팀장", "실시간 토론"],
  links: [
    {
      label: "시연 영상",
      href: "https://velog.io/@herjun802/Bovo-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EC%8B%9C%EC%97%B0-%EC%98%81%EC%83%81",
    },
    { label: "GitHub", href: "https://github.com/elvinleeys/bovo-client" },
  ],
  linkNote: "서버 비용 문제로 배포를 중단하고 시연 영상으로 대신합니다.",
  heroAlt: "로그인, 독서 토론방, 독서 기록 공유, 퀘스트, 마이페이지 등 Bovo 화면 8장을 기울여 펼친 이미지",
  overview: {
    lead: "독서 감상을 남기기 어렵고 흥미를 붙이기 힘든 문제를 풀기 위해, 템플릿에 맞춰 기록하고 퀘스트와 토론으로 독서 습관을 만들도록 돕는 플랫폼입니다.",
    flows: [
      { label: "기록", steps: ["① 도서 검색", "② 읽고 싶은 책 / 읽은 책 저장", "③ 템플릿 기록"] },
      { label: "토론", steps: ["① 도서 검색", "② 토론방 만들기 / 참여"] },
      { label: "보상", steps: ["① 출석 / 커뮤니티 / 책 등록 / 기록", "② 퀘스트 달성", "③ 독서 훈장"] },
    ],
    points: [
      { term: "누구를 위한", desc: "독서 습관을 들이고 싶지만, 혼자 읽고 끝나 기록과 대화가 이어지지 않는 사람" },
      {
        term: "왜 만들었나",
        desc: "약 70명 설문에서 과반이 한 달에 1권도 읽지 못했고, 기존 독서 기록 앱은 기록 방식이 불편하고 커뮤니티가 부족하다는 답이 많았습니다. 반면 90% 넘게 책 이야기를 나누고 싶다고 답했습니다.",
      },
      {
        term: "무엇이 다른가",
        desc: "장르별 질문 템플릿으로 기록 부담을 줄이고, 정해진 시간에 여는 실시간 독서 토론방과 경험치, 독서 훈장으로 '혼자만의 독서'를 '함께 성장하는 독서'로 바꿉니다.",
      },
    ],
    info: [
      { term: "기간", lines: ["2025.02 – 2025.06"] },
      { term: "인원", lines: ["8인 팀 ( 프론트엔드 3, 백엔드 5 )"] },
      { term: "역할", lines: ["프론트엔드 팀장", "기본 구조와 라우팅, 퀘스트, 마이페이지, 마이프로필, 독서토론방"] },
      { term: "화면", lines: ["React, Redux Toolkit, React Query, MUI, WebSocket, STOMP"] },
      { term: "서버", lines: ["Spring Boot, STOMP 브로커 ~~(백엔드 팀)~~"] },
      { term: "DB", lines: ["MySQL (Amazon RDS), Redis ~~(백엔드 팀)~~"] },
      { term: "배포", lines: ["S3, GitHub Actions", "AWS EC2 ~~(백엔드 팀, 현재 중단)~~"] },
    ],
  },
  screenShape: "phone",
  screens: [
    {
      image: "/images/bovo/forum.webp",
      alt: "모집 중인 독서 토론방 카드가 책 표지와 참여 인원으로 나열된 토론방 목록 화면",
      title: "독서 토론방",
      desc: "전체 독서 토론방 목록을 보고 참여할 방을 고르는 화면",
    },
    {
      image: "/images/bovo/share.webp",
      alt: "토론방 채팅 위에 내 템플릿 공유하기 모달이 열린 화면",
      title: "독서 기록 공유",
      desc: "토론방에서 + 버튼으로 내가 쓴 독서 기록을 골라 공유하는 화면",
    },
    {
      image: "/images/bovo/quest.webp",
      alt: "출석, 커뮤니티 참여, 책 등록, 독서 기록 퀘스트 진행도와 지난주 독서 훈장 목록 화면",
      title: "퀘스트 · 독서 훈장",
      desc: "퀘스트 진행도와 지난주 달성도에 따라 받은 독서 훈장을 보는 화면",
    },
    {
      image: "/images/bovo/mypage.webp",
      alt: "프로필 캐릭터, 레벨과 경험치, 독서 성과, 메뉴 목록이 있는 마이페이지 화면",
      title: "마이페이지",
      desc: "경험치와 독서 성과를 확인하고 프로필, 독서 캘린더 등으로 이동하는 화면",
    },
  ],
  demoCaption:
    "시연 영상 · 템플릿 기록(팀 작업) → 마이페이지 → 퀘스트·독서 훈장 → 마이프로필 수정 → 독서 토론방 → 토론방 만들기 흐름 (1분 29초)",
  role: {
    lead: "구조와 기술 방향은 **직접 정하고**, AI는 **구현 방법 제안과 코드 초안**에 활용했습니다.",
    summary:
      "8인 팀의 프론트엔드 팀장으로 기본 구조와 라우팅, 퀘스트, 마이페이지, 마이프로필, 독서토론방을 맡았습니다.",
    team: "8인 팀 ( 프론트엔드 팀장 )",
    ai: "생성형 AI",
    rows: [
      {
        feature: "기본 구조, 라우팅",
        point: "구조 설계",
        mine: "프로젝트 기본 구조와 라우팅을 직접 설계",
        ai: "디렉토리 이름과 라우팅 경로 이름 제안",
      },
      {
        feature: "실시간 독서 토론방",
        point: "통신 방식 결정",
        mine: "3명 이상이 함께 대화하려면 polling은 네트워크 부담이 크다고 판단, SockJS를 검토했으나 백엔드와 협의해 WebSocket API로 결정, 백엔드가 제안한 STOMP를 함께 적용, 구현 후 오류를 직접 확인",
        ai: "정해진 기술로 구현하는 방법 제안, 재연결과 연결 확인(reconnectDelay, heartbeat)이 포함된 코드 초안 작성",
      },
      {
        feature: "퀘스트",
        point: "화면 개발",
        mine: "퀘스트 달성도와 배지 화면을 직접 구현, AI가 제안한 달성 확인 버튼 전환 로직을 적용한 뒤 다시 조정",
        ai: "달성 확인 버튼 전환 로직 제안",
      },
      {
        feature: "마이프로필 수정",
        point: "문제 발견, 입력 최적화",
        mine: "개발자 도구의 리렌더링 하이라이트로 입력할 때마다 폼 전체가 다시 그려지는 것을 확인, React-Hook-Form 도입과 유효성 검사 시점(onBlur)을 직접 결정",
        ai: "정한 방식대로 코드 작성",
      },
      {
        feature: "토큰 처리",
        point: "자동화 판단",
        mine: "요청마다 토큰 첨부와 재발급을 직접 넣으면 생산성이 떨어진다고 판단해 Axios interceptor 적용을 제안",
        ai: "interceptor 코드 작성",
      },
    ],
    principle: "AI가 만든 코드는 직접 실행해 오류를 확인하고, 개발자 도구로 동작을 확인한 뒤 적용했습니다.",
  },
  stackNote:
    "팀에서 프로젝트 경험이 있는 사람이 백엔드 1명, 프론트엔드 1명(본인)뿐이어서, 원활한 협업을 위해 익숙한 기본 기술을 우선했습니다.",
  stack: [
    { area: "화면", name: "React", reason: "화면을 컴포넌트로 나눠 재사용하고, 상태가 바뀐 부분만 다시 그리기 위해" },
    {
      area: "상태 관리",
      name: "Redux Toolkit",
      reason: "Redux 공식 권장 방식으로 코드를 간결하게 하고, 선택한 책과 채팅 메시지를 여러 화면에서 공유",
    },
    {
      area: "서버 데이터",
      name: "React Query",
      reason: "서버 데이터를 화면 상태와 분리해 관리하고, 퀘스트 보상을 받으면 보상 목록 캐시를 갱신해 바로 반영",
    },
    {
      area: "UI 컴포넌트",
      name: "MUI",
      reason: "디자이너 없이 프론트엔드가 디자인을 맡아, 완성된 UI 컴포넌트로 화면의 완성도와 일관성을 확보",
    },
    {
      area: "실시간 통신",
      name: "WebSocket, STOMP",
      reason: "SockJS 연결이 되지 않아 기본 WebSocket을 쓰고, Spring이 지원하는 STOMP로 메시지 형식을 맞추기 위해",
    },
  ],
  metrics: [
    { label: "토론방 연결", before: "검증 결과", after: "자동 재연결" },
    { label: "MUI import 가설", before: "624.86KB", after: "624.87KB · 효과 없음", replaced: true },
    { label: "번들 실제 원인", before: "검증 결과", after: "AdapterDayjs 181KB" },
  ],
  retrospective: {
    good: "[작성]",
    bad: "[작성]",
    next: "도메인 · SSL 적용 후 wss로 전환, 토큰 저장 위치를 Redux · sessionStorage 중 하나로 일원화, AdapterDayjs lazy loading과 vendor chunk 분리",
  },
};
