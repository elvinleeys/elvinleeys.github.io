// 프로젝트 내용은 전부 여기서 관리한다. 배열 순서 = 번호(01~05) = 이전/다음 순서.
// image가 없는 곳은 placeholder 문구가 회색 박스로 표시된다. 캡처를 public/images/에 넣고 image에 경로를 적으면 교체된다.

// fit: 칸 비율과 이미지 비율이 다를 때 보여 줄 부분 (기본 "object-top" = 위쪽 기준으로 자름)
//   "object-contain" 자르지 않고 전체 표시 / "object-left-top" 왼쪽 위 기준 / "object-center" 가운데 기준
// image를 배열로 쓰면 세로 캡처(모바일 화면) 여러 장을 한 칸에 나란히 표시 (1~2장 권장)
// stack: 배열 이미지를 위아래로 쌓음 — 가로로 긴 데스크톱 캡처 2장을 한 칸에 넣을 때
export type Shot = { image?: string | string[]; stack?: boolean; alt?: string; placeholder: string; fit?: "object-contain" | "object-left-top" | "object-center" };

// detail: 카드를 눌렀을 때 모달에 나오는 문제/해결 과정 (portfolio.pdf 사례 기준). 없으면 이미지만 확대
export type Feature = { title: string; desc: string; detail?: { problem: string[]; solution: string[]; result?: string } } & Shot;

export type Project = {
  slug: string;
  name: string;
  badge: string;
  tagline: string; // 상세 상단 한 줄
  card: { summary: string; meta: string; highlight: string; tags: string[] };
  period: string;
  role: string;
  team: string;
  stack: string;
  links: { label: string; href: string }[]; // 첫 번째가 검은 버튼
  note?: string;
  hero: Shot;
  background: string;
  overview:
    | { kind: "figure"; image: string; alt: string; caption: string }
    | { kind: "steps"; steps: string[]; caption: string };
  features: Feature[];
  issues: { title: string; problem: string; cause: string; action: string; result: string }[];
  advanceIntro: string;
  metrics: { label: string; before: string; after: string; desc: string }[];
  extra: { title: string; items: string[] };
};

