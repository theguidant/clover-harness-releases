import * as z from "zod";
/** What is known of one agent's reports to the task monitor. */
declare const Note: z.ZodObject<{
    calls: z.ZodNumber;
    told: z.ZodNumber;
    seen: z.ZodOptional<z.ZodString>;
    began: z.ZodOptional<z.ZodString>;
    prompted: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type QuietCalls = z.infer<typeof Note>;
/** Changes what is known of an agent's reports, and gives it as it is then. */
export declare const noteQuiet: (projectDir: string, session: string, subAgent: string | undefined, change: (known: {
    calls: number;
    told: number;
    seen?: string | undefined;
    began?: string | undefined;
    prompted?: string | undefined;
}) => {
    calls: number;
    told: number;
    seen?: string | undefined;
    began?: string | undefined;
    prompted?: string | undefined;
}) => {
    calls: number;
    told: number;
    seen?: string | undefined;
    began?: string | undefined;
    prompted?: string | undefined;
};
export {};
