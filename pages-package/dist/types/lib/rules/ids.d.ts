import type { ProjectData } from "../harness/types.ts";
import type { Target } from "./targets.ts";
/** Text cut at each task, decision and document id in it, each with what it opens. */
export declare const partsWithIds: (text: string, data: ProjectData) => {
    part: string;
    target: Target | undefined;
}[];
