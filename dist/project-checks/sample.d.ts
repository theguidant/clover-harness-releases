import type { Language } from "../contracts/catalog.js";
import type { ReadyCheck, ReadyChecks } from "../contracts/ready-checks.js";
/** What a sample is made from: the project's folder, its files, and what the catalog knows. */
export interface SampleSource {
    projectDir: string;
    /** Every file the project holds, by its place in it. */
    files: readonly string[];
    /** The languages the project is written in. */
    languages: readonly Language[];
    ready: ReadyChecks;
}
/** A folder of the project with a package.json, and the packages that names. */
interface Part {
    folder: string;
    packages: ReadonlySet<string>;
}
/** One ready check as a project's checks file holds it, for one folder. */
declare function written(check: ReadyCheck, folder: string, name: string, source: SampleSource, parts: readonly Part[]): {
    timeLimitSeconds: number;
    commands: Partial<Record<"session-start" | "each-prompt" | "before-action" | "after-edit" | "on-finish" | "at-commit" | "commit-message" | "before-done" | "at-push" | "on-build-server", string[]>>;
    example: {
        linked?: string[];
        files: {
            [k: string]: string;
        };
        says: string;
    };
    folder?: string;
    fileNames: boolean;
    mutation?: "stryker";
    name: string;
    reason: string;
    files: string[];
};
/** The ready-made checks for the tools a project has, one per folder that has the tool, each with that tool. */
export declare function readyFor(source: SampleSource): {
    tool: string;
    earlier: ReadyCheck["earlier"];
    check: ReturnType<typeof written>;
}[];
/** The ready-made checks setup chose for a project: those that passed, and a line on each it left out and why. */
export interface Chosen {
    kept: ReadonlySet<string>;
    leftOut: readonly string[];
}
/**
 * A checks file for a project, from the ready-made checks for the tools it has: a start to change, which the project's
 * own scripts and folders may need. Printed as it is; setup writes the checks it chose in a project without the file.
 * A change to the file is taken in when the user says so (decision-96).
 */
export declare function sampleOf(source: SampleSource, howToTry: string, chosen?: Chosen): string;
export {};
