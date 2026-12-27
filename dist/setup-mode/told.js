import { SETUP_MODE_AS_TYPED } from "../invocation/start-script.js";
import { LOCK_PATH } from "../lock/lock.js";
const ENDED = `The setup mode has ended: nothing was left, so every check refuses from now on. Commit ${LOCK_PATH}, and tell the user.`;
/** One open thing with only the first line of its text. */
function inShort({ name, text }) {
    return `- ${name}: ${text.split("\n")[0] ?? ""}`;
}
/** Where the setup mode stands, in full, for whoever asked. */
export function standingText(standing) {
    switch (standing.mode) {
        case "off":
            return "The setup mode is off: every check refuses what is wrong.";
        case "ended":
            return ENDED;
        case "on":
            return [
                `The setup mode is on since ${standing.since}. It ends by itself once nothing is left. Left now: ${String(standing.left.length)}.`,
                ...standing.left.map(({ name, text }) => `\n## ${name}\n${text}`),
                `\nRun ${SETUP_MODE_AS_TYPED} again when these are done.`,
            ].join("\n");
    }
}
/** The same in a few lines, for the start of a session. Nothing when the mode is off. */
export function standingLines(standing) {
    switch (standing.mode) {
        case "off":
            return [];
        case "ended":
            return [ENDED];
        case "on":
            return [
                "This project is in its setup mode: most checks warn and do not refuse, until it is in line with the harness. Left before it ends:",
                ...standing.left.map(inShort),
                `${SETUP_MODE_AS_TYPED} shows each in full, and ends the mode once nothing is left. Work through them when the user has given you no other work, or asks for it.`,
            ];
    }
}
