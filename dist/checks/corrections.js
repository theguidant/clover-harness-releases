import { correctionsKept } from "../work-state/corrections.js";
import { allowed, defineCheck } from "./check.js";
import { ONE_RULES_FILE } from "./rule-text.js";
/**
 * Keeps the list of what the user corrected, a current document in the work state that setup starts, and gives the agent
 * the rules for it and for proposing a rule when a mistake comes back (decision-134). It runs at no moment.
 */
export const corrections = defineCheck({
    name: "corrections",
    readsFiles: false,
    onlyAt: [],
    ...ONE_RULES_FILE,
    needs: (_options, { harness, wiring }) => [correctionsKept(wiring.workState, wiring.toolSource(harness.sharedDir))],
    work: () => allowed(),
});
