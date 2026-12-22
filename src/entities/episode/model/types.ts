export type Episode = {
  title: string;
  summary: string; // 목록에 보이는 결과 한 줄
  measured?: boolean; // 측정한 수치가 있으면 summary를 강조색으로 표시
  tags: string[];
  // src를 비워 두면 placeholder 글이 회색 칸에 보인다. 파일을 public/에 넣고 src에 경로를 적으면 바뀐다.
  video: { placeholder: string; src?: string };
  thumbnail: { placeholder: string; src?: string };
  problem: Block[];
  cause: Block[];
  solution: Block[];
  result: Block[];
  learned: Block[];
};

// 글자만 적으면 본문 문단이 된다
export type Block =
  | string
  | { type: "aside"; text: string } // 흐린 본문
  | { type: "note"; text: string } // 흐린 작은 글씨
  | { type: "steps"; items: string[] }
  | { type: "code"; code: string }
  | { type: "table"; title: string; columns?: [string, string, string]; rows: [string, string, string][] } // 기본 제목: 항목, 개선 전, 개선 후
  | { type: "bars"; title: string; groups: { title?: string; bars: Bar[] }[] }
  | { type: "checks"; title: string; items: string[] }
  | { type: "roles"; rows: { feature: string; point: string; mine: string; ai: string }[] }; // 내가 한 일, AI가 한 일

export type Bar = { label: string; value: string; percent: number; before?: boolean }; // percent: 막대 길이 0~100
