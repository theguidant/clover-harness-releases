import { existsSync, mkdirSync, realpathSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import * as z from "zod";
import { readJson, writeJson } from "../files/json.js";
/**
 * The list of every project set up on this machine, in the harness's shared folder: what the global view of the
 * interface reads (TASK-63.7). Kept the way `git maintenance register` keeps its repositories and mise its tracked configs.
 */
export const PROJECTS_FILE = "projects.json";
const ProjectsFile = z.strictObject({
    projects: z.array(z.strictObject({ dir: z.string().min(1), setUp: z.string().min(1) })),
});
/** A project on the list: its folder, its name, when setup last ran in it, and whether the folder is still there. */
export const KnownProject = z.object({ dir: z.string(), name: z.string(), setUp: z.string(), present: z.boolean() });
function listIn(sharedDir) {
    const file = join(sharedDir, PROJECTS_FILE);
    return existsSync(file) ? readJson(file, ProjectsFile) : { projects: [] };
}
/**
 * Puts the project on the list, or moves its time of setup to this one. Each folder is on the list once, by its full path.
 * A further work folder of a project on the list is that project, so it gets no place of its own.
 */
export function registerProject(sharedDir, projectDir, at, mainFolder) {
    const dir = resolve(projectDir);
    if (mainFolder !== undefined && listIn(sharedDir).projects.some((project) => existsSync(project.dir) && realpathSync(project.dir) === realpathSync(mainFolder))) {
        return;
    }
    const others = listIn(sharedDir).projects.filter((project) => project.dir !== dir);
    mkdirSync(sharedDir, { recursive: true });
    writeJson(join(sharedDir, PROJECTS_FILE), { projects: [...others, { dir, setUp: at.toISOString() }] });
}
/**
 * Puts a project set up by an older harness on the list: one that never recorded itself. Only a folder with the
 * harness's start script in it, since the interface runs that script to read the project.
 */
export function addProject(sharedDir, folder, startScript, at) {
    const dir = resolve(folder);
    if (!existsSync(join(dir, startScript))) {
        throw new Error(`${dir} has no ${startScript}, so the harness is not set up there. Run setup in it first.`);
    }
    registerProject(sharedDir, dir, at);
    return `Added ${dir} to the projects on this machine.`;
}
/** Every project on the list, by name. A folder that was moved or deleted stays on the list, marked as not there. */
export function knownProjects(sharedDir) {
    return listIn(sharedDir)
        .projects.map(({ dir, setUp }) => ({ dir, name: basename(dir), setUp, present: existsSync(dir) }))
        .sort((a, b) => a.name.localeCompare(b.name, "en") || a.dir.localeCompare(b.dir, "en"));
}
