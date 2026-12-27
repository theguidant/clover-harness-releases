import { posix } from "node:path";
import * as z from "zod";
import { fitTo } from "../../files/json.js";
/** A place in a file as Stryker's report gives it: lines and columns count from 1, and a fault ends before its last column. */
const Position = z.object({ line: z.number().int().positive(), column: z.number().int().positive() });
const Mutant = z.object({
    status: z.string(),
    replacement: z.string().optional(),
    location: z.object({ start: Position, end: Position }),
});
/** What the harness reads of Stryker's report (mutation-testing-report-schema): each file with its text and the faults planted in it. */
const Report = z.object({ files: z.record(z.string(), z.object({ source: z.string(), mutants: z.array(Mutant) })) });
/** A fault that ran and that no test found: the tests passed with it, or no test reaches its place. */
const MISSED = ["Survived", "NoCoverage"];
/** A fault that ran at all. One the compiler refuses, or the project told Stryker to leave out, says nothing of the tests. */
const RAN = [...MISSED, "Killed", "Timeout"];
/** The text between two places of a file. */
function textAt(source, { start, end }) {
    const lines = source.split("\n").slice(start.line - 1, end.line);
    return lines
        .map((line, index) => line.slice(index === 0 ? start.column - 1 : 0, index === lines.length - 1 ? end.column - 1 : undefined))
        .join("\n");
}
/** Stryker reads a file's name as a glob and takes a backslash for a slash, so each character a glob gives a meaning, such as the brackets of a route, stands in brackets. */
function asLiteral(file) {
    return file.replace(/[[\]{}()*?]/g, "[$&]");
}
/** A file as Stryker's option --mutate names it: whole, or each stretch of its lines. */
function mutating({ file, lines }) {
    const name = asLiteral(file);
    return lines === undefined ? [name] : lines.map(([first, last]) => `${name}:${String(first)}-${String(last)}`);
}
/** Stryker (https://stryker-mutator.io), for TypeScript and JavaScript. */
export const stryker = {
    handed: (targets) => ["--reporters", "json", "--mutate", targets.flatMap(mutating).join(",")],
    noTests: "No tests were executed",
    report: posix.join("reports", "mutation", "mutation.json"),
    read(report) {
        const { files } = fitTo(report, Report, "Stryker's report");
        return Object.entries(files).flatMap(([file, { source, mutants }]) => mutants.filter(({ status }) => RAN.includes(status)).map((mutant) => ({
            missed: MISSED.includes(mutant.status),
            file,
            line: mutant.location.start.line,
            was: textAt(source, mutant.location),
            became: mutant.replacement ?? null,
        })));
    },
};
