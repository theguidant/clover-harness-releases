import * as z from "zod";
/** The moments a check can run at, in the order they happen. Agents have their own names for them. */
export declare const Moment: z.ZodEnum<{
    "session-start": "session-start";
    "each-prompt": "each-prompt";
    "before-action": "before-action";
    "after-edit": "after-edit";
    "on-finish": "on-finish";
    "at-commit": "at-commit";
    "commit-message": "commit-message";
    "before-done": "before-done";
    "at-push": "at-push";
    "on-build-server": "on-build-server";
}>;
export type Moment = z.infer<typeof Moment>;
/** What the harness says to a moment's name it does not know. */
export declare function noSuchMoment(name: string): string;
type Starter = "agent" | "git" | "harness" | "build-server";
/** The time a check's run may take at the moment on average: the time limit of every check there (decisions 67 and 122). */
export declare function budgetAt(moment: Moment): number;
/** Whether a check can stop the work at the moment. */
export declare function canBlockAt(moment: Moment): boolean;
/**
 * The moment before an action comes at every tool call, the others once per edit, once a turn or less often.
 * So a run there is logged only when the check did not let the action through, and a hook that fails there leaves the agent unable to act.
 */
export declare function atEveryToolCall(moment: Moment): boolean;
/** An agent's hooks cover the moments the agent starts. Git's hooks cover the ones git starts. */
export declare function startedBy(moment: Moment): Starter;
export {};
