import { type InScript, type KeptInScript, type ProgramPlace, type SharedPlace } from "./place.js";
/** The name of the script's function that fetches what is missing. When it cannot, it says one sentence and gives 1. */
export declare const FETCH = "harness_fetch";
/**
 * Lines that say in one sentence why a script cannot go on, and end what runs them. The text is the sentence after
 * its opening words, and the words after the text are added to it as the script reads them.
 */
type Failed = (text: string, ...added: readonly string[]) => string[];
/**
 * Lines that take over the shared folder under its earlier name, before anything is put in the new one. A link stays
 * behind under the earlier name, so projects still on an earlier version find their program and their tools.
 */
export declare function earlierFolderLines(failed: Failed): string[];
/**
 * Lines that stop on a folder at a version's place that holds no program. A whole folder is moved to that place in
 * one step, so such a folder was not put there by the harness. It is left as it is, and named.
 */
export declare function partOnlyLines(version: string, { versionDir, program }: KeptInScript, failed: Failed): string[];
/**
 * Lines that fetch the Node a version runs on when it is not on the machine, by the script the version carries.
 * Whatever the fetch prints goes to the error output.
 */
export declare function nodeLines({ node, versionDir }: KeptInScript, failed: Failed): string[];
/** Lines that stop when the program or its Node is still not at its place after it was put there. */
export declare function stillMissingLines(place: SharedPlace, { missing }: KeptInScript, failed: Failed): string[];
/**
 * The lines of a function that fetches a version of the harness and the Node it runs on, for the script of a project
 * whose place names a release; nothing for any other place. What is there already is not fetched again.
 *
 * The version is cloned by git at its tag into a folder beside its place, with the sign-in git already has. It is
 * used only when the tag is at the commit the project was set up with, and then moved to its place in one step, so
 * another run finds either nothing or the whole folder. The Node is fetched by the script the version carries.
 * Whatever the fetch prints goes to the error output, so what the program prints stays its own.
 */
export declare function fetchLines(place: ProgramPlace, found: InScript, cannotRun: string): string[] | undefined;
export {};
