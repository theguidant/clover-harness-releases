import { join, resolve } from "node:path";
import { isPlainFile } from "../../files/folder.js";
import { fitsPatterns } from "../../files/patterns.js";
import { gitIn, gitTextIn, must, withoutPointing } from "./repository.js";
/** How git marks a plain file in a commit. Links and other repositories have marks of their own. */
const PLAIN = new Set(["100644", "100755"]);
/**
 * The variable in which git names, to its hooks, the index a commit is made from.
 * That is another file than the usual index when the commit takes every change (`-a`) or named paths.
 */
const INDEX_VARIABLE = "GIT_INDEX_FILE";
/** The index git named to the hook that started this program, when git started it. */
export function indexNamedIn(env) {
    return env[INDEX_VARIABLE];
}
/**
 * An environment for a program that calls git in the project's other work folders too. What points at the folder of the
 * commit is left out. The index stays named, from the root of the disk: git names it by its place in this folder, which
 * is nowhere in another one, and with `-a` it is the lock git itself holds, which a program would otherwise wait for.
 */
export function forEveryFolder(env) {
    const index = indexNamedIn(env);
    return { ...withoutPointing(env), ...pointingAt(index === undefined ? undefined : resolve(index)) };
}
/** The variable that points git at the index a commit is made from, when git named one. */
function pointingAt(index) {
    return index === undefined ? {} : { [INDEX_VARIABLE]: index };
}
/** With -z git writes each entry of the index as "<mark> <object> <stage>", a tab, its name, and a zero byte. */
const INDEX_ENTRY = /^(\d+) ([0-9a-f]+) \d\t(.+)$/s;
/** One entry of git's list of the index, read into its parts. */
export function indexEntry(entry) {
    const [, mark, object, name] = INDEX_ENTRY.exec(entry) ?? [];
    if (mark === undefined || object === undefined || name === undefined) {
        throw new Error(`git listed a file of the index in a form the harness does not know: ${entry}`);
    }
    return { mark, object, name };
}
/**
 * One file, by its place in the project, as the index the commit is made from holds it, never as it lies in the folder.
 * `index` is as for `stagedFiles`. A link, another repository, or a folder of that name is held as something else.
 */
export function indexedFile(projectDir, file, index) {
    const pointing = pointingAt(index);
    const listed = must(gitIn(projectDir, ["ls-files", "--stage", "-z", "--", `:(literal)${file}`], pointing), `list ${file} in the index`);
    const [first, ...more] = listed.split("\0").filter((entry) => entry !== "");
    if (first === undefined) {
        return { held: "no" };
    }
    const { mark, object, name } = indexEntry(first);
    if (more.length > 0 || name !== file || !PLAIN.has(mark)) {
        return { held: "other" };
    }
    return { held: "plain", text: must(gitTextIn(projectDir, ["cat-file", "blob", object], pointing), `read ${file} from the index`) };
}
/**
 * The files a commit would hold anew or changed that fit the patterns. git lists them, and the harness's one reading of patterns picks.
 * `index` is the index the commit is made from, when git named one; the repository's usual index otherwise.
 * A file whose removal is staged has no plain file's mark and is left out. So is a link: it holds a place, not a text.
 * The file is read in the folder, so one that is staged and no plain file there cannot be read, and is named.
 */
export function stagedFiles(projectDir, patterns, index) {
    const listed = must(gitIn(projectDir, ["diff", "--cached", "--raw", "--no-renames", "-z"], pointingAt(index)), "list the staged files");
    // With -z git writes each file as two parts that end in a zero byte: its marks, then its name.
    const parts = listed.split("\0");
    const staged = { plain: [], unreadable: [] };
    for (let at = 0; at + 1 < parts.length; at += 2) {
        const marks = parts[at];
        const file = parts[at + 1];
        const mark = marks?.split(" ")[1];
        if (marks === undefined || file === undefined || mark === undefined) {
            throw new Error(`git listed a staged file in a form the harness does not know: ${String(marks)}`);
        }
        if (PLAIN.has(mark) && fitsPatterns(file, patterns)) {
            (isPlainFile(join(projectDir, file)) ? staged.plain : staged.unreadable).push(file);
        }
    }
    return staged;
}
