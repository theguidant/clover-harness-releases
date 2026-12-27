import * as z from "zod";
import { Name } from "../contracts/name.js";
import { RiskLevel } from "../contracts/risk.js";
import { allowed, defineCheck } from "./check.js";
import { ruleText } from "./rule-text.js";
/** A file of rules for every project, or one only for a project at the risk level it names. */
const RulesFile = z.union([z.string().min(1), z.strictObject({ file: z.string().min(1), risk: RiskLevel })]);
const pathOf = (entry) => (typeof entry === "string" ? entry : entry.file);
/**
 * Gives rules from catalog files for AGENTS.md, the file every agent reads (decision-27), and does nothing else: an item
 * that uses it runs at no moment.
 */
export const rulesText = defineCheck({
    name: "rules-text",
    readsFiles: false,
    onlyAt: [],
    options: z.strictObject({
        /** The text files of the rules, relative to the catalog folder, in order. One with a risk level is given only at that level. */
        files: z.array(RulesFile).min(1),
        /** The skill the rules go with, which setup puts into the project. */
        skill: Name.optional(),
    }),
    files: (options) => options.files.map(pathOf),
    skills: ({ skill }) => (skill === undefined ? [] : [skill]),
    rulesText: (options, context) => options.files
        .filter((entry) => typeof entry === "string" || entry.risk === context.settings.risk)
        .map((entry) => ruleText(context, pathOf(entry)))
        .join("\n\n"),
    work: () => allowed(),
});
