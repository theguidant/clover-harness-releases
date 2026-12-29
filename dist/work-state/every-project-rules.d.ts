import * as z from "zod";
import { type WorkState } from "./work-state.js";
/** The heading in the rules file under which the project keeps its copy, between the harness's part and its own rules. */
export declare const EVERY_PROJECT_HEADING = "## Your rules for every project";
/** Whether an accepted rule is for this project alone, or for every project on this machine. */
export declare const RuleScope: z.ZodEnum<{
    project: "project";
    "every-project": "every-project";
}>;
/** One of the user's rules for every project: what it is about, and the rule as it goes in the rules file. */
export declare const EveryProjectRule: z.ZodObject<{
    about: z.ZodString;
    rule: z.ZodString;
}, z.core.$strict>;
export type EveryProjectRule = z.infer<typeof EveryProjectRule>;
/** The user's rules for every project, in the order they were added. None before the first. */
export declare function everyProjectRules(sharedDir: string): EveryProjectRule[];
/** The user's rules for every project that this project has not taken yet. */
export declare function lackingRules(sharedDir: string, projectDir: string): EveryProjectRule[];
/** Adds these rules to the project's copy in its rules file, and notes that it took them. */
export declare function takeRules(projectDir: string, rules: readonly EveryProjectRule[]): void;
/**
 * Accepts a proposed rule for every project: marks its decision accepted, puts it among the user's rules for every project,
 * and adds it to this project's copy. Other projects take it at a sync, on the user's yes (decision-124).
 */
export declare function acceptForEveryProject(workState: WorkState, program: string, projectDir: string, id: string, sharedDir: string): string;
/** Adds the user's rules for every project that this project lacks, on the user's yes (decision-124). Says which. */
export declare function syncRules(sharedDir: string, projectDir: string): string;
