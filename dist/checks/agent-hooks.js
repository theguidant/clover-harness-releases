import * as z from "zod";
import { usableLock } from "../lock/lock.js";
import { sessionLogged } from "../log/log.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
import { setupCommitted } from "../setup-mode/setup-commit.js";
/**
 * A warning on a commit made from an agent's session that left no line in the harness's log: its hooks did not run,
 * so its work went unchecked (decision-131). It warns and lets the commit through. Nothing for a commit with no
 * agent's mark, from an agent that names no session, or that brings the setup in: its session started before the hooks were there.
 * A session logs in the folder it was opened in, and it can commit in another work folder of the project, so each one's log counts.
 */
function silent(event, versionControl) {
    if (event.moment !== "at-commit" || event.madeBy?.session === undefined) {
        return undefined;
    }
    if (!setupCommitted(versionControl, event.projectDir)) {
        return undefined;
    }
    const { agent, session } = event.madeBy;
    if ([event.projectDir, ...versionControl.otherWorkFolders(event.projectDir)].some((folder) => sessionLogged(folder, session))) {
        return undefined;
    }
    const text = `Warning: this commit comes from a session of ${agent} (${session}) whose hooks never ran in this project, so its work went unchecked. Look at what switched them off.`;
    return { answer: { kind: "add-text", text }, rules: ["silent-hooks"], facts: { off: 0, silent: 1 } };
}
/**
 * Looks whether the harness can count on the hooks of each agent the project works with.
 * An agent whose hooks are off works unchecked, and none of its own hooks can say so:
 * this check is for a moment something else starts, such as a commit.
 */
export const agentHooks = defineCheck({
    name: "agent-hooks",
    readsFiles: false,
    options: z.strictObject({}),
    files: () => [],
    work(event, _options, { harness, wiring }) {
        const last = usableLock(event.projectDir);
        if (!("lock" in last)) {
            throw new Error(last.problem);
        }
        const places = { projectDir: event.projectDir, homeDir: harness.homeDir };
        const off = last.lock.settings.agents.flatMap((id) => {
            const agent = wiring.agentFor(id);
            const where = agent.hooksOff(places);
            return where === undefined ? [] : [`- ${agent.label}: ${where}`];
        });
        if (off.length === 0) {
            return silent(event, wiring.versionControl) ?? allowed({ off: 0 });
        }
        const text = [
            "The harness cannot count on an agent's hooks in this project, so that agent's work goes unchecked:",
            ...off,
            "Put that right first.",
        ].join("\n");
        return { answer: stopOrTell(event.moment, { text }), rules: [], facts: { off: off.length } };
    },
});
