import { z } from "zod";
import type { Wiring } from "../wiring.js";
/** What changed in one project since the last time it was told. */
export declare const Changed: z.ZodObject<{
    project: z.ZodString;
    parts: z.ZodArray<z.ZodEnum<{
        checks: "checks";
        work: "work";
        setup: "setup";
        commits: "commits";
        activity: "activity";
    }>>;
}, z.core.$strip>;
export type Changed = z.infer<typeof Changed>;
/**
 * Tells what changes in the projects given, until the signal ends it. The operating system reports the changes, so
 * nothing is read in between. What changes while the reader is busy waits for it, once per project and part.
 */
export declare function changesIn(projects: readonly string[], wiring: Wiring, signal: AbortSignal | undefined): AsyncGenerator<Changed, void>;
