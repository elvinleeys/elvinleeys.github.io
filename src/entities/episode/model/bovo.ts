import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const bovo: Episode[] = [
  {
    title: "API 요청마다 반복되던 토큰 확인과 재발급",
    summary: "토큰 첨부와 재발급을 Axios interceptor 한곳에서 처리",
    tags: ["프론트엔드", "인증"],
    video: { placeholder: "네트워크 탭 캡처, 토큰 첨부", src: "/videos/bovo/episode-1.mp4" },
    thumbnail: { placeholder: "네트워크 탭", src: "/images/bovo/episode-1.webp" },
    problem: [
      "로그인은 access token과 refresh token을 함께 쓰는 JWT 방식이었습니다. access token은 요청할 때 신분을 증명하는 짧은 수명의 토큰이고, refresh token은 access token을 다시 발급받을 때 쓰는 토큰입니다.",
      "API를 요청할 때마다 토큰이 유효한지 확인하고, 만료됐으면 재발급받아 요청하는 코드가 필요해 요청 함수마다 같은 코드가 반복됐습니다.",
    ],
    cause: ["토큰 확인, 재발급, 첨부를 한곳에서 처리하는 구조가 없어 각 요청 함수가 이 일을 직접 맡아야 했습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "공통 axios 인스턴스를 만들고, 요청을 보내기 직전에 실행되는 request interceptor에 토큰 처리를 모았습니다.",
          "토큰을 저장할 때 만료 시각도 함께 저장하고, 실제 만료보다 5분 먼저 만료된 것으로 판단하게 했습니다.",
          "토큰이 없거나 만료됐으면 refresh token으로 재발급받은 뒤, 새 토큰을 Authorization 헤더에 붙여 원래 요청을 보내도록 작성했습니다.",
          "토큰이 아직 없는 로그인과 회원가입 요청은 interceptor를 거치지 않게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// 모든 요청은 보내기 직전에 이 함수를 거친다
api.interceptors.request.use(async (config) => {
  let token = sessionStorage.getItem("accessToken");

  // 토큰이 없거나 만료됐으면 재발급을 요청한다
  if (!token || isAccessTokenExpired()) {
    const res = await api.post("/refresh");
    // … 새 토큰과 만료 시각 저장, 실패하면 토큰을 지우고 요청 중단
  }

  config.headers["Authorization"] = \`Bearer \${token}\`;
  return config;
});`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "토큰 처리",
            point: "자동화 판단",
            mine: "요청마다 토큰 첨부와 재발급을 직접 넣으면 생산성이 떨어진다고 판단해 Axios interceptor 적용을 제안",
            ai: "interceptor 코드 작성",
          },
        ],
      },
    ],
    result: [
      "요청 함수에서 토큰 코드를 빼고, 어떤 데이터를 요청하는지만 남겼습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["토큰 확인과 재발급", "요청 함수마다 반복", "request interceptor 한곳에서 처리"],
          ["토큰 첨부", "요청할 때마다 헤더에 직접 추가", "모든 요청에 자동으로 추가"],
        ],
      },
      {
        type: "note",
        text: "남은 과제: 지금은 재발급 요청도 같은 interceptor를 거쳐, 토큰이 만료되면 재발급이 끝나지 않고 반복됩니다. 재발급 요청은 interceptor가 없는 별도의 axios 인스턴스로 보내도록 고쳐야 합니다. 서버가 401(인증 실패)로 응답했을 때 재발급 후 다시 요청하는 처리도 필요합니다.",
      },
    ],
    learned: [
      "토큰이 필요한 요청과 로그인, 회원가입처럼 필요 없는 요청은 axios 인스턴스를 나누어 관리하는 편이 더 명확하다는 점을 배웠습니다. 앱에 처음 들어올 때 토큰부터 확인하는 로직 때문에 초기 로딩이 느려진 경험을 하며, 인증 확인은 필요한 화면에서만 해야 한다는 점도 알게 됐습니다.",
      "다시 만든다면 access token은 sessionStorage 대신 메모리(전역 상태)에만 두겠습니다. sessionStorage의 값은 악성 스크립트가 바로 읽을 수 있기 때문입니다.",
    ],
  },
  {
    title: "한 칸만 입력해도 다시 그려지는 프로필 수정 폼",
    summary: "10자 입력 시 폼 렌더링 21회 → 3~4회",
    measured: true,
    tags: ["프론트엔드", "렌더링 성능"],
    video: { placeholder: "마이프로필 수정 화면, 리렌더링 하이라이트 캡처", src: "/videos/bovo/episode-2.mp4" },
    thumbnail: { placeholder: "마이프로필 수정 화면", src: "/images/bovo/episode-2.webp" },
    problem: [
      "마이프로필 수정 화면에는 닉네임, 새 비밀번호, 비밀번호 확인 칸이 있습니다. 이 중 한 칸에만 글자를 입력해도 나머지 칸까지 폼 전체가 다시 그려졌습니다.",
    ],
    cause: [
      "입력값을 useState로 관리하면 글자를 하나 입력할 때마다 상태가 바뀝니다. 상태가 폼 컴포넌트에 있으므로, 그 안의 모든 입력 칸이 함께 다시 그려집니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "개발자 도구의 리렌더링 하이라이트로 어떤 칸이 다시 그려지는지 확인했습니다.",
          "react-hook-form을 도입해 입력값을 React 상태가 아니라 DOM의 입력 칸이 직접 갖게 했습니다. 이런 방식을 비제어 컴포넌트라고 합니다.",
          "폼은 글자를 입력할 때마다가 아니라 오류 메시지나 버튼 활성화 여부처럼 화면에 필요한 상태가 바뀔 때만 다시 그려집니다.",
          "오류 안내는 입력 칸에서 벗어날 때(onBlur) 나타나게 하고, 비밀번호 확인은 getValues로 필요한 순간에만 값을 읽어 비교했습니다.",
        ],
      },
      {
        type: "code",
        code: `const {
  register,
  getValues,
  trigger,
  formState: { errors, isValid },
} = useForm({ mode: "onSubmit", defaultValues: { nickname: "", password: "", confirmPassword: "" } });

// 입력값은 DOM이 갖고, 칸에서 벗어날 때만 검사해 오류를 보여 준다
<TextField
  {...register("nickname", validationRules.nickname)}
  error={!!errors.nickname}
  onBlur={() => trigger("nickname")}
/>`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "마이프로필 수정",
            point: "문제 발견, 입력 최적화",
            mine: "개발자 도구의 리렌더링 하이라이트로 입력할 때마다 폼 전체가 다시 그려지는 것을 확인, react-hook-form 도입과 유효성 검사 시점(onBlur)을 직접 결정",
            ai: "정한 방식대로 코드 작성",
          },
        ],
      },
    ],
    result: [
      "입력한 글자 수만큼 폼이 다시 그려지던 문제가 사라졌습니다.",
      {
        type: "bars",
        title: "입력 칸 하나에 10자를 입력할 때 폼 렌더링 횟수 (useState → react-hook-form)",
        groups: [
          {
            bars: [
              { label: "개선 전", value: "21회", percent: 100, before: true },
              { label: "개선 후", value: "3~4회 (약 81~86%↓)", percent: 16.7 },
            ],
          },
        ],
      },
      {
        type: "note",
        text: "react-hook-form에서도 오류 안내나 버튼 활성화처럼 사용자에게 보여 줄 상태가 바뀌면 폼이 다시 그려집니다.",
      },
    ],
    learned: [
      "오늘 프로젝트에서 팀원이 쓰던 react-hook-form을 직접 적용하고 useState 방식과 비교하며, 유효성 검사 시점에 따라 리렌더링 횟수가 달라진다는 점을 배웠습니다. 이후 더 공부하며, 입력 칸마다 상태를 나누거나 비제어 컴포넌트로 만들면 라이브러리 없이도 리렌더링 범위를 줄일 수 있다는 점을 알게 됐습니다.",
    ],
  },
  {
    title: "체크박스를 누르면 아코디언까지 열리는 이벤트 버블링",
    summary: "체크박스의 클릭 이벤트가 상위 요소로 전달되지 않게 차단",
    tags: ["프론트엔드", "이벤트 처리"],
    video: { placeholder: "독서 기록 공유 모달, 체크박스 클릭 전후 비교", src: "/videos/bovo/episode-3.mp4" },
    thumbnail: { placeholder: "독서 기록 공유 모달", src: "/images/bovo/episode-3.webp" },
    problem: [
      "독서 토론방(채팅)의 기록 공유 모달에서는 체크박스로 공유할 기록을 고르고, 아코디언을 펼쳐 내용을 자세히 봅니다. 아코디언은 제목을 누르면 내용이 펼쳐지는 UI입니다.",
      "두 요소가 겹쳐 있어, 체크박스만 눌러도 기록이 선택되면서 아코디언까지 함께 열렸습니다.",
    ],
    cause: [
      "체크박스가 아코디언 제목(AccordionSummary) 안에 있었습니다. 안쪽 요소에서 일어난 이벤트가 바깥쪽 요소로 차례로 전달되는 것을 이벤트 버블링이라고 하는데, 체크박스의 클릭이 아코디언 제목까지 전달되어 두 동작이 함께 실행됐습니다.",
      "처음에는 체크박스의 onChange에서 전달을 막았지만 해결되지 않았습니다. 아코디언은 change가 아니라 click 이벤트로 열리기 때문입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "체크박스를 아코디언 밖의 형제 요소로 옮기는 방법도 있었지만, MUI를 최대한 활용하려고 Accordion 구조를 그대로 유지했습니다.",
          "대신 체크박스의 onClick에서 event.stopPropagation()을 호출해, 클릭이 아코디언 제목으로 전달되지 않게 했습니다.",
          "체크박스를 MemoCheckbox 컴포넌트로 분리해, 전달을 막는 일(onClick)과 선택 상태를 바꾸는 일(onChange)을 한곳에서 관리했습니다.",
        ],
      },
      {
        type: "code",
        code: `const MemoCheckbox = ({ checked, onChange }) => (
  <Checkbox
    checked={checked}
    onClick={(e) => e.stopPropagation()} // 클릭이 아코디언까지 전달되지 않게 막는다
    onChange={(e) => onChange(e.target.checked)} // 선택 상태만 바꾼다
  />
);

<Accordion expanded={expanded} onChange={handleAccordionChange}>
  <AccordionSummary>
    <MemoCheckbox checked={checked} onChange={handleCheckboxChange} />
    {/* … 기록의 질문 */}
  </AccordionSummary>
  {/* … 기록의 답변 */}
</Accordion>`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "독서 기록 공유 모달",
            point: "원인 파악, 방법 선택",
            mine: "체크박스와 아코디언이 함께 동작하는 문제를 발견해 이벤트 버블링이 원인임을 파악하고, MUI Accordion을 유지하면서 stopPropagation으로 막는 방법을 선택",
            ai: "정한 방식대로 코드 작성",
          },
        ],
      },
    ],
    result: [
      "체크박스는 기록 선택만, 아코디언 제목은 펼치기만 하도록 두 동작이 분리됐습니다.",
      {
        type: "table",
        title: "클릭했을 때의 동작",
        rows: [
          ["체크박스 클릭", "기록 선택과 아코디언 펼치기가 함께 실행", "기록 선택만 실행"],
          ["클릭 이벤트의 전달", "아코디언 제목까지 전달", "체크박스에서 멈춤"],
        ],
      },
    ],
    learned: [
      "개념으로만 알던 이벤트 버블링을 실제 문제로 경험했습니다. 당시에는 MUI를 최대한 활용하려 했지만, 지금이라면 체크박스를 아코디언 제목 밖의 형제 요소로 두어 클릭이 전달될 일이 없는 구조로 만들겠습니다.",
      "stopPropagation은 상위 요소에서 클릭을 받아 처리하는 로그 수집 같은 기능까지 막을 수 있어, 주의해서 써야 한다는 점도 배웠습니다.",
    ],
  },
];
