import type { Writer } from "../agent.js";
/**
 * Keeps the harness's hook entries in the project's Claude Code settings: one per moment in use, and before an action
 * one more on the tools that change a file, which refuses while the harness program cannot be started.
 * Every entry starts the one script the writer plans beside them, which works in a copy with nothing installed.
 * Puts each skill it is handed where Claude Code reads a project's skills, file by file.
 */
export declare const writer: Writer;
