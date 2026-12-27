import type { Catalog } from "../catalog/catalog.js";
import type { CombinedItem } from "../contracts/catalog.js";
import type { Lock, SetupMode } from "../contracts/lock.js";
import type { Answers, Settings, StoredAnswers } from "../contracts/settings.js";
import { type PlannedFile } from "../files/project-files.js";
import { type ProgramPlace } from "../invocation/place.js";
import type { Harness } from "../package.js";
import type { VersionControl } from "../version-control/version-control.js";
import type { Wiring } from "../wiring.js";
import { type Step } from "./compare.js";
import type { Condition } from "../conditions/condition.js";
/** What a plan is worked out from. */
export interface PlanInput {
    projectDir: string;
    harness: Harness;
    wiring: Wiring;
    catalog: Catalog;
    answers: Answers;
    /** The answers the project had until now, for what a change of them brings with it. */
    before?: StoredAnswers;
    /** The checks the project added itself, as items: the ones setup took in, or is told to take in now. */
    projectItems: readonly CombinedItem[];
    /** The setup mode that starts now. One that was on already is kept from the last lock. */
    setupMode?: SetupMode;
}
/**
 * Whether a project holds the package of that name, itself or among its workspaces. The harness's own repository holds
 * the harness's package, and runs the program it builds, so a released version leaves it to its own build.
 */
export declare function holdsPackage(projectDir: string, name: string): boolean;
/** Everything a project must have for its answers: the settings, the items that are on, every file, and what else must hold. */
export interface Plan {
    settings: Settings;
    items: CombinedItem[];
    files: PlannedFile[];
    /** What must hold besides the files' text, in the order setup puts it right. */
    conditions: Condition[];
    /** Each thing that is on but that an agent has no way to do. */
    cannotExpress: string[];
}
/**
 * Where a project's files find the harness program. The harness is kept apart from the projects it works in: one
 * folder per version in the shared folder of the user. So the program that sets a project up has to be the one kept
 * there, or the project's files would name a program that is not the one that wrote them. Only the harness's own
 * repository runs the program it builds inside itself: the package is the project, or one of its npm workspaces.
 */
export declare function programPlace(versionControl: Pick<VersionControl, "ownCommit">, projectDir: string, { cliFile, nodeVersion, packageDir, releases, sharedDir, version }: Pick<Harness, "cliFile" | "nodeVersion" | "packageDir" | "releases" | "sharedDir" | "version">): ProgramPlace;
/** Works out what the project must have for its answers. Writes nothing. */
export declare function planFor({ projectDir, harness, wiring, catalog, answers, before, projectItems }: PlanInput): Plan;
/** Everything in the project that is not as the plan wants it. */
export interface Difference {
    plan: Plan;
    /** Every file next to how it must be: the planned files, then the settings, then the lock. */
    steps: Step[];
    /** Whole files that are in the way and that setup did not write. */
    foreign: string[];
    /** Why each file cannot be read that setup would have to write in. */
    unreadable: string[];
    /** Shared files an earlier setup wrote in and that nothing plans now. */
    leftBehind: string[];
    /** The lock as it must be. */
    lock: Lock;
}
/**
 * Works out the plan and sets it next to the project and to what the last setup wrote. Reads only.
 * Setup carries the steps out and the check command reports them, so the two cannot disagree.
 */
export declare function differenceFor(input: PlanInput, previous: Lock | undefined): Difference;
