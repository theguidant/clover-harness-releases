/**
 * Every path changed since the last commit that fits the patterns, by its place in the project, as git lists them:
 * staged or not, new ones too, and one that is gone. With no pattern, every changed path of the repository.
 * Patterns are read as for the files of a commit. git is asked not to write its index, so another git command is never in the way.
 */
export declare function changedPaths(projectDir: string, patterns: readonly string[]): string[];
/**
 * The changed files a check can read: so it does not matter whether an edit tool, a shell command or a person made the change.
 * Only plain files that lie in the folder: one that is gone has nothing to read, and a link holds a place, not a text.
 */
export declare function changedFiles(projectDir: string, patterns: readonly string[]): string[];
/** The text of a file in the current commit. Nothing when it is not in it, or there is no commit yet. */
export declare function committedTextIn(projectDir: string, file: string): string | undefined;
/** How many files are changed and not committed, as `git status` counts them; nothing outside a repository. */
export declare function uncommittedCountIn(projectDir: string): number | undefined;
/** Every file git holds or would take in, those it ignores left out. */
export declare function projectFilesIn(projectDir: string): string[];
/**
 * Of these top-level folders, there or not, the ones another copy of the project does not have: those git ignores, and
 * those that hold files, every one of them ignored and none held by git, such as a folder of caches whose code was taken
 * out. git says that none is ignored by a no without a word. An empty folder is not among them: it is new.
 */
export declare function ignoredFoldersIn(projectDir: string, names: readonly string[]): string[];
