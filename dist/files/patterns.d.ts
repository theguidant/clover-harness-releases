/**
 * Whether a file, by its place in the project, fits any of the patterns: `*` for any name, `**` for folders at any depth,
 * none included, and `{ts,svelte}` for a choice. Every part of the harness that reads patterns asks this, also for the files
 * of a commit, because git's own patterns know no braces and match nothing for them.
 */
export declare function fitsPatterns(file: string, patterns: readonly string[]): boolean;
