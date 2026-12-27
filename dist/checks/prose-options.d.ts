import * as z from "zod";
/** What every check that reads prose against wording rules is told by its item. */
export declare const ProseOptions: z.ZodObject<{
    intro: z.ZodString;
    outro: z.ZodString;
    rulesFile: z.ZodString;
}, z.core.$strict>;
