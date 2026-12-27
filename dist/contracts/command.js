import * as z from "zod";
import { Moment } from "./moment.js";
/** The name of the check that runs a command on files. */
export const COMMAND_CHECK = "command-on-files";
/** A command as its words: the program, then each of its own arguments. No shell reads it. */
export const Words = z.array(z.string().min(1)).min(1);
/** What an item hands the check that runs a command on files. */
export const CommandOptions = z.strictObject({
    /** The command at each moment the item is on at. */
    commands: z.partialRecord(Moment, Words).refine((commands) => Object.keys(commands).length > 0, { error: "must name a command" }),
    /** True when the files are handed to the command, each as one more argument after its own. */
    fileNames: z.boolean(),
    /** The folder of the project the command runs in, for a part of a larger project. Files are named from there. The top when left out. */
    folder: z.string().min(1).optional(),
    /** How long the command may run. */
    timeLimitSeconds: z.number().int().positive(),
});
/** The name of the check that tests the tests: it plants faults in the code and looks whether a test finds each. */
export const MUTATION_CHECK = "mutation-tests";
/** The tools the harness knows how to hand lines to and read the outcome of. */
export const MutationTool = z.enum(["stryker"]);
/** What an item hands the check that tests the tests: a command, and the tool it starts. */
export const MutationOptions = CommandOptions.extend({ mutation: MutationTool });
/** The rule a check fires that let a task through because its command took longer than its time limit. */
export const TOO_LONG = "too-long";
