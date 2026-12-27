import * as z from "zod";
import { FilePatterns, ProjectExample } from "./catalog.js";
import { CommandOptions, MutationTool } from "./command.js";
import { Name } from "./name.js";
/** One check a project adds for a tool of its own, such as its linter, its type check or its tests: a command on files. */
const ProjectCheck = z.strictObject({
    name: Name,
    /** What the check prevents, in one line. */
    reason: z.string().min(1),
    /** The files it is for. With no such file changed, its command does not run. */
    files: FilePatterns,
    /** A known case of the fault it is there to find. A check without one is not taken in (decision-123 point 5). */
    example: ProjectExample,
    /** For a command that starts a tool for mutation testing: which. The harness then hands it the lines a task wrote and reads what it found. */
    mutation: MutationTool.optional(),
    ...CommandOptions.shape,
});
/** The first name a list holds twice, or nothing when every name is there once. */
function namedTwice(checks) {
    return checks.map((check) => check.name).find((name, index, names) => names.indexOf(name) !== index);
}
/** A project's own checks, as the project writes them in one file. */
export const ProjectChecks = z.strictObject({
    checks: z.array(ProjectCheck).check((context) => {
        const twice = namedTwice(context.value);
        if (twice !== undefined) {
            context.issues.push({ code: "custom", message: `two checks are named "${twice}"`, input: context.value });
        }
    }),
});
