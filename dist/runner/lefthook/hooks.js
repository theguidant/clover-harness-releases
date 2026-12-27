import { chmodSync, existsSync, rmSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { readTextIfThere, writeText } from "../../files/json.js";
import { EARLIER_WRITTEN_BY } from "../../earlier-names.js";
import { WRITTEN_BY } from "../../files/project-files.js";
import { gitIn } from "../../version-control/git/repository.js";
import { leftOver, lefthooks, OLD_NOTE } from "./earlier-install.js";
import { hookText, LETS_THROUGH, mayBeRun, RUNNABLE } from "./hook-file.js";
import { sentElsewhere } from "./hooks-path.js";
/** The two places inside git's own folder, or nothing when the project is not a git repository. */
function placesIn(projectDir) {
    const found = gitIn(projectDir, ["rev-parse", "--git-path", "hooks", "--git-path", OLD_NOTE]);
    const [hooksDir, oldNote] = found.ok ? found.out.split("\n") : [];
    return hooksDir === undefined || oldNote === undefined
        ? undefined
        : { hooksDir: resolve(projectDir, hooksDir), oldNote: resolve(projectDir, oldNote) };
}
/** Writes git's hook files, and takes away what lefthook's own install left: its other hooks and the old note. */
function install(projectDir, hookNames) {
    const places = placesIn(projectDir);
    if (places === undefined) {
        throw new Error("git could not say where its hooks are, so setup cannot install them.");
    }
    for (const hookName of leftOver(places.hooksDir, hookNames)) {
        rmSync(join(places.hooksDir, hookName));
    }
    for (const hookName of hookNames) {
        const file = join(places.hooksDir, hookName);
        writeText(file, hookText(hookName));
        chmodSync(file, RUNNABLE);
    }
    rmSync(places.oldNote, { force: true });
}
/**
 * Git's hooks, for the git hooks the lefthook file uses. Setup writes each hook file itself.
 * They live in git's own folder, which no clone brings along, so every copy of a project needs them installed.
 * A hook file setup did not write and lefthook's own install did not write either is a person's: setup does not overwrite it.
 */
export function gitHooks(hookNames) {
    return (projectDir) => {
        const blocked = sentElsewhere(projectDir);
        if (blocked !== undefined) {
            return { text: blocked };
        }
        const places = placesIn(projectDir);
        const leftovers = places === undefined
            ? []
            : leftOver(places.hooksDir, hookNames).map((hookName) => ({
                hookName,
                shown: relative(projectDir, join(places.hooksDir, hookName)).split(sep).join("/"),
            }));
        const fix = {
            done: ["installed git's hooks", ...leftovers.map(({ shown }) => `removed lefthook's own hook ${shown}`)].join(", and "),
            apply() {
                install(projectDir, hookNames);
            },
        };
        const problems = hookNames.flatMap((hookName) => {
            const file = places === undefined ? undefined : join(places.hooksDir, hookName);
            const text = file === undefined ? undefined : readTextIfThere(file);
            const found = file === undefined || text === undefined ? undefined : { file, text };
            const problem = problemWith(hookName, hookText(hookName), found);
            return problem === undefined ? [] : [problem];
        });
        // A person's hook comes first: installing the others would leave the commit checked only in part.
        const beyondSetup = problems.find((problem) => !problem.mine);
        if (beyondSetup !== undefined) {
            return { text: beyondSetup.text };
        }
        const [first] = [
            ...problems.map((problem) => problem.text),
            ...leftovers.map(({ hookName }) => `The git hook "${hookName}" was written by lefthook's own install step and looks for lefthook where the harness no longer keeps it.`),
        ];
        return first === undefined ? undefined : { text: first, fix };
    };
}
/** What is wrong with one hook file, and whether it is setup's to put right. */
function problemWith(hookName, written, found) {
    if (found === undefined) {
        return { text: `The git hook "${hookName}" is not installed.`, mine: true };
    }
    if (found.text === written && mayBeRun(found.file)) {
        return undefined;
    }
    const lines = found.text.split("\n");
    if (lines.includes(WRITTEN_BY) || lines.includes(EARLIER_WRITTEN_BY) || lefthooks(found.text, hookName)) {
        return { text: `The git hook "${hookName}" is not as setup installed it.`, mine: true };
    }
    return {
        text: `The git hook "${hookName}" is in the way: setup did not write ${found.file}, and would overwrite it. ` +
            "Move that file away, then run setup again.",
        mine: false,
    };
}
/** Whether git's hooks let a commit through in a work folder without the harness. All work folders of a repository share the hooks, so one file beside them says it for all. */
export function letUnreachedIn(projectDir, lets) {
    const places = placesIn(projectDir);
    if (places === undefined || !existsSync(places.hooksDir)) {
        return;
    }
    const file = join(places.hooksDir, LETS_THROUGH);
    if (lets) {
        writeText(file, `${resolve(projectDir)}\n`);
    }
    else {
        rmSync(file, { force: true });
    }
}
