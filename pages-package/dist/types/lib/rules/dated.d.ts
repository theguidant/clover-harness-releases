import type { Project } from "../harness/project.svelte.ts";
import type { Task } from "../harness/types.ts";
/** Something of a project with its time, to stand in one list with those of other projects. */
export interface Dated<T> {
    project: Project;
    at: string;
    item: T;
}
/** When the day of a moment began. */
export declare const dayStart: (now: number) => number;
/** What each project has of something since a moment, the newest first. */
export declare const since: <T>(projects: readonly Project[], from: number, itemsOf: (project: Project) => readonly {
    at: string | null;
    item: T;
}[]) => Dated<T>[];
/** A task's final summary, without the report the harness adds to it. */
export declare const summaryOf: ({ finalSummary }: Task) => string;
