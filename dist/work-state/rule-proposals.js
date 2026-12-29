import { z } from "zod";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { RULES_FILE } from "../conditions/rules-file.js";
import { DECISION_STATUS } from "./work-state.js";
/**
 * How the title of a decision that proposes a rule for this project starts, before what the rule is about. The rules tell
 * the agent to write it so when a mistake in Corrections happens a second time; it marks the decision as a rule to add.
 */
export const RULE_PROPOSAL_TITLE = "Rule for this project: ";
/** The heading in the rules file under which the project's own rules are numbered, below the harness's part. */
export const PROJECT_RULES_HEADING = "## Rules for this project";
/** A rule proposed for this project and not yet answered. */
export const RuleProposal = z.object({
    /** The decision that holds it, such as "decision-140". */
    id: z.string(),
    /** What the rule is about, from the decision's title. */
    about: z.string(),
    /** The rule as it goes in the rules file: the rule, its reason, and a Not and But pair. */
    rule: z.string(),
    /** The lines in Corrections it comes from. */
    context: z.string(),
    /** When it was proposed: the decision's date. Nothing when it has none. */
    date: z.string().nullable(),
});
/** The rules proposed for this project and not yet answered, oldest first. None in a project that keeps no work state. */
export function ruleProposals(workState, projectDir) {
    return workState
        .decisions(projectDir)
        .filter(({ status, title }) => status === DECISION_STATUS.proposed && title.startsWith(RULE_PROPOSAL_TITLE))
        .map(({ id, title, decision, context, date }) => ({ id, about: title.slice(RULE_PROPOSAL_TITLE.length), rule: decision, context, date }));
}
/** A line that starts a numbered item, such as "3. Before saying ...". */
const NUMBERED = /^\d+\. /;
/** A rule as a numbered item: its first line after the number, the lines after it under the item. */
function numbered(rule, number) {
    const mark = `${String(number)}. `;
    const indent = " ".repeat(mark.length);
    return rule
        .trim()
        .split("\n")
        .map((line, index) => (index === 0 ? `${mark}${line}` : line.trim() === "" ? "" : `${indent}${line.trimStart()}`))
        .join("\n");
}
/**
 * The rules file with the rule added as the last rule under a heading, numbered after the others there. When the file has
 * no such heading yet, it is added before the heading named next, or at the end of the file. Nothing else changes.
 */
export function withRuleUnder(text, headingLine, rule, nextHeading) {
    const lines = text.split("\n");
    const heading = lines.indexOf(headingLine);
    const nextAt = nextHeading === undefined ? -1 : lines.indexOf(nextHeading);
    if (heading === -1 && nextAt !== -1) {
        return [...lines.slice(0, nextAt), headingLine, "", numbered(rule, 1), "", ...lines.slice(nextAt)].join("\n");
    }
    if (heading === -1) {
        const before = text === "" ? "" : text.endsWith("\n") ? "\n" : "\n\n";
        return `${text}${before}${headingLine}\n\n${numbered(rule, 1)}\n`;
    }
    const next = lines.findIndex((line, index) => index > heading && (line.startsWith("## ") || line.startsWith("<!-- ")));
    const end = next === -1 ? lines.length : next;
    const section = lines.slice(heading + 1, end);
    const count = section.filter((line) => NUMBERED.test(line)).length;
    const lastFilled = section.findLastIndex((line) => line.trim() !== "");
    const at = lastFilled === -1 ? heading + 1 : heading + 1 + lastFilled + 1;
    const added = lastFilled === -1 ? ["", numbered(rule, count + 1)] : [numbered(rule, count + 1)];
    return [...lines.slice(0, at), ...added, ...lines.slice(at)].join("\n");
}
/** The rules file with the rule added as the last of the project's own rules, numbered after them. */
export const withProjectRule = (text, rule) => withRuleUnder(text, PROJECT_RULES_HEADING, rule);
/** The proposal with this number, or an error that lists the ones there are. */
export function proposalOf(workState, projectDir, id) {
    const proposals = ruleProposals(workState, projectDir);
    const found = proposals.find((proposal) => proposal.id === id);
    if (found === undefined) {
        const open = proposals.length === 0 ? "There is none." : `They are: ${proposals.map((proposal) => proposal.id).join(", ")}.`;
        throw new Error(`${id} is not a rule proposed for this project and not yet answered. ${open}`);
    }
    return found;
}
/**
 * Accepts a proposed rule: marks its decision accepted, then adds the rule to the project's rules in the rules file.
 * The decision goes first, so a rule is never added twice when the tool cannot mark it.
 */
export function acceptRule(workState, program, projectDir, id) {
    const { rule } = proposalOf(workState, projectDir, id);
    workState.setDecisionStatus(program, projectDir, id, DECISION_STATUS.accepted);
    const file = join(projectDir, RULES_FILE);
    writeFileSync(file, withProjectRule(existsSync(file) ? readFileSync(file, "utf8") : "", rule));
    return `Added the rule of ${id} to the project's rules in ${RULES_FILE}, and marked ${id} accepted.`;
}
/** Turns a proposed rule down: marks its decision rejected. The rules file is left as it is. */
export function rejectRule(workState, program, projectDir, id) {
    proposalOf(workState, projectDir, id);
    workState.setDecisionStatus(program, projectDir, id, DECISION_STATUS.rejected);
    return `Marked ${id} rejected. ${RULES_FILE} is unchanged.`;
}
