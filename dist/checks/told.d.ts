import * as z from "zod";
import type { Answer } from "../contracts/answer.js";
import type { Moment } from "../contracts/moment.js";
/** The lines an item gives a check that lists what it found: the one before the findings, and the one after them. */
export declare const toldShape: {
    /** The line before the findings. */
    intro: z.ZodString;
    /** The line after the findings: what the agent does about them. */
    outro: z.ZodString;
};
export declare const ToldOptions: z.ZodObject<{
    intro: z.ZodString;
    outro: z.ZodString;
}, z.core.$strict>;
type ToldOptions = z.infer<typeof ToldOptions>;
/** The start of a finding's line: the file and where in it, such as "line 3" or "lines 3, 7". */
export declare function placeOf(file: string, lines: string): string;
/** What such a check answers at a moment: nothing to say when it found nothing, else its findings between the item's two lines. */
export declare function answerWith(lines: readonly string[], options: ToldOptions, moment: Moment): Answer;
/** The first entries, and how many more there are, so a commit of many files does not print thousands of lines. */
export declare function namedFirst(entries: readonly string[]): string[];
export {};
