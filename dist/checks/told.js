import * as z from "zod";
import { stopOrTell } from "./check.js";
/** The lines an item gives a check that lists what it found: the one before the findings, and the one after them. */
export const toldShape = {
    /** The line before the findings. */
    intro: z.string().min(1),
    /** The line after the findings: what the agent does about them. */
    outro: z.string().min(1),
};
export const ToldOptions = z.strictObject(toldShape);
/** How many entries a message holds. The rest is counted. */
const ENTRIES_NAMED = 20;
/** How many characters the entries may take, past the first: what several checks say together must fit what an agent's hook takes. */
const CHARACTERS_NAMED = 4_000;
/** Characters that would break a message line, or not show: control characters and line and paragraph separators. */
const UNSHOWN = /[\p{Cc}\p{Zl}\p{Zp}]/u;
/** A file name as a message shows it: as it is, or quoted with such characters escaped, so the line holds. */
function shownName(file) {
    if (!UNSHOWN.test(file)) {
        return file;
    }
    const escaped = file
        .replace(/["\\]/g, "\\$&")
        .replace(new RegExp(UNSHOWN.source, "gu"), (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, "0")}`);
    return `"${escaped}"`;
}
/** The start of a finding's line: the file and where in it, such as "line 3" or "lines 3, 7". */
export function placeOf(file, lines) {
    return `- ${shownName(file)}, ${lines}`;
}
/** What such a check answers at a moment: nothing to say when it found nothing, else its findings between the item's two lines. */
export function answerWith(lines, options, moment) {
    return lines.length === 0
        ? { kind: "allow" }
        : stopOrTell(moment, { text: [options.intro, ...lines, options.outro].join("\n") });
}
/** The first entries, and how many more there are, so a commit of many files does not print thousands of lines. */
export function namedFirst(entries) {
    const named = [];
    let characters = 0;
    for (const entry of entries.slice(0, ENTRIES_NAMED)) {
        characters += entry.length;
        if (named.length > 0 && characters > CHARACTERS_NAMED) {
            break;
        }
        named.push(entry);
    }
    const more = entries.length - named.length;
    return more === 0 ? named : [...named, `- and ${String(more)} more of these.`];
}
