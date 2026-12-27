import { extname } from "node:path";
import { knownLanguages } from "../catalog/catalog.js";
import { HARNESS_DIR } from "../files/project-files.js";
/**
 * The languages the project's files are written in, read from the endings of their names, most files first: the files git
 * holds or would take, outside the harness's own folder. Read whenever they are needed and never stored, so a language the project takes up counts at once
 * (owner's choice of 2026-12-20, TASK-59). None in a project with no file of a known language.
 */
export function languagesOf(versionControl, projectDir, catalogDir) {
    const endings = versionControl
        .projectFiles(projectDir)
        // The harness's own folder holds its start scripts, which say nothing of the project's languages.
        .filter((file) => !file.startsWith(`${HARNESS_DIR}/`))
        .map((file) => extname(file));
    const counted = knownLanguages(catalogDir).map(({ name, extensions }) => ({
        name,
        files: endings.filter((ending) => extensions.includes(ending)).length,
    }));
    return counted
        .filter(({ files }) => files > 0)
        .toSorted((one, other) => other.files - one.files)
        .map(({ name }) => name);
}
