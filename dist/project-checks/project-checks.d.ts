import { type CombinedItem } from "../contracts/catalog.js";
/** The file a project writes its own checks in. Setup writes it once, in a project without one, with the ready-made checks that pass. */
export declare const PROJECT_CHECKS_PATH = ".harness/checks.yaml";
/**
 * The project's own checks as the file holds them now, each as an item of the project layer: a command on files
 * or a test of the tests, on at every moment it names a command for. None in a project that has no such file.
 * A file that cannot be used is told as unusable data, under the file's name.
 */
export declare function readProjectItems(projectDir: string): CombinedItem[];
/** The checks a checks file's text holds, each as an item of the project layer. */
export declare function itemsIn(text: string): CombinedItem[];
/**
 * The project's own checks for a part that must say what is wrong and go on: setup, the look at the project.
 * It gets the items, or one sentence that says why the file cannot be used and that a person puts it right.
 */
export declare function projectChecks(projectDir: string): {
    items: CombinedItem[];
} | {
    problem: string;
};
/** The items among those that are on that the project added itself. */
export declare function projectItemsOf(items: readonly CombinedItem[]): CombinedItem[];
/**
 * What differs between the checks setup took in and those the file holds now, one entry per check, by name.
 * Empty when they are the same. The order of the checks does not count.
 */
export declare function checksDifference(taken: readonly CombinedItem[], written: readonly CombinedItem[]): string[];
/**
 * What is said when the file holds other checks than setup took in. An agent can change the file, so the change
 * counts only once setup is told to take it in, and only the user tells it (decision-94, decision-96).
 */
export declare function notTakenIn(difference: readonly string[]): string;
