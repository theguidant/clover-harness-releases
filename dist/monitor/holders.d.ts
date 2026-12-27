import type { Monitored, Work } from "./shown.js";
/** The piece of work another one is a part of, and the step of it that ran when the other one started. */
export interface Holder {
    id: string;
    step: string;
}
/** Work that got no update for this long, while its chat went on, was most likely forgotten by its agent. */
export declare const QUIET_AFTER_MS: number;
/**
 * When a piece of work, or anything it holds, was last heard of up to a moment. A sub-agent it holds that was at work
 * then counts as heard, since it reports nothing until it is over.
 */
export declare function heardAt(work: Work, works: readonly Work[], holders: ReadonlyMap<string, Holder>, time: number): number;
/**
 * What each piece of work of one session is a part of: the work of the same agent that was at one of its steps when it
 * started, the innermost first. So tracing tools place a span under the one that is active when it starts
 * (OpenTelemetry). Work that was started apart is a part of nothing, and work that was quiet for long takes in nothing new. Open work whose holder is over moves up to the next
 * one that is open, so it stays in sight. The works come in the order they started.
 */
export declare function holdersOf(works: readonly Work[]): Map<string, Holder>;
/** How much of the work is done when each step counts for the work it holds. Only work with steps counts, since a command says nothing of the step around it. */
export declare function withHeld(work: Monitored, held: readonly Monitored[]): Monitored;
