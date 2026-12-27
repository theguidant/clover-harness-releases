/** How setup puts one problem right. */
interface Fix {
    /** What setup lists, among its changes, once it has done this. */
    done: string;
    apply(): void;
}
/** What is wrong with a condition, in one sentence, and the way setup puts it right when it has one. */
export interface Problem {
    text: string;
    /** Not there when only a person can put this right. The sentence then says how. */
    fix?: Fix;
}
/**
 * Something setup keeps right that is not the text of a file in the project:
 * that the project is a git repository, that git's hooks are installed.
 * Asked about a project, it answers what is wrong, or nothing when it is right. Asking reads only.
 */
export type Condition = (projectDir: string) => Problem | undefined;
/** What is wrong with each condition that is not met. Reads only. */
export declare function unmet(conditions: readonly Condition[], projectDir: string): string[];
/**
 * What is wrong that setup has no way to put right. Setup looks here before it writes anything. Reads only.
 * It sees what is wrong now. What shows up only once an earlier condition was put right, such as
 * something in a repository that setup has yet to make, is found by `keep`.
 */
export declare function stuck(conditions: readonly Condition[], projectDir: string): string[];
/**
 * Puts each condition right that is not, in the order given, because a later one may build on an earlier one.
 * Gives back what it did. After each fix it asks again, so setup never reports what it did not see.
 * Setup calls this after it wrote its files, and every failure says so.
 */
export declare function keep(conditions: readonly Condition[], projectDir: string): string[];
export {};
