import type { ProjectDetail } from "../types.ts";

export const oneul: ProjectDetail = {
  label: "4인 팀 프로젝트",
  tagline: "질문에 답하며 하루를 기록하고, 다른 사용자와 공감을 나누는 다이어리 커뮤니티",
  period: "2024.05 – 2026.08",
  facts: ["4인 팀", "프론트엔드 · 백엔드", "다이어리 커뮤니티"],
  links: [
    { label: "시연 영상", href: "#demo" },
    { label: "배포 사이트", href: "https://project-oneul.vercel.app/" },
    { label: "GitHub", href: "https://github.com/full-stack-team-02/project-oneul" },
  ],
  heroAlt: "오늘 앱의 홈 화면과 우리의 오늘 화면을 보여주는 휴대폰 두 대",
  overview: {
    lead: "질문에 답하며 하루를 기록하고, 다른 사람의 기록에 반응과 댓글을 남기며 공감을 나누는 다이어리 커뮤니티입니다.",
    flows: [{ steps: ["① 메인 ( 베스트 글 )", "② 게시글 작성", "③ 반응 / 댓글", "④ 다른 글 검색"] }],
    flowNote: "↻ 하트를 많이 받은 글은 메인 베스트에 올라가요",
    points: [
      { term: "누구를 위한", desc: "바쁘고 고단한 하루를 보내며, 하루를 마무리할 때 마음을 돌볼 시간이 필요한 사람" },
      {
        term: "왜 만들었나",
        desc: "여유 없이 지나가는 하루 속에서 들었던 생각과 마음을 돌아보고, 기쁜 일과 힘든 일을 다른 사람과 나누며 서로에게 위안이 되는 공간을 만들고 싶었습니다.",
      },
      {
        term: "무엇이 다른가",
        desc: "한 문장 질문에 답하며 스스로에게 위로의 말을 일기처럼 날짜별로 남기고, 나누고 싶은 하루는 게시글로 올려 반응과 댓글로 공감과 위로를 주고받습니다.",
      },
    ],
    info: [
      { term: "기간", lines: ["2024.05 – 2026.08"] },
      { term: "인원", lines: ["4인 팀 ( 페이지별 분담 )"] },
      { term: "역할", lines: ["프론트엔드 + 백엔드", "게시글, 댓글, Reaction, 검색 결과 화면"] },
      { term: "화면", lines: ["React, Redux Toolkit, RTK Query, Styled-components, Framer Motion"] },
      { term: "서버", lines: ["Express"] },
      { term: "DB", lines: ["MongoDB, Cloudinary(이미지)"] },
      { term: "배포", lines: ["Vercel(화면) / Render(API 서버)"] },
    ],
  },
  screenShape: "phone",
  screens: [
    {
      image: "/images/oneul/oneul-main.webp",
      alt: "메인 화면의 오늘 일지 카드와 우리의 오늘 베스트 게시글 영역",
      title: "베스트",
      desc: "메인 화면에서 좋아요 수로 고른 베스트 게시글을 보여주는 화면",
    },
    {
      image: "/images/oneul/oneul-post.webp",
      alt: "우리의 오늘 탭에 다이어리 게시글이 나열된 화면",
      title: "다이어리 게시글",
      desc: "게시글을 작성하고 수정, 삭제하는 화면",
    },
    {
      image: "/images/oneul/oneul-comment.webp",
      alt: "게시글 아래에서 올라온 댓글 창에 댓글 3개가 보이는 화면",
      title: "댓글",
      desc: "BottomSheet에서 댓글을 확인하고 남기는 화면",
    },
    {
      image: "/images/oneul/oneul-search.webp",
      alt: "카페로 검색해 결과 게시글에서 검색어가 강조된 화면",
      title: "검색 결과",
      desc: "키워드로 찾은 게시글을 보여주고, 검색어를 강조하는 화면",
    },
  ],
  demoCaption: "시연 영상 · 질문 일기(팀 작업) → 베스트 게시글 → 작성 → 반응 → 댓글 → 수정/삭제 → 검색 흐름 (1분 29초)",
  role: {
    lead: "구조와 방향은 **직접 정하고**, AI는 **설계 조언과 코드 초안**에 활용했습니다.",
    summary: "4인 팀에서 페이지별로 나눠 맡았고, 게시글, 댓글, Reaction, 검색 결과 화면을 담당했습니다.",
    team: "4인 팀, 페이지별 분담",
    ai: "생성형 AI",
    rows: [
      {
        feature: "게시글, 댓글",
        point: "API 설계",
        mine: "필요한 API 목록을 정하고, AI 초안을 받아 데이터 구성과 API를 다시 구성, 게시글 컴포넌트와 styled-components 스타일은 직접 작성",
        ai: "데이터 구성과 API 코드 초안 작성",
      },
      {
        feature: "Reaction 재설계",
        point: "문제 발견, 구조 결정",
        mine: "유저 이메일 배열을 화면에서 하나씩 찾아 반응 여부를 판단하는 방식이 화면에 부담이 된다고 판단, Collection 분리를 검토, endpoint를 하나로 통합하는 방향과 낙관적 업데이트, 롤백, React.memo 적용을 제안, 받은 코드를 직접 실행하며 오류 확인",
        ai: "Collection 분리 조언, 통합 API와 화면 코드 초안 작성",
      },
      {
        feature: "서버 데이터 캐시",
        point: "문제 발견, 갱신 범위 설계",
        mine: "게시글과 댓글이 매번 다시 요청되는 것을 네트워크 탭으로 확인해 캐시 도입을 결정, 변경 후 필요한 데이터만 갱신하도록 invalidateTags 적용을 지시, FSD 구조에 맞게 기능 정리를 제안",
        ai: "RTK를 쓰고 있으니 RTK Query가 적합하다고 제안, 캐시와 invalidateTags 코드 작성, FSD 정리 코드 작성",
      },
      {
        feature: "컴포넌트 구조",
        point: "구조 설계",
        mine: "PostCard를 Header, Content, Action으로 나누는 구조와 공용 컴포넌트(Button, Avatar, Modal, BottomSheet) 분리 기준을 직접 설계",
        ai: "설계한 구조대로 코드 작성",
      },
      {
        feature: "검색 결과 화면",
        point: "재사용 방향 설정",
        mine: "검색 결과의 키워드 하이라이트와 게시글 컴포넌트를 메인과 함께 쓸 수 있도록 방향을 정함",
        ai: "정한 방향대로 코드 작성",
      },
    ],
    principle: "AI가 만든 코드는 직접 실행해 오류를 확인하고, 네트워크 탭으로 요청 변화를 확인한 뒤 적용했습니다.",
  },
  stackNote: "팀원 모두 첫 프로젝트여서, 교육과정에서 배운 기술을 실제 서비스에 적용해 보는 것을 우선했습니다.",
  stack: [
    { area: "화면", name: "React", reason: "화면을 컴포넌트로 나눠 재사용하고, 상태가 바뀐 부분만 다시 그리기 위해" },
    {
      area: "스타일",
      name: "Styled-components",
      reason: "CSS 문법 그대로 스타일을 컴포넌트에 묶어 클래스 이름 충돌을 막기 위해",
    },
    {
      area: "상태 관리",
      name: "Redux Toolkit",
      reason:
        "배운 Redux 구조를 유지하면서 리듀서 코드를 줄이고, 로그인 정보와 5단계 회원가입 입력값을 화면 사이에서 유지",
    },
    {
      area: "서버 데이터",
      name: "RTK Query",
      reason:
        "Redux Toolkit에 포함돼 따로 설치하지 않고 사용, 게시글과 댓글은 태그로 캐시를 갱신하고 반응은 낙관적 업데이트로 바로 반영",
    },
    {
      area: "애니메이션",
      name: "Framer Motion",
      reason: "댓글 바텀시트의 드래그 범위를 제한하고, 닫힐 때도 사라지는 애니메이션이 끝까지 보이도록 하기 위해",
    },
  ],
  metrics: [
    { label: "Reaction endpoint", before: "10개", after: "1개", replaced: true },
    { label: "반응 API 응답 크기", before: "개선 전 대비", after: "약 85% 감소" },
    { label: "댓글 수정 시 댓글 조회", before: "9회", after: "2회", replaced: true },
    { label: "SearchPage 코드", before: "822줄", after: "109줄", replaced: true },
  ],
  retrospective: {
    good: "[작성]",
    bad: "[작성]",
    next: "mutation 뒤 refetch를 낙관적 업데이트 중심으로 줄이기, 수정 페이지 분리 후 SearchBar 리렌더링으로 늘어난 요청 개선",
  },
};
