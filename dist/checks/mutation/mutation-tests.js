import { statSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import * as z from "zod";
import { knownLanguages } from "../../catalog/catalog.js";
import { MUTATION_CHECK, MutationOptions, TOO_LONG } from "../../contracts/command.js";
import { readJson, sha256, writeJson } from "../../files/json.js";
import { fitsPatterns } from "../../files/patterns.js";
import { HARNESS_DIR } from "../../files/project-files.js";
import { fingerprint } from "../../state/file-records.js";
import { forgetIdle, readNote, stateFile } from "../../state/state-file.js";
import { endingOf, runGroup } from "../../tools/run.js";
import { SURVIVOR_FORM, survivorReasons } from "../../work-state/end-report.js";
import { allowed, defineCheck, stopOrTell } from "../check.js";
import { runOwnCommand, shown } from "../project-command.js";
import { stryker } from "./stryker.js";
const PROGRAMS = { stryker };
/** How many missed faults a message lists, and how much of each one's code it shows. */
const MOST_LISTED = 20;
const MOST_CODE = 100;
/**
 * What came of a run: how many faults were planted, and each that no test found, by its place in the project. With
 * `untested` no test runs any of the code: none was planted, and each file stands there with the first of its lines.
 */
const Outcome = z.strictObject({
    untested: z.boolean(),
    planted: z.number().int(),
    survivors: z.array(z.strictObject({ file: z.string(), line: z.number().int(), was: z.string(), became: z.string().nullable() })),
});
const placeOf = ({ file, line }) => `${file}:${String(line)}`;
/** Code as one line of a message. */
function inOneLine(code) {
    const line = code.replace(/\s+/g, " ").trim();
    return line === "" ? "nothing" : `\`${line.length > MOST_CODE ? `${line.slice(0, MOST_CODE)}...` : line}\``;
}
/**
 * A text that differs whenever the outcome may: the command, the lines, and every file of the project but its texts,
 * the harness's own folder and the report itself. So a reason written on the task counts at once, without planting every fault again.
 */
function basisOf(projectDir, versionControl, report, asked) {
    const files = versionControl.projectFiles(projectDir).filter((file) => file !== report && !file.endsWith(".md") && !file.startsWith(`${HARNESS_DIR}/`));
    return sha256(JSON.stringify([asked, files.map((file) => [file, fingerprint(projectDir, file)])]));
}
/** The outcome when no test runs any of the code. */
function noTestsFor(targets) {
    return { untested: true, planted: 0, survivors: targets.map(({ file, lines }) => ({ file, line: lines?.[0]?.[0] ?? 1, was: "", became: null })) };
}
/** The outcome a report holds, whose files are named from the folder the program ran in. */
function foundIn(planted, folder) {
    const missed = planted.filter((fault) => fault.missed);
    return { untested: false, planted: planted.length, survivors: missed.map(({ file, line, was, became }) => ({ file: posix.join(folder, file), line, was, became })) };
}
/** When a file was last written, or nothing when it is not there. */
const writtenAt = (path) => statSync(path, { throwIfNoEntry: false })?.mtimeMs;
/** What is said about the faults no test found and no line of the task explains. */
function missedText(open, { untested, planted, survivors }) {
    const explained = survivors.length - open.length;
    const how = "When it does not matter, add a comment to the task that says why, one line per place:";
    if (untested) {
        return ["No test runs any of the code this task wrote in these files, so mutation testing had nothing to try. Add tests for it.", how, SURVIVOR_FORM, ...open.map((survivor) => `- ${placeOf(survivor)}`)].join("\n");
    }
    return [
        `Mutation testing planted ${String(planted)} faults in the code this task wrote, and every test passed with ${String(survivors.length)} of them in place${explained === 0 ? "" : `, ${String(explained)} with a reason on the task`}.`,
        `For each fault below, add a test that finds it. ${how}`,
        SURVIVOR_FORM,
        ...open.slice(0, MOST_LISTED).map((survivor) => `- ${placeOf(survivor)}: ${inOneLine(survivor.was)} became ${survivor.became === null ? "something else" : inOneLine(survivor.became)}`),
        ...(open.length > MOST_LISTED ? [`And ${String(open.length - MOST_LISTED)} more.`] : []),
    ].join("\n");
}
/**
 * Tests the tests of the code a task wrote (decision-116): the project's own program plants small faults in those lines,
 * one at a time, and runs the tests that reach each. A fault with which every test still passes needs a test, or a line on
 * the task that says why it does not matter. Runs once, before the task is marked Done, for it takes minutes. Off in a
 * project with a low risk level. Past its time limit it lets the task through, and the end report says it did not run to its end.
 */
export function mutationTests(run = runGroup, env = process.env) {
    return defineCheck({
        name: MUTATION_CHECK,
        readsFiles: true,
        long: true,
        onlyAt: ["before-done"],
        options: MutationOptions,
        files: () => [],
        work(event, options, { harness, settings, wiring: { versionControl } }) {
            const { projectDir, moment, work } = event;
            const tests = knownLanguages(harness.catalogDir).flatMap((language) => language.tests);
            const targets = event.files
                .filter((file) => !fitsPatterns(file, tests))
                .map((file) => ({ file, lines: work?.lines[file] }))
                .filter(({ lines }) => lines?.length !== 0);
            const files = { files: targets.length };
            if (settings.risk === "low" || targets.length === 0) {
                return allowed(files);
            }
            const { folder = "", mutation } = options;
            const program = PROGRAMS[mutation];
            const reported = posix.join(folder, program.report);
            const kept = stateFile(projectDir, "mutation", `${basisOf(projectDir, versionControl, reported, [options, targets])}.json`);
            let outcome = readNote(kept, Outcome);
            if (outcome === undefined) {
                const report = join(projectDir, reported);
                const before = writtenAt(report);
                const came = runOwnCommand({ run, env, versionControl }, event, options, (from) => ({
                    handed: program.handed(targets.map(({ file, lines }) => ({ file: from(file), lines }))),
                    files: targets.length,
                }));
                if ("notRun" in came) {
                    return came.tooLong
                        ? { ...allowed(files), rules: [TOO_LONG] }
                        : { answer: stopOrTell(moment, { text: came.notRun }), rules: ["not-run"], facts: files };
                }
                const after = writtenAt(report);
                const written = after !== undefined && after !== before;
                const untested = !written && `${came.ran.stdout}${came.ran.stderr}`.includes(program.noTests);
                if (!written && !untested) {
                    const text = [`This project's mutation testing left no report: ${came.command} ${endingOf(came.ran)}.`, ...shown(came.ran)].join("\n");
                    return { answer: stopOrTell(moment, { text }), rules: ["failed"], facts: files };
                }
                outcome = untested ? noTestsFor(targets) : foundIn(program.read(readJson(report, z.unknown())), folder);
                writeJson(kept, outcome);
                forgetIdle(dirname(kept), kept);
            }
            const { planted, survivors } = outcome;
            const reasons = survivorReasons(work?.comments ?? []);
            const open = survivors.filter((survivor) => !reasons.has(placeOf(survivor)));
            const facts = { ...files, planted, caught: Math.max(0, planted - survivors.length), open: open.length };
            return open.length === 0 ? allowed(facts) : { answer: stopOrTell(moment, { text: missedText(open, outcome) }), rules: ["missed"], facts };
        },
    });
}
