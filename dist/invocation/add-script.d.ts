import { type SharedPlace } from "./place.js";
/** The script in the folder of a release that adds its version of the harness to a project. */
export declare const ADD_SCRIPT = "add.sh";
/** The command on a person's machine that adds the newest release to a project (decision-98 point 2) and opens the dashboard. */
export declare const COMMAND_NAME = "harness";
/**
 * The command a person runs as `harness add` in a project's folder: it fetches the newest release and runs its add
 * script there, with the words given after `add`. For what serves every project it starts the version that put it here,
 * which is the newest one added to the machine. Any other word gets the lines that say how it is used.
 */
export declare function harnessCommand(releases: string, place: SharedPlace): string;
/**
 * The script that adds one version of the harness to a project. A person runs it from a clone of the harness's
 * releases, in the project's folder. It puts the clone at the version's place in the shared folder of the user,
 * fetches the Node the version runs on, and starts the version's setup in the project. What is on the machine already
 * is left as it is, so the same script sets up a second project and moves a project from an earlier version.
 *
 * The clone is kept whole, with git's own folder: setup reads from it the commit another machine fetches. It is first
 * moved to a folder beside its place, which copies it when it comes from another disk, and from there to its place
 * in one step. So a move that was stopped leaves no folder at the place that holds a program and not the rest.
 */
export declare function addScript(version: string, node: string, releases: string): string;
/**
 * The one line a person copies to add the harness to a project, run in the project's folder. It is one group of
 * commands, so it leaves no variable behind in the shell it is typed in, and removes the folder it made when it ends. In a
 * script it can hand on words for setup, as the shell reads them.
 */
export declare function addCommand(releases: string, words?: string): string;
/** The line that puts the newest release on the machine, with the person's command for it, and runs its setup in every project on the machine's list. */
export declare function updateCommand(releases: string): string;
