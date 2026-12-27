import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { EARLIER_NAME } from "../earlier-names.js";
/** The file in which a project names the packages it is built from. */
const PACKAGE_FILE = "package.json";
/** A list of packages by name. A list of any other shape names none. */
const Names = z.record(z.string(), z.unknown()).optional().catch(undefined);
const PackageFile = z.looseObject({ dependencies: Names, devDependencies: Names, optionalDependencies: Names, peerDependencies: Names });
/** What a project's package file holds, or nothing when it cannot be read as JSON: that is the project's own to put right. */
function held(text) {
    try {
        return JSON.parse(text);
    }
    catch {
        return undefined;
    }
}
/**
 * The project's package file may not name the harness as a package. Version 0.1 was added to a project that way, and
 * an install of that package runs its setup, which would write the files of that version again. The line is the
 * project's, so setup does not remove it: it stops and names the command that does.
 */
export const notNamedAsPackage = (projectDir) => {
    const file = join(projectDir, PACKAGE_FILE);
    if (!existsSync(file)) {
        return undefined;
    }
    const read = PackageFile.safeParse(held(readFileSync(file, "utf8")));
    if (!read.success) {
        return undefined;
    }
    const { dependencies, devDependencies, optionalDependencies, peerDependencies } = read.data;
    const named = [dependencies, devDependencies, optionalDependencies, peerDependencies].some((list) => list !== undefined && Object.hasOwn(list, EARLIER_NAME));
    if (!named) {
        return undefined;
    }
    return {
        text: `The project's ${PACKAGE_FILE} names the harness as the package ${EARLIER_NAME}, which is how version 0.1 was added to a project. ` +
            "The harness is kept apart from the project now, and an install of that package would write the old files again. " +
            `Remove the line with the project's package manager, which for npm is \`npm uninstall ${EARLIER_NAME}\`, then run setup again.`,
    };
};
