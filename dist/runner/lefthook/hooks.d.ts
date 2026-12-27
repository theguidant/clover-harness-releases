import type { Condition } from "../../conditions/condition.js";
/**
 * Git's hooks, for the git hooks the lefthook file uses. Setup writes each hook file itself.
 * They live in git's own folder, which no clone brings along, so every copy of a project needs them installed.
 * A hook file setup did not write and lefthook's own install did not write either is a person's: setup does not overwrite it.
 */
export declare function gitHooks(hookNames: readonly string[]): Condition;
/** Whether git's hooks let a commit through in a work folder without the harness. All work folders of a repository share the hooks, so one file beside them says it for all. */
export declare function letUnreachedIn(projectDir: string, lets: boolean): void;
