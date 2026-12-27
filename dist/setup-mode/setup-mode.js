import { existsSync } from "node:fs";
import { join } from "node:path";
import { writeJson } from "../files/json.js";
import { fitsPatterns } from "../files/patterns.js";
import { LOCK_PATH, requireLock } from "../lock/lock.js";
import { setupCommitted } from "./setup-commit.js";
/** What an item reads among the files of the whole project. */
function filesFor(item, projectDir, { wiring }) {
    const { files: patterns } = item;
    return patterns === undefined ? [] : wiring.versionControl.projectFiles(projectDir).filter((file) => fitsPatterns(file, patterns) && existsSync(join(projectDir, file)));
}
/** What the checks that must pass on the whole project say about it, each run as if every file were being committed. */
function failing(projectDir, lock, context) {
    return lock.items
        .filter((item) => item.wholeProject === true)
        .flatMap((item) => {
        const event = { moment: "at-commit", projectDir, files: filesFor(item, projectDir, context) };
        const { answer } = context.wiring.checkFor(item.run.check).run(event, item.run.options, context);
        return answer.kind === "block" ? [{ name: item.name, text: answer.message }] : [];
    });
}
/** What is left before the project's setup mode can end (decision-164). Empty when nothing is. Reads only. */
export function whatIsLeft(projectDir, context) {
    const { versionControl } = context.wiring;
    const without = versionControl.otherWorkFolders(projectDir).filter((folder) => !setupCommitted(versionControl, folder));
    return [
        ...(setupCommitted(versionControl, projectDir) ? [] : [{ name: "setup-commit", text: "The files setup wrote are not committed yet. Commit them." }]),
        ...failing(projectDir, requireLock(projectDir), context),
        ...(without.length === 0
            ? []
            : [
                {
                    name: "work-folders",
                    text: ["These work folders are on a branch without the harness. Merge the branch that has it into each, once nobody is in the middle of work there:", ...without.map((folder) => `- ${folder}`)].join("\n"),
                },
            ]),
    ];
}
/** The faults the project's files have now, from every check that can count them. */
function faultsNow(projectDir, lock, context) {
    const counted = lock.items.flatMap((item) => {
        const files = filesFor(item, projectDir, context);
        return Object.entries(context.wiring.checkFor(item.run.check).faults?.(projectDir, files, item.run.options, context) ?? {});
    });
    return Object.fromEntries(counted);
}
/** Ends the setup mode: the faults the documents still have are kept as known, so only new ones are told, and every check refuses again. */
function end(projectDir, context) {
    const { settings, items, files } = requireLock(projectDir);
    const lock = { settings, items, files };
    const knownFaults = faultsNow(projectDir, lock, context);
    writeJson(join(projectDir, LOCK_PATH), Object.keys(knownFaults).length === 0 ? lock : { ...lock, knownFaults });
    context.wiring.runner.letUnreached(projectDir, false);
}
/** Ends the setup mode when nothing is left, and says where it stands. Only this ends it: an agent can't say by itself that a project is ready. */
export function endWhenReady(projectDir, context) {
    const { setupMode } = requireLock(projectDir);
    if (setupMode === undefined) {
        context.wiring.runner.letUnreached(projectDir, false);
        return { mode: "off" };
    }
    const left = whatIsLeft(projectDir, context);
    if (left.length > 0) {
        return { mode: "on", since: setupMode.since, left };
    }
    end(projectDir, context);
    return { mode: "ended" };
}
/** Turns the setup mode on again, with the user's reason. */
export function turnOn(projectDir, reason, context, now) {
    const lock = requireLock(projectDir);
    if (lock.setupMode !== undefined) {
        throw new Error("The setup mode is on already.");
    }
    writeJson(join(projectDir, LOCK_PATH), { ...lock, setupMode: { since: now.toISOString(), reason } });
    context.wiring.runner.letUnreached(projectDir, true);
}
