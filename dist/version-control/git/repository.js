import { spawnSync } from "node:child_process";
import { existsSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
/** Room for what git prints. A list of every file in a big folder is a few megabytes. */
const MAX_OUTPUT_BYTES = 256 * 1024 * 1024;
function run(dir, args, env) {
    const ran = spawnSync("git", [...args], { cwd: dir, encoding: "utf8", env, maxBuffer: MAX_OUTPUT_BYTES });
    if (ran.error !== undefined) {
        throw new Error(`git could not run: ${ran.error.message}`, { cause: ran.error });
    }
    return ran.status === 0 ? { ok: true, out: ran.stdout } : { ok: false, out: ran.stderr.trim() };
}
/**
 * An environment for a program that must work on the repository of the folder it runs in.
 * git puts variables such as GIT_DIR in the environment of its hooks, and they point every git command
 * at the repository the hook belongs to, whatever folder it runs in. git itself lists them; they are left out.
 */
export function withoutPointing(env) {
    const leftOut = pointingVariables();
    return Object.fromEntries(Object.entries(env).filter(([name]) => !leftOut.has(name)));
}
/** The names never change while the program runs, so git is asked for them once. */
let asked;
function pointingVariables() {
    if (asked === undefined) {
        const listed = must(run(".", ["rev-parse", "--local-env-vars"], process.env), "list its own variables");
        asked = new Set(listed.trim().split("\n"));
    }
    return asked;
}
/**
 * Runs git on the repository of a folder. A git that cannot be started is an error; a git that says no is an answer.
 * `pointing` puts back variables that point git somewhere, for a caller that knows they belong to this folder's repository.
 */
export function gitIn(dir, args, pointing = {}) {
    const answer = gitTextIn(dir, args, pointing);
    return answer.ok ? { ok: true, out: answer.out.trim() } : answer;
}
/** As `gitIn`, with git's output exactly as it wrote it: for the text of a file. */
export function gitTextIn(dir, args, pointing = {}) {
    return run(dir, args, { ...withoutPointing(process.env), ...pointing });
}
/**
 * The answer of a git command for a caller with no use for a no: what git wrote, or an error that names what git
 * could not do and what it said.
 */
/** The folder a line of git's list of work folders names. */
const WORK_FOLDER = /^worktree (.+)$/m;
/** The repository's work folders that are still there, the main one first, without a bare one. git lists each as a block of lines, and marks one whose folder is gone. */
function workFoldersIn(dir) {
    const listed = must(gitIn(dir, ["worktree", "list", "--porcelain"]), "list the repository's work folders");
    const own = realpathSync(dir);
    return listed.split("\n\n").flatMap((block, at) => {
        const folder = WORK_FOLDER.exec(block)?.[1];
        return folder === undefined || /^(prunable|bare)\b/m.test(block) || !existsSync(folder) ? [] : [{ folder, main: at === 0, own: realpathSync(folder) === own }];
    });
}
export function otherWorkFoldersIn(dir) {
    return workFoldersIn(dir).flatMap(({ folder, own }) => (own ? [] : [folder]));
}
/** The repository's main folder, seen from a further work folder of it (git worktree list names the main one first). */
export function mainFolderOf(dir) {
    return workFoldersIn(dir).find(({ main, own }) => main && !own)?.folder;
}
/** Makes a new work folder on a new branch from the current commit. */
export function addWorkFolderIn(dir, folder, branch) {
    must(gitIn(dir, ["worktree", "add", "-b", branch, folder]), `make the work folder ${folder}`);
}
/** The folder of git's log of where the branch stood: git writes there at every commit. */
export function historyFoldersIn(dir) {
    const named = gitIn(dir, ["rev-parse", "--git-path", "logs"]);
    return named.ok ? [resolve(dir, named.out)].filter((folder) => existsSync(folder)) : [];
}
/** The address a remote of the repository fetches from. Nothing when it has no such remote. */
export function remoteUrlIn(dir, remote) {
    const answer = gitIn(dir, ["remote", "get-url", remote]);
    return answer.ok ? answer.out.trim() : undefined;
}
/** The name the user's commits carry, from git's config. Nothing when they set none. */
export function userNameIn(dir) {
    const answer = gitIn(dir, ["config", "user.name"]);
    const name = answer.out.trim();
    return answer.ok && name !== "" ? name : undefined;
}
export function must(answer, what) {
    if (!answer.ok) {
        throw new Error(`git could not ${what}: ${answer.out}`);
    }
    return answer.out;
}
/**
 * The commit a name stands for in the repository of a folder: a branch, a tag or HEAD. Nothing when the repository
 * has no such name. git says that no without a word; a no with words is git failing, and is an error.
 */
export function commitAt(dir, name) {
    const found = gitIn(dir, ["rev-parse", "--verify", "--quiet", `${name}^{commit}`]);
    if (!found.ok && found.out !== "") {
        must(found, `look for ${name}`);
    }
    return found.ok ? found.out : undefined;
}
/**
 * The commit a folder stands on when the folder is a repository of its own, such as a clone. Nothing for a folder
 * that only lies inside another repository, for one in no repository, and for a repository with no commit yet.
 */
export function ownHead(dir) {
    return existsSync(join(dir, ".git")) ? commitAt(dir, "HEAD") : undefined;
}
/** The nearest folder, from this one upwards, that holds a repository, or nothing when none does. */
function nearestRepository(dir) {
    if (existsSync(join(dir, ".git"))) {
        return dir;
    }
    const above = dirname(dir);
    return above === dir ? undefined : nearestRepository(above);
}
function make(projectDir) {
    must(gitIn(projectDir, ["init"]), "make a repository in the project folder");
}
/**
 * Every project is a git repository, with the project folder at its top:
 * the checks find changed files through git, and the checks at a commit run from git's hooks.
 * Setup makes the repository when there is none. It never makes one inside another,
 * or over one that git refuses to read.
 */
export const gitRepository = (projectDir) => {
    const here = realpathSync(projectDir);
    const top = gitIn(projectDir, ["rev-parse", "--show-toplevel"]);
    if (top.ok) {
        if (realpathSync(top.out) === here) {
            return undefined;
        }
        return {
            text: `The project folder is inside the git repository at ${top.out}, not at its top. ` +
                "A harness project has to be the top folder of its git repository. " +
                "Move the project out of that repository, or make it the top folder, then run setup again.",
        };
    }
    const there = nearestRepository(here);
    if (there !== undefined) {
        return { text: `git cannot read the repository at ${there}: ${top.out} Put that right, then run setup again.` };
    }
    return {
        text: "The project folder is not a git repository.",
        fix: {
            done: "made the project folder a git repository",
            apply() {
                make(projectDir);
            },
        },
    };
};
/** Makes an empty folder a repository, with every file in it staged when `staged` is set: for a check's example. */
/** Who commits in an example's repository: nobody, at an address that reaches no one (RFC 2606). The commit is the harness's scratch and never leaves the folder, so it is not signed. */
const EXAMPLE_COMMITTER = ["-c", "user.name=Clover Harness", "-c", "user.email=examples@clover-harness.invalid", "-c", "commit.gpgsign=false"];
export function startRepositoryIn(dir, files) {
    must(gitIn(dir, ["init", "--quiet"]), "start a repository for the example");
    if (files === "committed") {
        must(gitIn(dir, ["add", "--all"]), "stage the files of the example's project");
        must(gitIn(dir, [...EXAMPLE_COMMITTER, "commit", "--quiet", "--allow-empty", "--message", "The project as it is"]), "commit the files of the example's project");
    }
}
export function stageIn(dir, files) {
    must(gitIn(dir, ["add", "--", ...files]), "stage the example's files");
}
