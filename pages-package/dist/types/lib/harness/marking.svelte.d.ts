import type { WorkCard } from "../rules/monitor.ts";
import type { WorkStep } from "../rules/monitor-states.ts";
import type { Dashboard } from "./dashboard.svelte.ts";
/** What work can be marked as. */
export declare const WORK_MARKS: readonly ["done", "failed", "cancelled"];
/** What a step can be marked as. */
export declare const STEP_MARKS: readonly ["running", "done", "failed", "cancelled"];
/** What the owner can change on the monitor: how work stands, and whether it is shown. */
export declare class Marking {
    #private;
    busy: boolean;
    constructor(dashboard: Dashboard);
    /** Takes work off the monitor. It can be undone from its message. */
    dismiss(cards: readonly WorkCard[]): void;
    restore(cards: readonly WorkCard[]): void;
    markWork(card: WorkCard, as: (typeof WORK_MARKS)[number]): void;
    markStep(card: WorkCard, { number }: WorkStep, as: (typeof STEP_MARKS)[number]): void;
}
