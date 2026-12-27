import * as z from "zod";
import { canBlockAt } from "../contracts/moment.js";
import { loadCatalog } from "../catalog/catalog.js";
import { isOff, switchedOff } from "../combine/combine.js";
import { checkStandings, slowTold } from "../explain/checks-report.js";
import { languagesOf } from "../explain/languages.js";
import { CHECKS_REPORT_AS_TYPED } from "../invocation/start-script.js";
import { usableLock } from "../lock/lock.js";
import { Answers } from "../contracts/settings.js";
import { questionsFor, shownAnswer } from "../questions/questions.js";
import { notRight } from "../verify/not-right.js";
import { endWhenReady } from "../setup-mode/setup-mode.js";
import { standingLines } from "../setup-mode/told.js";
import { inspect } from "../verify/verify.js";
import { objectionsTo } from "../work-state/corrections.js";
import { allowed, defineCheck, stopOrTell } from "./check.js";
/**
 * One line per check the agent must put to the user (decisions 122 and 123): each one below the bar of decision-121,
 * each one over its time limit, and each one that did not fire on its own faulty example. None when every check is fine.
 */
function checkWarnings(projectDir, workState) {
    const last = usableLock(projectDir);
    const items = "lock" in last ? last.lock.items : [];
    return checkStandings(projectDir, items, objectionsTo(workState, projectDir)).flatMap(({ name, findings, falseAlarms, proof, slow, state }) => {
        if (proof !== undefined && "fails" in proof) {
            return [
                `The check ${name} fails its own faulty example: ${proof.fails}. So it may not see the fault it is there to find. Tell the user and propose to repair it. ${CHECKS_REPORT_AS_TYPED} shows every check.`,
            ];
        }
        if (slow !== undefined) {
            return [slowTold(name, slow)];
        }
        return state === "below the bar"
            ? [
                `The check ${name} is below the bar: ${String(falseAlarms)} of its ${String(findings)} findings were false alarms. Tell the user and propose one of three: repair it, turn it back into a written rule, or drop it. ${CHECKS_REPORT_AS_TYPED} shows every check.`,
            ]
            : [];
    });
}
/**
 * Looks whether the project's harness files are as setup would write them. Reads only: setup does the fixing.
 * Right: the agent gets the settings the project is set up with. Wrong: the agent gets each problem and
 * the command that puts it right, and the user gets one line.
 * At a moment that can stop the work, such as a commit, a wrong setup stops it and a right one passes without a word.
 * Before an action it stops a change to a file only, and looks at nothing for any other action.
 */
export const setupState = defineCheck({
    name: "setup-state",
    readsFiles: false,
    options: z.strictObject({}),
    files: () => [],
    work(event, _options, context) {
        const { harness, wiring } = context;
        if (event.moment === "before-action" && event.action.kind !== "change-file") {
            // Everything but a change to a file goes through unlooked at, so the agent can run the command that puts the setup right.
            return allowed();
        }
        const found = inspect(event.projectDir, harness, wiring);
        const stops = canBlockAt(event.moment);
        if (!found.right) {
            const answer = stopOrTell(event.moment, notRight(found.problems, harness, event.projectDir));
            return { answer, rules: [], facts: { problems: found.problems.length } };
        }
        if (stops) {
            return allowed({ problems: 0 });
        }
        const answers = Answers.parse(found.settings);
        const catalog = loadCatalog(harness.catalogDir);
        const off = switchedOff(Answers.parse(found.settings));
        const settings = questionsFor(catalog, wiring).flatMap((question) => {
            const value = answers[question.name];
            const unused = question.belongsTo !== undefined && isOff(question.belongsTo, catalog, off);
            return value === undefined || unused ? [] : [`- ${question.label}: ${shownAnswer(value)}`];
        });
        const text = [
            `Harness ${found.settings.harnessVersion} is set up in this project, and everything it set up is right.`,
            "The project's settings:",
            ...settings,
            `- Languages (detected): ${shownAnswer(languagesOf(wiring.versionControl, event.projectDir, harness.catalogDir))}`,
            ...checkWarnings(event.projectDir, wiring.workState),
            ...standingLines(endWhenReady(event.projectDir, context)),
        ].join("\n");
        return { answer: { kind: "add-text", text }, rules: [], facts: { problems: 0 } };
    },
});
