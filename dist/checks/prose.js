import { catalogFile, defineCheck, toolProgram } from "./check.js";
import { ProseOptions } from "./prose-options.js";
import { answerWith } from "./told.js";
import { prepare, sizeOf } from "./prose-text.js";
/** Reads a finished reply against wording rules, with the given linter. Blocks with one line per rule that fired. */
export function prose(linter) {
    return defineCheck({
        name: "prose",
        readsFiles: false,
        options: ProseOptions,
        files: (options) => [options.rulesFile],
        work(event, options, context) {
            if (event.moment !== "on-finish") {
                throw new Error(`The prose check needs a reply to read, and "${event.moment}" has none.`);
            }
            const messages = new Map();
            for (const finding of linter.read(toolProgram(context, linter.tool), prepare(event.reply), catalogFile(context, options.rulesFile))) {
                if (!messages.has(finding.rule)) {
                    messages.set(finding.rule, finding.message);
                }
            }
            const lines = [...messages.values()].map((message) => `- ${message}`);
            return {
                answer: answerWith(lines, options, event.moment),
                rules: [...messages.keys()],
                facts: { ...sizeOf(event.reply) },
            };
        },
    });
}
