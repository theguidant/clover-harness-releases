import * as z from "zod";
import { rulesFileKept } from "../conditions/rules-file.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { usableLock } from "../lock/lock.js";
import { harnessPart } from "../plan/harness-part.js";
import { allowed, defineCheck } from "./check.js";
/**
 * Keeps the harness's part of AGENTS.md, the file every agent reads (decision-27), as setup wrote it from every check that
 * gives rules: at the start of a session the agent is told when that part is missing or was changed, and to run setup.
 */
export const rulesFile = defineCheck({
    name: "rules-file",
    readsFiles: false,
    onlyAt: ["session-start"],
    options: z.strictObject({}),
    files: () => [],
    work(event, _options, context) {
        const last = usableLock(event.projectDir);
        if (!("lock" in last)) {
            throw new Error(last.problem);
        }
        const part = harnessPart(last.lock.items, context);
        const problem = part === undefined ? undefined : rulesFileKept(part)(event.projectDir);
        if (problem === undefined) {
            return allowed();
        }
        return { answer: { kind: "add-text", text: `${problem.text} Run ${SETUP_AS_TYPED} to put them right.` }, rules: ["rules-file-out-of-date"], facts: {} };
    },
});
