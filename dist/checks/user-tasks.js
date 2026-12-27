import { finishedUserTasks, openUserTasks } from "../work-state/user-tasks.js";
import { allowed, defineCheck } from "./check.js";
import { ONE_RULES_FILE } from "./rule-text.js";
/** What the agent is told of the tasks the user finished that no agent has picked up. Nothing when there are none. */
function finishedLines({ wiring }, projectDir) {
    const finished = finishedUserTasks(wiring.workState, wiring.versionControl, projectDir);
    return finished.length === 0
        ? []
        : [
            "Done by the user and not picked up yet. Check that it worked, go on with what waited on it, and commit the task's file with that work:",
            ...finished.map(({ id, title, note }) => `- ${id} - ${title}${note === undefined ? "" : `. Their note: ${note}`}`),
        ];
}
/** What the agent is told of the tasks that wait for the user. Nothing when there are none. */
function openLines({ wiring }, projectDir) {
    const open = openUserTasks(wiring.workState, projectDir);
    return open.length === 0 ? [] : ["Tasks waiting for the user:", ...open.map(({ id, title }) => `- ${id} - ${title}`)];
}
/**
 * Keeps what only the user can do as tasks for them: the rules for making one, and at the start of a session which are
 * open. There and at each message it tells the agent of those the user finished that no agent has picked up (decision-168).
 */
export const userTasks = defineCheck({
    name: "user-tasks",
    readsFiles: false,
    onlyAt: ["session-start", "each-prompt"],
    ...ONE_RULES_FILE,
    work({ moment, projectDir }, _options, context) {
        const lines = [...finishedLines(context, projectDir), ...(moment === "session-start" ? openLines(context, projectDir) : [])];
        return lines.length === 0 ? allowed() : { answer: { kind: "add-text", text: lines.join("\n") }, rules: [], facts: {} };
    },
});
