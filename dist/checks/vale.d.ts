import { type RunProgram } from "../tools/run.js";
import type { ProseLinter } from "./prose-linter.js";
/** How long the linter may take: on a text, and on files. */
interface Limits {
    textMs: number;
    filesMs: number;
}
/**
 * Vale as the prose linter. Its program is started through the given runner, in the given environment
 * without Vale's own variables.
 */
export declare function vale(run: RunProgram, env: NodeJS.ProcessEnv, limits?: Limits): ProseLinter;
export {};
