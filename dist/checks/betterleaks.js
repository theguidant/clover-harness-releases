import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { devNull, tmpdir } from "node:os";
import { join } from "node:path";
import * as z from "zod";
import { parseJson } from "../files/json.js";
import { mustBeHanded, partsOf } from "../tools/name-parts.js";
import { endingOf, variablesOf, withoutVariablesOf } from "../tools/run.js";
/** Scanning a few hundred files takes about a second. Far past this, the tool is stuck. */
const TIME_LIMIT_MS = 60_000;
/** The tool's own variables. By them a person's environment could replace its rules or switch on live testing of found keys. */
const OWN_PREFIX = "BETTERLEAKS_";
/** An entry of the let-through file: the fingerprint of a secret's value, alone on its line. */
const ENTRY = /^[0-9a-f]{64}$/;
/** A line of the let-through file that starts with this mark is a comment. */
const COMMENT = "#";
/** The tool's name, said with what it is. */
const NAMED = "The secret scanner (Betterleaks)";
/** What exit status the tool ends with when it found something. */
const FOUND = 1;
/** The parts of the tool's answer the harness reads. A find with `--redact` holds no secret; its match is never read. */
const Answer = z.object({
    findings: z.array(z.object({
        rule_id: z.string().min(1),
        match: z.object({ fingerprint: z.string().regex(ENTRY) }),
        location: z.object({
            path: z.string().min(1),
            start_line: z.number().int().positive(),
        }),
    })),
    scan: z.object({ state: z.string() }),
});
function failure(run, why) {
    return new Error(`${NAMED} failed: ${why} It ${endingOf(run)}: ${run.stderr.trim()}`);
}
/**
 * Runs Betterleaks on files named by their place in the project, never with no file: it then scans the whole folder.
 * Allow comments beside a find are switched off, and found keys are never tested against the services they belong to.
 */
function scanPart(run, env, program, files, projectDir, ignoreFile) {
    const args = [
        "fs",
        "--no-banner",
        "--redact",
        "--no-allow-signatures",
        "--validate=false",
        "--ignore-file",
        ignoreFile,
    ];
    const ran = run(program, [...args, "-o", "-", "--", ...files], env, TIME_LIMIT_MS, projectDir);
    if (ran.status !== 0 && ran.status !== FOUND) {
        throw failure(ran, "it did not answer.");
    }
    const answer = parseJson(ran.stdout, Answer, "The answer of the secret scanner (Betterleaks)");
    // A named file it could not read, or a let-through file it could not read, leaves the scan incomplete, with exit status 1.
    if (answer.scan.state !== "complete") {
        return {
            finished: false,
            why: `${NAMED} reports its scan as "${answer.scan.state}".`,
        };
    }
    if (answer.findings.length > 0 !== (ran.status === FOUND)) {
        throw failure(ran, "its exit status does not fit its finds.");
    }
    const finds = answer.findings.map((found) => {
        mustBeHanded("The secret scanner", files, found.location.path);
        return {
            file: found.location.path,
            line: found.location.start_line,
            kind: found.rule_id,
            entry: found.match.fingerprint,
        };
    });
    return { finished: true, finds };
}
/** The scans of all parts as one: unfinished when one part is. */
function together(parts) {
    const finds = [];
    for (const part of parts) {
        if (!part.finished) {
            return part;
        }
        finds.push(...part.finds);
    }
    return { finished: true, finds };
}
/** A comment line without the marks it starts with. */
function withoutMarks(line) {
    return line.startsWith(COMMENT) ? withoutMarks(line.slice(COMMENT.length)) : line;
}
function lineOf(line) {
    if (line.trim() === "") {
        return { kind: "blank" };
    }
    if (line.startsWith(COMMENT)) {
        return { kind: "comment", words: withoutMarks(line).trim() };
    }
    return ENTRY.test(line) ? { kind: "entry" } : { kind: "wrong" };
}
/**
 * Runs the scan with the let-through lines in a file of their own, outside the project, in plain form:
 * no byte order mark, plain newlines. The file is removed afterwards, also when the scan fails.
 */
function withLetThrough(lines, scan) {
    const dir = mkdtempSync(join(tmpdir(), "harness-let-through-"));
    try {
        const file = join(dir, "ignore");
        writeFileSync(file, lines.join("\n"));
        return scan(file);
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
}
/**
 * Betterleaks as the secret scanner. `env` is the environment the harness runs in; the tool gets it without its own variables.
 * A long list of files goes to the tool in parts, and every part is read.
 */
export function betterleaks(run, env) {
    return {
        tool: "betterleaks",
        letThroughFile: ".betterleaksignore",
        lineOf,
        comment: (words) => `${COMMENT} ${words}`,
        lineShapes: `blank, a comment that starts with "${COMMENT}", or one fingerprint alone`,
        scan(program, files, projectDir, letThrough) {
            const clean = withoutVariablesOf(variablesOf(env), OWN_PREFIX);
            const scanAll = (ignoreFile) => together(partsOf(files).map((part) => scanPart(run, clean, program, part, projectDir, ignoreFile)));
            // The tool is always handed a let-through file, so it never reads one of its own choosing beside a scanned file.
            return letThrough === undefined ? scanAll(devNull) : withLetThrough(letThrough, scanAll);
        },
    };
}
