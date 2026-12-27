import { RULES_FILE } from "../conditions/rules-file.js";
/** The title of the document that lists the mistakes the user corrected (decision-134). */
const CORRECTIONS_TITLE = "Corrections";
/**
 * The words that open a Corrections line on a check the user said was wrong, before the check's name (decision-121).
 * The rules tell the agent to write them so; the checks report counts each such line as a false alarm of that check.
 */
export const FALSE_ALARM_WORDS = "false alarm of the check";
/** The checks a text names as false alarms, once for each time it names one. */
export function checksCalledWrong(text) {
    return [...text.matchAll(new RegExp(`${FALSE_ALARM_WORDS} ([a-z0-9]+(?:-[a-z0-9]+)*)`, "g"))].flatMap(([, name]) => (name === undefined ? [] : [name]));
}
/** How many lines of the project's Corrections name each check as a false alarm, by the check's name. None when it has no Corrections. */
export function objectionsTo(workState, projectDir) {
    const counts = new Map();
    for (const name of checksCalledWrong(workState.documentText(projectDir, CORRECTIONS_TITLE) ?? "")) {
        counts.set(name, (counts.get(name) ?? 0) + 1);
    }
    return counts;
}
/** A Corrections line: "- 2026-12-21: what went wrong". */
const CORRECTION_LINE = /^- (\d{4}-\d{2}-\d{2}): (.*)$/;
/** The lines of the project's Corrections, in the order they were written. None when it has no Corrections. */
export function correctionLines(workState, projectDir) {
    return (workState.documentText(projectDir, CORRECTIONS_TITLE) ?? "").split(/\r?\n/).flatMap((line) => {
        const [, date, text] = CORRECTION_LINE.exec(line) ?? [];
        return date === undefined || text === undefined ? [] : [{ date, text }];
    });
}
/**
 * Adds a line to Corrections that names a check the user called wrong, with what they said, so the checks report counts
 * it as a false alarm of that check (decision-121). Only for a check of the project, and what was said in one line.
 * `reported` is for words that are an agent's own, which the user confirmed.
 */
export function noteFalseAlarm(workState, program, projectDir, { check, said, day, checks, reported = false }) {
    if (!checks.includes(check)) {
        throw new Error(`${check} is not a check of this project. Its checks are: ${checks.join(", ")}.`);
    }
    const words = said.trim();
    if (words === "" || words.includes("\n")) {
        throw new Error("Say what was wrong in one line.");
    }
    const text = workState.documentText(projectDir, CORRECTIONS_TITLE);
    if (text === undefined) {
        throw new Error(`The project has no document ${CORRECTIONS_TITLE} in ${workState.label}. Run setup to create it.`);
    }
    const line = `- ${day}: ${FALSE_ALARM_WORDS} ${check}. ${reported ? "The user confirmed the agent's report" : "The user said"}: ${words}`;
    workState.updateDocument(program, projectDir, CORRECTIONS_TITLE, `${text.trimEnd()}\n${line}\n`);
    return `Added to ${CORRECTIONS_TITLE}: ${line.slice(2)}`;
}
/** What the Corrections document says it is for, when setup creates it. */
const CORRECTIONS_TEXT = `Mistakes the user corrected, one line each: the date and what went wrong. When the same mistake shows up a second time, the agent proposes a rule with both lines as its example. A rule the user says yes to goes in ${RULES_FILE} at the top of the project.\n`;
/**
 * That the project keeps a current document named Corrections in its work state, as one more thing setup keeps right and
 * the check command reports (decision-134). It is read from the project's files, so it can be asked before the tool is installed.
 */
export function correctionsKept(workState, tools) {
    return (projectDir) => {
        if (workState.documentText(projectDir, CORRECTIONS_TITLE) !== undefined) {
            return undefined;
        }
        return {
            text: `The project has no document ${CORRECTIONS_TITLE} in ${workState.label}, where the agent notes each mistake the user corrected.`,
            fix: {
                done: `created the document ${CORRECTIONS_TITLE} in ${workState.label}`,
                apply: () => {
                    workState.createDocument(tools.programOf(workState.tool), projectDir, CORRECTIONS_TITLE, CORRECTIONS_TEXT);
                },
            },
        };
    };
}
