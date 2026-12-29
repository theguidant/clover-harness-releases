import * as z from "zod";
import type { Wiring } from "../wiring.js";
/** Something to tell the person. The key stays the same for as long as it is the same news. */
export declare const News: z.ZodObject<{
    key: z.ZodString;
    item: z.ZodString;
    title: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
type News = z.infer<typeof News>;
/**
 * The work in a project that waits for the person, failed or stalled lately: what a notification tells of. Also for an
 * app that sends its own, with the harness's turned off.
 */
export declare function newsOf(projectDir: string, wiring: Wiring, now: number): News[];
/**
 * Tells the person, with a notification, of each piece of work that waits for them, failed or stalled since they were
 * last told. Gives how many were sent.
 */
export declare function sendNotices(projectDir: string, sharedDir: string, wiring: Wiring, now?: number): number;
/** The person wrote in a chat, so when it waits for them again that is news. */
export declare function answered(projectDir: string, session: string): void;
export {};
