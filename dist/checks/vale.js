import { isUtf8 } from "node:buffer";
import { join } from "node:path";
import * as z from "zod";
import { Unusable } from "../errors.js";
import { parseJson, readBytes } from "../files/json.js";
import { mustBeHanded, partsOf } from "../tools/name-parts.js";
import { ProgramFault, variablesOf, withoutVariablesOf } from "../tools/run.js";
/** Vale (a prose linter) by its name on the harness's tool list. Its program comes from the tool source. */
const VALE = "vale";
/** What Vale's own variables start with. By one a person's environment could point it at other rules. */
const OWN_PREFIX = "VALE_";
const Alerts = z.record(z.string(), z.array(z.object({ Check: z.string(), Message: z.string(), Line: z.number() })));
/** A reply is linted in about 50 milliseconds. Far past that, the linter is stuck. */
const TIME_LIMIT_MS = 10_000;
/** A few hundred files are linted in a fraction of a second. */
const FILES_TIME_LIMIT_MS = 60_000;
/**
 * A comment that speaks to the linter, as the linter's own documentation writes it. By one a text can switch
 * the linter, or one of its rules, off for itself, and the linter has no setting against it. The linter reads
 * the comment without the marks of quoted lines, so those may lie before its first word, and it obeys small letters only.
 * This stops the comment as a writer would write it. One disguised on purpose, such as with character references, gets past.
 */
const SWITCH = /<!--[\s>]*vale\s/;
/**
 * Runs a linter program that speaks as Vale does, with the rules of one config file and no settings of the user's own.
 * Gives "too much" when its answer is more than the harness takes in. Throws when it could not be run to its end.
 */
function ran(start, program, configFile, { args, timeLimitMs, cwd, input }) {
    const env = withoutVariablesOf(variablesOf(start.env), OWN_PREFIX);
    try {
        return start.run(program, ["--config", configFile, "--no-global", ...args], env, timeLimitMs, cwd, input);
    }
    catch (error) {
        if (!(error instanceof ProgramFault)) {
            throw error;
        }
        if (error.tooMuch) {
            return "too much";
        }
        throw new Error(`The prose linter could not run: ${error.message}`, { cause: error });
    }
}
function failure(run, cause) {
    return new Error(`The prose linter failed: ${run.stderr.trim()} ${run.stdout.trim()}`, { cause });
}
function findingsIn(run) {
    return parseJson(run.stdout, Alerts, "The prose linter's answer");
}
/**
 * Runs such a linter, as Vale, on Markdown text. Text with nothing in it has nothing to find.
 * A text that could switch the linter off is not read on without rules: that is the finding.
 */
function readText(start, program, text, configFile, timeLimitMs) {
    if (text.trim() === "") {
        return [];
    }
    if (SWITCH.test(text)) {
        return [{ rule: "Linter.SwitchedOff", message: "Take out the comment that could switch the wording check off." }];
    }
    const run = ran(start, program, configFile, { args: ["--ext=.md", "--output=JSON", "--no-exit"], input: text, timeLimitMs });
    if (run === "too much") {
        throw new Error("The prose linter found more in this text than the harness can take in.");
    }
    if (run.status !== 0) {
        throw failure(run);
    }
    return Object.values(findingsIn(run))
        .flat()
        .map((alert) => ({ rule: alert.Check, message: alert.Message }));
}
/**
 * Why the linter is not handed a file: the system will not open it, on text that is not UTF-8 the linter breaks down,
 * and a file that switches the linter off would pass unread. Nothing when the file can go to the linter.
 */
function unfit(file, projectDir) {
    let bytes;
    try {
        bytes = readBytes(join(projectDir, file), file);
    }
    catch (error) {
        if (error instanceof Unusable) {
            return `it ${error.reason}`;
        }
        throw error;
    }
    if (!isUtf8(bytes)) {
        return "it is not UTF-8 text";
    }
    return SWITCH.test(bytes.toString("utf8")) ? "it holds a comment that could switch the prose linter off" : undefined;
}
/**
 * The linter complains on its error output, one JSON object after the other, each closed on a line of its own.
 * JSON allows no line break inside a text, so a closing brace, a line break and an opening brace lie only between two objects.
 */
const BETWEEN_COMPLAINTS = /\}\r?\n\{/g;
const Complaints = z.array(z.object({ Path: z.string(), Text: z.string() })).min(1);
/**
 * The files a failed run could not read. The linter then still answers for the other files.
 * A complaint about anything else, such as one of its own rules, or a failure that says nothing readable, is thrown.
 */
function unreadIn(run, files) {
    let complaints;
    try {
        const listed = `[${run.stderr.trim().replace(BETWEEN_COMPLAINTS, "},{")}]`;
        complaints = parseJson(listed, Complaints, "The prose linter's complaints");
    }
    catch (error) {
        throw failure(run, error);
    }
    if (complaints.some((complaint) => !files.includes(complaint.Path))) {
        throw failure(run);
    }
    return complaints.map((complaint) => ({ file: complaint.Path, why: complaint.Text }));
}
/**
 * One run of the linter on files. When its answer is too much to take in, the files are run again in two halves,
 * down to the one file that holds too much, so the other files are still read.
 */
function readPart(start, program, files, configFile, projectDir, timeLimitMs) {
    const run = ran(start, program, configFile, {
        args: ["--output=JSON", "--no-exit", "--", ...files],
        cwd: projectDir,
        timeLimitMs,
    });
    if (run === "too much") {
        const [only] = files;
        if (files.length === 1 && only !== undefined) {
            return { findings: [], unread: [{ file: only, why: "it holds more findings than the check can take in" }] };
        }
        const half = Math.ceil(files.length / 2);
        return together([files.slice(0, half), files.slice(half)].map((part) => readPart(start, program, part, configFile, projectDir, timeLimitMs)));
    }
    const unread = run.status === 0 ? [] : unreadIn(run, files);
    const findings = Object.entries(findingsIn(run)).flatMap(([file, alerts]) => {
        mustBeHanded("The prose linter", files, file);
        return alerts.map((alert) => ({ file, line: alert.Line, rule: alert.Check, message: alert.Message }));
    });
    return { findings, unread };
}
function together(parts) {
    return {
        findings: parts.flatMap((part) => part.findings),
        unread: parts.flatMap((part) => part.unread),
    };
}
/**
 * Runs such a linter, as Vale, on files of a project, named by their place in it. No files, nothing to find. The mark before the files
 * ends the linter's options, so a file whose name starts with a dash is read as a file.
 * A long list goes to the linter in parts, and every part is read.
 */
function readFiles(start, program, files, configFile, projectDir, timeLimitMs) {
    const notHanded = [];
    const handed = [];
    for (const file of files) {
        const why = unfit(file, projectDir);
        if (why === undefined) {
            handed.push(file);
        }
        else {
            notHanded.push({ file, why });
        }
    }
    const read = partsOf(handed).map((part) => readPart(start, program, part, configFile, projectDir, timeLimitMs));
    return together([{ findings: [], unread: notHanded }, ...read]);
}
/**
 * Vale as the prose linter. Its program is started through the given runner, in the given environment
 * without Vale's own variables.
 */
export function vale(run, env, limits = { textMs: TIME_LIMIT_MS, filesMs: FILES_TIME_LIMIT_MS }) {
    const start = { run, env };
    return {
        tool: VALE,
        read: (program, text, rulesFile) => readText(start, program, text, rulesFile, limits.textMs),
        readFiles: (program, files, rulesFile, projectDir) => readFiles(start, program, files, rulesFile, projectDir, limits.filesMs),
    };
}
