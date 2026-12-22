import type { Episode } from "./types.ts";

// 배열 순서 = 화 번호. 뒤에 추가하면 목록과 이전/다음 화가 자동으로 맞춰진다.
export const spacelog: Episode[] = [
  {
    title: "직접 만들어야 해서 자주 빠지던 GitHub 이슈",
    summary: "계획을 승인하면 이슈 생성과 보드 등록을 자동으로 처리",
    tags: ["협업 자동화", "hook"],
    video: { placeholder: "계획 승인 후 GitHub 이슈 자동 생성 화면", src: "/videos/spacelog/episode-1.mp4" },
    thumbnail: { placeholder: "GitHub 보드", src: "/images/spacelog/episode-1.webp" },
    problem: [
      "진행 중인 작업을 공유하려면 GitHub 프로젝트 탭에 이슈를 직접 만들어 관리해야 했습니다.",
      "팀원마다 GitHub에 익숙한 정도가 달라 꾸준히 기록하기 어려웠고, 누가 무엇을 하고 있는지 확인하기 어려웠습니다.",
    ],
    cause: ["이슈 작성이 개발 흐름과 떨어진 별도의 일이어서, 사람이 매번 기억하고 직접 입력해야 했습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "팀원 모두 Claude Code로 작업하므로, 코드를 쓰기 전에 거치는 plan mode를 이슈를 만드는 시점으로 정했습니다. plan mode는 파일을 고치지 않고 계획만 세우는 읽기 전용 모드입니다.",
          "계획을 승인하면 PostToolUse hook이 실행되게 했습니다. hook은 정해진 시점에 자동으로 실행되는 스크립트입니다.",
          "hook이 계획의 제목과 내용으로 이슈를 만들고, 담당자를 본인으로 지정해 보드의 In progress 칸에 넣습니다.",
          "이슈 생성에 실패하면 이유만 알리고, 하던 작업은 막지 않게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `// .claude/settings.json: 계획이 승인된 직후(ExitPlanMode) 실행한다
"PostToolUse": [
  {
    "matcher": "ExitPlanMode",
    "hooks": [{ "type": "command", "command": "node …/plan-issue.mjs" }]
  }
]

// plan-issue.mjs: 승인된 계획으로 이슈를 만든다
const title = (heading ?? plan.trim().split("\\n")[0]).trim().slice(0, 200);
url = gh(["issue", "create", "--title", title, "--body-file", "-", "--assignee", "@me"], body);
// … 만든 이슈를 보드의 In progress 칸에 추가`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "이슈 자동 생성",
            point: "필요성 판단, 실행 시점 결정",
            mine: "팀원의 숙련도 차이로 이슈 기록이 이어지기 어렵다고 판단해, 계획이 확정되면 코드를 쓰기 전에 이슈가 만들어지도록 지시",
            ai: "PostToolUse hook과 GitHub 연동 코드 작성",
          },
        ],
      },
    ],
    result: [
      "계획을 승인하기만 하면 이슈가 만들어져, 따로 입력하지 않아도 팀이 진행 중인 작업을 확인할 수 있습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["이슈 생성", "프로젝트 탭에서 직접 작성", "계획 승인 시 자동 생성"],
          ["담당자와 진행 상태", "직접 지정", "본인, In progress로 자동 지정"],
        ],
      },
      {
        type: "note",
        text: "PR 설명에 'Closes #이슈 번호'를 적고 병합하면 이슈가 닫히고, GitHub 프로젝트의 자동화 기능이 Done 칸으로 옮깁니다.",
      },
    ],
    learned: ["반드시 일어나야 하는 일은 스킬(지침)보다 hook(이벤트에 묶인 실행)이 확실했습니다."],
  },
  {
    title: "세션이 끊기면 사라지는 작업 맥락",
    summary: "인수인계, 프롬프트, 위임 기록을 스킬 하나로 저장",
    tags: ["협업 자동화", "skill"],
    video: { placeholder: "/daily 스킬 실행 화면", src: "/videos/spacelog/episode-2.mp4" },
    thumbnail: { placeholder: "/daily 실행 결과", src: "/images/spacelog/episode-2.webp" },
    problem: [
      "Claude Code의 토큰 한도를 넘으면 세션이 끊겼습니다. 새 세션은 이전 대화를 모르기 때문에, 어디까지 했고 무엇이 막혔는지 다시 설명해야 했습니다.",
    ],
    cause: ["작업 맥락이 대화 안에만 있고, 다음 세션이 읽을 수 있는 문서로 남지 않았습니다."],
    solution: [
      {
        type: "steps",
        items: [
          "남길 내용을 나누어 스킬을 각각 만들었습니다. 스킬은 자주 하는 작업의 절차를 적어 두고 명령어로 불러 쓰는 기능입니다.",
          "/handoff는 한 일, 막힌 곳, 실패한 접근, 다음 할 일을, /prompt는 보낸 프롬프트를, /log는 AI에게 맡긴 작업을 기록합니다.",
          "매번 스킬을 하나씩 실행하는 반복을 줄이려고, 완료한 기능을 적는 /readme까지 묶어 한 번에 실행하는 /daily 스킬로 통합했습니다.",
          "인수인계 문서가 길어져 토큰을 낭비하지 않도록, hook이 최근 날짜 3개만 남기고 나머지는 보관 폴더로 옮기게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `# .claude/skills/daily/SKILL.md
아래 4개 스킬을 순서대로 실행한다.

| 순서 | 스킬     | 기록 위치                |
| 1    | /readme  | docs/readme/<본인>.md    |
| 2    | /log     | docs/위임로그/<본인>.md  |
| 3    | /handoff | docs/handoff/<본인>.md   |
| 4    | /prompt  | prompts/<본인>.md        |

- 오늘 커밋, 변경, PR 조회 결과는 다시 조회하지 말고 재사용한다
- 실패한 스킬이 있어도 나머지는 계속 실행하고, 마지막에 원인을 알린다`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "작업 기록 스킬",
            point: "기록 항목 결정, 통합 판단",
            mine: "세션이 끊겨도 이어서 작업하는 데 필요한 기록을 정하고, 반복 입력을 줄이기 위해 하나의 스킬로 통합하도록 지시",
            ai: "정한 항목대로 스킬 문서와 검사 hook 작성",
          },
        ],
      },
    ],
    result: [
      "명령어 하나로 하루의 기록을 모두 남기고, 새 세션은 인수인계 문서를 읽어 작업을 이어 갈 수 있습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["작업 맥락", "세션이 끊기면 사라짐", "문서로 남아 다음 세션에서 확인"],
          ["기록 방법", "스킬을 하나씩 실행", "/daily로 4개를 한 번에 실행"],
          ["인수인계 문서", "계속 길어짐", "최근 날짜 3개만 유지"],
        ],
      },
    ],
    learned: [{ type: "aside", text: "[작성]" }],
  },
  {
    title: "프롬프트에 섞여 들어간 서버 비밀 키",
    summary: "기록 전 비밀값 제외, .env 커밋 차단",
    tags: ["보안", "hook"],
    video: { placeholder: ".env 커밋 차단과 비밀값 제외 실행 화면", src: "/videos/spacelog/episode-3.mp4" },
    thumbnail: { placeholder: ".env 커밋 차단", src: "/images/spacelog/episode-3.webp" },
    problem: [
      "보낸 프롬프트를 자동으로 기록해 GitHub에 올리고 있었는데, 제가 실제 Worker 서버의 URL과 비밀 키를 프롬프트에 넣는 실수를 했습니다. 프롬프트에 들어간 키는 Render와 Vercel에서 새 값으로 교체했습니다.",
      "Claude Code가 작업하면서 비밀값이 들어 있는 .env 파일을 직접 읽으려는 시도도 있었습니다.",
      "다른 팀원도 같은 실수를 하거나 .env 파일을 올릴 수 있어, 사람의 주의에만 기대지 않는 방지책이 필요했습니다.",
    ],
    cause: [
      "프롬프트 원문을 그대로 저장해, 비밀값을 걸러 내는 단계가 없었습니다.",
      ".env 파일은 .gitignore로 제외하지만, 설정이 빠지거나 git add -f로 강제 추가하면 막지 못합니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "프롬프트를 기록하기 전에 비밀값이 있는지 검사하게 했습니다. SECRET, KEY, TOKEN 같은 이름에 붙은 값, 32자 이상의 16진수, sk-로 시작하는 키, JWT를 찾습니다.",
          "비밀값이 있으면 일부만 가리지 않고 그 프롬프트를 통째로 제외합니다. 규칙이 놓친 조각이 남지 않게 하기 위해서입니다.",
          "Claude Code가 git add, commit, push를 실행하기 직전에 PreToolUse hook이 .env 파일이 포함됐는지 확인하고, 있으면 명령을 차단합니다. 예시 파일인 .env.example만 허용합니다.",
        ],
      },
      {
        type: "code",
        code: `// secrets.mjs: 하나라도 맞으면 그 프롬프트는 기록하지 않는다
const PATTERNS = [
  /\\b[\\w-]*(secret|key|token|password|passwd|private)[\\w-]*\\s*[=:]\\s*["']?[^\\s"'\`*]{8,}/i,
  /\\b[0-9a-f]{32,}\\b/i, // 32자 이상 16진수
  /\\bsk-[A-Za-z0-9_-]{16,}/, // sk- 키
  /\\beyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}\\./, // JWT
];
export const looksSecret = (text) => PATTERNS.some((p) => p.test(text));

// block-env.mjs: 실제로 추가될 파일을 미리 확인해 .env가 있으면 막는다
if (sub === "add") {
  lines(git("add", "--dry-run", ...args)).forEach((l) => {
    const f = l.replace(/^add '(.*)'$/, "$1");
    if (isEnv(f)) found.add(f);
  });
}
// … commit, push도 확인
if (found.size) process.exit(2); // 명령 실행 차단`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "비밀값 보호",
            point: "재발 방지",
            mine: "제 실수로 비밀 키가 프롬프트에 들어간 뒤 값을 교체하고, 팀원이 같은 실수를 하지 않도록 기록 전 검사와 .env 커밋 차단을 지시",
            ai: "비밀값 판별 규칙과 .env 차단 hook 작성",
          },
        ],
      },
    ],
    result: [
      "비밀값이 있는 프롬프트는 문서에 저장되지 않고, .env 파일은 .gitignore와 hook이 이중으로 막습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["프롬프트 기록", "원문을 그대로 저장", "비밀값이 있으면 통째로 제외"],
          [".env 파일", ".gitignore에만 의존", ".gitignore + 커밋 차단 hook"],
          ["강제 추가(git add -f)", "막지 못함", "명령 실행 전에 차단"],
        ],
      },
      {
        type: "note",
        text: "남은 과제: 차단 hook은 Claude Code가 실행하는 git 명령만 검사합니다. Claude Code가 .env를 읽는 것은 막지 않으므로, 권한 설정(permissions.deny)에 읽기 금지 규칙을 추가해야 합니다. 터미널에 직접 입력한 git 명령은 .gitignore만 막아 줍니다.",
      },
    ],
    learned: [
      "기록 자동화는 편리한 만큼 비밀값이 새는 통로가 될 수 있어, 저장 전에 거르는 장치가 필요하다는 점을 배웠습니다.",
    ],
  },
  {
    title: "늦게 끝난 이전 저장이 새 메모를 덮어쓰는 자동 저장",
    summary: "Promise 큐로 저장 요청을 순서대로 처리",
    tags: ["프론트엔드", "자동 저장"],
    video: { placeholder: "메모 입력 화면 녹화, 저장 요청 순서 비교", src: "/videos/spacelog/episode-4.mp4" },
    thumbnail: { placeholder: "메모 입력 화면", src: "/images/spacelog/episode-4.webp" },
    problem: [
      "기록 상세의 메모는 입력을 멈추고 0.7초가 지나면 자동으로 저장됩니다. 입력 칸 밖을 누르거나 화면을 닫을 때도 저장됩니다.",
      "앞의 저장이 끝나기 전에 다음 저장이 시작되면, 늦게 끝난 이전 요청이 최신 메모를 옛 내용으로 덮어쓸 수 있었습니다.",
    ],
    cause: [
      "저장할 때마다 요청을 바로 보내, 보낸 순서와 서버에서 처리가 끝나는 순서가 달라질 수 있었습니다. 이렇게 실행 순서에 따라 결과가 달라지는 문제를 경쟁 상태(race condition)라고 합니다.",
    ],
    solution: [
      {
        type: "steps",
        items: [
          "저장 요청을 Promise 큐에 넣어, 앞의 저장이 끝난 뒤에 다음 저장을 보내게 했습니다. 큐는 먼저 들어온 일을 먼저 처리하는 줄입니다.",
          "저장할 내용은 줄을 설 때가 아니라 요청을 보내는 순간에 읽어, 기다리는 동안 더 입력한 글자까지 저장되게 했습니다.",
          "이미 저장한 내용과 같으면 요청을 보내지 않게 했습니다.",
        ],
      },
      {
        type: "code",
        code: `const queue = useRef<Promise<void>>(Promise.resolve());

const saveMemo = useCallback(() => {
  // 앞의 저장이 끝난 뒤에 실행한다
  queue.current = queue.current.then(async () => {
    const value = latest.current; // 보내는 순간의 최신 메모
    if (value === saved.current) return; // 바뀐 내용이 없으면 보내지 않는다

    const res = await updateRecord(id, { original_context: value });
    if (res.ok) saved.current = value;
  });
  return queue.current;
}, [id]);`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "메모 자동 저장",
            point: "문제 판단",
            mine: "이전 저장이 늦게 끝나면 새 메모를 덮어쓸 수 있는 경쟁 상태를 없애야 한다고 판단",
            ai: "저장 요청을 Promise 큐로 순서대로 처리하는 코드 작성",
          },
        ],
      },
    ],
    result: [
      "한 화면에서 보낸 저장 요청은 한 번에 하나씩 처리되어, 마지막에 입력한 내용이 마지막에 저장됩니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["저장 요청", "앞의 저장을 기다리지 않고 전송", "앞의 저장이 끝난 뒤 전송"],
          ["요청이 겹칠 때", "이전 내용이 최신 메모를 덮어쓸 수 있음", "마지막 입력이 최종 저장됨"],
        ],
      },
    ],
    learned: ["자동 저장처럼 같은 자원에 연속 쓰기가 생기는 곳은 '마지막 요청이 이긴다'를 직접 보장해야 합니다."],
  },
  {
    title: "AI로 빠르게 만들수록 흐트러지는 코드 규칙",
    summary: "CLAUDE.md의 규칙을 ESLint 오류로 강제",
    tags: ["프론트엔드", "구조 규칙"],
    video: { placeholder: "규칙을 어긴 코드의 ESLint 오류 화면", src: "/videos/spacelog/episode-5.mp4" },
    thumbnail: { placeholder: "ESLint 결과", src: "/images/spacelog/episode-5.webp" },
    problem: [
      "여러 팀원이 AI로 화면을 빠르게 만들면 타입, 폴더 구조, 스타일 규칙이 쉽게 흐트러질 수 있었습니다. 화면을 본격적으로 만들기 전에 기준을 정해야 했습니다.",
    ],
    cause: ["문서에 적은 규칙은 안내일 뿐이어서, 사람이나 AI가 어겨도 작업이 그대로 진행됩니다."],
    solution: [
      {
        type: "steps",
        items: [
          "CLAUDE.md에 any 타입과 inline style 금지, FSD 폴더 구조를 명시했습니다. CLAUDE.md는 Claude Code가 작업 전에 읽는 규칙 문서이고, FSD는 코드를 역할별 층으로 나누는 구조입니다.",
          "같은 규칙을 ESLint에도 넣어, 어기면 경고가 아니라 오류가 나게 했습니다. 아래 층이 위 층을 import하는 것도 오류로 처리합니다.",
          "Claude Code가 파일을 고칠 때마다 hook이 Prettier와 ESLint를 실행하고, 남은 오류를 Claude Code에 돌려주어 바로 고치게 했습니다.",
          "새 폴더를 규칙대로 만드는 /fsd-slice 스킬도 추가했습니다.",
        ],
      },
      {
        type: "code",
        code: `// eslint.config.mjs
"@typescript-eslint/no-explicit-any": "error",

// 웹: inline style 금지
"no-restricted-syntax": [
  "error",
  {
    selector: "JSXAttribute[name.name='style']",
    message: "인라인 style 대신 Tailwind 클래스와 globals.css 토큰을 쓰세요",
  },
],

// FSD: 아래 층은 위 층을 import할 수 없다
...upper.map((l) => ({
  group: [\`@/\${l}\`, \`@/\${l}/**\`],
  message: \`\${layer} 층은 위 층(\${l})을 import할 수 없습니다 (FSD)\`,
})),`,
      },
      {
        type: "roles",
        rows: [
          {
            feature: "코드 규칙",
            point: "기준 설계",
            mine: "FSD 구조와 any 타입, inline style 금지를 규칙으로 정하고, 파일을 고칠 때마다 ESLint로 검증하도록 지시",
            ai: "ESLint의 FSD 세부 규칙과 자동 검사 hook 작성",
          },
        ],
      },
    ],
    result: [
      "규칙을 어기면 바로 오류가 나므로, 여러 팀원이 AI로 만들어도 같은 기준을 유지할 수 있습니다.",
      {
        type: "table",
        title: "구조 변화",
        rows: [
          ["규칙의 위치", "대부분 문서에만 존재", "CLAUDE.md + ESLint"],
          ["규칙을 어겼을 때", "그대로 진행", "오류 발생, 바로 수정"],
          ["검사 시점", "사람이 확인할 때", "파일을 고칠 때마다 자동"],
        ],
      },
      { type: "checks", title: "검증", items: ["규칙을 어긴 임시 파일에서 ESLint 오류 6개 검출"] },
    ],
    learned: ["규칙은 문서보다 린트와 스킬처럼 '어기면 멈추는 장치'로 둘 때 지켜졌습니다."],
  },
];
