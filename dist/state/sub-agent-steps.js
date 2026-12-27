import { appendFileSync, existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { dirname } from "node:path";
import { fileNameOf, forgetIdle, stateFile } from "./state-file.js";
/** The folder under the state folder that holds the counts: one folder per session. */
const COUNTS_DIR = "sub-agent-steps";
/** The file that counts a sub-agent's steps: one line per step. Both ids are the agent's to choose, so neither names it as it is. */
function stepsFile(projectDir, session, subAgent) {
    return stateFile(projectDir, COUNTS_DIR, fileNameOf(session), `${fileNameOf(subAgent)}.steps`);
}
/** Counts one more step of a sub-agent. A session's first count is also when the counts of long-idle sessions go. */
export function countStep(projectDir, session, subAgent) {
    const file = stepsFile(projectDir, session, subAgent);
    const sessionDir = dirname(file);
    if (!existsSync(sessionDir)) {
        mkdirSync(sessionDir, { recursive: true });
        forgetIdle(dirname(sessionDir), sessionDir);
    }
    appendFileSync(file, "step\n");
}
/** How many steps a sub-agent has taken since it started or was last renewed. */
export function stepsTaken(projectDir, session, subAgent) {
    const file = stepsFile(projectDir, session, subAgent);
    return existsSync(file)
        ? readFileSync(file, "utf8")
            .split("\n")
            .filter((line) => line !== "").length
        : 0;
}
/**
 * Starts a sub-agent's count again at zero. The name comes from whoever sends the message, so it can be anything:
 * under a name that holds no count there is none to start again.
 */
export function renew(projectDir, session, name) {
    rmSync(stepsFile(projectDir, session, name), { force: true });
}
