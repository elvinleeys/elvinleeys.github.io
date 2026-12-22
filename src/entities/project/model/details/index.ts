import { agentblueprint } from "./agentblueprint.ts";
import { bovo } from "./bovo.ts";
import { oneul } from "./oneul.ts";
import { soridam } from "./soridam.ts";
import { spacelog } from "./spacelog.ts";
import type { ProjectDetail } from "../types.ts";

export const projectDetails: Record<string, ProjectDetail> = { oneul, soridam, bovo, agentblueprint, spacelog };
