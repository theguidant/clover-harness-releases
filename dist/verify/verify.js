import { loadCatalog } from "../catalog/catalog.js";
import { nameClashes, switchedOff, takesProjectChecks } from "../combine/combine.js";
import { answersIn, usableLock } from "../lock/lock.js";
import { compare, inTheWay, leftBehindNote } from "../plan/compare.js";
import { unmet } from "../conditions/condition.js";
import { differenceFor } from "../plan/plan.js";
import { checksDifference, notTakenIn, projectChecks, projectItemsOf } from "../project-checks/project-checks.js";
/** What is wrong with a file, named after what setup would do to it. */
const WRONG = {
    created: "is missing",
    updated: "is out of date",
    repaired: "was changed by hand",
    removed: "is no longer needed",
};
/** What is wrong with each file that is not as setup would leave it. */
function wrongFiles(steps) {
    return steps.flatMap((step) => (step.change === "none" ? [] : [`${step.path} ${WRONG[step.change]}.`]));
}
/**
 * What is wrong with the file of the project's own checks, next to the checks the last setup took in:
 * it holds other checks, or it cannot be used. Nothing when it holds the same ones.
 */
function checksProblems(projectDir, taken) {
    const written = projectChecks(projectDir);
    if ("problem" in written) {
        return [written.problem];
    }
    const difference = checksDifference(taken, written.items);
    return difference.length === 0 ? [] : [notTakenIn(difference)];
}
/**
 * Looks at the project without changing it.
 * It takes the same steps setup would carry out, for the answers and the project's own checks in the lock,
 * so the two cannot disagree. A checks file that holds other checks than those is a problem of its own.
 */
export function inspect(projectDir, harness, wiring) {
    const last = usableLock(projectDir);
    if (!("lock" in last)) {
        return { right: false, problems: [last.problem] };
    }
    const { lock } = last;
    const written = lock.settings.harnessVersion;
    const catalog = loadCatalog(harness.catalogDir);
    const answers = answersIn(lock, catalog.defaults);
    const taken = projectItemsOf(lock.items);
    // A newer harness can hold an item with the name of a check the project took in. No plan can be made with both, so this is told alone.
    const clashes = nameClashes(catalog, taken);
    if (clashes.length > 0) {
        return { right: false, problems: clashes };
    }
    const { plan, steps, foreign, unreadable, leftBehind } = differenceFor({ projectDir, harness, wiring, catalog, answers, projectItems: taken }, lock);
    const problems = [
        ...(written === harness.version
            ? []
            : [`The files were written by harness ${written} and this is harness ${harness.version}.`]),
        ...(takesProjectChecks(catalog, switchedOff(answers)) ? checksProblems(projectDir, taken) : []),
        ...unreadable,
        ...foreign.map(inTheWay),
        ...wrongFiles(steps),
        ...leftBehind.map(leftBehindNote),
        ...unmet(plan.conditions, projectDir),
    ];
    return problems.length === 0 ? { right: true, settings: lock.settings } : { right: false, problems };
}
/**
 * What stands in the way of the checks at a commit, asked before the runner's program starts: the runner's own files
 * as the last setup wrote them, and what the runner needs to hold, such as no other file its program would also read.
 * The runner's program reads its files before any check runs, so one line in a file it should not read switches every
 * check off; this is why the harness asks first. The same steps as verify, for the runner's part only. Reads only.
 */
export function runnerProblems(projectDir, harness, wiring) {
    const last = usableLock(projectDir);
    if (!("lock" in last)) {
        return [last.problem];
    }
    const { lock } = last;
    const { files, conditions } = wiring.runner.plan({ items: lock.items });
    const paths = new Set(files.map((file) => file.path));
    const { steps, foreign, unreadable } = compare(projectDir, files, {
        ...lock,
        files: lock.files.filter((file) => paths.has(file.path)),
    });
    return [...unreadable, ...foreign.map(inTheWay), ...wrongFiles(steps), ...unmet(conditions, projectDir)];
}
/** Everything in the project that setup would change. Empty when all is well. Reads only. */
export function verify(projectDir, harness, wiring) {
    const found = inspect(projectDir, harness, wiring);
    return found.right ? [] : found.problems;
}
