import * as z from "zod";
/**
 * The list of every project set up on this machine, in the harness's shared folder: what the global view of the
 * interface reads (TASK-63.7). Kept the way `git maintenance register` keeps its repositories and mise its tracked configs.
 */
export declare const PROJECTS_FILE = "projects.json";
/** A project on the list: its folder, its name, when setup last ran in it, and whether the folder is still there. */
export declare const KnownProject: z.ZodObject<{
    dir: z.ZodString;
    name: z.ZodString;
    setUp: z.ZodString;
    present: z.ZodBoolean;
}, z.core.$strip>;
export type KnownProject = z.infer<typeof KnownProject>;
/**
 * Puts the project on the list, or moves its time of setup to this one. Each folder is on the list once, by its full path.
 * A further work folder of a project on the list is that project, so it gets no place of its own.
 */
export declare function registerProject(sharedDir: string, projectDir: string, at: Date, mainFolder?: string): void;
/**
 * Puts a project set up by an older harness on the list: one that never recorded itself. Only a folder with the
 * harness's start script in it, since the interface runs that script to read the project.
 */
export declare function addProject(sharedDir: string, folder: string, startScript: string, at: Date): string;
/** Every project on the list, by name. A folder that was moved or deleted stays on the list, marked as not there. */
export declare function knownProjects(sharedDir: string): KnownProject[];
