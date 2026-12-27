import picomatch from "picomatch";
/** Names that start with a dot fit like any other, and capitals count like small letters on every system. */
const READING = { dot: true, nocase: true };
/**
 * Whether a file, by its place in the project, fits any of the patterns: `*` for any name, `**` for folders at any depth,
 * none included, and `{ts,svelte}` for a choice. Every part of the harness that reads patterns asks this, also for the files
 * of a commit, because git's own patterns know no braces and match nothing for them.
 */
export function fitsPatterns(file, patterns) {
    return patterns.some((pattern) => picomatch.isMatch(file, pattern, READING));
}
