import { messageOf } from "../errors.js";
/** How every failure of `keep` starts: by then the files are written, and the person has to know. */
const AFTER_FILES = "Setup wrote its files, then";
function problemsOf(conditions, projectDir) {
    return conditions.flatMap((condition) => {
        const problem = condition(projectDir);
        return problem === undefined ? [] : [problem];
    });
}
/** What is wrong with each condition that is not met. Reads only. */
export function unmet(conditions, projectDir) {
    return problemsOf(conditions, projectDir).map((problem) => problem.text);
}
/**
 * What is wrong that setup has no way to put right. Setup looks here before it writes anything. Reads only.
 * It sees what is wrong now. What shows up only once an earlier condition was put right, such as
 * something in a repository that setup has yet to make, is found by `keep`.
 */
export function stuck(conditions, projectDir) {
    return problemsOf(conditions, projectDir)
        .filter((problem) => problem.fix === undefined)
        .map((problem) => problem.text);
}
/**
 * Puts each condition right that is not, in the order given, because a later one may build on an earlier one.
 * Gives back what it did. After each fix it asks again, so setup never reports what it did not see.
 * Setup calls this after it wrote its files, and every failure says so.
 */
export function keep(conditions, projectDir) {
    const did = [];
    for (const condition of conditions) {
        const problem = condition(projectDir);
        if (problem === undefined) {
            continue;
        }
        if (problem.fix === undefined) {
            throw new Error(`${AFTER_FILES} found what only a person can put right: ${problem.text}`);
        }
        try {
            problem.fix.apply();
        }
        catch (error) {
            throw new Error(`${AFTER_FILES} could not put this right: ${problem.text} ${messageOf(error)}`, { cause: error });
        }
        const still = condition(projectDir);
        if (still !== undefined) {
            throw new Error(`${AFTER_FILES} could not put this right: ${still.text}`);
        }
        did.push(problem.fix.done);
    }
    return did;
}
