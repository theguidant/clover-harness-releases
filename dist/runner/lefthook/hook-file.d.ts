/** A hook file may be run by its owner, its group and everyone, as git's own sample hooks may. */
export declare const RUNNABLE = 493;
/**
 * The file beside git's hooks that lets a commit through where the start script is not there yet (decision-164). It names
 * the folder that has the harness, whose checks that run anywhere look at such a commit first.
 */
export declare const LETS_THROUGH = "clover-harness-setup-mode";
/**
 * The hook file setup writes for one git hook. git runs it in the top folder of the work tree, so it starts the
 * project's start script by its path from there, and that script starts the harness program. The file names no version
 * and no place of the program, so it stays right when the project moves to another version of the harness: git's
 * hooks are in no clone, and each copy of a project would else need setup again after every such move.
 * When the start script is not there, as on a branch from before the harness, it says so in one sentence and refuses.
 * While the project is being brought in line with the harness, it hands a commit there to the harness of the folder that
 * has it, and only warns when that one is gone.
 */
export declare function hookText(hookName: string): string;
/**
 * Whether the system lets this file be run. git skips a hook file that may not be run.
 * Node answers this question by throwing, so that is the answer here and no failure.
 * Where files carry no such mark, as on Windows, Node says yes for every file that is there.
 */
export declare function mayBeRun(file: string): boolean;
