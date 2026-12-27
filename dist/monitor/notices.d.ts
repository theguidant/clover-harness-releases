import type { Wiring } from "../wiring.js";
/**
 * Tells the person, with a notification, of each piece of work that waits for them, failed or stalled since they were
 * last told. Gives how many were sent.
 */
export declare function sendNotices(projectDir: string, sharedDir: string, wiring: Wiring, now?: number): number;
/** The person wrote in a chat, so when it waits for them again that is news. */
export declare function answered(projectDir: string, session: string): void;
