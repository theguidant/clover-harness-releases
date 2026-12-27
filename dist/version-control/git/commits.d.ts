import type { Commit } from "../version-control.js";
/** Every commit the current one reaches, newest first. None in a repository with no commit yet. */
export declare function commitsIn(dir: string): Commit[];
/** The latest commits, newest first, at most `limit` of them, each with how many files it changed. None in a repository with no commit yet. */
export declare function recentCommitsIn(dir: string, limit: number): (Commit & {
    files: number;
})[];
/** The files a commit changed, by their place in the repository. A file it moved is named at its old place and its new one. */
export declare function filesOf(dir: string, commit: Commit): string[];
/** Of these files, by their place in the repository, the ones a commit holds. */
export declare function heldAt(dir: string, commit: Commit, files: readonly string[]): string[];
/** The lines of a file these commits wrote and none after them changed, as stretches from a first line to a last. */
export declare function linesOf(dir: string, commits: readonly Commit[], file: string): [number, number][];
