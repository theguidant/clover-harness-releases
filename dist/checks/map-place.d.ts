import type { ToolSource } from "../tools/tool-source.js";
import type { WorkState } from "../work-state/work-state.js";
/** Where a project keeps the map of its folders. */
export interface MapPlace {
    /** The place as a sentence names it, such as "the document Index in Backlog.md". */
    where: string;
    /** How the agent changes the map there, as the end of a sentence. */
    change: string;
    /** The map's text. Nothing when the project has none there. */
    text(projectDir: string): string | undefined;
    /** Puts a first map there. */
    start(projectDir: string, map: string): void;
}
/** The map as a current document of the work state. */
export declare function inWorkState(workState: WorkState, tools: ToolSource, command: string, title: string): MapPlace;
/** The map as a section of the project's README, for a project that keeps no documents through the harness. */
export declare const inReadme: MapPlace;
