import { join } from "node:path";
import { isPlainFile } from "../../files/folder.js";
import { fitsPatterns } from "../../files/patterns.js";
import { gitIn, gitTextIn, must } from "./repository.js";
/** With -z git writes each file as its two marks, a space and its name, and ends it with a zero byte. */
const ENTRY = /^.. (.+)$/s;
/**
 * Every path changed since the last commit that fits the patterns, by its place in the project, as git lists them:
 * staged or not, new ones too, and one that is gone. With no pattern, every changed path of the repository.
 * Patterns are read as for the files of a commit. git is asked not to write its index, so another git command is never in the way.
 */
export function changedPaths(projectDir, patterns) {
    const listed = must(gitTextIn(projectDir, [
        "--no-optional-locks",
        "status",
        "--porcelain=v1",
        "-z",
        "--untracked-files=all",
        "--no-renames",
    ]), "list the changed files");
    return listed
        .split("\0")
        .filter((entry) => entry !== "")
        .map((entry) => {
        const file = ENTRY.exec(entry)?.[1];
        if (file === undefined) {
            throw new Error(`git listed a changed file in a form the harness does not know: ${entry}`);
        }
        return file;
    })
        .filter((file) => patterns.length === 0 || fitsPatterns(file, patterns));
}
/**
 * The changed files a check can read: so it does not matter whether an edit tool, a shell command or a person made the change.
 * Only plain files that lie in the folder: one that is gone has nothing to read, and a link holds a place, not a text.
 */
export function changedFiles(projectDir, patterns) {
    return changedPaths(projectDir, patterns).filter((file) => isPlainFile(join(projectDir, file)));
}
/** The text of a file in the current commit. Nothing when it is not in it, or there is no commit yet. */
export function committedTextIn(projectDir, file) {
    const shown = gitTextIn(projectDir, ["show", `HEAD:./${file}`]);
    return shown.ok ? shown.out : undefined;
}
/** How many files are changed and not committed, as `git status` counts them; nothing outside a repository. */
export function uncommittedCountIn(projectDir) {
    const status = gitIn(projectDir, ["status", "--porcelain"]);
    if (!status.ok) {
        return undefined;
    }
    return status.out === "" ? 0 : status.out.split("\n").length;
}
/** Every file git holds or would take in, those it ignores left out. */
export function projectFilesIn(projectDir) {
    const listed = must(gitTextIn(projectDir, ["ls-files", "--cached", "--others", "--exclude-standard", "-z"]), "list the project's files");
    return listed.split("\0").filter((file) => file !== "");
}
/**
 * Of these top-level folders, there or not, the ones another copy of the project does not have: those git ignores, and
 * those that hold files, every one of them ignored and none held by git, such as a folder of caches whose code was taken
 * out. git says that none is ignored by a no without a word. An empty folder is not among them: it is new.
 */
export function ignoredFoldersIn(projectDir, names) {
    if (names.length === 0) {
        return [];
    }
    const listed = gitTextIn(projectDir, ["check-ignore", "--", ...names.map((name) => `${name}/`)]);
    if (!listed.ok && listed.out !== "") {
        must(listed, "tell which folders it ignores");
    }
    const ignored = new Set(listed.out.split("\n"));
    const rest = names.filter((name) => !ignored.has(`${name}/`));
    const holding = (args, what) => rest.length === 0
        ? new Set()
        : new Set(must(gitTextIn(projectDir, ["ls-files", "-z", ...args, "--", ...rest.map((name) => `${name}/`)]), what).split("\0").flatMap((path) => path.split("/").slice(0, 1)));
    const kept = holding(["--cached", "--others", "--exclude-standard"], "list the files it holds or would take in");
    const onlyIgnored = holding(["--others", "--ignored", "--exclude-standard", "--directory"], "list the files it ignores");
    return names.filter((name) => ignored.has(`${name}/`) || (!kept.has(name) && onlyIgnored.has(name)));
}
