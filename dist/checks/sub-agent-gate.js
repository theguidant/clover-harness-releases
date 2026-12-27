import * as z from "zod";
import { countStep, renew, stepsTaken } from "../state/sub-agent-steps.js";
import { allowed, defineCheck } from "./check.js";
const ALLOW = allowed();
function refuse(message, rule) {
    return { answer: { kind: "block", message }, rules: [rule], facts: {} };
}
/**
 * Keeps sub-agents cheap. A start must name a model the project allows, and is refused when it hands over the whole
 * conversation unless the project allows that. A sub-agent may take only so many steps, and may start no other.
 * Each thing a sub-agent tries counts as a step, refused or not. Only a message from the main agent starts its count again,
 * so it goes on only when told to.
 */
export const subAgentGate = defineCheck({
    name: "sub-agent-gate",
    readsFiles: false,
    onlyAt: ["before-action"],
    options: z.strictObject({}),
    files: () => [],
    work(event, _options, { settings }) {
        const { action, bySubAgent, projectDir, session } = event;
        if (bySubAgent !== undefined) {
            const limit = settings.subAgentSteps;
            if (stepsTaken(projectDir, session, bySubAgent) >= limit) {
                return refuse(`You have taken all ${String(limit)} steps a sub-agent may take here. Stop now and write up what you found as your final reply.`, "step-limit");
            }
            countStep(projectDir, session, bySubAgent);
            return action.kind === "start-sub-agent"
                ? refuse("A sub-agent may not start another sub-agent in this project. Do the work yourself.", "nested-start")
                : ALLOW;
        }
        const allowed = settings.subAgentModels.join(", ");
        switch (action.kind) {
            case "start-sub-agent":
                if (action.wholeConversation) {
                    return settings.subAgentForks
                        ? ALLOW
                        : refuse("This project does not allow a sub-agent that is handed the whole conversation. Start one with a brief of its own and a named model.", "whole-conversation");
                }
                if (action.model === undefined) {
                    return refuse(`Name a model when you start a sub-agent: the cheapest of ${allowed} that can do the job.`, "no-model");
                }
                if (!settings.subAgentModels.includes(action.model)) {
                    return refuse(`Sub-agents in this project may not run on "${action.model}". Name one of ${allowed}.`, "model-not-allowed");
                }
                return ALLOW;
            case "message-sub-agent":
                renew(projectDir, session, action.subAgent);
                return ALLOW;
            case "use-tool":
            case "ask-user":
            case "run-command":
            case "load-skill":
            case "change-file":
                return ALLOW;
        }
    },
});
