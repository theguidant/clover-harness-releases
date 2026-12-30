import type { Condition } from "../conditions/condition.js";
/** A commit, as the end report of a task names it. */
export interface Commit {
    /** Its short name. */
    hash: string;
    /** When it was made, in ISO form, to the second. */
    time: string;
    /** The first line of its message. */
    subject: string;
}
/** A file of the project as the commit being made holds it: not at all, as a plain file with its text, or as something else. */
export type Indexed = {
    held: "no";
} | {
    held: "plain";
    text: string;
} | {
    held: "other";
};
/** The staged files that fit some patterns. */
export interface Staged {
    /** Plain files, by their place in the project, as they lie in the project folder. */
    plain: string[];
    /** Files that will be committed as plain files and are none in the folder: gone, or something else in their place. */
    unreadable: string[];
}
/**
 * The tool that keeps the project's history, reached only through this interface. A new one is its folder and one line
 * in registered.ts. Files are named by their place in the project; patterns are globs, where `**` stands for folders at
 * any depth and capitals count like small letters.
 */
export interface VersionControl {
    /** Its name, as the harness names it. */
    id: string;
    /** Its name, as a person knows it. */
    label: string;
    /** Setup's condition that the project folder is the top of a repository; its fix makes one. */
    repository: Condition;
    /** The project's latest commits, newest first, at most `limit` of them. None in a project with no commit yet. */
    recentCommits(projectDir: string, limit: number): (Commit & {
        files: number;
    })[];
    /** Every commit the current one reaches, newest first. None in a project with no commit yet. */
    commits(projectDir: string): Commit[];
    /** The files a commit changed. A file it moved is named at its old place and its new one. */
    filesOf(projectDir: string, commit: Commit): string[];
    /** Of these files, the ones a commit holds. */
    heldAt(projectDir: string, commit: Commit, files: readonly string[]): string[];
    /** The lines of a file these commits wrote and none after them changed, as stretches from a first line to a last. The latest commit holds the file. */
    linesOf(projectDir: string, commits: readonly Commit[], file: string): [number, number][];
    /** The plain files changed since the last commit that fit the patterns, staged or not, new ones too. */
    changedFiles(projectDir: string, patterns: readonly string[]): string[];
    /** The text of a file, by its place in the project, in the current commit. Nothing when the commit has no such file. */
    committedText(projectDir: string, file: string): string | undefined;
    /** The address a remote of the repository, such as "origin", fetches from. Nothing when it has no such remote. */
    remoteUrl(projectDir: string, remote: string): string | undefined;
    /** The name the user's commits carry. Nothing when they set none. */
    userName(projectDir: string): string | undefined;
    /** How many files are changed and not committed; nothing outside a repository. */
    uncommittedCount(projectDir: string): number | undefined;
    /** The other folders on this machine where the same repository is checked out, such as git's worktrees, at their full paths. */
    otherWorkFolders(projectDir: string): string[];
    /** The repository's main folder, for a project that is a further work folder of it. Nothing for the main folder itself, or where there is none. */
    mainFolder(projectDir: string): string | undefined;
    /** Makes a new work folder of the same repository at a full path, on a new branch that starts from the current commit. */
    addWorkFolder(projectDir: string, folder: string, branch: string): void;
    /** Every file the project holds or would take in, ignored ones left out. */
    projectFiles(projectDir: string): string[];
    /** Of these top-level folders, by name, there or not, the ones the project keeps out of version control: ignored themselves, or holding only files it ignores. */
    ignoredFolders(projectDir: string, names: readonly string[]): string[];
    /**
     * The files the commit being made holds anew or changed that fit the patterns. `stagingArea` is what the tool named to
     * the hook that started this program (`stagingAreaIn`), when it named one.
     */
    stagedFiles(projectDir: string, patterns: readonly string[], stagingArea?: string): Staged;
    /** One file as the commit being made holds it, never as it lies in the folder. `stagingArea` is as for `stagedFiles`. */
    stagedFile(projectDir: string, file: string, stagingArea?: string): Indexed;
    /** What the tool names to its hooks as the place a commit is made from, when it names one. */
    stagingAreaIn(env: NodeJS.ProcessEnv): string | undefined;
    /** An environment for a program that must work on the repository of the folder it runs in, not the one a hook belongs to. */
    withoutHookVariables(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
    /**
     * An environment for a program that reads the project's other work folders too, while a commit is being made in this
     * one. It still names the place that commit is made from, so the program knows the tool's own lock from another's.
     */
    forEveryFolder(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv;
    /** The folders that change with each new commit, as absolute paths. None for a project with no commit yet. */
    historyFolders(projectDir: string): string[];
    /** The commit a folder stands on when it is a repository of its own, such as a clone. */
    ownCommit(dir: string): string | undefined;
    /**
     * Makes a folder a repository for a check's example: with its files left out, or committed, so that what is written
     * into it afterwards is the change, as a commit sees it.
     */
    startRepository(dir: string, files: "left-out" | "committed"): void;
    /** Stages these files of a repository, as an agent's change about to be committed. */
    stage(dir: string, files: readonly string[]): void;
}
