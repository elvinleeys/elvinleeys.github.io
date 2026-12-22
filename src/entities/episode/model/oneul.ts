import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const oneul: Episode[] = [
  {
    title: "반응 종류마다 늘어나는 API",
    summary: "endpoint 10개 → 1개",
    measured: true,
    tags: ["백엔드", "API 설계"],
    video: {
      placeholder: "반응 API 통합 전후 비교",
      src: "/videos/oneul/episode-1.mp4",
    },
    thumbnail: { placeholder: "Reaction API", src: "/images/oneul/episode-1.webp" },
    problem: [
      "반응 5종마다 반응 API와 취소 API가 따로 있어 endpoint가 10개였습니다.",
      "반응 종류를 추가하거나 삭제할 때마다 API도 2개씩 함께 바꿔야 했습니다.",
    ],
    cause: [
      "처음 구현할 때는 실수를 줄이려고 반응 API를 이벤트 종류마다 1:1로 연결하는 구조를 택했습니다.",
      "하지만 하는 일은 모두 '반응을 바꾸는 것'으로 같은데 반응 종류와 동작을 주소로 구분하다 보니, 확장성에 우려가 생겼습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "endpoint를 PUT /reaction 하나로 통합하고, 게시글과 반응 종류를 요청 본문으로 받게 했습니다.",
          "서버에 허용된 반응 목록을 두고, 목록에 없는 반응은 400으로 거절하게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 허용된 반응 목록. 종류가 바뀌면 이 목록을 고친다
export const REACTION_TYPES = ["heart", "like", "smile", "sad", "angry"];

// PUT /reaction
const setOurTodayReaction = async (req, res) => {
  const { id, reactionType, reacted } = req.body;

  if (!REACTION_TYPES.includes(reactionType)) {
    return res.status(400).json({
      message: "유효하지 않은 reaction type 입니다.",
    });
  }
  // … 반응 저장 또는 삭제
};`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "반응 API 통합",
            point: "문제 발견, 방향 제시",
            mine: "반응 종류마다 API가 늘어나는 문제를 발견하고 하나로 통합하는 방향을 제시, 받은 코드를 적용한 뒤 직접 실행하며 오류 확인",
            ai: "통합 API와 허용 목록 검증 코드 초안 작성",
          },
        ],
      },
    ],
    result: [
      "endpoint가 10개에서 1개로 줄었고, 반응 종류가 바뀌어도 새 API를 만들지 않고 서버의 허용 목록과 화면의 아이콘 목록만 고치면 됩니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["반응 API", "종류별 반응 5개, 취소 5개", "PUT /reaction 1개"],
          ["반응 종류 추가", "API 2개와 화면 아이콘 추가", "서버 허용 목록과 화면 아이콘에 추가"],
        ],
      },
    ],
    learned: [
      "기능이 늘어날 때마다 API를 새로 만들지 않아도, 하는 일이 같다면 주소는 하나로 두고 달라지는 값만 요청 본문으로 받아 확장할 수 있다는 것을 배웠습니다. API를 설계할 때 앞으로 무엇이 늘어날지 먼저 생각해야 한다는 점도 깨달았습니다.",
    ],
  },
  {
    title: "반응 하나에 게시글 목록 전체가 리렌더링",
    summary: "목록 전체 → 반응한 게시글만 리렌더링",
    measured: true,
    tags: ["프론트엔드", "렌더링 성능"],
    video: {
      placeholder: "반응 클릭 화면 녹화, React Profiler 캡처",
      src: "/videos/oneul/episode-2.mp4",
    },
    thumbnail: { placeholder: "Reaction 화면", src: "/images/oneul/episode-2.webp" },
    problem: [
      "게시글 하나에 반응을 눌렀는데, 개발자 도구의 하이라이트 기능으로 보니 게시글 목록 전체가 다시 그려졌습니다. 이때 렌더링에 평균 4~14ms가 걸렸습니다.",
    ],
    cause: [
      "반응을 누를 때마다 게시글 목록 전체를 다시 요청해, 목록 데이터가 통째로 새것으로 바뀌었습니다.",
      "게시글 카드에는 이전 데이터와 비교해 다시 그리기를 건너뛰는 처리(메모이제이션)가 없어, 내용이 그대로인 카드까지 함께 그려졌습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "RTK Query의 낙관적 업데이트로 서버 응답을 기다리지 않고 캐시에서 반응한 게시글만 먼저 바꿔, 목록 전체를 다시 요청하지 않게 했습니다.",
          "요청이 실패하면 바꾸기 전 상태로 되돌리게 했습니다.",
          "게시글 카드에 React.memo를 적용해, 내용이나 반응, 댓글 수가 바뀐 카드만 다시 그리게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 서버 응답 전에 이 게시글의 반응만 먼저 바꾼다
const patches = patchAll((post) => {
  post.reactions[type].count += reacted ? -1 : 1;
  post.reactions[type].reacted = !reacted;
});

try {
  const { data } = await queryFulfilled;
  // 서버가 돌려준 최신 값으로 맞춘다
  patchAll((post) => {
    post.reactions = data.reactions;
  });
} catch {
  // 실패하면 되돌린다
  patches.forEach((patch) => patch.undo());
}`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "낙관적 업데이트",
            point: "문제 발견, 적용 제안",
            mine: "반응을 누르면 목록 전체가 다시 그려지는 것을 개발자 도구의 하이라이트 기능으로 발견하고, 낙관적 업데이트와 실패 시 롤백을 제안",
            ai: "RTK Query 캐시 갱신과 롤백 코드 작성",
          },
          {
            feature: "렌더링 범위",
            point: "적용 제안, 결과 확인",
            mine: "게시글 카드에 React.memo를 적용하자고 제안하고, 반응한 게시글만 다시 그려지는지 확인",
            ai: "React.memo 비교 조건 코드 작성",
          },
        ],
      },
    ],
    result: [
      "반응을 누르면 서버 응답을 기다리지 않고 화면에 바로 반영되며, 목록 전체가 아니라 반응한 게시글만 다시 그려집니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["다시 그려지는 범위", "게시글 목록 전체", "반응한 게시글만"],
          ["평균 렌더링 시간", "4~14ms", "2~5ms"],
        ],
      },
      {
        type: "note",
        text: "게시글이 적은 환경이라 렌더링 시간 차이는 미세했고, 다시 그려지는 범위를 줄인 데 의미를 두었습니다.",
      },
    ],
    learned: [
      "반응 하나만 바꿔도 목록 전체를 다시 요청하면 화면 전체의 리렌더링으로 이어질 수 있다는 것을 알게 됐습니다. 또한 낙관적 업데이트로 화면을 먼저 바꿀 때는, 요청이 실패했을 때 이전 상태로 되돌리는 롤백까지 함께 설계해야 한다는 것을 배웠습니다.",
    ],
  },
  {
    title: "내 반응을 찾으려고 배열 전체를 탐색",
    summary: "배열 탐색 → 인덱스 조회",
    tags: ["백엔드", "데이터 구조"],
    video: {
      placeholder: "반응 저장 구조 비교",
      src: "/videos/oneul/episode-3.mp4",
    },
    thumbnail: { placeholder: "Reaction 데이터", src: "/images/oneul/episode-3.webp" },
    problem: [
      "게시글 안에 반응 종류별로 사용자 이메일 배열을 두고, 배열에 내 이메일이 있는지로 반응 여부를 판단했습니다.",
      "내 반응을 확인하려면 배열을 처음부터 탐색해야 했습니다(게시글의 반응 수가 N개면 O(N)).",
    ],
    cause: [
      "반응이 게시글 데이터 안에 묶여 있어 특정 사용자의 반응만 따로 찾을 수 없었고, 화면이 배열을 모두 받아 직접 비교해야 했습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "반응을 별도 collection으로 분리해, 반응 하나를 문서 하나로 저장했습니다.",
          "AI가 만든 코드 초안에는 {게시글, 사용자, 반응 종류} 복합 unique 인덱스가 포함되어 있어, 추가하거나 취소할 반응을 한 건만 찾고 중복 저장도 막을 수 있었습니다.",
          "목록을 조회할 때는 서버가 반응을 집계해, 반응별 개수와 내가 눌렀는지만 응답하게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `const reactionSchema = new Schema({
  postId: { type: Schema.Types.ObjectId, ref: "OurToday", required: true },
  userEmail: { type: String, ref: "User", required: true },
  type: { type: String, enum: REACTION_TYPES, required: true },
});

