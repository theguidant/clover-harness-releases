/** The harness as installed: its version, its catalog and the program the hooks call. */
export interface Harness {
    version: string;
    /** The folder of the harness package that is running: its program, its catalog and its package file. */
    packageDir: string;
    catalogDir: string;
    /** The program file, as it was started. */
    cliFile: string;
    /** The Node program that runs it now, by its full path. */
    nodeFile: string;
    /** The version of Node a project runs the harness on: the one the harness's tool list pins. */
    nodeVersion: string;
    /** The repository the harness's released versions are fetched from, by an address git reads. */
    releases: string;
    /** The home folder of whoever runs it, where agents keep a user's own settings. The harness only reads there. */
    homeDir: string;
    /** The shared folder the harness owns, where it keeps its program and the tools it installs for this user. */
    sharedDir: string;
}
/** The folder of the harness package: one level above this file, in the source and in the build alike. */
export declare const PACKAGE_DIR: string;
/** The folder in the build that holds the copy of the catalog the build was made with. */
export declare const BUILT_CATALOG = "built-catalog";
/**
 * The catalog a program reads: the copy its build carries, or the package's catalog for the source, which has no copy.
 * So an edit to the catalog counts for a built program only from its next build, and a catalog the program cannot
 * read yet never stops the hooks that run it (task 61).
 */
export declare function catalogFor(programDir: string): string;
export declare const catalogDir: string;
/**
 * The harness's tool list, `mise.toml`, and its lock file, `mise.lock`. The version of a tool is written there.
 * It is read in the package's catalog, where the script that starts a version finds it too.
 */
export declare const TOOLS_DIR: string;
/** The version of Node the harness in a package's folder runs on. Nothing when the folder does not name one. */
export declare function nodeVersionIn(packageDir: string): string | undefined;
/** The name of the package in a folder, as its package file gives it. */
export declare function packageNameIn(packageDir: string): string;
/** The harness that is running, as it was started and for whom. */
export declare function installedHarness(started: Pick<Harness, "cliFile" | "nodeFile" | "homeDir" | "sharedDir">): Harness;
