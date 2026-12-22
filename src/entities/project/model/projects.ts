import { agentblueprint } from "./agentblueprint.ts";
import { bovo } from "./bovo.ts";
import { oneul } from "./oneul.ts";
import { soridam } from "./soridam.ts";
import { spacelog } from "./spacelog.ts";
import type { Project } from "./types.ts";

// 배열 순서 = 번호 = 이전/다음 순서. 오래된 순으로 둔다.
export const projects: Project[] = [oneul, soridam, bovo, agentblueprint, spacelog];
