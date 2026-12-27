import { configFor, GIT_HOOKS, noOtherFile } from "./config.js";
import { gitHooks, letUnreachedIn } from "./hooks.js";
import { startHook } from "./program.js";
/**
 * lefthook: runs the checks that are on at a commit. Its file is written from the items, and git's hooks kept installed.
 * Each hook starts the harness, which starts lefthook from the tool source through the given way of starting a program.
 */
export function lefthookRunner(run) {
    return {
        moments: [...GIT_HOOKS.keys()],
        plan({ items }) {
            const config = configFor(items);
            if (config === undefined) {
                return { files: [], conditions: [] };
            }
            return { files: [config.file], conditions: [noOtherFile, gitHooks(config.hookNames)] };
        },
        letUnreached: letUnreachedIn,
        startHook: (start) => startHook(run, start),
    };
}
