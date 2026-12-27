import type { ProgramPin } from "../contracts/tool-pin.js";
/** What a release is made from. */
export interface ReleaseSource {
    /** The harness's own repository, with the program built and its libraries installed. */
    packageDir: string;
    /** mise's own install script for the pinned mise, as text. */
    miseStarter: string;
    pin: ProgramPin;
    /** The version of the Node the program runs on. */
    nodeVersion: string;
}
/**
 * Writes the folder of a release: all a machine needs to run this version, and nothing of how it is built. It holds
 * what the package file lists as the package, the package file, the libraries the program needs, and the two scripts
 * that put the harness's own Node on a machine. A project's start script fetches this folder as it is. For a person
 * it also holds the script that adds this version to a project, and a README with the line that fetches and runs it.
 */
export declare function releaseFolder({ packageDir, miseStarter, pin, nodeVersion }: ReleaseSource, target: string): void;
/**
 * Why a version is not cut in the harness's repository, or nothing when it is: the commit the repository stands on
 * has the version's tag, and no tracked file differs from it. So a release always holds what its tag names.
 */
export declare function notCut(packageDir: string, version: string): string | undefined;
/** Who commits a release. The releases repository is public, so a release shows no person's name or email (TASK-116). */
export declare const RELEASE_AUTHOR = "Clover Harness <releases@clover-harness.invalid>";
/** What a public release must not hold: words anywhere, such as a home folder, and names as whole words, such as a project's. */
export interface KeptOut {
    words: readonly string[];
    names: readonly string[];
}
/**
 * The files of a release, by their path in it, that hold one of the words or one of the names, as text or inside a
 * program. A release is public, so the one who cuts it names what must not be in it (TASK-116, TASK-117).
 */
export declare function privateIn(folder: string, { words, names }: KeptOut): string[];
/** The names of the projects on this machine, also one whose folder is gone, but the harness's own repository's, which a release may name. */
export declare function projectNamesKeptOut(sharedDir: string, harnessPackage: string): string[];
/**
 * Commits the folder of a release as the next commit of the releases branch, tags it with the version's release tag and
 * pushes both in one step. Gives the commit. The branch shares nothing with the source beside it, so only the last
 * release is fetched to stand on. A version that is released already is refused: a project's start script holds the
 * commit of its version, so a tag never moves.
 */
export declare function publish(folder: string, version: string, address: string): string;