export const projects: Project[] = [
  {
    slug: "soridam",
    name: "소리담",
    badge: "kakao X Goorm Deepdive 해커톤 최우수상",
    tagline: "소음 측정 데이터 기반 조용한 공간 탐색 서비스",
    card: {
      summary: "소음 측정 데이터로 조용한 공간을 찾는 서비스",
      meta: "2024.12 – 2026.06 · 프론트엔드 전담",
      highlight: "지도 LCP 18~20초 → 2.4~3.3초",
      tags: ["Next.js", "TypeScript", "Zustand", "Storybook"],
    },
    period: "2024.12 – 2026.06",
    role: "프론트엔드 전담 → 개인 전환 후 재설계",
    team: "5인 팀 → 개인",
    stack: "Next.js 15 · TypeScript · Zustand · React Query · Storybook",
    links: [
      { label: "배포 사이트", href: "https://sorisoop-fe.vercel.app/" },
      { label: "GitHub", href: "https://github.com/elvinleeys/sorisoop_fe" },
      { label: "Storybook", href: "https://68b18c520a82ac63f9524bc5-rueqmotjmh.chromatic.com/?path=/docs/configure-your-project--docs" },
      { label: "해커톤 소개", href: "https://deepdive.goorm.io/hackathon_project_2" },
    ],
    note: "테스트 계정 test@gmail.com / !1q2w3e4r",
    hero: { image: "/images/soridam-hero.webp", alt: "소리담 서비스 화면", placeholder: "", fit: "object-contain" },
    background: "장소의 '조용함'은 직접 가 봐야만 알 수 있다는 문제를 44명 설문(85%가 소음 불편 경험)으로 확인하고, 실시간 소음 지도·사용자 측정 공유·시간대별 데이터로 풀었습니다. 해커톤 최우수상 프로젝트를 개인 프로젝트로 전환해 지도 성능, 디자인 시스템, Storybook 문서화까지 다시 설계했습니다.",
    overview: {
      kind: "figure",
      image: "/images/soridam-architecture.webp",
      alt: "소리담 시스템 구조도",
      caption: "Next.js(화면·API) ↔ MongoDB · 위치·마이크·지도 API 연동 · GitHub → Vercel 자동 배포",
    },
    features: [
      {
        title: "실시간 소음 측정",
        detail: {"problem": ["짧은 주기로 들어오는 마이크 값이 상태를 과도하게 갱신해 여러 컴포넌트가 함께 다시 그려짐 (최대 17.4ms)", "setInterval로 데이터량을 줄이자 소음 변화가 차트에 늦게 반영됨", "마이크 연결·AudioContext 초기화로 측정 시작까지 평균 약 2.8초"], "solution": ["Zustand 상태와 컴포넌트를 역할별로 나눠 값이 바뀐 부분만 다시 그리도록 함", "차트·준비 화면 전환을 opacity로 바꿔 AnimatePresence 비용 절감", "requestAnimationFrame 구조로 차트가 소리 변화에 더 빨리 반응하도록 실험", "AudioContext 선생성(3.6초 → 24ms)은 메모리 누수 위험으로 미채택, ‘준비 중’ 안내로 보완", "도넛 내부 dB·타이머 표기를 위해 Canvas(ChartJS) 대신 SVG 기반 React-Circular-Chart 선택"], "result": "관련 컴포넌트만 다시 그려지고, AnimatePresence 비용 4.5ms → 1.3~2.3ms"},
        desc: "마이크 입력을 도넛 차트에 dB·타이머와 함께 표시",
        image: ["/images/soridam-feature-1-1.webp", "/images/soridam-feature-1-2.webp"],
        placeholder: "[실시간 소음 측정 화면]",
      },
      { title: "소음 지도",
        detail: {"problem": ["지도를 움직일 때마다 마커를 다시 만들고, Kakao SDK가 중복 로드될 가능성", "마커 요청마다 MongoDB에서 평균 소음을 계산해 응답 최대 2.9초", "Lighthouse 기준 LCP 18~20초, TBT 2~3초"], "solution": ["SDK 1회 로드·마커 이미지 캐시·debounce와 화면 영역(bounds) 기준 요청", "FSD 구조로 역할 분리 (createMapController, MarkerManager)", "기록 저장 시 avgDecibel을 미리 갱신해 마커 요청은 계산 없이 반환"], "result": "LCP 18~20초 → 2.4~3.3초, Marker API 최대 2.9초 → 20~30ms, TBT 2~3초 → 330~700ms"}, desc: "장소별 평균 소음을 지도 마커로 확인", image: ["/images/soridam-feature-2.webp"], placeholder: "[소음 지도 화면]" },
      { title: "시간대별 통계",
        detail: {"problem": ["장소 상세를 조회할 때마다 측정 데이터 전체를 훑어 시간대별 평균을 계산", "데이터가 늘수록 조회 비용도 함께 커지는 O(N) 구조"], "solution": ["장소(Place)에 누적 합계(totalDecibel)와 시간대별 통계(timeSlotStats) 필드 추가", "소음 데이터 등록·삭제 시 MongoDB $inc로 통계를 바로 갱신, 조회는 장소 한 건만 읽음", "막대 안 측정 수 표기를 위해 SVG 기반 Recharts 선택"], "result": "10만 건 환경에서 서버 처리 시간 약 30% 감소, 데이터가 늘어도 O(1) 조회"}, desc: "장소 상세에서 시간대별 소음을 막대 차트로 확인", image: ["/images/soridam-feature-3.webp"], placeholder: "[시간대별 통계 화면]" },
    ],
    issues: [
      {
        title: "실시간 소음 측정 중 과도한 리렌더링",
        problem: "측정값이 바뀔 때마다 여러 컴포넌트가 다시 그려짐 (최대 17.4ms)",
        cause: "짧은 주기로 들어오는 마이크 값이 상태를 과도하게 갱신",
        action: "Zustand 상태·컴포넌트를 역할별로 분리, 차트 전환은 opacity로 처리",
        result: "관련 컴포넌트만 렌더링, AnimatePresence 4.5ms → 1.3~2.3ms",
      },
      {
        title: "데이터가 늘수록 느려지는 장소 상세 조회",
        problem: "상세 조회마다 측정 데이터 전체를 훑어 시간대별 평균 계산",
        cause: "조회 비용이 데이터 수에 비례하는 O(N) 구조",
        action: "누적 합계·시간대별 통계 필드를 두고 $inc로 즉시 갱신",
        result: "10만 건 기준 서버 처리 시간 약 30%↓, O(1) 조회",
      },
    ],
    advanceIntro: "지도 코드를 FSD 구조로 나누고, 평균 소음을 미리 계산해 두는 방식으로 바꿨습니다.",
    metrics: [
      { label: "지도 LCP", before: "18~20초", after: "2.4~3.3초", desc: "SDK 1회 로드·마커 캐시·화면 영역 기준 요청" },
      { label: "Marker API 응답", before: "최대 2.9초", after: "20~30ms", desc: "저장 시 평균 소음을 미리 갱신해 계산 제거" },
      { label: "TBT", before: "2~3초", after: "330~700ms", desc: "지도 이동 시 debounce로 반복 요청 감소" },
    ],
    extra: {
      title: "기술 선택",
      items: [
        "Modal·SideBar는 Parallel Routes 대신 React Portal — 별도 라우팅이 필요 없는 화면이라 구조적으로 적합",
        "차트는 Canvas 대신 SVG 기반 라이브러리 — 도넛 내부 dB·타이머 표기를 위해",
        "AudioContext 미리 생성(3.6초 → 24ms)은 마이크 상시 점유 위험으로 미채택, ‘준비 중’ 안내로 보완",
      ],
    },
  },
  {
    slug: "agentblueprint",
    name: "AgentBlueprint",
    badge: "AI NATIVE CAREER CAMP · 1차 프로젝트",
    tagline: "AI 에이전트가 코드를 쓰기 전에, 구조부터 설계합니다",
    card: {
      summary: "AI 에이전트가 코드 전에 구조부터 설계하게 돕는 도구",
      meta: "2026.10 – 고도화 진행 중 · 개인",
      highlight: "초안 생성 첫 반응 14초+ → 0.6초",
      tags: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
    },
    period: "2026.10.21 – 2026.10.26 (이후 리팩토링·고도화 진행 중)",
    role: "프론트엔드 개발 · 기획부터 배포까지",
    team: "개인",
    stack: "Next.js · TypeScript · Supabase(RLS) · OpenAI · Vercel",
    links: [
      { label: "배포 사이트", href: "https://agent-blueprint-cpvq.vercel.app/" },
      { label: "GitHub", href: "https://github.com/elvinleeys/agent_blueprint" },
    ],
    hero: { image: "/images/agentblueprint-hero.webp", alt: "AgentBlueprint 서비스 화면", placeholder: "" },
    background: "AI 코딩 에이전트가 컴포넌트 책임·상태 위치·파일 위치를 추측해, 결과를 고치는 데 시간이 더 드는 문제에서 출발했습니다.",
    overview: {
      kind: "steps",
      steps: ["입력", "AI 초안", "보기·편집", "구조 검사", "지시서"],
      caption: "Next.js · TypeScript · Supabase(RLS) · OpenAI · Vercel",
    },
    features: [
      {
        title: "스펙 → AI 초안",
        detail: {"problem": ["AI 초안에서 client 컴포넌트 아래 server 컴포넌트가 오는 오류 (스키마 통과 응답 4개 중 3개)", "초안 생성이 끝날 때까지 14초 이상 아무 반응이 없음", "저렴한 모델(Luna)은 grid에 flex 전용 값·형제 순서 중복·폴더 형식 오류가 잦음"], "solution": ["프롬프트 규칙 추가 후, 검사 규칙으로 한 번 더 차단", "진행 단계를 스트리밍해 생성 중에도 첫 알림을 보냄", "같은 화면을 입력 방식별로 실행해 비교, 재시도 1회당 약 27초까지 고려해 Terra 선택", "AI 응답은 스키마 검증 → 자동 보정 → 1회 재시도 → 실패 항목 표시"], "result": "client 아래 server 오류 3/4 → 0, 첫 반응 14초+ → 0.6초, Terra 기대 항목 14/14 (1회 $0.012~0.019)"},
        desc: "스펙 7개 항목이나 화면 이미지로 컴포넌트 구조 초안 생성",
        image: "/images/agentblueprint-feature-1.webp",
        fit: "object-left-top",
        placeholder: "[스펙 → AI 초안 화면]",
      },
      {
        title: "미리보기·트리 편집",
        detail: {"problem": ["설계도 노드 이동·수정을 간단히 처리하고, 트리 화면 라이브러리와 바로 맞물려야 함", "편집할 때마다 AI를 다시 부르지 않고 화면 모양을 확인해야 함"], "solution": ["설계도를 평면 배열 + 부모 id로 저장해 이동·수정이 한 칸 변경으로 끝나고 트리 라이브러리와 바로 맞물림 (트리가 필요할 때마다 변환)", "배치 책임은 부모에 두고, 미리보기는 배치 값으로 직접 그림 (픽셀 단위 정확도는 포기)"], "result": "AI를 다시 부르지 않고 편집 결과를 바로 미리보기로 확인"},
        desc: "배치 미리보기와 트리, 편집 패널로 구조 수정",
        image: ["/images/agentblueprint-feature-2-1.webp", "/images/agentblueprint-feature-2-2.webp"],
        stack: true,
        placeholder: "[미리보기·트리 편집 화면]",
      },
      {
        title: "구조 검사·지시서",
        detail: {"problem": ["디자인 시스템 컴포넌트 54개를 ‘읽지 못함’으로 처리", "AI가 규칙을 판정하면 같은 설계도도 결과가 달라질 수 있음"], "solution": ["HTML 상속과 라이브러리 상속을 구분하고 상대 경로 타입을 추적", "규칙 판정은 코드(규칙 20개)로, AI는 초안만 담당 — 같은 설계도면 항상 같은 결과", "지시서는 템플릿으로만 생성 — 비용 0원, 같은 입력이면 같은 문서"], "result": "디자인 시스템 ‘읽지 못함’ 54개 → 0개"},
        desc: "규칙 20개로 오류·경고를 표시하고 작업 지시서 내보내기",
        image: "/images/agentblueprint-feature-3.webp",
        fit: "object-left-top",
        placeholder: "[구조 검사·지시서 화면]",
      },
    ],
    issues: [
      {
        title: "에이전트가 문서와 다른 구조를 말없이 판단",
        problem: "문서와 실제 폴더 경로가 다르자 에이전트가 한쪽을 ‘오기’로 판단",
        cause: "두 문서가 같은 트리를 서로 다르게 설명",
        action: "data-model.md 하나를 정본으로, 다르면 멈추고 질문하도록 규칙화",
        result: "기준 문서 하나로 판단 기준 통일, 다른 문서는 참조만",
      },
      {
        title: "AI 모델 선정 — 비용과 형식 안정성",
        problem: "저렴한 모델(Luna)이 응답 형식 오류를 자주 냄",
        cause: "grid에 flex 전용 값, 형제 순서 중복, 폴더 형식 오류",
        action: "같은 화면을 입력 방식별로 실행해 비교, 재시도 비용(약 27초) 포함 판단",
        result: "Terra 선택 — 기대 항목 14/14, 1회 $0.012~0.019",
      },
    ],
    advanceIntro: "응답 형식, 디자인 시스템 분석, 생성 대기 시간을 수치로 개선했습니다.",
    metrics: [
      { label: "client 아래 server 오류", before: "3/4", after: "0", desc: "프롬프트 규칙 추가 후 검사 규칙으로 차단" },
      { label: "디자인 시스템 ‘읽지 못함’", before: "54개", after: "0개", desc: "HTML·라이브러리 상속 구분, 상대 경로 타입 추적" },
      { label: "초안 생성 첫 반응", before: "14초+", after: "0.6초", desc: "진행 단계 스트리밍으로 첫 알림" },
    ],
    extra: {
      title: "AI 에이전트 통제",
      items: [
        "CLAUDE.md 규칙과 스킬로 반복 작업 고정 (스펙 → 계획 → 승인 → 구현)",
        "훅으로 금지된 셸 명령을 실행 전에 차단",
        "커밋 전 타입 검사·테스트 1,019개, 변이 실험으로 테스트 효과 확인",
      ],
    },
  },
  {
    slug: "oneul",
    name: "오늘",
    badge: "4인 팀 · 프론트엔드 + 백엔드",
    tagline: "지친 마음을 위로하는 다이어리 커뮤니티",
    card: {
      summary: "지친 마음을 위로하는 다이어리 커뮤니티",
      meta: "2024.05 – 2026.08 · 4인 팀",
      highlight: "Reaction endpoint 10개 → 1개",
      tags: ["React", "RTK Query", "Express", "MongoDB"],
    },
    period: "2024.05 – 2026.08",
    role: "게시글·댓글·Reaction, REST API",
    team: "4인 팀 (페이지별 분담)",
    stack: "React · RTK Query · Styled-components · Express · MongoDB",
    links: [
      { label: "배포 사이트", href: "https://project-oneul.vercel.app/" },
      { label: "GitHub", href: "https://github.com/full-stack-team-02/project-oneul" },
    ],
    note: "테스트 계정 test@gmail.com / !1q2w3e4r",
    hero: { image: "/images/oneul-hero.webp", alt: "오늘 서비스 화면", placeholder: "", fit: "object-left-top" },
    background: "바쁜 하루 끝에 마음을 돌아볼 시간이 부족한 사용자를 위해, 질문에 답하며 하루를 기록하고 다른 사용자와 공감·위로를 나누는 서비스입니다. 4인 팀에서 프론트엔드와 백엔드를 함께 맡아 게시글·댓글·Reaction·검색 기능을 개발했습니다.",
    overview: {
      kind: "figure",
      image: "/images/oneul-flow.webp",
      alt: "오늘 시스템 구조도",
      caption: "게시글 조회(RTK Query 캐시) · 반응(낙관적 업데이트 → PUT /reaction) · 댓글(BottomSheet → Comment API)",
    },
    features: [
      {
        title: "다이어리 게시글·댓글",
        detail: {"problem": ["컴포넌트가 마운트될 때마다 같은 조회 API를 반복 호출, 댓글 BottomSheet를 열 때마다 같은 댓글 재조회", "작성자 profileImg를 별도 API로 요청, useEffect 의존성 때문에 연쇄 재요청", "댓글을 수정하면 Reaction·CommentContainer까지 상위 전체가 다시 그려짐"], "solution": ["기존 Redux Toolkit 흐름에 맞는 RTK Query 도입, invalidateTags로 필요한 데이터만 다시 불러옴", "profileImg를 게시글·댓글 응답에 포함, useEffect fetch를 RTK Query hook으로 교체", "ModalSlice·CommentUISlice로 상태를 분리하고 React.memo 적용"], "result": "요청 수 게시글 생성 약 45%·삭제 약 75%·댓글 수정 약 78% 감소, BottomSheet는 다시 열면 캐시 반환"},
        desc: "게시글·댓글 작성·수정·삭제, BottomSheet 댓글",
        image: ["/images/oneul-feature-1-1.webp", "/images/oneul-feature-1-2.webp"],
        placeholder: "[다이어리 게시글·댓글 화면]",
      },
      { title: "Reaction 5종",
        detail: {"problem": ["반응 5종 × 반응·취소로 endpoint 10개, 타입을 추가할 때마다 2개씩 늘어남", "반응을 게시글 안 email 배열로 저장해 조회 응답이 커짐 (225~288B)", "반응을 누르면 OurToday 전체가 다시 그려짐 (평균 4~14ms)"], "solution": ["BE: Reaction을 별도 Collection으로 분리, Compound Index 적용", "BE: endpoint를 PUT /reaction 하나로 통합 (type + toggle), Aggregation으로 reactionCount와 isReacted만 응답", "FE: endpointMap 제거, RTK Query 낙관적 업데이트(실패 시 롤백)와 React.memo 적용"], "result": "endpoint 10개 → 1개, 게시글 조회 응답 크기 약 85% 감소"}, desc: "반응을 누르면 서버 응답 전에 즉시 반영", image: ["/images/oneul-feature-2.webp"], placeholder: "[Reaction 5종 화면]" },
      {
        title: "검색·베스트 게시글",
        detail: {"problem": ["기능 단위로 뭉친 게시글 컴포넌트는 검색 페이지에서 재사용할 수 없고, 필요 이상의 props를 넘겨야 함", "Modal·BottomSheet 상태 공유에 props drilling 발생"], "solution": ["OurTodayCardPost를 PostCard(Header·Content·Action)로 나눔", "작성·수정을 PostEdit 하나로 합치고 Button·Avatar·Modal·BottomSheet 공용화 (FSD 일부 차용)"], "result": "SearchPage 822줄 → 109줄, PostCard를 메인·검색에서 함께 사용"},
        desc: "키워드 검색과 좋아요 수 기반 베스트 선정",
        image: ["/images/oneul-feature-3-1.webp", "/images/oneul-feature-3-2.webp"],
        placeholder: "[검색·베스트 게시글 화면]",
      },
    ],
    issues: [
      {
        title: "계속 늘어나는 Reaction endpoint",
        problem: "반응 5종 × 반응·취소로 endpoint 10개, 타입 추가마다 2개씩 증가",
        cause: "반응을 게시글 안 email 배열로 저장해 응답도 커짐",
        action: "Reaction Collection 분리, PUT /reaction 하나로 통합, 낙관적 업데이트",
        result: "endpoint 10개 → 1개, 응답 크기 약 85%↓",
      },
      {
        title: "같은 조회 API의 반복 호출",
        problem: "마운트·BottomSheet를 열 때마다 같은 API 재호출",
        cause: "캐시 부재, profileImg 별도 요청, useEffect 연쇄 재요청",
        action: "RTK Query 도입, invalidateTags로 필요한 데이터만 갱신",
        result: "요청 수 삭제 약 75%↓ · 댓글 수정 약 78%↓",
      },
    ],
    advanceIntro: "재사용이 어려운 게시글 컴포넌트를 나누고 상태를 분리했습니다.",
    metrics: [
      { label: "SearchPage 코드", before: "822줄", after: "109줄", desc: "PostCard를 Header·Content·Action으로 분리" },
      { label: "댓글 수정 시 렌더링", before: "목록 전체", after: "수정 항목만", desc: "ModalSlice·CommentUISlice 분리, React.memo" },
      { label: "컴포넌트 재사용", before: "강결합", after: "메인·검색 공용", desc: "Button·Avatar·Modal·BottomSheet 공용화" },
    ],
    extra: {
      title: "남은 과제",
      items: ["mutation 후 refetch를 낙관적 업데이트 중심으로 줄이기", "수정 페이지 분리 후 SearchBar 리렌더링으로 늘어난 요청 개선"],
    },
  },
  {
    slug: "bovo",
    name: "Bovo",
    badge: "Kakao X Goorm 부트캠프 · 프론트엔드 팀장",
    tagline: "템플릿 기반 독서 기록 + 퀘스트 + 실시간 독서 토론방",
    card: {
      summary: "독서 기록·퀘스트·실시간 독서 토론방 서비스",
      meta: "2025.02 – 2025.06 · 8인 팀",
      highlight: "STOMP 기반 실시간 독서 토론방",
      tags: ["React", "Redux Toolkit", "STOMP", "MUI"],
    },
    period: "2025.02 – 2025.06",
    role: "프론트엔드 팀장 · 기본 구조·라우팅",
    team: "8인 (FE 3 · BE 5)",
    stack: "React · Redux Toolkit · React Query · MUI · STOMP",
    links: [
      { label: "시연 영상", href: "https://velog.io/@herjun802/Bovo-%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8-%EC%8B%9C%EC%97%B0-%EC%98%81%EC%83%81" },
      { label: "GitHub", href: "https://github.com/elvinleeys/bovo-client" },
    ],
    note: "서버 비용 문제로 배포를 중단해 시연 영상으로 대체했습니다.",
    hero: { image: "/images/bovo-hero.webp", alt: "Bovo 서비스 화면", placeholder: "", fit: "object-center" },
    background: "독서 감상을 남기기 어렵고 흥미를 붙이기 힘든 문제를 기록 템플릿·퀘스트·독서 토론방으로 풀어, 독서 기록 습관을 만들도록 돕는 플랫폼입니다. 8인 팀에서 프론트엔드 팀장을 맡아 기본 구조·라우팅, 마이페이지, 퀘스트, 실시간 토론방을 개발했습니다.",
    overview: {
      kind: "figure",
      image: "/images/bovo-architecture.webp",
      alt: "Bovo 시스템 구조도",
      caption: "React(S3) ↔ Spring Boot(EC2) ↔ MySQL · Kakao 로그인·도서 검색 API · GitHub Actions 배포",
    },
    features: [
      {
        title: "템플릿 독서 기록",
        desc: "템플릿에 맞춰 독서 기록 작성",
        image: ["/images/bovo-feature-1-1.webp", "/images/bovo-feature-1-2.webp"],
        placeholder: "[템플릿 독서 기록 화면]",
      },
      { title: "퀘스트·배지", desc: "퀘스트 달성도와 배지 확인", image: ["/images/bovo-feature-2.webp"], placeholder: "[퀘스트·배지 화면]" },
      {
        title: "실시간 독서 토론방",
        detail: {"problem": ["여러 사용자가 동시에 대화하는 토론방과 독서 기록 공유 기능이 필요", "서버가 Spring이라 socket.io를 쓸 수 없고, polling은 서버 부담과 지연이 우려됨", "독서 기록 공유 모달에서 checkbox를 누르면 accordion도 함께 열림"], "solution": ["WebSocket에 STOMP 규칙 적용 (구독 /topic/chatroom/{roomId}, 발행 /app/chatroom/{roomId})", "reconnectDelay로 자동 재연결, heartbeat로 연결 상태 확인, roomId로 방 구분·access token 인증", "e.stopPropagation()으로 이벤트 전파 차단", "ngrok(HTTPS)에선 되던 연결이 EC2(HTTP)에서 실패 → wss/ws 프로토콜 불일치 확인, EC2는 ws 경로 유지"], "result": "이벤트 즉시 전달·끊겨도 자동 재연결. 도메인·SSL 적용 후 wss 전환은 남은 과제"},
        desc: "STOMP 채팅과 독서 기록 공유 모달",
        image: ["/images/bovo-feature-3-1.webp", "/images/bovo-feature-3-2.webp"],
        placeholder: "[실시간 독서 토론방 화면]",
      },
    ],
    issues: [
      {
        title: "실시간 독서 토론방의 통신 방식",
        problem: "여러 사용자가 동시에 대화하는 토론방이 필요",
        cause: "Spring 서버라 socket.io 불가, polling은 서버 부담·지연 우려",
        action: "WebSocket + STOMP pub/sub, reconnectDelay·heartbeat로 연결 유지",
        result: "이벤트 즉시 전달, 연결이 끊겨도 자동 재연결",
      },
      {
        title: "ngrok에선 되던 WebSocket이 EC2에서 실패",
        problem: "실배포(EC2) 환경에서 WebSocket 연결 실패",
        cause: "HTTPS는 wss, 도메인 없는 HTTP는 ws — 프로토콜 불일치",
        action: "EC2 배포는 ws 경로 유지, S3 배포 환경에서 동작 확인",
        result: "배포 환경(http/https)에 따라 ws/wss가 결정됨을 확인",
      },
    ],
    advanceIntro: "반복 코드를 줄이고, 추측 대신 측정으로 개선 여부를 판단했습니다.",
    metrics: [
      { label: "토큰 처리", before: "요청마다 반복", after: "공통 처리", desc: "Axios interceptor로 토큰 첨부·재발급 자동화" },
      { label: "프로필 입력 리렌더링", before: "전체 TextField", after: "입력 칸만", desc: "React-Hook-Form, onBlur 시점 검사" },
      { label: "MUI import (가설 검증)", before: "624.86KB", after: "624.87KB", desc: "효과 없음 확인 → 실제 원인 AdapterDayjs(181KB) 발견" },
    ],
    extra: {
      title: "남은 과제",
      items: ["도메인·SSL 적용 후 wss로 전환", "토큰 저장을 Redux·sessionStorage 중 하나로 일원화", "AdapterDayjs lazy loading·vendor chunk 분리"],
    },
  },
  {
    slug: "spacelog",
    name: "Spacelog",
    badge: "AI NATIVE CAREER CAMP · 2차 프로젝트",
    tagline: "흩어진 기록을 한곳에 저장하고, 우주·목록·검색·AI 챗봇으로 다시 찾게 해 주는 개인 기록 서비스",
    card: {
      summary: "흩어진 기록을 한곳에 모아 다시 찾게 하는 서비스",
      meta: "2026.11.26 – 2026.12.01 · 4인 팀",
      highlight: "AI 협업 흐름을 hook 3종으로 자동화",
      tags: ["Next.js", "TypeScript", "Supabase", "three.js"],
    },
    period: "2026.11.26 – 2026.12.01 · 내 커밋 93개",
    role: "웹(apps/web) 전반 · 협업 자동화(Claude Code 스킬·hook) · 배포 문제 해결",
    team: "4인 팀 · 웹 담당",
    stack: "Next.js · TypeScript · Tailwind CSS v4 · Supabase(RLS) · three.js · Vitest · Playwright",
    links: [
      { label: "배포 사이트", href: "https://spacelog-test.vercel.app/" },
      { label: "GitHub", href: "https://github.com/elvinleeys/space-log" },
    ],
    hero: { image: "/images/spacelog-hero.webp", alt: "Spacelog 로고", placeholder: "", fit: "object-center" },
    background: "흩어진 기록을 한곳에 저장하고 우주·목록·검색·AI 챗봇으로 다시 찾게 해 주는 개인 기록 서비스입니다. 4인 팀에서 웹(apps/web) 전반을 맡았고, 팀 전원이 Claude Code로 작업하는 환경에서 hook·스킬·린트로 협업 규칙이 저절로 지켜지게 했습니다.",
    overview: {
      kind: "steps",
      steps: ["기록 저장", "우주", "목록·검색", "AI 챗봇"],
      caption: "모노레포(npm workspaces) · apps/web · desktop · worker + packages/shared · ui · 웹은 Vercel, worker는 Render",
    },
    features: [
      { title: "우주", desc: "저장한 기록을 three.js 우주 화면에서 다시 찾기", image: "/images/spacelog-feature-1.webp", fit: "object-contain", placeholder: "[우주 화면]" },
      { title: "목록·검색", desc: "저장한 기록을 목록과 검색으로 다시 찾기", image: "/images/spacelog-feature-2.webp", fit: "object-contain", placeholder: "[목록·검색 화면]" },
      { title: "AI 챗봇", desc: "AI 챗봇에게 물어 저장한 기록 다시 찾기", image: "/images/spacelog-feature-3.webp", fit: "object-contain", placeholder: "[AI 챗봇 화면]" },
    ],
    issues: [
      {
        title: "기록 상세 메모 자동 저장의 경쟁 상태",
        problem: "저장 요청이 겹치면 늦게 도착한 옛 요청이 새 메모를 덮어씀",
        cause: "입력 0.7초 뒤·칸 밖·이동·닫기마다 독립 fetch로 저장",
        action: "저장을 promise 큐(useRef)에 줄 세워 앞 저장이 끝난 뒤 실행",
        result: "한 기록의 저장은 순서대로 1개씩, 마지막 입력이 마지막에 저장",
      },
      {
        title: "기록 자동화가 비밀값 유출 통로가 됨",
        problem: "채팅에 붙인 보고에 WORKER_SECRET 원문이 들어 있음을 발견",
        cause: "작업 기록 자동화가 채팅 원문을 그대로 GitHub에 올리는 구조",
        action: "prompt hook으로 환경변수 값·긴 16진수·sk- 키·JWT를 판별해 제외",
        result: "제외 개수를 출력, 이미 노출된 키는 Render·Vercel에서 교체",
      },
    ],
    advanceIntro: "여러 명이 AI로 빠르게 작업해도 흐름과 구조가 무너지지 않게, 지침 대신 hook·린트로 강제했습니다.",
    metrics: [
      { label: "이슈·보드 관리", before: "수동·누락", after: "자동", desc: "계획 승인 시 이슈 생성 → In progress, 머지 시 Done" },
      { label: "인수인계 문서", before: "계속 길어짐", after: "최근 3일", desc: "필수 항목 없으면 저장 차단, node --test 7개 통과" },
      { label: "FSD 구조 규칙", before: "문서에만", after: "린트 에러", desc: "규칙을 어긴 임시 파일에서 ESLint 에러 6개 확인" },
    ],
    extra: {
      title: "AI 협업 하네스",
      items: [
        "반드시 일어나야 하는 일은 스킬(지침)이 아니라 이벤트에 묶인 hook으로 실행",
        "any·style 속성·FSD import 방향 위반을 ESLint 에러로, /fsd-slice 스킬로 새 슬라이스 생성",
        "세션 시작 시 브랜치·이슈 안내, 파일 수정 시 Prettier → ESLint 자동 실행",
      ],
    },
  },
];
