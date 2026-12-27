import * as z from "zod";
import { Facts, FiredRules } from "./answer.js";
import { Moment } from "./moment.js";
const common = {
    time: z.string().min(1),
    /** The agent whose hook it was. Not there when git started the check. */
    agent: z.string().min(1).optional(),
};
/** One line of the check log. It never holds prompt or reply text, except the few words of a reply that a check quotes in what it said. */
export const LogLine = z.discriminatedUnion("type", [
    z.strictObject({
        type: z.literal("check"),
        ...common,
        moment: Moment,
        /** The agent's session. Not there when git started the check. */
        session: z.string().min(1).optional(),
        /** The task about to be marked Done, for a check that ran before that. */
        task: z.string().min(1).optional(),
        check: z.string().min(1),
        fired: z.boolean(),
        blocked: z.boolean(),
        /** When the check fired: whether it stopped the step or added text for the agent. Not in lines logged before it was kept. */
        answer: z.enum(["block", "add-text"]).optional(),
        /** When the check fired: its words, as the agent got them. Not in lines logged before they were kept, nor when the check could not run. */
        said: z.string().min(1).optional(),
        /** There when a failing check let the agent finish all the same: after three blocks in a row, because the agent gave its reason, or in the setup mode. */
        letGo: z.enum(["after-three-blocks", "reason-given", "setup-mode"]).optional(),
        durationMs: z.number(),
        rules: FiredRules,
        facts: Facts,
    }),
    z.strictObject({
        type: z.literal("failure"),
        ...common,
        /** The moment as the hook was called with it, which may be one the harness does not know. */
        moment: z.string().min(1),
        error: z.string().min(1),
    }),
]);
