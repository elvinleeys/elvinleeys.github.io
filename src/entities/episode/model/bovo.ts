import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const bovo: Episode[] = [
  {
    title: "여러 사람이 동시에 대화하는 토론방 통신 방식",
    summary: "이벤트 즉시 전달 · 끊겨도 자동 재연결",
    tags: ["프론트엔드", "실시간 통신"],
    video: { placeholder: "토론방 화면 녹화, 두 사용자 동시 대화" },
    thumbnail: { placeholder: "토론방 화면" },
    problem: ["여러 사용자가 동시에 대화하는 독서 토론방과 독서 기록 공유 기능이 필요했습니다."],
    cause: [
      "서버가 Spring이라 socket.io를 쓸 수 없었고, polling은 서버 부담과 지연이 걱정됐습니다. polling은 화면이 서버에 새 메시지가 있는지 일정 간격으로 계속 묻는 방식입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "SockJS를 검토했지만 백엔드와 협의해 WebSocket을 쓰기로 했고, 백엔드가 제안한 STOMP 규칙을 함께 적용했습니다.",
          "/topic/chatroom/{roomId}를 구독하고 /app/chatroom/{roomId}로 발행해, roomId로 방을 나눴습니다.",
          "reconnectDelay로 자동 재연결하고, heartbeat로 연결 상태를 확인했습니다.",
          "access token으로 연결을 인증하고, 독서 기록 공유 모달과 연동했습니다.",
          "공유 모달에서 checkbox를 누르면 accordion이 같이 열리던 문제는 e.stopPropagation()으로 이벤트 전파를 막았습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: STOMP 클라이언트 설정 예시]" },
    ],
    result: [
      "메시지가 바로 전달되고, 연결이 끊겨도 자동으로 다시 연결됩니다.",
      {
        type: "table",
        title: "통신 방식 비교",
        columns: ["항목", "Polling", "WebSocket + STOMP (채택)"],
        rows: [
          ["연결 방식", "주기적 HTTP 요청", "한 번 연결 후 양방향 유지"],
          ["서버 부하", "요청마다 처리 비용", "연결 유지만으로 최소 비용"],
          ["실시간성", "주기 간격만큼 지연", "이벤트 발생 즉시 전달"],
          ["재연결", "요청 재시작", "reconnectDelay"],
        ],
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "ngrok에선 되던 WebSocket이 EC2에서 실패",
    summary: "배포 환경에 따라 ws · wss가 정해짐을 확인",
    tags: ["배포", "실시간 통신"],
    video: { placeholder: "배포 환경별 연결 결과 캡처" },
    thumbnail: { placeholder: "배포 환경 비교" },
    problem: ["ngrok(HTTPS)에서는 wss로 정상 동작했지만, EC2에 실제로 배포하자 연결에 실패했습니다."],
    cause: [
      "HTTPS에서는 wss, 도메인 없는 HTTP(EC2)에서는 ws가 필요해 프로토콜이 맞지 않았습니다. wss는 암호화된 WebSocket, ws는 암호화되지 않은 WebSocket입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "EC2는 ws 경로를 유지하고, S3 배포 환경에서 정상 동작하는 것을 확인했습니다.",
          "Netlify(HTTPS)에서는 동작하지 않는 한계도 확인했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: 환경별 WebSocket 주소 설정 예시]" },
    ],
    result: [
      "S3 배포 환경에서 토론방이 정상 동작합니다.",
      {
        type: "table",
        title: "배포 환경별 결과",
        columns: ["환경", "프로토콜", "결과"],
        rows: [
          ["ngrok (HTTPS)", "wss", "정상 동작"],
          ["EC2 (도메인 없는 HTTP)", "ws", "정상 동작"],
          ["S3 배포", "ws", "정상 동작"],
          ["Netlify (HTTPS)", "wss 필요", "동작하지 않음"],
        ],
      },
      { type: "note", text: "도메인과 SSL 인증서를 적용해 wss로 전환하는 것은 남은 과제입니다." },
    ],
    learned: ["실시간 채팅을 구현하며 배포 환경(http, https)에 따라 ws와 wss가 결정된다는 점을 배웠습니다."],
  },
  {
    title: "요청마다 반복되던 토큰 처리",
    summary: "Axios interceptor로 첨부 · 재발급 자동화",
    tags: ["프론트엔드", "인증"],
    video: { placeholder: "네트워크 탭 캡처, 토큰 첨부와 재발급" },
    thumbnail: { placeholder: "네트워크 탭" },
    problem: [
      "access token이 만료되면 refresh token으로 다시 발급받아야 했고, 이 로직을 모든 요청 함수에 반복해 써야 해 코드 중복과 생산성 저하가 우려됐습니다.",
    ],
    cause: ["토큰 첨부와 재발급을 한곳에서 처리하는 구조가 없어, 요청 함수마다 같은 로직이 들어갔습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "Axios interceptor로 모든 요청에 access token을 자동으로 붙이고, base URL을 설정했습니다.",
          "토큰이 만료되면 refresh token으로 자동 재발급하고, 로그인과 회원가입 요청은 예외로 처리했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: Axios interceptor 예시]" },
    ],
    result: [
      "요청 코드가 크게 줄었고, 네트워크 탭에서 토큰 자동 첨부와 재발급이 동작하는 것을 확인했습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["토큰 처리", "요청 함수마다 검증, 재발급 로직 반복", "interceptor에서 공통 처리"],
          ["프론트엔드 담당자 부담", "요청마다 토큰 로직을 고려", "요청 코드에서 토큰 로직 제거"],
        ],
      },
      {
        type: "note",
        text: "남은 과제: 토큰을 Redux Toolkit과 sessionStorage에 이중으로 관리해 상태 불일치 위험이 있어, 로그인 유지 요구사항을 확정한 뒤 하나로 일원화해야 합니다.",
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "입력할 때마다 프로필 폼 전체가 다시 그려짐",
    summary: "React-Hook-Form으로 입력 칸만 갱신",
    tags: ["프론트엔드", "렌더링 성능"],
    video: { placeholder: "마이프로필 수정 화면, 리렌더링 하이라이트 캡처" },
    thumbnail: { placeholder: "마이프로필 수정 화면" },
    problem: ["마이프로필 수정 화면에서 한 칸을 입력하면 나머지 TextField도 함께 다시 그려졌습니다."],
    cause: [
      "개발자 도구의 리렌더링 하이라이트로 확인해 보니, 한 칸의 입력이 폼 전체의 다시 그리기로 이어지고 있었습니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "React-Hook-Form을 도입했습니다.",
          "유효성 검사는 입력 칸에서 벗어날 때(onBlur)만 하도록 시점을 정했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: React-Hook-Form 등록과 onBlur 검사 예시]" },
    ],
    result: [
      "입력할 때 폼 전체가 다시 그려지던 문제가 사라졌습니다.",
      {
        type: "checks",
        title: "적용 결과",
        items: ["폼 전체 리렌더링 제거", "onBlur 검사 때의 리렌더링은 사용자 안내를 위해 유지"],
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "번들이 큰 원인은 MUI import일까",
    summary: "624.86KB → 624.87KB · 실제 원인은 AdapterDayjs 181KB",
    measured: true,
    tags: ["프론트엔드", "번들 최적화", "가설 검증"],
    video: { placeholder: "Rollup Visualizer 캡처, 번들 구성 비교" },
    thumbnail: { placeholder: "번들 분석 화면" },
    problem: ["Rollup Visualizer에서 MUI 비중이 16.7%로 보여, MUI 때문에 번들이 커졌다고 의심했습니다."],
    cause: [
      "(가설) Named import 때문에 Tree Shaking이 적용되지 않았을 가능성이 있다고 판단했습니다. Tree Shaking은 쓰지 않는 코드를 번들에서 빼는 기능입니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "Named import를 경로 기반(path-based) import로 바꿨습니다.",
          "번들은 Rollup Visualizer, 성능은 Lighthouse 5회 평균, 크기는 Vite build로 확인했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: named import와 path-based import 비교]" },
    ],
    result: [
      "크기는 변하지 않았습니다. Vite와 Rollup에서는 Named import에도 이미 Tree Shaking이 적용되고 있었습니다. 대신 실제로 큰 부분은 AdapterDayjs(181KB)라는 것을 찾았습니다.",
      {
        type: "table",
        title: "변경 전후",
        columns: ["항목", "Before", "After"],
        rows: [
          ["Main Bundle", "624.86 KB", "624.87 KB (변화 없음)"],
          ["gzip", "199.05 KB", "200.61 KB (변화 없음)"],
          ["MUI 비중", "16.87%", "17.04% (변화 없음)"],
        ],
      },
      {
        type: "table",
        title: "Lighthouse 5회 평균",
        columns: ["화면", "LCP", "Score"],
        rows: [
          ["Service Info", "약 4.0s", "82~84"],
          ["MyPage", "약 4.7s", "76~77"],
          ["MyProfileEdit", "약 4.6s", "76~78"],
        ],
      },
      { type: "note", text: "다음 개선안: AdapterDayjs lazy loading과 vendor chunk 분리" },
    ],
    learned: ["추측에 기댄 개선이 위험하다는 점을 배웠습니다."],
  },
];
