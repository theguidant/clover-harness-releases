import { saidBy } from "../tools/run.js";
/** The program macOS runs scripts with. It comes with the system. */
const PROGRAM = "/usr/bin/osascript";
const TIME_LIMIT_MS = 5000;
/** The words come in as arguments, so nothing in them is ever read as a script. */
const SCRIPT = ["on run argv", "display notification (item 3 of argv) with title (item 1 of argv) subtitle (item 2 of argv)", "end run"];
/** Notifications of macOS. A click on one opens nothing: macOS lets only an app of its own do that. */
export function macNotifier(runProgram, platform) {
    return {
        available: platform === "darwin",
        send({ title, subtitle, text }) {
            const ran = runProgram(PROGRAM, [...SCRIPT.flatMap((line) => ["-e", line]), title, subtitle, text], {}, TIME_LIMIT_MS);
            if (ran.status !== 0) {
                throw new Error(`macOS did not show the notification: ${saidBy("osascript", ran)}`);
            }
        },
    };
}
