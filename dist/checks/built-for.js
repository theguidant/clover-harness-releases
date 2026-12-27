import * as z from "zod";
import { NewTask } from "../work-state/work-state.js";
import { taskMade } from "../work-state/made-task.js";
import { allowed, defineCheck } from "./check.js";
import { ruleText } from "./rule-text.js";
/**
 * Gives the agent the rules for what the project is built for (decision-171), and does nothing else while it works. When a
 * trial becomes a project that lasts, setup makes a task to go through what the trial left, in a project that keeps tasks.
 */
export const builtFor = defineCheck({
    name: "built-for",
    readsFiles: false,
    onlyAt: [],
    options: z.strictObject({
        /** The rules for each choice, relative to the catalog folder. */
        rules: z.strictObject({ trial: z.string().min(1), lasting: z.string().min(1) }),
        /** The item that keeps the project's tasks. Without it no task is made. */
        tasks: z.string().min(1),
        task: NewTask,
    }),
    files: ({ rules }) => [rules.trial, rules.lasting],
    rulesText: ({ rules }, context) => ruleText(context, rules[context.settings.build]),
    needs: ({ tasks, task }, { harness, wiring, settings, before, items }) => before?.build === "trial" && settings.build === "lasting" && items.has(tasks)
        ? [taskMade(wiring.workState, wiring.toolSource(harness.sharedDir), task, { why: "The project was a quick trial until now", purpose: "what the trial left" })]
        : [],
    work: () => allowed(),
});
