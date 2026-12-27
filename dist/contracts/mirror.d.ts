import * as z from "zod";
/** How much of each task the mirror copies to the git host, and what each level means (decision-150). */
export declare const MIRROR_LEVELS: {
    readonly full: "The title, description, criteria, final summary, labels, milestone and state of each task.";
    readonly titles: "The title, labels, milestone and state of each task, without its description or criteria.";
    readonly off: "Nothing goes to the git host.";
};
export declare const MirrorLevel: z.ZodEnum<{
    full: "full";
    titles: "titles";
    off: "off";
}>;
export type MirrorLevel = z.infer<typeof MirrorLevel>;
