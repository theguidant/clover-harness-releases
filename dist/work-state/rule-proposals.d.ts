import { z } from "zod";
import { type WorkState } from "./work-state.js";
/**
 * How the title of a decision that proposes a rule for this project starts, before what the rule is about. The rules tell
 * the agent to write it so when a mistake in Corrections happens a second time; it marks the decision as a rule to add.
 */
export declare const RULE_PROPOSAL_TITLE = "Rule for this project: ";
/** The heading in the rules file under which the project's own rules are numbered, below the harness's part. */
export declare const PROJECT_RULES_HEADING = "## Rules for this project";
/** A rule proposed for this project and not yet answered. */
export declare const RuleProposal: z.ZodObject<{
    id: z.ZodString;
    about: z.ZodString;
    rule: z.ZodString;
    context: z.ZodString;
    date: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type RuleProposal = z.infer<typeof RuleProposal>;
/** The rules proposed for this project and not yet answered, oldest first. None in a project that keeps no work state. */
export declare function ruleProposals(workState: WorkState, projectDir: string): RuleProposal[];
/**
 * The rules file with the rule added as the last of the project's own rules, numbered after them. The heading is added
 * at the end of the file when the project has no rules of its own yet. Nothing else in the file changes.
 */
export declare function withProjectRule(text: string, rule: string): string;
/**
 * Accepts a proposed rule: marks its decision accepted, then adds the rule to the project's rules in the rules file.
 * The decision goes first, so a rule is never added twice when the tool cannot mark it.
 */
export declare function acceptRule(workState: WorkState, program: string, projectDir: string, id: string): string;
/** Turns a proposed rule down: marks its decision rejected. The rules file is left as it is. */
export declare function rejectRule(workState: WorkState, program: string, projectDir: string, id: string): string;
