import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { PROJECT_LAYER } from "../contracts/catalog.js";
import { COMMAND_CHECK, MUTATION_CHECK } from "../contracts/command.js";
import { Moment } from "../contracts/moment.js";
import { ProjectChecks } from "../contracts/project-checks.js";
import { readTextIfThere } from "../files/json.js";
import { Unusable } from "../errors.js";
import { HARNESS_DIR } from "../files/project-files.js";
import { parseYaml } from "../files/yaml.js";
import { PROPOSE_AS_TYPED } from "../invocation/start-script.js";
import { unreadableNote } from "../plan/compare.js";
/** The file a project writes its own checks in. Setup writes it once, in a project without one, with the ready-made checks that pass. */
export const PROJECT_CHECKS_PATH = `${HARNESS_DIR}/checks.yaml`;
/**
 * The project's own checks as the file holds them now, each as an item of the project layer: a command on files
 * or a test of the tests, on at every moment it names a command for. None in a project that has no such file.
 * A file that cannot be used is told as unusable data, under the file's name.
 */
export function readProjectItems(projectDir) {
    const text = readTextIfThere(join(projectDir, PROJECT_CHECKS_PATH), PROJECT_CHECKS_PATH);
    return text === undefined ? [] : itemsIn(text);
}
/** The checks a checks file's text holds, each as an item of the project layer. */
export function itemsIn(text) {
    return parseYaml(text, ProjectChecks, PROJECT_CHECKS_PATH).checks.map(({ name, reason, files, example, mutation, ...options }) => ({
        name,
        reason,
        moments: Moment.options.filter((moment) => options.commands[moment] !== undefined),
        files,
        run: mutation === undefined ? { check: COMMAND_CHECK, options } : { check: MUTATION_CHECK, options: { ...options, mutation } },
        example,
        layer: PROJECT_LAYER,
    }));
}
/**
 * The project's own checks for a part that must say what is wrong and go on: setup, the look at the project.
 * It gets the items, or one sentence that says why the file cannot be used and that a person puts it right.
 */
export function projectChecks(projectDir) {
    try {
        return { items: readProjectItems(projectDir) };
    }
    catch (error) {
        if (error instanceof Unusable) {
            return { problem: unreadableNote(PROJECT_CHECKS_PATH, error) };
        }
        throw error;
    }
}
/** The items among those that are on that the project added itself. */
export function projectItemsOf(items) {
    return items.filter((item) => item.layer === PROJECT_LAYER);
}
/**
 * What differs between the checks setup took in and those the file holds now, one entry per check, by name.
 * Empty when they are the same. The order of the checks does not count.
 */
export function checksDifference(taken, written) {
    const before = new Map(taken.map((item) => [item.name, item]));
    const after = new Map(written.map((item) => [item.name, item]));
    const names = [...new Set([...before.keys(), ...after.keys()])].sort();
    return names.flatMap((name) => {
        const was = before.get(name);
        const is = after.get(name);
        if (was === undefined) {
            return [`added "${name}"`];
        }
        if (is === undefined) {
            return [`removed "${name}"`];
        }
        return isDeepStrictEqual(was, is) ? [] : [`changed "${name}"`];
    });
}
/**
 * What is said when the file holds other checks than setup took in. An agent can change the file, so the change
 * counts only once setup is told to take it in, and only the user tells it (decision-94, decision-96).
 */
export function notTakenIn(difference) {
    return (`${PROJECT_CHECKS_PATH} holds other checks than setup took in: ${difference.join(", ")}. ` +
        `The user accepts or declines it on the dashboard, under For you. An agent says why with ${PROPOSE_AS_TYPED}, tells the user the change waits for them there, and makes no task for it. To drop the change, put the file back as it was.`);
}