// 같은 사용자가 같은 반응을 두 번 남기지 못하게 한다
reactionSchema.index(
  { postId: 1, userEmail: 1, type: 1 },
  { unique: true },
);`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "반응 데이터 분리",
            point: "문제 인식, 구조 검토",
            mine: "알고리즘을 공부하며 배열에서 이메일을 찾는 방식이 부담이 된다고 판단해 별도 collection 분리를 검토, 받은 코드를 직접 실행하며 오류 확인",
            ai: "collection 분리 조언, 복합 unique 인덱스와 서버 집계를 포함한 코드 초안 작성",
          },
        ],
      },
    ],
    result: [
      "반응을 추가하거나 취소할 때 배열을 탐색하지 않고 인덱스로 해당 반응 한 건을 찾습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["반응 저장", "게시글 안의 이메일 배열", "별도 collection, 반응마다 문서 하나"],
          ["반응 한 건 찾기", "배열 탐색 O(N), N은 게시글의 반응 수", "인덱스 탐색 O(log M), M은 전체 반응 수"],
          ["개수와 내 반응 표시", "화면이 배열을 받아 직접 비교", "서버가 집계해 개수와 반응 여부만 응답"],
        ],
      },
    ],
    learned: [
      "데이터를 어떤 구조로 저장하느냐에 따라 찾는 비용이 달라진다는 것을 배웠습니다. 반응처럼 자주 바뀌고 계속 늘어나는 데이터는 게시글과 분리해 저장하고, 목록을 보여 줄 때 $lookup(SQL의 JOIN과 비슷한 기능)으로 필요한 값만 합쳐 응답하는 방법을 익혔습니다.",
    ],
  },
  {
    title: "같은 조회 API를 계속 다시 부르는 문제",
    summary: "게시글 조회 11회 → 6회 / 댓글 조회 9회 → 2회",
    measured: true,
    tags: ["프론트엔드", "서버 데이터 캐시"],
    video: {
      placeholder: "네트워크 탭 캡처, 요청 횟수 비교",
      src: "/videos/oneul/episode-4.mp4",
    },
    thumbnail: { placeholder: "네트워크 탭", src: "/images/oneul/episode-4.webp" },
    problem: [
      "댓글 BottomSheet를 열고 닫을 때마다 게시글과 댓글 조회 API가 반복해서 호출됐습니다.",
      "게시글을 쓰거나 지우고 댓글을 수정할 때도 같은 조회 요청이 여러 번 나갔습니다.",
    ],
    cause: [
      "한 번 받아 온 서버 데이터를 담아 둘 캐시가 없어, 컴포넌트가 나타날 때마다 다시 요청했습니다.",
      "댓글 창을 여닫는 상태나 갱신을 알리는 상태가 바뀔 때도 useEffect가 다시 실행되어 같은 요청을 보냈습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "이미 쓰던 Redux Toolkit에 포함된 RTK Query로 조회 결과를 캐시했습니다.",
          "조회 결과에 태그를 붙이고, 데이터를 바꿨을 때만 invalidatesTags로 관련된 조회를 다시 요청하게 했습니다.",
          "작성자 프로필 이미지를 게시글과 댓글 응답에 함께 담아 따로 요청하지 않게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 조회: 결과를 캐시하고 게시글별 태그를 붙인다
getComments: builder.query({
  // …
  providesTags: (result, error, arg) => [
    { type: "Comment", id: arg.postId },
  ],
}),

// 수정: 이 게시글의 댓글만 다시 요청한다
updateComment: builder.mutation({
  // …
  invalidatesTags: (result, error, arg) => [
    { type: "Comment", id: result.postId },
  ],
}),`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "캐시 도입",
            point: "문제 발견, 도입 결정",
            mine: "게시글과 댓글이 매번 다시 요청되는 것을 네트워크 탭으로 확인하고 캐시 도입을 결정",
            ai: "Redux Toolkit을 쓰고 있으니 RTK Query가 적합하다고 제안, 캐시 코드 작성",
          },
          {
            feature: "갱신 범위",
            point: "갱신 방식 지시",
            mine: "데이터를 바꾼 뒤 필요한 조회만 다시 요청하도록 태그 무효화 적용을 지시",
            ai: "태그와 invalidatesTags 코드 작성",
          },
        ],
      },
    ],
    result: [
      "같은 게시글의 댓글 BottomSheet를 닫았다가 다시 열 때 생기던 재조회 요청은 없어졌고, 데이터를 바꿀 때 나가는 조회 요청도 줄었습니다.",
      {
        type: "bars",
        title: "RTK Query 적용 전후 조회 요청 수",
        groups: [
          {
            title: "게시글 생성 시 게시글 조회 (약 45% 감소)",
            bars: [
              { label: "개선 전", value: "11회", percent: 100, before: true },
              { label: "개선 후", value: "6회", percent: 54.5 },
            ],
          },
          {
            title: "게시글 삭제 시 게시글 조회 (75% 감소)",
            bars: [
              { label: "개선 전", value: "8회", percent: 100, before: true },
              { label: "개선 후", value: "2회", percent: 25 },
            ],
          },
          {
            title: "댓글 수정 시 댓글 조회 (77.8% 감소)",
            bars: [
              { label: "개선 전", value: "9회", percent: 100, before: true },
              { label: "개선 후", value: "2회", percent: 22.2 },
            ],
          },
        ],
      },
      {
        type: "note",
        text: "게시글 수정은 수정 페이지를 분리한 뒤 SearchBar 리렌더링으로 요청이 늘어 개선 과제로 남았습니다.",
      },
    ],
    learned: [
      "그동안 서버 데이터 캐싱이라고 하면 React Query부터 떠올렸습니다. 이번에 Redux Toolkit을 이미 쓰고 있다면 라이브러리를 추가하지 않고 그 안에 포함된 RTK Query를 쓸 수 있다는 것을 알게 됐고, 프로젝트가 이미 쓰는 기술을 먼저 살펴보고 도구를 골라야 한다는 것을 배웠습니다.",
    ],
  },
  {
    title: "다시 쓰기 어려운 게시글 컴포넌트와 props drilling",
    summary: "검색 페이지 822줄 → 109줄",
    measured: true,
    tags: ["프론트엔드", "컴포넌트 설계"],
    video: {
      placeholder: "메인과 검색 화면 비교, React Profiler 캡처",
      src: "/videos/oneul/episode-5.mp4",
    },
    thumbnail: { placeholder: "검색 결과 화면", src: "/images/oneul/episode-5.webp" },
    problem: [
      "게시글 카드와 관련된 컴포넌트가 서로 강하게 묶여 있어 다른 화면에서 다시 쓰기 어려웠습니다. 검색 페이지에서는 검색 결과로 보여 줄 게시글 컴포넌트를 거의 새로 작성해야 했습니다.",
      "메인 화면에 베스트 게시글을 넣을 때도, 다른 팀원이 복잡하게 얽힌 컴포넌트를 이해하기 어려워 가져다 쓰지 못했습니다.",
      "게시글 목록과 게시글 하나를 그리는 컴포넌트의 역할을 구분하지 않아, 게시글 하나를 그리는 데 필요 없는 전체 게시글 데이터까지 props로 한 번 더 넘겼습니다.",
      "탭 상태도 탭 버튼이 상위 페이지에 글자(text)로 알린 뒤, 목록과 카드를 거쳐 반응 컴포넌트까지 props로 넘겼습니다. 그중에는 받기만 하고 쓰지 않는 props도 있었습니다.",
    ],
    cause: [
      "한 컴포넌트에 여러 기능과 상태가 함께 묶여 있어, 일부만 떼어 쓰거나 따로 바꿀 수 없었습니다.",
      "데이터가 상위에서 하위로 흐르는 React의 구조를 잘 모른 채 구현해, 상태를 어디에 두고 어느 컴포넌트까지 넘길지 정하지 못했습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "컴포넌트 하나가 한 가지 역할만 맡도록(단일 책임 원칙) 게시글 카드를 PostCard와 Header, Content, Action으로 나눴습니다.",
          "게시글 목록은 페이지가 맡고 PostCard에는 게시글 하나만 넘기며, 탭에서 고른 값은 Redux의 postSlice에 저장해 목록이 props 없이 바로 읽게 했습니다.",
          "카드 안의 구조를 모르는 팀원도 PostCard 하나에 게시글만 넘기면 메인에 베스트 게시글을 넣을 수 있게 했습니다.",
          "Button, Avatar, Modal, BottomSheet를 공용 컴포넌트로 만들었습니다 (FSD 일부 차용).",
        ],
      },
      {
        type: "code",
        code: `const PostCard = ({ post, keyword }) => (
  <PostContainer>
    <PostHeader nickname={post.userNickname} isMine={post.isMine} /* … */ />
    <PostContent keyword={keyword}>{post.content}</PostContent>
    <PostAction postId={post._id} reactions={post.reactions} /* … */ />
  </PostContainer>
);

// 우리의 오늘, 메인의 베스트 게시글
<PostCard post={post} />

// 검색 결과: 검색어만 더 넘기면 강조 표시된다
<PostCard post={post} keyword={keyword} />`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "컴포넌트 분리",
            point: "구조 설계",
            mine: "PostCard를 Header, Content, Action으로 나누는 구조와 공용 컴포넌트 분리 기준을 직접 설계",
            ai: "설계한 구조대로 코드 작성",
          },
          {
            feature: "검색 결과 화면",
            point: "재사용 방향 설정",
            mine: "게시글 컴포넌트와 검색어 강조를 다른 화면과 함께 쓸 수 있도록 방향을 정함",
            ai: "정한 방향대로 코드 작성",
          },
        ],
      },
    ],
    result: [
      "검색 페이지가 게시글 컴포넌트를 따로 작성하는 대신 PostCard를 재사용하면서 코드가 822줄에서 109줄로 약 87% 줄었고, 게시글 카드 하나를 우리의 오늘, 베스트 게시글, 검색 결과에서 함께 씁니다.",
      {
        type: "bars",
        title: "검색 페이지 코드 줄 수",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "822줄", percent: 100, before: true },
              { label: "개선 후", value: "109줄", percent: 13.3 },
            ],
          },
        ],
      },
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["게시글 카드 재사용", "강하게 묶여 다른 화면에서 사용 어려움", "우리의 오늘, 베스트, 검색에서 재사용"],
          ["베스트 게시글에 넘기는 props", "게시글, 게시글 목록, 갱신 상태와 변경 함수", "게시글 하나"],
          ["카드에 넘기는 데이터", "게시글 하나와 전체 게시글 목록", "게시글 하나"],
          [
            "탭 상태 전달",
            "상위 페이지를 거쳐 반응 컴포넌트까지 props로 전달",
            "postSlice에 저장하고 목록이 바로 읽음",
          ],
          ["댓글 수정 렌더링", "Reaction, CommentContainer, 전체 Comment Item", "수정 대상 Comment Item만"],
        ],
      },
      { type: "note", text: "줄 수는 절대 지표가 아니라 변화를 보기 위한 참고값으로 활용했습니다." },
    ],
    learned: [
      "역할을 분명히 정하지 않고 컴포넌트를 나누면 오히려 재사용하기 어려워진다는 것을 배웠습니다. 무엇보다 다른 사람이 내부 구조를 몰라도 필요한 값만 넘겨 쓸 수 있게 만드는 것이 중요하다는 점을 깨달았습니다.",
    ],
  },
];
