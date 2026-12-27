import type { NeutralEvent } from "../contracts/event.js";
import type { Lock } from "../contracts/lock.js";
type StartEvent = Extract<NeutralEvent, {
    moment: "session-start";
}>;
/**
 * What a chat still has to be given before its message. An agent may take in new hooks and skills while a chat is open, but
 * it reads the rules file and starts a session only once. So a chat that was open when the harness was set up goes on:
 * its next message brings what a new chat gets at its start, and an update that changed the rules is told.
 */
export interface LateStart {
    /** What the chat is told of the rules file. Nothing when the harness has no rules there, or they are as the chat read them. */
    text: string | undefined;
    /** The start the chat never had, for the checks of that moment. */
    start: StartEvent | undefined;
}
/** What a chat was not given yet at this moment. Nothing at any moment but a message from the user. */
export declare function lateStart(event: NeutralEvent, lock: Lock): LateStart;
/** Notes what a chat was given, once the checks of its start or of its message ran without fault. */
export declare function noteStart(event: NeutralEvent, lock: Lock, late: LateStart): void;
export {};
