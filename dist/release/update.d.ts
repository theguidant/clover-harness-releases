import { type Harness } from "../package.js";
/** How a program run beside this one ended: its exit code, none when it was stopped, and all it printed. */
interface RanAside {
    code: number | null;
    said: string;
}
/** Runs a program beside this one, which goes on answering others meanwhile. */
export type RunAside = (program: string, args: readonly string[], cwd: string) => Promise<RanAside>;
/** Puts the newest release in a project, with the line a person copies to add the harness. The project keeps its settings. */
export declare function updateProject(projectDir: string, releases: string): Promise<string>;
/** Puts the newest release on this machine, for the dashboard and the app, and has it update every project on the machine. */
export declare function updateEverything(releases: string): Promise<string>;
/** What the update did in one project. */
export interface ProjectUpdated {
    project: string;
    outcome: "updated" | "skipped" | "failed";
    text: string;
}
/**
 * Runs this version's setup in every project on the machine's list, one after the other, so one command moves them all
 * (TASK-113). Each keeps its settings. A project whose folder is gone is skipped, and so is the harness's own repository,
 * which runs the program it builds. Setup changes the project's harness files, which the project commits.
 */
export declare function updateEveryProject(harness: Pick<Harness, "sharedDir" | "nodeFile" | "cliFile" | "version" | "packageDir">, run?: RunAside): Promise<ProjectUpdated[]>;
export {};
