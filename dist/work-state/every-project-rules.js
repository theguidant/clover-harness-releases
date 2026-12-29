import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { RULES_FILE } from "../conditions/rules-file.js";
import { HARNESS_DIR } from "../files/project-files.js";
import { readJson, writeJson } from "../files/json.js";
import { PROJECT_RULES_HEADING, proposalOf, withRuleUnder } from "./rule-proposals.js";
import { DECISION_STATUS } from "./work-state.js";
/*
 * The user's rules for every project (decision-124, TASK-99). They live in one file in the harness's shared folder on this
 * machine, and each project keeps a copy in its rules file, as Git keeps a setting for the user and for the repository. A
 * copy in the project lets every agent and every machine read the same rules, where ~/.claude/CLAUDE.md or ~/.codex/AGENTS.md
 * reach one agent on one machine.
 */
/** The file of the user's rules for every project, in the harness's shared folder. */
const EVERY_PROJECT_RULES_FILE = "rules-for-every-project.json";
/** The heading in the rules file under which the project keeps its copy, between the harness's part and its own rules. */
export const EVERY_PROJECT_HEADING = "## Your rules for every project";
/**
 * Which of the user's rules this project took, by what each is about. It lets a sync add only the ones it lacks, and leave
 * a rule edited in the project as it is there.
 */
const TAKEN_FILE = join(HARNESS_DIR, "rules-for-every-project.json");
/** Whether an accepted rule is for this project alone, or for every project on this machine. */
export const RuleScope = z.enum(["project", "every-project"]);
/** One of the user's rules for every project: what it is about, and the rule as it goes in the rules file. */
export const EveryProjectRule = z.strictObject({ about: z.string().min(1), rule: z.string().min(1) });
const SharedRules = z.strictObject({ rules: z.array(EveryProjectRule) });
const Taken = z.strictObject({ taken: z.array(z.string()) });
/** The user's rules for every project, in the order they were added. None before the first. */
export function everyProjectRules(sharedDir) {
    const file = join(sharedDir, EVERY_PROJECT_RULES_FILE);
    return existsSync(file) ? readJson(file, SharedRules).rules : [];
}
/** What each rule this project took is about. */
function takenIn(projectDir) {
    const file = join(projectDir, TAKEN_FILE);
    return existsSync(file) ? readJson(file, Taken).taken : [];
}
/** The user's rules for every project that this project has not taken yet. */
export function lackingRules(sharedDir, projectDir) {
    const taken = new Set(takenIn(projectDir));
    return everyProjectRules(sharedDir).filter(({ about }) => !taken.has(about));
}
/** Puts a rule among the user's rules for every project. A rule about the same thing is replaced. */
function addEveryProjectRule(sharedDir, rule) {
    const others = everyProjectRules(sharedDir).filter(({ about }) => about !== rule.about);
    writeJson(join(sharedDir, EVERY_PROJECT_RULES_FILE), { rules: [...others, rule] });
}
/** Adds these rules to the project's copy in its rules file, and notes that it took them. */
export function takeRules(projectDir, rules) {
    const file = join(projectDir, RULES_FILE);
    const text = existsSync(file) ? readFileSync(file, "utf8") : "";
    writeFileSync(file, rules.reduce((filled, { rule }) => withRuleUnder(filled, EVERY_PROJECT_HEADING, rule, PROJECT_RULES_HEADING), text));
    writeJson(join(projectDir, TAKEN_FILE), { taken: [...takenIn(projectDir), ...rules.map(({ about }) => about)] });
}
/**
 * Accepts a proposed rule for every project: marks its decision accepted, puts it among the user's rules for every project,
 * and adds it to this project's copy. Other projects take it at a sync, on the user's yes (decision-124).
 */
export function acceptForEveryProject(workState, program, projectDir, id, sharedDir) {
    const { about, rule } = proposalOf(workState, projectDir, id);
    workState.setDecisionStatus(program, projectDir, id, DECISION_STATUS.accepted);
    addEveryProjectRule(sharedDir, { about, rule });
    takeRules(projectDir, [{ about, rule }]);
    return `Added the rule of ${id} to your rules for every project, and to this project's copy in ${RULES_FILE}, and marked ${id} accepted. Other projects take it when you say yes to a sync.`;
}
/** Adds the user's rules for every project that this project lacks, on the user's yes (decision-124). Says which. */
export function syncRules(sharedDir, projectDir) {
    const lacking = lackingRules(sharedDir, projectDir);
    if (lacking.length === 0) {
        return "This project has all your rules for every project.";
    }
    takeRules(projectDir, lacking);
    return `Added ${String(lacking.length)} of your rules for every project to ${RULES_FILE}: ${lacking.map(({ about }) => about).join(", ")}.`;
}
