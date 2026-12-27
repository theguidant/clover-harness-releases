import type * as z from "zod";
import type { Answer, CheckResult } from "../contracts/answer.js";
import type { NeutralEvent } from "../contracts/event.js";
import { type Moment } from "../contracts/moment.js";
import type { Condition } from "../conditions/condition.js";
import type { KnownFaults } from "../contracts/lock.js";
import type { Answers, StoredAnswers } from "../contracts/settings.js";
import type { Harness } from "../package.js";
import type { VersionControl } from "../version-control/version-control.js";
import type { Wiring } from "../wiring.js";
/** What a check may use besides the event: the harness that is running, and the agents and checks it knows. */
export interface CheckContext {
    harness: Harness;
    wiring: Wiring;
}
/** What a check is handed when it runs: the context, and the answers the project is set up with. */
export type RunContext = CheckContext & {
    settings: Answers;
    /** While setup works out what the project needs: the answers it had until now. Not there in a project set up for the first time. */
    before?: StoredAnswers;
    /** The names of the items that are on in the project. */
    items: ReadonlySet<string>;
    /** True while the project is being brought in line with the harness, when most checks tell and do not refuse (decision-164). */
    inSetupMode?: boolean;
    /** The faults the project's files had when that time ended. */
    knownFaults?: KnownFaults;
    /** For a check that is long: notes on the task monitor how much of its work is handled. */
    count?: (done: number, total: number, unit: string) => void;
};
/** What every check provides. A check knows nothing about any agent, or about the item that uses it. */
export interface Check {
    name: string;
    /** True for a check that reads project files. An item that uses it names which, and the event hands them over. */
    readsFiles: boolean;
    /** For a check that can take seconds or minutes, such as a project's tests: its runs are shown on the task monitor. */
    long?: boolean | undefined;
    /** For a check that keeps an agent at work: it may block each try to finish. Any other blocks only the first, so no agent is caught between a check and its reply. */
    everyTry?: boolean | undefined;
    /** For a check that cannot run at every moment: those it can run at. Setup refuses an item that is on at any other. */
    onlyAt?: readonly Moment[] | undefined;
    /** Throws when the options are not the ones this check declares, or point to a file or a skill the catalog lacks. */
    validate(options: unknown, context: CheckContext): void;
    /** For a check that relies on skills: those of the catalog its options name. Setup puts each into the project, for every agent that works there. */
    skills?: ((options: unknown) => string[]) | undefined;
    /** For a check that needs something to hold in the project besides its files, such as a tool started there: what. Setup keeps it right and the check command reports it. */
    needs?: ((options: unknown, context: RunContext) => Condition[]) | undefined;
    /** For a check that gives the agent rules from catalog files: those files. Their lines count toward the limit of the always-on rules (decision-137). */
    rulesFiles?: ((options: unknown) => string[]) | undefined;
    /** For a check whose rules go into the harness's part of AGENTS.md, the file every agent reads (decision-27): their text. */
    rulesText?: ((options: unknown, context: RunContext) => string) | undefined;
    run(event: NeutralEvent, options: unknown, context: RunContext): CheckResult;
    /** For a check whose old faults a project may keep: how many each of these files has now, by rule. Known ones are not told again (decision-164). */
    faults?: ((projectDir: string, files: readonly string[], options: unknown, context: RunContext) => KnownFaults) | undefined;
    /** For a check that judges files by something in the project as well, such as a list of exceptions: a text that differs whenever that does. */
    judgesBy?: ((projectDir: string, versionControl: VersionControl) => string) | undefined;
    /**
     * For a check that can judge the whole project, whichever files it is handed: what it runs then at a moment, as a text.
     * While the files its item names stay the same, it is not run again after it passed. Nothing when it judges only the files it is handed.
     */
    onWholeProject?: ((options: unknown, moment: Moment) => string | undefined) | undefined;
}
/** Whether a check judges only what one task wrote, so it says nothing of the project as a whole. */
export declare function judgesOneTask({ onlyAt }: Check): boolean;
/** The fact in a check's result that says it was not run, because it passed before on the same files. */
export declare const PASSED_BEFORE = "passedBefore";
/**
 * What a check answers when it finds something wrong that must not go on:
 * it stops the work at a moment that can stop it, and tells the agent at any other.
 */
export declare function stopOrTell(moment: Moment, told: {
    text: string;
    forUser?: string;
}): Answer;
/** The full path of a file an item's options name. It must exist, inside the catalog. */
export declare function catalogFile(context: CheckContext, path: string): string;
/** What a check answers when it has nothing against what happens, with what it counted. */
export declare function allowed(facts?: CheckResult["facts"]): CheckResult;
/** The events that name files for a check to read. */
type WithFiles = Extract<NeutralEvent, {
    files: string[];
}>;
/** The events a check is handed: those of the moments it runs at and, for a check that reads files, those that name files. */
type EventOf<Reads extends boolean, At extends Moment> = Extract<Reads extends true ? WithFiles : NeutralEvent, {
    moment: At;
}>;
interface Definition<Options, Reads extends boolean, At extends Moment> {
    name: string;
    readsFiles: Reads;
    long?: Check["long"];
    everyTry?: Check["everyTry"];
    onlyAt?: readonly At[];
    options: z.ZodType<Options>;
    /** The catalog files the options name. Setup checks that each one is there. */
    files(options: Options): string[];
    /** The skills of the catalog the options name. Setup checks that each one is there, and puts it into the project. */
    skills?(options: Options): string[];
    needs?(options: Options, context: RunContext): Condition[];
    /** The catalog files whose rules the check gives the agent. */
    rulesFiles?(options: Options): string[];
    /** The text the check puts in the harness's part of AGENTS.md. */
    rulesText?(options: Options, context: RunContext): string;
    judgesBy?: Check["judgesBy"];
    /** What the check runs at a moment when it judges the whole project. */
    onWholeProject?(options: Options, moment: Moment): string | undefined;
    /** How many faults each file has now, by rule. */
    faults?(projectDir: string, files: readonly string[], options: Options, context: RunContext): KnownFaults;
    work(event: EventOf<Reads, At>, options: Options, context: RunContext): CheckResult;
}
/** Builds a check from the options it declares and the work it does. The work is handed only events the check takes. */
export declare function defineCheck<Options, Reads extends boolean, At extends Moment = Moment>(definition: Definition<Options, Reads, At>): Check;
/** The full path of a tool's program, from the harness's tool source. Unusable, with the way to put it right, when it is not installed. */
export declare function toolProgram(context: CheckContext, tool: string): string;
export {};
