import type { Ending, MarkedBy, StepMove, WaitsOn } from "../contracts/work-line.js";
import type { z } from "zod";
import type { Work } from "./shown.js";
/** The id of a new piece of work: short, since an agent types it with each report, and unlike any other word in a transcript. */
export declare function newWorkId(): string;
/** The work an agent of the session named and that is not over, the newest first. */
export declare function openWork(projectDir: string, session: string): Work[];
/**
 * The work of a session's agents as the monitor holds it, whatever tool or script reported it: what is open, and when an
 * agent last reported on its work. A mark the user made is no report of the agent, and neither is a background command.
 */
export declare function agentWork(projectDir: string, session: string): {
    open: Work[];
    reported: string | undefined;
};
/** What the user marked in a session's work after a moment, in words for its agent, such as `"Build" (w-1a2b3c4d): done`. */
export declare function markedByUser(projectDir: string, session: string, after: string | undefined): string[];
export interface NewWork {
    title: string;
    task?: string | undefined;
    steps?: string[] | undefined;
    /** True when it is no part of the step that is on. */
    apart?: boolean | undefined;
}
/** Notes a new piece of work, and says its id, by which every later report names it. */
export declare function startWork(projectDir: string, session: string | null, { title, task, steps, apart }: NewWork): string;
/** Adds a step at the end, or at the end of the steps within another one. */
export declare function addStep(projectDir: string, id: string, title: string, within?: string): string;
export declare function moveStep(projectDir: string, id: string, step: string, to: StepMove, by?: MarkedBy): string;
export interface Counted {
    done: number;
    total?: number | undefined;
    unit?: string | undefined;
    step?: string | undefined;
}
/** Notes how much was handled, by the work as a whole or by one step. */
export declare function countWork(projectDir: string, id: string, { done, total, unit, step }: Counted): string;
/** Notes that the work can go no further before something happens. The next report on it says it goes on. */
export declare function waitFor(projectDir: string, id: string, what: string, on: z.infer<typeof WaitsOn>): string;
export declare function endWork(projectDir: string, id: string, as: Ending, note?: string, by?: MarkedBy): string;
