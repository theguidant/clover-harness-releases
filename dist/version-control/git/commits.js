import { commitAt, gitIn, must } from "./repository.js";
/** Separates the fields of one commit in git's answer: a control character no subject holds. */
const FIELD = "\u001f";
/** Every commit the current one reaches, newest first. None in a repository with no commit yet. */
export function commitsIn(dir) {
    if (commitAt(dir, "HEAD") === undefined) {
        return [];
    }
    const listed = must(gitIn(dir, ["log", `--format=%h${FIELD}%cI${FIELD}%s`]), "list the commits");
    return listed.split("\n").map((line) => {
        const [hash, time, subject, ...more] = line.split(FIELD);
        if (hash === undefined || time === undefined || subject === undefined || more.length > 0) {
            throw new Error(`git listed a commit in a form the harness does not read: ${line}`);
        }
        return { hash, time, subject };
    });
}
/** Marks the line that starts a commit in git's answer, before its fields: the lines after it give what it changed. */
const START = "\u001e";
/** git's line of what a commit changed, such as " 3 files changed, 12 insertions(+)". */
const CHANGED = /^ (\d+) files? changed/;
/** The latest commits, newest first, at most `limit` of them, each with how many files it changed. None in a repository with no commit yet. */
export function recentCommitsIn(dir, limit) {
    if (commitAt(dir, "HEAD") === undefined) {
        return [];
    }
    const listed = must(gitIn(dir, ["log", `-${String(limit)}`, `--format=${START}%h${FIELD}%cI${FIELD}%s`, "--shortstat"]), "list the latest commits");
    const commits = [];
    for (const line of listed.split("\n")) {
        if (line.startsWith(START)) {
            const [hash, time, subject, ...more] = line.slice(START.length).split(FIELD);
            if (hash === undefined || time === undefined || subject === undefined || more.length > 0) {
                throw new Error(`git listed a commit in a form the harness does not read: ${line}`);
            }
            commits.push({ hash, time, subject, files: 0 });
        }
        else {
            const [, files] = CHANGED.exec(line) ?? [];
            const last = commits.at(-1);
            if (files !== undefined && last !== undefined) {
                last.files = Number(files);
            }
        }
    }
    return commits;
}
/** The files a commit changed, by their place in the repository. A file it moved is named at its old place and its new one. */
export function filesOf(dir, commit) {
    const listed = must(gitIn(dir, ["show", "--name-only", "--no-renames", "--format=", commit.hash]), `list the files of the commit ${commit.hash}`);
    return listed.split("\n").filter((file) => file !== "");
}
/** Of these files, by their place in the repository, the ones a commit holds. */
export function heldAt(dir, commit, files) {
    if (files.length === 0) {
        return [];
    }
    const listed = must(gitIn(dir, ["ls-tree", "-r", "--full-tree", "--name-only", commit.hash, "--", ...files]), `list the files of the commit ${commit.hash}`);
    return listed.split("\n").filter((file) => file !== "");
}
/** The line git blames a line of a file with: the commit that wrote it, its number there, and its number now. */
const BLAMED = /^([0-9a-f]{40,64}) \d+ (\d+)/;
/** The lines of a file these commits wrote and none after them changed, as stretches from a first line to a last. */
export function linesOf(dir, commits, file) {
    const listed = must(gitIn(dir, ["blame", "--porcelain", "HEAD", "--", file]), `say which commit wrote each line of ${file}`);
    const stretches = [];
    for (const line of listed.split("\n")) {
        const [, by, at] = BLAMED.exec(line) ?? [];
        if (by !== undefined && commits.some(({ hash }) => by.startsWith(hash))) {
            const number = Number(at);
            const last = stretches.at(-1);
            if (last?.[1] === number - 1) {
                last[1] = number;
            }
            else {
                stretches.push([number, number]);
            }
        }
    }
    return stretches;
}
