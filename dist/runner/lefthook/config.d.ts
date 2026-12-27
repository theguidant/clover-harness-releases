import type { CombinedItem } from "../../contracts/catalog.js";
import { type Moment } from "../../contracts/moment.js";
import { type PlannedFile } from "../../files/project-files.js";
import type { Condition } from "../../conditions/condition.js";
/** lefthook reads its settings from this file in the project folder: the first name it looks for. */
export declare const CONFIG_FILE = "lefthook.yml";
/** lefthook's own names for git's hooks, by the moment each one stands for. */
export declare const GIT_HOOKS: ReadonlyMap<Moment, string>;
/** What the runner plans for a project: its file, and the git hooks that file uses. */
interface Config {
    file: PlannedFile;
    hookNames: string[];
}
/**
 * The lefthook file for the checks that are on: one job per check at each moment git starts,
 * each job calling the harness for that one check, through the project's start script. lefthook runs a job in the
 * project's folder. Nothing when no check is on at such a moment.
 */
export declare function configFor(items: readonly CombinedItem[]): Config | undefined;
/**
 * No other lefthook file may lie in the project. lefthook lays a "local" file over the main one,
 * so one line in it switches every check at a commit off; with two main files it reads one, and does not say which.
 * Such a file is a person's, so setup does not remove it: it stops and names it. git's hook refuses the commit while it is there.
 */
export declare const noOtherFile: Condition;
export {};
