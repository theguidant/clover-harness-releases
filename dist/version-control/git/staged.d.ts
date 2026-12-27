import type { Indexed, Staged } from "../version-control.js";
/** The index git named to the hook that started this program, when git started it. */
export declare function indexNamedIn(env: NodeJS.ProcessEnv): string | undefined;
/**
 * An environment for a program that calls git in the project's other work folders too. What points at the folder of the
 * commit is left out. The index stays named, from the root of the disk: git names it by its place in this folder, which
 * is nowhere in another one, and with `-a` it is the lock git itself holds, which a program would otherwise wait for.
 */
export declare function forEveryFolder(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
/** One entry of git's list of the index, read into its parts. */
export declare function indexEntry(entry: string): {
    mark: string;
    object: string;
    name: string;
};
/**
 * One file, by its place in the project, as the index the commit is made from holds it, never as it lies in the folder.
 * `index` is as for `stagedFiles`. A link, another repository, or a folder of that name is held as something else.
 */
export declare function indexedFile(projectDir: string, file: string, index?: string): Indexed;
/**
 * The files a commit would hold anew or changed that fit the patterns. git lists them, and the harness's one reading of patterns picks.
 * `index` is the index the commit is made from, when git named one; the repository's usual index otherwise.
 * A file whose removal is staged has no plain file's mark and is left out. So is a link: it holds a place, not a text.
 * The file is read in the folder, so one that is staged and no plain file there cannot be read, and is named.
 */
export declare function stagedFiles(projectDir: string, patterns: readonly string[], index?: string): Staged;
