import * as z from "zod";
import type { CheckContext } from "../checks/check.js";
import { type CombinedItem } from "../contracts/catalog.js";
import type { Moment } from "../contracts/moment.js";
import type { Answer } from "../contracts/answer.js";
import type { Answers } from "../contracts/settings.js";
declare const Proof: z.ZodUnion<readonly [z.ZodObject<{
    provedOn: z.ZodString;
    fingerprint: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    fails: z.ZodString;
    fingerprint: z.ZodOptional<z.ZodString>;
}, z.core.$strict>]>;
export type Proof = z.infer<typeof Proof>;
/** What a check said, when it said anything. */
export declare function saidIn(answer: Answer): string | undefined;
/** An event of a moment that hands a check these files of the project in a folder. */
export declare function eventAt(moment: Moment, dir: string, files: readonly string[], settings: Answers): unknown;
/**
 * Runs a project's own check on its faulty example, in a copy of the project with the example's files written in
 * (decision-123 point 5).
 */
export declare function proveProjectItem(projectDir: string, item: CombinedItem, context: CheckContext, today: string): Proof;
/**
 * Runs each item that is on on its faulty example, and keeps what came of it (decision-123). Setup does this after every
 * run, so it follows each change of the checks and of the harness's version. A project's own check is run again only
 * when it or its example changed. An item that runs at no moment only gives rules, so there is nothing to prove.
 */
export declare function proveExamples(projectDir: string, items: readonly CombinedItem[], context: CheckContext): Record<string, Proof>;
/** What came of each item's last run on its faulty example, by item name. Nothing for one never run, or when the file is lost. */
export declare function provenExamples(projectDir: string): Readonly<Record<string, Proof>>;
export {};
