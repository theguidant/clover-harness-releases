import * as z from "zod";
/** How much of each task the mirror copies to the git host, and what each level means (decision-150). */
export const MIRROR_LEVELS = {
    full: "The title, description, criteria, final summary, labels, milestone and state of each task.",
    titles: "The title, labels, milestone and state of each task, without its description or criteria.",
    off: "Nothing goes to the git host.",
};
export const MirrorLevel = z.enum(["full", "titles", "off"]);
