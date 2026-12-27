import { lstatSync } from "node:fs";
import { join } from "node:path";
import { inWords } from "../files/words.js";
import { TRY_AGAIN } from "../tools/run.js";
import { allowed, defineCheck, stopOrTell, toolProgram } from "./check.js";
import { answerWith, namedFirst, placeOf, ToldOptions } from "./told.js";
/** What a person writes as the reason above an entry. */
const WHY = "<why this is no secret>";
/** The lines of a let-through file, without a byte order mark at its start. */
function linesOf(text) {
    return text.replace(/^\uFEFF/, "").split(/\r?\n/);
}
/** What is wrong with each line of a let-through file, by its line number. Empty when every line is right. */
function wrongLines(lines, scanner) {
    const kinds = lines.map((line) => scanner.lineOf(line));
    return kinds.flatMap((kind, index) => {
        const at = `- line ${String(index + 1)}: `;
        if (kind.kind === "wrong") {
            return [`${at}must be ${scanner.lineShapes}.`];
        }
        if (kind.kind !== "entry") {
            return [];
        }
        const above = kinds[index - 1];
        return above?.kind === "comment" && inWords(above.words)
            ? []
            : [`${at}an entry needs its reason in words on the line above, as a comment: ${scanner.comment(WHY)}`];
    });
}
/** The finds that one line of the let-through file lets through together: the same text, wherever it stands. */
function byEntry(finds) {
    const same = new Map();
    for (const find of finds) {
        same.set(find.entry, [...(same.get(find.entry) ?? []), find]);
    }
    return same;
}
/** How many places of one text are named. The rest is counted. */
const PLACES_NAMED = 5;
/** The finds of one text, told so the person knows where it is and how to let it through when it is no secret. */
function told([entry, finds], scanner) {
    return [
        ...finds.slice(0, PLACES_NAMED).map(({ file, line, kind }) => `${placeOf(file, `line ${String(line)}`)}: ${kind}`),
        ...(finds.length > PLACES_NAMED ? [`- and in ${String(finds.length - PLACES_NAMED)} more places`] : []),
        `  Open it first. If it is no secret, add these two lines to ${scanner.letThroughFile}, the first with your reason, and stage it with \`git add ${scanner.letThroughFile}\`:`,
        `  ${scanner.comment(WHY)}`,
        `  ${entry}`,
    ].join("\n");
}
function refused(lines, moment) {
    return stopOrTell(moment, { text: lines.join("\n") });
}
/**
 * Scans the files it is handed for passwords, keys and tokens, with the given scanner. Blocks with one entry per find.
 * A false find is let through only by an entry of the let-through file in the project's root, each with its reason above it.
 * That file counts only as git's index holds it, so every let-through is committed and seen.
 */
export function secretScan(scanner) {
    return defineCheck({
        name: "secret-scan",
        readsFiles: true,
        options: ToldOptions,
        files: () => [],
        judgesBy: (projectDir, versionControl) => JSON.stringify(versionControl.stagedFile(projectDir, scanner.letThroughFile)),
        work(event, options, context) {
            const facts = { files: event.files.length, findings: 0 };
            if (event.files.length === 0) {
                return allowed(facts);
            }
            const name = scanner.letThroughFile;
            const indexed = context.wiring.versionControl.stagedFile(event.projectDir, name, event.moment === "at-commit" ? event.index : undefined);
            if (indexed.held === "other") {
                const notPlain = `${name} is staged as a link or something else, not as a plain file.`;
                const fix = `Put a plain file in its place, add it with \`git add ${name}\`.`;
                return { answer: refused([`${notPlain} ${fix}`], event.moment), rules: [], facts };
            }
            if (indexed.held === "no" && lstatSync(join(event.projectDir, name), { throwIfNoEntry: false }) !== undefined) {
                const outside = `${name} lies in the project folder but is not staged, and a let-through file counts only once it is.`;
                const fix = `Add it with \`git add ${name}\`.`;
                return { answer: refused([`${outside} ${fix}`], event.moment), rules: [], facts };
            }
            const letThrough = indexed.held === "plain" ? linesOf(indexed.text) : undefined;
            if (letThrough !== undefined) {
                const wrong = wrongLines(letThrough, scanner);
                if (wrong.length > 0) {
                    const correct = "Correct the file and stage it.";
                    return {
                        answer: refused([`The secret scan cannot use ${name}:`, ...wrong, correct], event.moment),
                        rules: [],
                        facts,
                    };
                }
            }
            const program = toolProgram(context, scanner.tool);
            const scanned = scanner.scan(program, event.files, event.projectDir, letThrough);
            if (!scanned.finished) {
                const unchecked = `The secret scan did not finish, so these files are unchecked: ${scanned.why}`;
                return {
                    answer: refused([unchecked, TRY_AGAIN], event.moment),
                    rules: [],
                    facts,
                };
            }
            const { finds } = scanned;
            return {
                answer: answerWith(namedFirst([...byEntry(finds)].map((same) => told(same, scanner))), options, event.moment),
                rules: [...new Set(finds.map((find) => find.kind))],
                facts: { ...facts, findings: finds.length },
            };
        },
    });
}
