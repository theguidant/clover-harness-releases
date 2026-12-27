import { existsSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { judgesOneTask, PASSED_BEFORE } from "../checks/check.js";
import { TOO_LONG } from "../contracts/command.js";
import { sha256 } from "../files/json.js";
import { fitsPatterns } from "../files/patterns.js";
import { beforeDoneAsTyped } from "../invocation/start-script.js";
import { requireLock, usableLock } from "../lock/lock.js";
import { compareFiles } from "../state/file-records.js";
import { isOf } from "../work-state/end-report.js";
import { basisOf } from "./file-checks.js";
import { logRun, runContext, runUnlogged } from "./run-item.js";
/** What is said of a check that passed on the same files before. */
const AS_BEFORE = "passed before, and its files are the same.";
/** What came of the checks before a task is Done: whether it may be marked Done, and what to say. */
export const BeforeDone = z.strictObject({ passed: z.boolean(), lines: z.array(z.string()) });
/** The commits of a task, and those of the files they changed that the project still holds. */
function workOf(projectDir, task, { versionControl }) {
    const all = versionControl.commits(projectDir);
    const commits = all.filter((commit) => isOf(task, commit));
    const [latest] = all;
    if (latest === undefined || commits.length === 0) {
        return { commits: [], files: [] };
    }
    const changed = [...new Set(commits.flatMap((commit) => versionControl.filesOf(projectDir, commit)))];
    const files = versionControl.heldAt(projectDir, latest, changed).filter((file) => existsSync(join(projectDir, file)));
    return { commits, files: files.toSorted() };
}
/** The checks a task has to pass before it is Done: those on at that moment that read a file its commits changed. */
function dueFor(projectDir, task, taskFiles, lock, context) {
    return lock.items.flatMap((item) => {
        const patterns = item.moments.includes("before-done") ? (item.files ?? []) : [];
        const files = taskFiles.filter((file) => fitsPatterns(file, patterns));
        if (files.length === 0) {
            return [];
        }
        const basis = sha256(JSON.stringify([task.id, basisOf(item, projectDir, runContext(context, lock))]));
        return [{ item, files, passes: compareFiles({ record: "passes", projectDir, item: `before-done/${task.id}/${item.name}`, basis }, files) }];
    });
}
/**
 * Why a task may not be marked Done yet: a check that runs before that has not passed on the files of its commits as they
 * are now. Nothing when every one passed or none is on, and in a project whose setup is not right, which its other checks tell.
 */
export function notYetChecked(projectDir, task, context) {
    const last = usableLock(projectDir);
    if (!("lock" in last) || !last.lock.items.some((item) => item.moments.includes("before-done"))) {
        return undefined;
    }
    const { files } = workOf(projectDir, task, context.wiring);
    const open = dueFor(projectDir, task, files, last.lock, context).filter(({ passes }) => passes.open.length > 0);
    if (open.length === 0) {
        return undefined;
    }
    return [
        `The task ${task.id} cannot be marked Done yet. These checks have not passed on the files its commits changed, as they are now: ${open.map(({ item }) => item.name).join(", ")}.`,
        `Run ${beforeDoneAsTyped(task.id)}. It can take minutes, so run it in the background. Once it passes, mark the task Done again.`,
    ].join("\n");
}
/** Runs one check that is on before a task is Done, on these files, and logs the run. */
function runOne(item, projectDir, on, context, lock, madeBy) {
    const run = runUnlogged(item, { moment: "before-done", projectDir, ...on, ...(madeBy === undefined ? {} : { madeBy }) }, runContext(context, lock));
    const { answer, rules, facts } = run.result;
    logRun(run, { blocked: answer.kind === "block" });
    if (answer.kind === "block") {
        return { passed: false, line: `${item.name}: did not pass.\n${answer.message}` };
    }
    if (facts[PASSED_BEFORE] !== undefined) {
        return { passed: true, line: `${item.name}: ${AS_BEFORE}` };
    }
    return { passed: true, line: rules.includes(TOO_LONG) ? `${item.name}: ran out of time, and lets the task through. The end report says so.` : `${item.name}: passed.` };
}
/**
 * Runs every check that is on before a task is Done on the whole project, for a version or a release. One that passed on the
 * same files is not run again. A check that judges what one task wrote has nothing to judge here.
 */
export function runOnProject(projectDir, context, madeBy) {
    const lock = requireLock(projectDir);
    const held = context.wiring.versionControl.projectFiles(projectDir).filter((file) => existsSync(join(projectDir, file)));
    const came = lock.items
        .filter((item) => item.moments.includes("before-done") && !judgesOneTask(context.wiring.checkFor(item.run.check)))
        .map((item) => ({ item, files: held.filter((file) => fitsPatterns(file, item.files ?? [])) }))
        .filter(({ files }) => files.length > 0)
        .map(({ item, files }) => runOne(item, projectDir, { files }, context, lock, madeBy));
    return { passed: came.every(({ passed }) => passed), lines: came.length === 0 ? ["No check is on before a task is Done."] : came.map(({ line }) => line) };
}
/**
 * Runs the checks a task has to pass before it is Done, each on the files of its commits that it reads, and with the lines
 * those commits wrote. One that passed on them as they are now is not run again. Each run is logged under the task.
 */
export function runBeforeDone(projectDir, task, context, madeBy) {
    const lock = requireLock(projectDir);
    const { versionControl } = context.wiring;
    const { commits, files } = workOf(projectDir, task, context.wiring);
    const due = dueFor(projectDir, task, files, lock, context);
    if (due.length === 0) {
        return { passed: true, lines: [`No check has to pass before ${task.id} is Done: none reads a file its commits changed.`] };
    }
    const came = due.map(({ item, files: read, passes }) => {
        if (passes.open.length === 0) {
            return { passed: true, line: `${item.name}: ${AS_BEFORE}` };
        }
        const lines = Object.fromEntries(read.map((file) => [file, versionControl.linesOf(projectDir, commits, file)]));
        const one = runOne(item, projectDir, { files: read, work: { task: task.id, comments: task.comments.map(({ text }) => text), lines } }, context, lock, madeBy);
        if (one.passed) {
            passes.note(read);
        }
        return one;
    });
    const passed = came.every((each) => each.passed);
    return { passed, lines: [...came.map(({ line }) => line), ...(passed ? [`${task.id} can be marked Done.`] : [])] };
}
