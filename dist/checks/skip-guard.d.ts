import type { CommandJudge } from "./command-judge.js";
import { type Check } from "./check.js";
/**
 * Refuses a shell command that would get round git's checks at a commit, such as `git commit --no-verify`,
 * as the given tool reads it: the command itself, then each shell script it names, before any of it runs.
 * The tool only gets what can run something, so a file or a message that mentions the flag is let through.
 * A text the tool cannot read is refused only when it mentions a commit, a push or git's hook settings.
 */
export declare function skipGuard(judge: CommandJudge): Check;
