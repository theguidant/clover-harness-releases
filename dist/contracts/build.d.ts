import * as z from "zod";
/** What a project is built for, which sets how much structure its code gets (decision-171). Apart from the risk level, which is about harm. */
export declare const BuiltFor: z.ZodEnum<{
    trial: "trial";
    lasting: "lasting";
}>;
export type BuiltFor = z.infer<typeof BuiltFor>;
/** What each choice means, as setup shows it. */
export declare const BUILT_FOR: Readonly<Record<BuiltFor, string>>;
