import { newWorkId } from "./reports.js";
import { keep } from "./store.js";
/**
 * Puts a run of a check on the task monitor, under the session it was started in when that is known. It runs in this
 * program, so when this program is gone without a word, so is the run.
 */
export function startCheckRun(projectDir, session, title) {
    const id = newWorkId();
    const note = (line) => {
        keep(projectDir, session, [line]);
    };
    const now = () => new Date().toISOString();
    note({ what: "started", id, time: now(), kind: "check", title, program: process.pid });
    return {
        count: (done, total, unit) => {
            note({ what: "counted", id, time: now(), done, total, unit });
        },
        end: (as, why) => {
            note({ what: "ended", id, time: now(), as, ...(why === undefined ? {} : { note: why }) });
        },
    };
}
