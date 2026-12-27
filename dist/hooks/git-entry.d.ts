import { type HookOutput } from "../agents/agent.js";
import type { CheckContext } from "../checks/check.js";
export interface GitCheckInput {
    /** The name of the item whose check git wants run. */
    item: string;
    moment: string;
    projectDir: string;
    /** The index git named to its hook: the one the commit is made from. Nothing when git named none. */
    index?: string | undefined;
    /** For the commit's message: the file git wrote it to, as git named it. */
    given?: string | undefined;
    /** The environment the hook runs in, which carries the marks an agent sets on the commands it runs. */
    env: NodeJS.ProcessEnv;
}
/**
 * What git's hooks call before any check: can the checks run in this project at all?
 * They cannot without a lock to trust, because the lock says which checks are on.
 * Asked once, so a setup that is not right is told once and not by every check.
 */
export declare function runReady(projectDir: string, context: CheckContext): HookOutput;
/** A commit in a work folder the harness has not reached yet: the folder, and the one of the same project that has the harness. */
export interface UnreachedInput {
    moment: string;
    folder: string;
    home: string;
    index: string | undefined;
}
/**
 * What git's hooks call in a work folder without the harness, while the project is being brought in line with it: the
 * checks that need nothing of the harness's there, by the lock of the folder that has it. It writes nothing in the folder.
 * With none of them on, it says that nothing was checked.
 */
export declare function runUnreached({ moment: named, folder, home, index }: UnreachedInput, context: CheckContext): HookOutput;
/**
 * The program git's hooks call, through the runner, once per check that is on.
 * A check that blocks refuses the commit with its own words. A project whose lock cannot be used,
 * or whose runner file names a check that is not on, has a setup that is not right, and is told so.
 * Anything else that goes wrong refuses the commit too, as a fault of the harness: never silent, never let through.
 */
export declare function runGitCheck(input: GitCheckInput, context: CheckContext): HookOutput;
