import { isDeepStrictEqual } from "node:util";
import * as z from "zod";
import { defaultAnswers, knownLanguages, readyChecks } from "../catalog/catalog.js";
import { judgesOneTask } from "../checks/check.js";
import { CommandOptions } from "../contracts/command.js";
import { NeutralEvent } from "../contracts/event.js";
import { Moment } from "../contracts/moment.js";
import { Unusable } from "../errors.js";
import { fitTo } from "../files/json.js";
import { fitsPatterns } from "../files/patterns.js";
import { SAMPLE_AS_TYPED, TRY_AS_TYPED } from "../invocation/start-script.js";
import { itemsIn, PROJECT_CHECKS_PATH, readProjectItems } from "./project-checks.js";
import { readyFor, sampleOf } from "./sample.js";
import { eventAt, proveProjectItem, saidIn } from "../explain/examples.js";
import { languagesOf } from "../explain/languages.js";
function sourceOf(projectDir, catalogDir, versionControl) {
    const names = new Set(languagesOf(versionControl, projectDir, catalogDir));
    return {
        projectDir,
        files: versionControl.projectFiles(projectDir),
        languages: knownLanguages(catalogDir).filter(({ name }) => names.has(name)),
        ready: readyChecks(catalogDir),
    };
}
/** The checks file the ready-made checks give for a project. */
export function sampleFor(projectDir, catalogDir, versionControl) {
    return sampleOf(sourceOf(projectDir, catalogDir, versionControl), TRY_AS_TYPED);
}
/** The tools of a project a ready-made check is for, each once. */
export function toolsWithReadyChecks(projectDir, catalogDir, versionControl) {
    return [...new Set(readyFor(sourceOf(projectDir, catalogDir, versionControl)).map(({ tool }) => tool))];
}
/** The project's own checks that still run at a commit what a ready-made check ran there in an earlier version. */
export function olderChecks(projectDir, items, catalogDir, versionControl) {
    const commands = items.flatMap(({ name, run }) => {
        const { success, data } = CommandOptions.safeParse(run.options);
        return success ? [{ name, folder: data.folder, command: data.commands["at-commit"] }] : [];
    });
    if (commands.length === 0) {
        return [];
    }
    const ready = readyFor(sourceOf(projectDir, catalogDir, versionControl));
    return commands
        .filter(({ folder, command }) => ready.some(({ earlier, check }) => check.folder === folder && earlier?.some((words) => isDeepStrictEqual(words, command)) === true))
        .map(({ name }) => name);
}
/** One run of a check on the whole project: how long it took, and what it said when it did not pass. */
const ProjectRun = z.strictObject({ moment: Moment, files: z.number().int(), ms: z.number().int(), said: z.string().nullable() });
/** What came of trying one check of a project's checks file. */
export const TriedCheck = z.strictObject({
    name: z.string(),
    /** Why it did not find the fault of its own example, or null when it did. */
    misses: z.string().nullable(),
    runs: z.array(ProjectRun),
});
function tryOne(projectDir, item, context) {
    const proof = proveProjectItem(projectDir, item, context, new Date().toISOString().slice(0, 10));
    const settings = defaultAnswers(context.harness.catalogDir);
    const files = context.wiring.versionControl.projectFiles(projectDir).filter((file) => fitsPatterns(file, item.files ?? []));
    const check = context.wiring.checkFor(item.run.check);
    const onTheProject = judgesOneTask(check) ? [] : item.moments;
    const runs = onTheProject.map((moment) => {
        const event = fitTo(eventAt(moment, projectDir, files, settings), NeutralEvent, `The event the check ${item.name} is tried on`);
        const start = performance.now();
        const { answer } = check.run(event, item.run.options, { ...context, settings, items: new Set([item.name]) });
        return { moment, files: files.length, ms: Math.round(performance.now() - start), said: saidIn(answer) ?? null };
    });
    return { name: item.name, misses: "fails" in proof ? proof.fails : null, runs };
}
/**
 * Tries each check a project wrote, before setup takes it in: on its faulty example, where it must find the fault, and on
 * the project as it is, at every moment it runs at. It writes no record: setup proves the checks again when it takes them in.
 */
export function tryChecks(projectDir, context) {
    const items = readProjectItems(projectDir);
    if (items.length === 0) {
        throw new Unusable(PROJECT_CHECKS_PATH, `holds no checks. ${SAMPLE_AS_TYPED} prints a file to start from`);
    }
    return items.map((item) => tryOne(projectDir, item, context));
}
/** Why a check that was tried is no use as it is, or nothing when it found the fault of its example and passed on the project. */
function whyNot({ misses, runs }) {
    if (misses !== null) {
        return `it does not find the fault of its example: ${misses}`;
    }
    const failed = runs.find(({ said }) => said !== null);
    return failed === undefined ? undefined : `it does not pass on the project at ${failed.moment}: ${firstLine(failed.said)}`;
}
const firstLine = (text) => text?.trim().split("\n")[0] ?? "";
/**
 * Tries each ready-made check that fits a project, as `checks try` does, and gives the checks file of those that passed.
 * Nothing when none fits.
 */
export function tryReadyChecks(projectDir, context) {
    const source = sourceOf(projectDir, context.harness.catalogDir, context.wiring.versionControl);
    if (readyFor(source).length === 0) {
        return undefined;
    }
    const sample = sampleOf(source, TRY_AS_TYPED);
    const tried = itemsIn(sample).map((item) => ({ name: item.name, why: whyNot(tryOne(projectDir, item, context)) }));
    const kept = tried.filter(({ why }) => why === undefined).map(({ name }) => name);
    const leftOut = tried.flatMap(({ name, why }) => (why === undefined ? [] : [`${name}, since ${why}.`]));
    return { sample, file: kept.length === 0 ? undefined : sampleOf(source, TRY_AS_TYPED, { kept: new Set(kept), leftOut }), kept, leftOut };
}
/** What came of trying a project's checks, for a person or an agent to read. */
export function triedLines(tried) {
    return tried.flatMap(({ name, misses, runs }) => [
        `${name}: ${misses === null ? "finds the fault of its example" : `does not find the fault of its example: ${misses}`}.`,
        ...runs.map(({ moment, files, ms, said }) => {
            const run = `${moment}, on ${files === 1 ? "1 file" : `${String(files)} files`}, ${(ms / 1000).toFixed(1)} s`;
            return said === null ? `  ${run}: passes.` : `  ${run}: does not pass. ${said}`;
        }),
    ]);
}
