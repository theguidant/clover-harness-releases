import { FilePatterns } from "../contracts/catalog.js";
import { fitsPatterns } from "../files/patterns.js";
import { catalogFile, defineCheck, toolProgram } from "./check.js";
import { ProseOptions } from "./prose-options.js";
import { answerWith, namedFirst, placeOf } from "./told.js";
/** What an item tells this check: the options of every wording check, and the files it leaves out among those of the item. */
const Options = ProseOptions.extend({
    /** Files whose text is kept as it was written, such as records, as patterns. */
    leaveOut: FilePatterns.optional(),
});
/** How many lines of one file are named for one rule. The rest is counted. */
const LINES_NAMED = 5;
function entriesOf(findings) {
    const entries = new Map();
    for (const { file, rule, message, line } of findings) {
        const key = JSON.stringify([file, rule]);
        const entry = entries.get(key);
        if (entry === undefined) {
            entries.set(key, { file, message, lines: [line] });
        }
        else if (!entry.lines.includes(line)) {
            entry.lines.push(line);
        }
    }
    return [...entries.values()];
}
function lineOf({ file, message, lines }) {
    const named = lines.slice(0, LINES_NAMED).join(", ");
    const more = lines.length > LINES_NAMED ? ` and ${String(lines.length - LINES_NAMED)} more` : "";
    return `${placeOf(file, `${lines.length === 1 ? "line" : "lines"} ${named}${more}`)}: ${message}`;
}
/** How often each rule fired in each file. */
function countsOf(findings) {
    const counts = {};
    for (const { file, rule } of findings) {
        const rules = (counts[file] ??= {});
        rules[rule] = (rules[rule] ?? 0) + 1;
    }
    return counts;
}
/** The findings that count: a rule that fires in a file no more often than it did before the harness is left out, as ESLint leaves out what it was told to suppress. */
function beyondKnown(findings, known) {
    const counts = countsOf(findings);
    return findings.filter(({ file, rule }) => (counts[file]?.[rule] ?? 0) > (known[file]?.[rule] ?? 0));
}
/** Reads the files it is handed against wording rules, with the given linter. Blocks with one line per file and rule that fired. */
export function proseFiles(linter) {
    const readWith = (options, context, files, projectDir) => {
        const read = files.filter((file) => !fitsPatterns(file, options.leaveOut ?? []));
        return read.length === 0
            ? { findings: [], unread: [] }
            : linter.readFiles(toolProgram(context, linter.tool), read, catalogFile(context, options.rulesFile), projectDir);
    };
    return defineCheck({
        name: "prose-files",
        readsFiles: true,
        options: Options,
        files: (options) => [options.rulesFile],
        faults: (projectDir, files, options, context) => countsOf(readWith(options, context, files, projectDir).findings),
        work(event, options, context) {
            const files = event.files.filter((file) => !fitsPatterns(file, options.leaveOut ?? []));
            const { findings: found, unread } = readWith(options, context, files, event.projectDir);
            const findings = beyondKnown(found, context.knownFaults ?? {});
            // A file the linter cannot read is unchecked, so it counts like a finding, and is told first.
            const all = [
                ...unread.map(({ file, why }) => `- ${file}: the prose linter cannot read this file: ${why}`),
                ...entriesOf(findings).map(lineOf),
            ];
            return {
                answer: answerWith(namedFirst(all), options, event.moment),
                rules: [...new Set(findings.map((finding) => finding.rule))],
                facts: { files: files.length, findings: findings.length, unread: unread.length },
            };
        },
    });
}
