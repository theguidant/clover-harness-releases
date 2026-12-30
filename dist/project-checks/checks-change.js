import { createHash } from "node:crypto";
import { existsSync, mkdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { stringify } from "yaml";
import * as z from "zod";
import { switchedOff, takesProjectChecks } from "../combine/combine.js";
import { ProjectChecks } from "../contracts/project-checks.js";
import { readJson, readTextIfThere, writeJson, writeText } from "../files/json.js";
import { answersIn, requireLock } from "../lock/lock.js";
import { ChecksChange } from "../printed.js";
import { stateFile } from "../state/state-file.js";
import { checksDifference, itemsIn, PROJECT_CHECKS_PATH, projectItemsOf } from "./project-checks.js";
/** What an agent said of the change it made to the checks file: why, and from which chat. */
const Proposal = z.object({ why: z.string(), session: z.string().nullable(), time: z.string() });
const proposalFile = (projectDir) => stateFile(projectDir, "checks-change.json");
/** The name of a change: the checks file as it is, so accepting takes in only the file that was shown. */
const idOf = (text) => `c-${createHash("sha256").update(text).digest("hex").slice(0, 12)}`;
/** Each value of an item by where it sits, such as commands.at-commit, as one line of JSON. Its layer is the harness's own. */
function fieldsOf(item) {
    const fields = new Map();
    const walk = (value, at) => {
        if (value !== null && typeof value === "object" && !Array.isArray(value)) {
            Object.entries(value).forEach(([key, inner]) => {
                walk(inner, at === "" ? key : `${at}.${key}`);
            });
            return;
        }
        fields.set(at, JSON.stringify(value));
    };
    if (item !== undefined) {
        const { name, reason, files, example, run } = item;
        walk({ name, reason, files, example, ...run.options }, "");
    }
    return fields;
}
/** What differs between a check as setup took it in and as the file holds it, field by field. */
function changedFields(was, is) {
    const before = fieldsOf(was);
    const after = fieldsOf(is);
    return [...new Set([...before.keys(), ...after.keys()])]
        .filter((field) => before.get(field) !== after.get(field))
        .map((field) => ({ field, was: before.get(field) ?? null, now: after.get(field) ?? null }));
}
/** The checks setup took in, and the file's text and checks now. Nothing when the project takes no checks of its own or the file can't be read. */
function sides(projectDir, catalog) {
    const lock = requireLock(projectDir);
    if (!takesProjectChecks(catalog, switchedOff(answersIn(lock, catalog.defaults)))) {
        return undefined;
    }
    const text = readTextIfThere(join(projectDir, PROJECT_CHECKS_PATH), PROJECT_CHECKS_PATH) ?? "";
    try {
        return { taken: projectItemsOf(lock.items), text, written: text === "" ? [] : itemsIn(text) };
    }
    catch {
        // A file that cannot be used is no change to accept: the look at the project says what is wrong with it.
        return undefined;
    }
}
/**
 * The change to the checks file that waits for the user: the file holds other checks than setup took in. Each check
 * that differs, field by field, and why, when the agent that made it said. Nothing when there is none.
 */
export function waitingChange(projectDir, catalog) {
    const found = sides(projectDir, catalog);
    if (found === undefined || checksDifference(found.taken, found.written).length === 0) {
        return null;
    }
    const { taken, text, written } = found;
    const before = new Map(taken.map((item) => [item.name, item]));
    const after = new Map(written.map((item) => [item.name, item]));
    const checks = [...new Set([...before.keys(), ...after.keys()])]
        .sort()
        .flatMap((name) => {
        const was = before.get(name);
        const is = after.get(name);
        if (isDeepStrictEqual(was, is)) {
            return [];
        }
        const change = was === undefined ? "added" : is === undefined ? "removed" : "changed";
        return [{ name, change, fields: changedFields(was, is) }];
    });
    const path = proposalFile(projectDir);
    const proposal = existsSync(path) ? readJson(path, Proposal) : undefined;
    const file = join(projectDir, PROJECT_CHECKS_PATH);
    const since = existsSync(file) ? statSync(file).mtime.toISOString() : new Date().toISOString();
    return { id: idOf(text), checks, why: proposal?.why ?? null, session: proposal?.session ?? null, since };
}
/** The waiting change by its name. Stops when there is none, or the file changed since it was shown. */
export function changeShown(projectDir, catalog, id) {
    const change = waitingChange(projectDir, catalog);
    if (change === null) {
        throw new Error(`No change to ${PROJECT_CHECKS_PATH} waits: it holds the checks setup took in.`);
    }
    if (change.id !== id) {
        throw new Error(`${PROJECT_CHECKS_PATH} changed again since ${id} was shown. Look at it again.`);
    }
    return change;
}
/** Notes why an agent changed the checks file, for the user who accepts or declines it. Only while a change waits. */
export function proposeChange(projectDir, catalog, why, session) {
    if (waitingChange(projectDir, catalog) === null) {
        throw new Error(`${PROJECT_CHECKS_PATH} holds the checks setup took in, so there is no change to explain. Change the file first.`);
    }
    const path = proposalFile(projectDir);
    mkdirSync(dirname(path), { recursive: true });
    writeJson(path, { why, session, time: new Date().toISOString() });
    const change = waitingChange(projectDir, catalog);
    if (change === null) {
        throw new Error(`The change to ${PROJECT_CHECKS_PATH} was gone before its reason was kept.`);
    }
    return change;
}
/** Forgets why the last change was made, once it is taken in or declined. */
export function changeSettled(projectDir) {
    rmSync(proposalFile(projectDir), { force: true });
}
/**
 * Puts the checks file back as setup took it in. The text of the last commit, when it holds those checks, so the
 * file's own layout and comments come back; else the checks written out anew.
 */
export function declineChange(projectDir, catalog, id, versionControl) {
    changeShown(projectDir, catalog, id);
    const taken = projectItemsOf(requireLock(projectDir).items);
    const committed = versionControl.committedText(projectDir, PROJECT_CHECKS_PATH);
    const keeps = committed !== undefined && checksDifference(taken, itemsIn(committed)).length === 0;
    const file = join(projectDir, PROJECT_CHECKS_PATH);
    if (keeps) {
        writeText(file, committed);
    }
    else if (taken.length === 0) {
        rmSync(file, { force: true });
    }
    else {
        const checks = ProjectChecks.parse({ checks: taken.map(({ name, reason, files, example, run }) => ({ name, reason, files, example, ...run.options })) });
        writeText(file, stringify(checks));
    }
    changeSettled(projectDir);
}
/** The waiting change for a person to read, line by line: why, then each check and what changed in it. */
export function changeLines({ id, checks, why }) {
    return [
        `${PROJECT_CHECKS_PATH} holds a change that waits for the user, ${id}.`,
        ...(why === null ? [] : [`Why: ${why}`]),
        ...checks.flatMap(({ name, change, fields }) => [
            `${change} ${name}`,
            ...(change === "changed" ? fields.map(({ field, was, now }) => `  ${field}: ${was ?? "none"} -> ${now ?? "none"}`) : []),
        ]),
    ];
}
