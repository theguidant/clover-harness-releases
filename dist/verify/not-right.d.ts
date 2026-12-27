import { type ProgramPlace } from "../invocation/place.js";
import type { Harness } from "../package.js";
/** What is said about something the harness found: a text for the agent, and one line for the user. */
export interface Told {
    text: string;
    forUser: string;
}
/** The line a user sees: what was found, and who knows more. */
export declare function lineForUser(found: string): string;
/** Who runs the setup command: the agent, or the user when the agent can run nothing. */
type RunBy = "agent" | "user";
/**
 * What is added where a hook that cannot do its work refuses every tool call:
 * the agent can put nothing right itself, so it asks the user to.
 */
export declare function repairByUser(harness: Harness, projectDir: string): string[];
/**
 * What is said when the project's harness files are not as setup would write them.
 * One wording, whoever found it: the check at session start, or a hook that cannot use the lock.
 * The text reads right for an agent and for a person, because some agents show a hook's failure to the user only.
 */
export declare function notRight(problems: readonly string[], harness: Harness, projectDir: string, by?: RunBy): Told;
/**
 * What is said when the harness program is not at its place: its version is not on the machine yet, or the harness's
 * own repository is not built. A script says it, because the program is not there to say it.
 */
export declare function notInstalled(place: ProgramPlace): Told;
/**
 * What is said when an agent's hook finds no node program to start the harness with. The agent's own shell may well
 * have one, so the agent is told it is the hooks' PATH and that only the user can put that right.
 */
export declare function noNode(): Told;
export {};
