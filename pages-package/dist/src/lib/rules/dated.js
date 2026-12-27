import { ms } from "./derive.js";
/** When the day of a moment began. */
export const dayStart = (now) => new Date(now).setHours(0, 0, 0, 0);
/** What each project has of something since a moment, the newest first. */
export const since = (projects, from, itemsOf) => projects
    .flatMap((project) => itemsOf(project).flatMap(({ at, item }) => (at !== null && ms(at) >= from ? [{ project, at, item }] : [])))
    .toSorted((a, b) => ms(b.at) - ms(a.at));
/** A task's final summary, without the report the harness adds to it. */
export const summaryOf = ({ finalSummary }) => finalSummary.split("\n## End report")[0]?.trim() ?? "";
