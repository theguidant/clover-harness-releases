import { extname } from "node:path";
import * as z from "zod";
import { knownLanguages } from "../catalog/catalog.js";
import { countCodeChange } from "../state/code-changes.js";
import { allowed, defineCheck } from "./check.js";
/**
 * Reminds an agent of the rule on code with its first change to a code file in a session, and again after many more
 * (decision-163). It is tied to such changes, so other work never hears it, and it stops nothing.
 */
export const codeReminder = defineCheck({
    name: "code-reminder",
    readsFiles: false,
    onlyAt: ["before-action"],
    options: z.strictObject({
        /** What the agent is told. */
        text: z.string().min(1),
        /** After how many changes to code files it is told again. */
        every: z.number().int().min(2),
    }),
    files: () => [],
    work(event, { text, every }, { harness }) {
        if (event.action.kind !== "change-file") {
            return allowed();
        }
        const code = new Set(knownLanguages(harness.catalogDir).flatMap(({ extensions }) => extensions));
        if (!event.action.files.some((file) => code.has(extname(file).toLowerCase()))) {
            return allowed();
        }
        const changes = countCodeChange(event.projectDir, event.session, event.bySubAgent);
        return changes % every === 1 ? { answer: { kind: "add-text", text }, rules: ["clean-code"], facts: { changes } } : allowed();
    },
});
