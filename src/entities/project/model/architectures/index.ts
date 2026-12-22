import { agentblueprint } from "./agentblueprint.ts";
import { bovo } from "./bovo.ts";
import { oneul } from "./oneul.ts";
import { soridam } from "./soridam.ts";
import { spacelog } from "./spacelog.ts";
import type { Architecture } from "../types.ts";

export const architectures: Record<string, Architecture> = { oneul, soridam, bovo, agentblueprint, spacelog };
