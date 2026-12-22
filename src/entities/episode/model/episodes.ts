import { agentblueprint } from "./agentblueprint.ts";
import { bovo } from "./bovo.ts";
import { oneul } from "./oneul.ts";
import { soridam } from "./soridam.ts";
import { spacelog } from "./spacelog.ts";
import type { Episode } from "./types.ts";

// 키는 프로젝트 slug
export const episodes: Record<string, Episode[]> = { oneul, soridam, bovo, agentblueprint, spacelog };
