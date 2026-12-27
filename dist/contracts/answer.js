import * as z from "zod";
/** One line the user should see too. Without it the user sees nothing. */
const forUser = z.string().min(1).optional();
/** What a check answers: let it through, stop it with a message, or add text for the agent. */
export const Answer = z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("allow"), forUser }),
    z.strictObject({ kind: z.literal("block"), message: z.string().min(1), forUser }),
    z.strictObject({ kind: z.literal("add-text"), text: z.string().min(1), forUser }),
]);
/** An answer, the rules inside the check that fired, and numbers worth logging. */
export const CheckResult = z.strictObject({
    answer: Answer,
    rules: z.array(z.string()),
    facts: z.record(z.string(), z.number()),
});
/** The rules that fired and the numbers, as a check gives them and as the log keeps them. */
export const { rules: FiredRules, facts: Facts } = CheckResult.shape;
