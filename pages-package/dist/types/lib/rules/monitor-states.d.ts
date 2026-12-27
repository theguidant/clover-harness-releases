import type { LucideIcon } from "@lucide/svelte";
import type { Monitored } from "../harness/types.ts";
/** One step of a piece of work. */
export type WorkStep = Monitored["steps"][number];
/** How each state of work, and of a step, is shown. */
export declare const STATES: Record<Monitored["state"] | WorkStep["state"], {
    word: () => string;
    icon: LucideIcon;
    tone: string;
}>;
/** How each kind of work is shown. */
export declare const KINDS: Record<Monitored["kind"], {
    word: () => string;
    icon: LucideIcon;
}>;
