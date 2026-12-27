import type { RunContext } from "../checks/check.js";
/** One thing that still stands between the project and the harness's checks at full strength. */
export interface Open {
    /** The check it comes from, or a short name for what is not a check's. */
    name: string;
    /** What is wrong and how to put it right. */
    text: string;
}
/** What is left before the project's setup mode can end (decision-164). Empty when nothing is. Reads only. */
export declare function whatIsLeft(projectDir: string, context: RunContext): Open[];
/** Where the setup mode of a project stands: off, on with what is left, or ended just now. */
export type Standing = {
    mode: "off";
} | {
    mode: "on";
    since: string;
    left: Open[];
} | {
    mode: "ended";
};
/** Ends the setup mode when nothing is left, and says where it stands. Only this ends it: an agent can't say by itself that a project is ready. */
export declare function endWhenReady(projectDir: string, context: RunContext): Standing;
/** Turns the setup mode on again, with the user's reason. */
export declare function turnOn(projectDir: string, reason: string, context: RunContext, now: Date): void;
