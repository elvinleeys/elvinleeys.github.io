import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const oneul: Episode[] = [
  {
    title: "같은 조회 API를 계속 다시 부르는 문제",
    summary: "게시글 생성 요청 약 45% 감소",
    measured: true,
    tags: ["프론트엔드", "서버 데이터 캐시"],
    video: { placeholder: "네트워크 탭 캡처, 요청 횟수 비교" },
    thumbnail: { placeholder: "네트워크 탭" },
    problem: [
      "컴포넌트가 마운트될 때마다 같은 조회 API를 반복해서 불렀고, 댓글 BottomSheet를 열 때마다 같은 댓글을 다시 조회했습니다.",
      "작성자 profileImg도 별도 API로 요청해, useEffect 의존성 때문에 재요청이 연달아 일어났습니다.",
    ],
    cause: ["한 번 받아 온 서버 데이터를 담아 둘 캐시가 없었습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "기존 Redux Toolkit 흐름과 맞는 RTK Query를 도입했습니다.",
          "invalidateTags로 데이터를 바꾼 뒤 필요한 데이터만 다시 불러오도록 했습니다.",
          "profileImg를 게시글과 댓글 응답에 함께 담고, useEffect로 하던 요청을 RTK Query hook으로 바꿨습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: RTK Query endpoint와 invalidateTags 예시]" },
    ],
    result: [
      "요청 수가 크게 줄었고, 댓글 BottomSheet는 다시 열면 캐시된 데이터를 바로 보여 줍니다.",
      {
        type: "bars",
        title: "요청 감소율 (개선 전 대비)",
        groups: [
          { title: "게시글 생성", bars: [{ label: "감소율", value: "약 45%↓", percent: 45 }] },
          { title: "게시글 삭제", bars: [{ label: "감소율", value: "약 75%↓", percent: 75 }] },
          { title: "댓글 수정", bars: [{ label: "감소율", value: "약 78%↓", percent: 78 }] },
        ],
      },
      {
        type: "note",
        text: "게시글 수정은 수정 페이지를 분리한 뒤 SearchBar 리렌더링으로 요청이 늘어 개선 과제로 남았습니다.",
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "반응 종류마다 늘어나는 Reaction endpoint",
    summary: "endpoint 10개 → 1개 · 응답 약 85% 감소",
    measured: true,
    tags: ["백엔드", "프론트엔드", "데이터 구조"],
    video: { placeholder: "Reaction 화면 녹화, 응답 크기 비교" },
    thumbnail: { placeholder: "Reaction 화면" },
    problem: [
      "반응 5종을 반응, 취소로 나눠 endpoint가 10개였고, 반응 타입을 추가할 때마다 2개씩 늘어났습니다.",
      "반응을 게시글 안 email 배열로 저장해 조회 응답이 커졌고(225~288B), 반응을 누르면 OurToday 전체가 다시 그려졌습니다(평균 4~14ms).",
    ],
    cause: [
      "반응 데이터가 게시글 안 배열에 들어 있어, 화면이 배열 전체를 받아 내가 반응했는지 직접 비교해야 했습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "Reaction을 별도 Collection으로 분리하고 Compound Index를 적용했습니다.",
          "endpoint를 PUT /reaction 하나로 통합했습니다 (type + toggle).",
          "Aggregation으로 reactionCount와 isReacted만 응답하게 했습니다.",
          "화면에서는 endpointMap을 없애고, RTK Query 낙관적 업데이트(실패 시 롤백)와 React.memo를 적용했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: PUT /reaction과 낙관적 업데이트 예시]" },
    ],
    result: [
      "endpoint를 10개에서 1개로, 게시글 조회 응답 크기를 약 85% 줄였습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["Reaction 저장", "게시글 안의 email 배열", "Reaction Collection 분리 (정규화)"],
          ["조회 방식", "배열 전체를 받아 화면에서 비교", "Aggregation으로 count와 isReacted 반환"],
          ["확장성", "낮음 (타입 추가마다 endpoint 추가)", "높음 (reaction type 필드만 추가)"],
        ],
      },
      {
        type: "note",
        text: "게시글이 적은 환경이라 렌더 시간 차이는 미세했고, 데이터를 바꾼 뒤 다시 불러오는 요청을 낙관적 업데이트 중심으로 줄일 여지가 남았습니다.",
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "다시 쓰기 어려운 게시글 컴포넌트와 props drilling",
    summary: "SearchPage 822줄 → 109줄",
    measured: true,
    tags: ["프론트엔드", "컴포넌트 설계"],
    video: { placeholder: "메인과 검색 화면 비교, React Profiler 캡처" },
    thumbnail: { placeholder: "검색 결과 화면" },
    problem: [
      "기능 단위로 뭉친 게시글 컴포넌트는 검색 페이지에서 다시 쓸 수 없었고, 필요 이상의 props를 넘겨야 했습니다.",
      "댓글을 수정하면 Reaction과 CommentContainer까지 다시 그려졌고, Modal과 BottomSheet 상태를 공유하려고 props drilling이 생겼습니다.",
    ],
    cause: ["한 컴포넌트에 여러 기능과 상태가 함께 묶여 있어, 하위 상태가 바뀌면 상위 전체가 다시 그려졌습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "OurTodayCardPost를 PostCard(Header, Content, Action)로 나누고, 댓글 수정 컴포넌트를 분리했습니다.",
          "ModalSlice와 CommentUISlice로 상태를 나누고 React.memo를 적용했습니다.",
          "작성과 수정을 PostEdit 하나로 합치고, Button, Avatar, Modal, BottomSheet를 공용 컴포넌트로 만들었습니다 (FSD 일부 차용).",
        ],
      },
      { type: "code", code: "[핵심 코드: PostCard 분리 구조 예시]" },
    ],
    result: [
      "SearchPage가 822줄에서 109줄로 줄었고, 한 번 만든 게시글 컴포넌트를 메인과 검색 결과 화면에서 함께 씁니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["댓글 수정 렌더링", "Reaction, CommentContainer, 전체 Comment Item", "수정 대상 Comment Item만"],
          ["게시글 삭제 렌더링", "컨테이너와 관련 컴포넌트 전체", "ModalSlice로 DeleteConfirmModal 격리"],
          ["컴포넌트 재사용성", "강결합, 외부 사용 어려움", "PostCard 독립, 메인과 검색에서 재사용"],
        ],
      },
      {
        type: "bars",
        title: "SearchPage 코드 줄 수",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "822줄", percent: 100, before: true },
              { label: "개선 후", value: "109줄", percent: 13.3 },
            ],
          },
        ],
      },
      { type: "note", text: "줄 수는 절대 지표가 아니라 변화를 보기 위한 참고값으로 활용했습니다." },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
];
