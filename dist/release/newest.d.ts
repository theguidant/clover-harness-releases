import type { NewestRelease } from "../printed.js";
import { type Harness } from "../package.js";
/** A version on this machine: its program, and the Node it runs on. */
export interface KeptVersion {
    version: string;
    program: string;
    node: string;
}
/** The newest version on this machine that can run, when it is newer than the one that is running. */
export declare function newerOnMachine({ sharedDir, version }: Pick<Harness, "sharedDir" | "version">): KeptVersion | undefined;
/**
 * The newest released version, by the release tags, or why it could not be looked up.
 * git is asked never to prompt, so a repository that wants a password fails at once.
 */
export declare function newestRelease(releases: string): NewestRelease;
