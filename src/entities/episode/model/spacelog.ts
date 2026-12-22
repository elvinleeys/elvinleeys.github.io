import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const spacelog: Episode[] = [
  {
    title: "메모 자동 저장에서 옛 요청이 새 메모를 덮어씀",
    summary: "저장 요청을 순서대로 1개씩 처리",
    tags: ["프론트엔드", "자동 저장"],
    video: { placeholder: "메모 입력 화면 녹화, 저장 요청 순서 비교" },
    thumbnail: { placeholder: "메모 입력 화면" },
    problem: [
      "메모는 입력 0.7초 뒤, 칸 밖 클릭, 화면 이동, 닫기 때 자동 저장됩니다 (PATCH /api/records/{id}).",
      "저장 요청이 겹치면 늦게 도착한 옛 요청이 새로 쓴 메모를 덮어썼습니다.",
    ],
    cause: [
      "저장할 때마다 따로 fetch를 보내, 보낸 순서와 도착 순서가 다를 수 있었습니다. 이런 문제를 경쟁 상태(race condition)라고 합니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "RecordDetail.tsx에서 저장 요청을 promise 큐(useRef<Promise<void>>)에 줄 세워, 앞 저장이 끝난 뒤 다음 저장을 실행하게 했습니다.",
          "함께 해결: 기록과 그룹을 조인할 때 외래 키(FK)가 두 개라 생긴 모호 오류는 외래 키 이름을 명시해 고쳤습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: promise 큐 예시]" },
    ],
    result: [
      "한 기록의 저장은 순서대로 1개씩 처리되어, 마지막 입력이 마지막에 저장됩니다.",
      {
        type: "table",
        title: "구조 변화",
        columns: ["항목", "전", "후"],
        rows: [
          ["저장 방식", "저장마다 독립 fetch", "한 기록의 저장은 순서대로 1개씩"],
          ["도착 순서", "보낸 순서와 다를 수 있음", "마지막 입력이 마지막에 저장됨"],
        ],
      },
    ],
    learned: ["자동 저장처럼 같은 자원에 연속 쓰기가 생기는 곳은 '마지막 요청이 이긴다'를 직접 보장해야 합니다."],
  },
  {
    title: "기록 자동화가 비밀값 유출 통로가 됨",
    summary: "prompt hook으로 비밀값 제외 · 노출 키 교체",
    tags: ["보안", "hook"],
    video: { placeholder: "prompt hook 실행 결과 캡처" },
    thumbnail: { placeholder: "hook 실행 결과" },
    problem: [
      "작업 기록 자동화가 채팅 내용을 GitHub에 올리는 구조였습니다.",
      "채팅에 붙인 보고에 WORKER_SECRET 원문이 들어 있는 것을 발견했습니다.",
    ],
    cause: ["기록 자동화가 채팅 원문을 그대로 저장해, 저장 전에 비밀값을 거르는 단계가 없었습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "prompt 비밀값 필터 hook(#141)을 만들어, secrets.mjs로 비밀 환경변수 값, 긴 16진수, sk- 키, JWT를 판별했습니다.",
          "비밀값이 든 prompt는 통째로 빼고, 뺀 개수만 출력하게 했습니다.",
          "이미 노출된 값은 Render와 Vercel에서 교체했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: secrets.mjs 판별 규칙 예시]" },
    ],
    result: [
      "기록을 저장하기 전에 비밀값을 판별해, 해당 prompt를 기록에서 제외합니다.",
      {
        type: "table",
        title: "구조 변화",
        columns: ["항목", "전", "후"],
        rows: [
          ["기록 저장", "채팅 원문을 그대로 기록", "저장 전 비밀값 판별, 해당 prompt 제외"],
          ["판별 대상", "없음", "환경변수 값, 긴 16진수, sk- 키, JWT"],
          ["노출 대응", "노출 여부를 알 수 없음", "제외 개수 출력, 노출된 키는 교체"],
        ],
      },
    ],
    learned: [
      "기록 자동화는 편리한 만큼 비밀값이 새는 통로가 될 수 있어, 저장 전에 거르는 장치가 필요하다는 점을 배웠습니다.",
    ],
  },
  {
    title: "손으로 옮기던 이슈와 보드",
    summary: "계획 승인 → In progress · 머지 → Done 자동 전환",
    measured: true,
    tags: ["협업 자동화", "hook"],
    video: { placeholder: "GitHub 보드 자동 전환 캡처" },
    thumbnail: { placeholder: "GitHub 보드" },
    problem: [
      "팀 전원이 Claude Code로 작업하면서 이슈 생성과 보드 이동이 자주 빠졌습니다.",
      "'기록해 주세요' 같은 스킬 지침은 에이전트가 지키지 않았습니다.",
    ],
    cause: ["규칙이 스킬 설명(지침)에만 있어, 지킬지 말지가 에이전트에게 맡겨져 있었습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "plan-issue hook(#24)을 만들어, 계획을 승인하면 담당 이슈를 만들고 보드를 In progress로, 머지하면 Done으로 옮기게 했습니다.",
          "세션을 시작하면 브랜치와 이슈를 안내하고, 파일을 수정하면 Prettier와 ESLint가 자동으로 실행되게 했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: plan-issue hook 예시]" },
    ],
    result: [
      "사람이 챙기지 않아도 이슈와 보드가 작업 흐름에 맞춰 자동으로 바뀝니다.",
      {
        type: "table",
        title: "구조 변화",
        columns: ["항목", "전", "후"],
        rows: [
          ["이슈, 보드 관리", "사람이 직접 챙김, 자주 누락", "계획 승인 시 자동 생성, 머지 시 Done"],
          ["규칙 전달 방식", "스킬 설명(지침)에 의존", "이벤트에 묶인 hook이 실행"],
        ],
      },
    ],
    learned: ["반드시 일어나야 하는 일은 스킬(지침)보다 hook(이벤트에 묶인 실행)이 확실했습니다."],
  },
  {
    title: "계속 길어지는 인수인계 문서",
    summary: "최근 3일 기준 · node --test 7개 통과",
    tags: ["협업 자동화", "hook"],
    video: { placeholder: "handoff-check 실행 결과 캡처" },
    thumbnail: { placeholder: "인수인계 문서" },
    problem: ["인수인계 문서가 계속 길어져, 세션마다 토큰이 낭비됐습니다."],
    cause: ["문서에 무엇을 남기고 얼마나 오래 둘지 정한 기준이 없었습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "handoff-check hook(#98)을 만들어, 최근 3일 내용만 유지하게 했습니다.",
          "에러, 코드 위치, 실패한 접근이 빠져 있으면 exit 2로 저장을 막게 했습니다. exit 2는 hook이 작업을 멈추게 하는 종료 코드입니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: handoff-check 검사 조건 예시]" },
    ],
    result: [
      "인수인계 문서는 최근 3일만 유지되고, 필수 항목이 없으면 저장되지 않습니다.",
      {
        type: "table",
        title: "구조 변화",
        columns: ["항목", "전", "후"],
        rows: [["인수인계 문서", "계속 길어짐", "최근 3일만 유지, 필수 항목 없으면 저장 차단"]],
      },
      { type: "checks", title: "검증", items: ["handoff-check node --test 7개 통과"] },
    ],
    learned: ["규칙 위반은 저장 직후 검사로 막아, 사람이 챙기지 않아도 흐름이 유지되게 했습니다."],
  },
  {
    title: "문서에만 있던 FSD 구조 규칙",
    summary: "위반 임시 파일에서 ESLint 에러 6개 검출",
    tags: ["프론트엔드", "구조 규칙"],
    video: { placeholder: "ESLint 에러 캡처, 위반 임시 파일" },
    thumbnail: { placeholder: "ESLint 결과" },
    problem: [
      "여러 명이 AI와 화면을 빠르게 만들면서 폴더 구조, any, 인라인 style 규칙이 쉽게 무너졌습니다.",
      "규칙은 문서에만 있었고, 서버 코드는 src/lib에 모여 있었습니다.",
    ],
    cause: ["규칙을 어겨도 작업을 멈추게 하는 장치가 없었습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "FSD 층을 구성하고, pages 층은 Next.js Pages Router와 이름이 겹쳐 views로 바꿨습니다.",
          "eslint.config.mjs에서 any, style 속성, FSD import 방향 위반을 에러로 처리했습니다.",
          "파일을 수정할 때마다 ESLint로 FSD 규칙을 검증하게 했습니다.",
          "web-fsd.md 규칙과 /fsd-slice 스킬로 새 슬라이스를 규칙대로 만들게 했습니다.",
        ],
      },
      { type: "code", code: "[핵심 코드: eslint.config.mjs FSD import 규칙 예시]" },
    ],
    result: [
      "규칙을 어긴 임시 파일로 확인하자 ESLint 에러 6개가 검출됐고, 새 화면이 같은 모양으로 쌓입니다.",
      {
        type: "table",
        title: "구조 변화",
        columns: ["항목", "전", "후"],
        rows: [
          ["규칙 위치", "문서에만 존재", "린트 에러 + 스킬로 생성"],
          ["서버 코드", "src/lib에 모여 있음", "shared/api로 이동, 층 간 import 방향 고정"],
          ["새 화면", "사람마다 다른 구조", "record-detail, chat-panel 등 같은 모양으로 쌓임"],
        ],
      },
      { type: "note", text: "운영 중 발견: server-only 코드가 클라이언트 번들에 딸려 와 views/home/api로 옮겼습니다." },
    ],
    learned: ["규칙은 문서보다 린트와 스킬처럼 '어기면 멈추는 장치'로 둘 때 지켜졌습니다."],
  },
];
