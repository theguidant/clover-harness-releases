import { existsSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { toolsWithReadyChecks } from "../project-checks/try-checks.js";
import { PROPOSE_AS_TYPED, SAMPLE_AS_TYPED, TRY_AS_TYPED } from "../invocation/start-script.js";
import { PROJECT_CHECKS_PATH, projectItemsOf } from "../project-checks/project-checks.js";
import { slowItems, slowTold } from "../explain/checks-report.js";
import { requireLock } from "../lock/lock.js";
import { newlySlow } from "../state/told-slow.js";
import { allowed, defineCheck } from "./check.js";
/**
 * What an agent is told, when it starts, of a project with tools of its own that the harness runs none of. Setup adds the
 * ready-made checks that pass by itself (TASK-115), so these are the ones that did not: the agent fits them to the project,
 * and only the user takes in a check changed by hand (TASK-114).
 */
function missingLines(projectDir, moment, { harness, wiring }) {
    const tools = moment !== "session-start" ? [] : toolsWithReadyChecks(projectDir, harness.catalogDir, wiring.versionControl);
    return tools.length === 0
        ? []
        : [
            `This project has no checks of its own, so the harness runs none of its tools at the finish or at a commit. Ready-made checks fit these: ${tools.join(", ")}, and setup added none, since none passed on the project as it is.`,
            `Fit them now, without asking first: write what ${SAMPLE_AS_TYPED} prints to ${PROJECT_CHECKS_PATH}, change it to fit the project, and run ${TRY_AS_TYPED} until each check passes or fails for a real fault in the code.`,
            `Then say why with ${PROPOSE_AS_TYPED}, naming what each check runs and how long it took, and tell the user the change waits for them on the dashboard, under For you.`,
        ];
}
/**
 * What an agent is told at a message of the project's own checks that got slow since its chat was last told. The start
 * of a session tells of every slow check already (setup-state), so there this only notes them.
 */
function slowLines(projectDir, session, moment) {
    const slow = slowItems(projectDir, projectItemsOf(requireLock(projectDir).items));
    const news = newlySlow(projectDir, session, slow.map(({ name }) => name));
    return moment === "session-start" ? [] : slow.filter(({ name }) => news.includes(name)).map(({ name, ...one }) => slowTold(name, one));
}
/**
 * Tells an agent what the project's own checks lack: at the start of a session that there are none, for a project with
 * tools of its own, and at each message that one got slow while the chat was open.
 */
export const ownChecks = defineCheck({
    name: "own-checks",
    readsFiles: false,
    onlyAt: ["session-start", "each-prompt"],
    options: z.strictObject({}),
    files: () => [],
    work({ moment, projectDir, session }, _options, context) {
        const lines = existsSync(join(projectDir, PROJECT_CHECKS_PATH)) ? slowLines(projectDir, session, moment) : missingLines(projectDir, moment, context);
        return lines.length === 0 ? allowed() : { answer: { kind: "add-text", text: lines.join("\n") }, rules: [], facts: {} };
    },
});
