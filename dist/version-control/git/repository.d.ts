import type { Condition } from "../../conditions/condition.js";
/** What a git command answered: its output when it worked, what it complained about when it did not. */
interface GitAnswer {
    ok: boolean;
    out: string;
}
/**
 * An environment for a program that must work on the repository of the folder it runs in.
 * git puts variables such as GIT_DIR in the environment of its hooks, and they point every git command
 * at the repository the hook belongs to, whatever folder it runs in. git itself lists them; they are left out.
 */
export declare function withoutPointing(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
/**
 * Runs git on the repository of a folder. A git that cannot be started is an error; a git that says no is an answer.
 * `pointing` puts back variables that point git somewhere, for a caller that knows they belong to this folder's repository.
 */
export declare function gitIn(dir: string, args: readonly string[], pointing?: NodeJS.ProcessEnv): GitAnswer;
/** As `gitIn`, with git's output exactly as it wrote it: for the text of a file. */
export declare function gitTextIn(dir: string, args: readonly string[], pointing?: NodeJS.ProcessEnv): GitAnswer;
export declare function otherWorkFoldersIn(dir: string): string[];
/** The repository's main folder, seen from a further work folder of it (git worktree list names the main one first). */
export declare function mainFolderOf(dir: string): string | undefined;
/** Makes a new work folder on a new branch from the current commit. */
export declare function addWorkFolderIn(dir: string, folder: string, branch: string): void;
/** The folder of git's log of where the branch stood: git writes there at every commit. */
export declare function historyFoldersIn(dir: string): string[];
/** The address a remote of the repository fetches from. Nothing when it has no such remote. */
export declare function remoteUrlIn(dir: string, remote: string): string | undefined;
/** The name the user's commits carry, from git's config. Nothing when they set none. */
export declare function userNameIn(dir: string): string | undefined;
export declare function must(answer: GitAnswer, what: string): string;
/**
 * The commit a name stands for in the repository of a folder: a branch, a tag or HEAD. Nothing when the repository
 * has no such name. git says that no without a word; a no with words is git failing, and is an error.
 */
export declare function commitAt(dir: string, name: string): string | undefined;
/**
 * The commit a folder stands on when the folder is a repository of its own, such as a clone. Nothing for a folder
 * that only lies inside another repository, for one in no repository, and for a repository with no commit yet.
 */
export declare function ownHead(dir: string): string | undefined;
/**
 * Every project is a git repository, with the project folder at its top:
 * the checks find changed files through git, and the checks at a commit run from git's hooks.
 * Setup makes the repository when there is none. It never makes one inside another,
 * or over one that git refuses to read.
 */
export declare const gitRepository: Condition;
/** Makes an empty folder a repository, with every file in it staged when `staged` is set: for a check's example. */
export declare function startRepositoryIn(dir: string, staged: boolean): void;
export {};
