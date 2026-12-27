import * as z from "zod";
import { type CheckContext } from "./check.js";
/** The command the agent runs the work state's tool by, written as the setup command is shown to it, so the two read alike. */
export declare function commandOf(context: CheckContext): string;
/** The rules in a file of the catalog, as they go into the rules file: each mark for a command replaced by the command. */
export declare function ruleText(context: CheckContext, path: string): string;
declare const OneFile: z.ZodObject<{
    file: z.ZodString;
}, z.core.$strict>;
type OneFile = z.infer<typeof OneFile>;
/** The part of a check that gives the rules of one catalog file and has no other option. */
export declare const ONE_RULES_FILE: {
    options: z.ZodObject<{
        file: z.ZodString;
    }, z.core.$strict>;
    files: ({ file }: OneFile) => string[];
    rulesText: ({ file }: OneFile, context: CheckContext) => string;
};
export {};
