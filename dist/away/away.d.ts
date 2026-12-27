import { type Away } from "../state/away.js";
import type { WorkState } from "../work-state/work-state.js";
import type { Wiring } from "../wiring.js";
/** How the user wants the agent to work while they are away. */
export interface AwayWishes {
    modes: Away["modes"];
    hours: number;
    words?: string | undefined;
    push: boolean;
    /** The user wants no questions: every safe answer stands. */
    safe: boolean;
}
/**
 * What the agent is told at the start. The questions are a reply of their own, which the finish check answers by sending the agent on:
 * an agent told to write them between two commands wrote none.
 */
export declare const QUESTIONS: string;
/** Starts the away mode in a session. A start while it is on takes the new wishes and keeps what was held and what came of the modes before. */
export declare function startAway({ workState, keepAwake }: Pick<Wiring, "workState" | "keepAwake">, projectDir: string, session: string, wishes: AwayWishes, now: number): string;
/** Holds a task for the user, with what it needs from them. */
export declare function holdTask(workState: WorkState, projectDir: string, session: string, task: string, why: string): string;
/** Ends the mode that is on, and starts the one after it. The mode "tasks" ends only when no task is left. */
export declare function nextMode(workState: WorkState, projectDir: string, session: string, what: string): string;
/** Lets the agent finish its turn once, while something it started in the background goes on. Its end starts the agent again. */
export declare function waitForWork(wiring: Wiring, projectDir: string, session: string, what: string, now: number): string;
/** What the report to the user is made from. */
export declare function awayFacts({ workState }: Pick<Wiring, "workState">, projectDir: string, session: string): string;
/** Ends the away mode of a session, and gives what the report to the user is made from. */
export declare function endAway(wiring: Pick<Wiring, "workState" | "keepAwake">, projectDir: string, session: string): string;
/** What an agent's try to finish comes to while its user is away: it may stop, with a line for the user or without one, or it is sent on. */
export type AtFinish = {
    stop: true;
    forUser?: string;
} | {
    stop: false;
    text: string;
};
/** Judges an agent's try to finish while the user is away. Nothing when they are not. */
export declare function finishAway(workState: WorkState, projectDir: string, session: string, now: number): AtFinish | undefined;
/** Notes that the agent does something, so its tries to finish count from the start. Gives what it is told when the time is up, once. */
export declare function actAway(projectDir: string, session: string, away: Away, now: number): string | undefined;
/** What the agent is told when its user writes while they are said to be away. */
export declare function userWrote(away: Away): string;
/** What the agent is told when it wants to stop for an answer. */
export declare const NO_QUESTIONS: string;
/** What the agent is told when it pushes without the user's word. */
export declare const NO_PUSH = "The user is away and did not allow you to push. Commit, go on, and name the push in your report.";
