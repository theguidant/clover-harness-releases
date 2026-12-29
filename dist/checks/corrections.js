import { correctionsKept } from "../work-state/corrections.js";
import { lackingRules } from "../work-state/every-project-rules.js";
import { allowed, defineCheck } from "./check.js";
import { RULES_SYNC_AS_TYPED } from "../invocation/start-script.js";
import { ONE_RULES_FILE } from "./rule-text.js";
/** What a chat is told at its start of the user's rules for every project that this project lacks (TASK-99). */
function lackingLine({ harness }, projectDir) {
    const lacking = lackingRules(harness.sharedDir, projectDir).map(({ about }) => about);
    const [one, ...more] = lacking;
    if (one === undefined) {
        return undefined;
    }
    const them = more.length === 0 ? "it" : "them";
    return `This project lacks ${String(lacking.length)} of the user's rules for every project: ${lacking.join(", ")}. Ask the user whether to add ${them}; on their yes, run ${RULES_SYNC_AS_TYPED}.`;
}
/**
 * Keeps the list of what the user corrected, a current document in the work state that setup starts, and gives the agent
 * the rules for it and for proposing a rule when a mistake comes back (decision-134). At the start of a chat it names the
 * user's rules for every project that this project lacks (decision-189).
 */
export const corrections = defineCheck({
    name: "corrections",
    readsFiles: false,
    onlyAt: ["session-start"],
    ...ONE_RULES_FILE,
    needs: (_options, { harness, wiring }) => [correctionsKept(wiring.workState, wiring.toolSource(harness.sharedDir))],
    work({ projectDir }, _options, context) {
        const line = lackingLine(context, projectDir);
        return line === undefined ? allowed() : { answer: { kind: "add-text", text: line }, rules: [], facts: {} };
    },
});
