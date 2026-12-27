import * as z from "zod";
import { FilePatterns } from "./catalog.js";
import { CommandOptions, MutationTool, Words } from "./command.js";
import { Name } from "./name.js";
/** How a part of a project shows that it uses a tool. */
const Found = z.union([
    /** Its package.json names the package. With `file`, that file lies next to it as well. */
    z.strictObject({ package: z.string().min(1), file: z.string().min(1).optional() }),
    /** The project holds a file that fits, with these words in it when they are given. */
    z.strictObject({ files: FilePatterns, holding: z.string().min(1).optional() }),
]);
/**
 * A check for a tool many projects use, ready to be written into a project's own checks file (decision-94). In its
 * example, `{source}` stands for the folder of the code and `{tests}` for a folder that holds tests.
 */
export const ReadyCheck = z.strictObject({
    name: Name,
    tool: z.string().min(1),
    /** Any one of these is enough. */
    found: z.array(Found).min(1),
    /** The package that makes this check needless, because another ready check covers it there. */
    unless: z.string().min(1).optional(),
    /** The tool whose ready check this one takes the place of, where the project has both. */
    insteadOf: z.string().min(1).optional(),
    /** What this check ran at a commit in an earlier version, so a project that still has that is told of the new one. */
    earlier: z.array(Words).min(1).optional(),
    reason: z.string().min(1),
    /** The files it is for, from the folder of the part. */
    files: FilePatterns,
    /** For a program for mutation testing: which. */
    mutation: MutationTool.optional(),
    ...CommandOptions.omit({ folder: true }).shape,
    example: z.strictObject({ files: z.record(z.string().min(1), z.string()), says: z.string().min(1) }),
});
/** What a language's linter can find in its tests, and what it cannot (decision-115). */
const TestRules = z.strictObject({ languages: z.array(Name).min(1), rules: z.string().min(1), gaps: z.string().min(1).optional() });
/** The ready-made checks of the catalog, in the order a checks file lists them. */
export const ReadyChecks = z.strictObject({ checks: z.array(ReadyCheck).min(1), testRules: z.array(TestRules) });
