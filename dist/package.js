import { existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import * as z from "zod";
import { readJson } from "./files/json.js";
/** The folder of the harness package: one level above this file, in the source and in the build alike. */
export const PACKAGE_DIR = fileURLToPath(new URL("..", import.meta.url));
/** The catalog of the package, as it is written: the source reads it, and the build copies it. */
const PACKAGE_CATALOG = join(PACKAGE_DIR, "catalog");
/** The folder in the build that holds the copy of the catalog the build was made with. */
export const BUILT_CATALOG = "built-catalog";
/**
 * The catalog a program reads: the copy its build carries, or the package's catalog for the source, which has no copy.
 * So an edit to the catalog counts for a built program only from its next build, and a catalog the program cannot
 * read yet never stops the hooks that run it (task 61).
 */
export function catalogFor(programDir) {
    const built = join(programDir, BUILT_CATALOG);
    return existsSync(built) ? built : PACKAGE_CATALOG;
}
export const catalogDir = catalogFor(fileURLToPath(new URL(".", import.meta.url)));
/**
 * The harness's tool list, `mise.toml`, and its lock file, `mise.lock`. The version of a tool is written there.
 * It is read in the package's catalog, where the script that starts a version finds it too.
 */
export const TOOLS_DIR = join(PACKAGE_CATALOG, "tools");
/**
 * The version of Node on the tool list, written a second time where the program can read it without a parser for the
 * list: the script that starts the harness names Node by this version. A test keeps the two the same.
 */
const NODE_PIN = "node-program.json";
const NODE_PIN_FILE = join(TOOLS_DIR, NODE_PIN);
const NodePin = z.object({ version: z.string().regex(/^\d+\.\d+\.\d+$/) });
/** The version of Node the harness in a package's folder runs on. Nothing when the folder does not name one. */
export function nodeVersionIn(packageDir) {
    const file = join(packageDir, relative(PACKAGE_DIR, NODE_PIN_FILE));
    return existsSync(file) ? readJson(file, NodePin).version : undefined;
}
const NamedPackage = z.object({ name: z.string().min(1) });
/** The name of the package in a folder, as its package file gives it. */
export function packageNameIn(packageDir) {
    return readJson(join(packageDir, "package.json"), NamedPackage).name;
}
const PackageFile = z.object({ version: z.string().min(1), config: z.object({ releases: z.string().min(1) }) });
/** The harness that is running, as it was started and for whom. */
export function installedHarness(started) {
    const { version, config } = readJson(join(PACKAGE_DIR, "package.json"), PackageFile);
    const nodeVersion = readJson(NODE_PIN_FILE, NodePin).version;
    return { ...started, version, nodeVersion, releases: config.releases, packageDir: PACKAGE_DIR, catalogDir };
}
