import * as z from "zod";
import { type CheckContext } from "../checks/check.js";
import type { CombinedItem } from "../contracts/catalog.js";
import type { VersionControl } from "../version-control/version-control.js";
/** The checks file the ready-made checks give for a project. */
export declare function sampleFor(projectDir: string, catalogDir: string, versionControl: VersionControl): string;
/** The tools of a project a ready-made check is for, each once. */
export declare function toolsWithReadyChecks(projectDir: string, catalogDir: string, versionControl: VersionControl): string[];
/** The project's own checks that still run at a commit what a ready-made check ran there in an earlier version. */
export declare function olderChecks(projectDir: string, items: readonly CombinedItem[], catalogDir: string, versionControl: VersionControl): string[];
/** What came of trying one check of a project's checks file. */
export declare const TriedCheck: z.ZodObject<{
    name: z.ZodString;
    misses: z.ZodNullable<z.ZodString>;
    runs: z.ZodArray<z.ZodObject<{
        moment: z.ZodEnum<{
            "session-start": "session-start";
            "each-prompt": "each-prompt";
            "before-action": "before-action";
            "after-edit": "after-edit";
            "on-finish": "on-finish";
            "at-commit": "at-commit";
            "commit-message": "commit-message";
            "before-done": "before-done";
            "at-push": "at-push";
            "on-build-server": "on-build-server";
        }>;
        files: z.ZodNumber;
        ms: z.ZodNumber;
        said: z.ZodNullable<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type TriedCheck = z.infer<typeof TriedCheck>;
/**
 * Tries each check a project wrote, before setup takes it in: on its faulty example, where it must find the fault, and on
 * the project as it is, at every moment it runs at. It writes no record: setup proves the checks again when it takes them in.
 */
export declare function tryChecks(projectDir: string, context: CheckContext): TriedCheck[];
/** What came of trying the ready-made checks for a project: the checks file of those that passed, and a line on each left out. */
export interface ReadyTried {
    /** The checks file the ready-made checks give, all of them: the same while the project's tools stay the same. */
    sample: string;
    /** The checks file of those that passed. Nothing when none did. */
    file: string | undefined;
    kept: string[];
    leftOut: string[];
}
/**
 * Tries each ready-made check that fits a project, as `checks try` does, and gives the checks file of those that passed.
 * Nothing when none fits.
 */
export declare function tryReadyChecks(projectDir: string, context: CheckContext): ReadyTried | undefined;
/** What came of trying a project's checks, for a person or an agent to read. */
export declare function triedLines(tried: readonly TriedCheck[]): string[];
