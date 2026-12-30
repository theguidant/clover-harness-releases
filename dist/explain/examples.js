import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import * as z from "zod";
import { checkExample, defaultAnswers } from "../catalog/catalog.js";
import { PROJECT_LAYER } from "../contracts/catalog.js";
import { NeutralEvent, sentByAgent } from "../contracts/event.js";
import { messageOf } from "../errors.js";
import { placeInside } from "../files/inside.js";
import { fitTo, sha256, writeJson, writeText } from "../files/json.js";
import { fitsPatterns } from "../files/patterns.js";
import { keptProgram } from "../invocation/place.js";
import { LOCK_PATH } from "../lock/lock.js";
import { SETTINGS_PATH } from "../settings/settings.js";
import { readNote, stateFile } from "../state/state-file.js";
/** Where setup keeps what came of running each item on its faulty example, by item name. Kept per machine: its tools may differ. */
const PROOFS_FILE = "examples.json";
/** The session named in an example's event: an example runs in no session of the project. */
const EXAMPLE_SESSION = "faulty-example";
/**
 * What came of running an item on its faulty example: the day it fired as it should, or what went wrong instead. A
 * project's own check keeps the fingerprint of itself and its example, since it is proved again only when either changes.
 */
const fingerprint = z.string().min(1).optional();
const Proof = z.union([z.strictObject({ provedOn: z.string().min(1), fingerprint }), z.strictObject({ fails: z.string().min(1), fingerprint })]);
const Proofs = z.record(z.string(), Proof);
/** What a check said, when it said anything. */
export function saidIn(answer) {
    switch (answer.kind) {
        case "allow":
            return undefined;
        case "block":
            return answer.message;
        case "add-text":
            return answer.text;
    }
}
/** What setup wrote in a project that the checks read, such as the lock. An example's project gets the project's own. */
const SETUP_RECORDS = [LOCK_PATH, SETTINGS_PATH];
/** Copies a file of the project to the same place in another folder. */
function copyInto(dir, projectDir, file) {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    copyFileSync(join(projectDir, file), join(dir, file));
}
/** Writes an example's files into the folder it runs in. */
function writeFiles(dir, files) {
    for (const [path, text] of Object.entries(files)) {
        const inside = placeInside(dir, join(dir, path));
        if (inside === undefined) {
            throw new Error(`The file "${path}" is outside the example's project.`);
        }
        writeText(join(dir, inside), text);
    }
}
/**
 * Makes the project a catalog item's example runs in, in an empty folder: a git repository, as every project is, with
 * the project's setup records and the example's files.
 */
function buildExampleProject(versionControl, dir, projectDir, example) {
    for (const record of SETUP_RECORDS.filter((file) => existsSync(join(projectDir, file)))) {
        copyInto(dir, projectDir, record);
    }
    writeFiles(dir, example.files);
    if (example.shared !== undefined) {
        writeFiles(join(dir, EXAMPLE_SHARED), example.shared);
    }
    versionControl.startRepository(dir, "left-out");
}
/**
 * Makes the project a project's own check runs in on its example: a copy of the project's files as they are now, those
 * git holds and those it would take in, with links to the folders the example names, and the example's files over them.
 */
function buildProjectCopy(versionControl, dir, projectDir, example) {
    const files = versionControl.projectFiles(projectDir);
    const linkedHere = (file) => example.linked.some((folder) => file === folder || file.startsWith(`${folder}/`));
    for (const file of files.filter((line) => !linkedHere(line) && existsSync(join(projectDir, line)))) {
        copyInto(dir, projectDir, file);
    }
    for (const folder of example.linked) {
        if (placeInside(projectDir, join(projectDir, folder)) === undefined || !existsSync(join(projectDir, folder))) {
            throw new Error(`The folder "${folder}" the example links to is not in the project.`);
        }
        mkdirSync(dirname(join(dir, folder)), { recursive: true });
        symlinkSync(join(projectDir, folder), join(dir, folder));
    }
    // The project as it is is committed, and the example's files are the change, staged, as a commit sees them: a check that
    // asks which files the project holds finds them all, and one that asks what changed, such as vitest --changed, finds
    // only the example. With everything uncommitted it ran the whole test suite for each check (TASK-132).
    versionControl.startRepository(dir, "committed");
    writeFiles(dir, example.files);
    versionControl.stage(dir, Object.keys(example.files));
}
/** The folder that stands for the harness's shared folder in an example's project, for an example that brings files of it. */
const EXAMPLE_SHARED = ".example-shared";
/** Runs an item's check on an event in the folder an example was built in, and judges what it said. */
function judge(item, event, says, context, settings, today) {
    const checked = fitTo(event, NeutralEvent, `The event of the faulty example of ${item.name}`);
    const { answer } = context.wiring.checkFor(item.run.check).run(checked, item.run.options, { ...context, settings, items: new Set([item.name]) });
    const said = saidIn(answer);
    if (said === undefined) {
        return { fails: "it found nothing" };
    }
    return said.includes(says) ? { provedOn: today } : { fails: `it said something else: ${said.split("\n")[0] ?? ""}` };
}
/** Builds an example's folder, runs `prove` in it, and removes it again. A fault on the way is what came of it. */
function inExampleFolder(build, prove) {
    const dir = mkdtempSync(join(tmpdir(), "harness-example-"));
    try {
        build(dir);
        return prove(dir);
    }
    catch (error) {
        return { fails: `it stopped: ${messageOf(error)}` };
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
}
/** The agent's name and session for an event of a moment an agent sends, and nothing for one it does not. */
function senderAt(moment, settings) {
    const agent = settings.agents[0];
    return sentByAgent(moment) && agent !== undefined ? { agent, session: EXAMPLE_SESSION } : {};
}
/**
 * Runs a catalog item's check on its faulty example, in a project made of the example's files and set up as the project is.
 * The check gets the catalog's default answers: the example is written for them, and a project's own answers may leave its fault out.
 */
function proveCatalogItem(projectDir, item, context, today) {
    const example = checkExample(context.harness.catalogDir, item.name);
    if (example === undefined) {
        return { fails: "it has no faulty example" };
    }
    const settings = defaultAnswers(context.harness.catalogDir);
    // The example's folder is a project of its own, which the program kept for the version runs, also when the harness's own repository runs its build.
    const { sharedDir, version } = context.harness;
    const asAProject = { ...context, harness: { ...context.harness, cliFile: keptProgram(sharedDir, version) } };
    return inExampleFolder((dir) => {
        buildExampleProject(context.wiring.versionControl, dir, projectDir, example);
    }, (dir) => {
        const shared = example.shared === undefined ? {} : { sharedDir: join(dir, EXAMPLE_SHARED) };
        const inThisFolder = { ...asAProject, harness: { ...asAProject.harness, ...shared } };
        return judge(item, { ...example.event, projectDir: dir, ...senderAt(example.event.moment, settings) }, example.says, inThisFolder, settings, today);
    });
}
/** The moments a project's check can be proved at, the one with the fewest parts to its event first. */
const PROVED_AT = ["at-commit", "before-done", "on-finish", "after-edit"];
/** The event a project's own check is run on for its example: at the first of its moments that hands it files, naming the example's files. */
function projectEvent(item, dir, files, settings) {
    const moment = PROVED_AT.find((at) => item.moments.includes(at));
    if (moment === undefined) {
        throw new Error("it runs at no moment that names files");
    }
    return eventAt(moment, dir, files, settings);
}
/** An event of a moment that hands a check these files of the project in a folder. */
export function eventAt(moment, dir, files, settings) {
    const finishing = moment === "on-finish" ? { reply: "", secondTry: false } : {};
    return { moment, projectDir: dir, files, ...senderAt(moment, settings), ...finishing };
}
/** The fingerprint of a project's own check and its example: it changes whenever either does. */
function fingerprintOf(item) {
    return sha256(JSON.stringify([item.files, item.moments, item.run, item.example]));
}
/**
 * Runs a project's own check on its faulty example, in a copy of the project with the example's files written in
 * (decision-123 point 5).
 */
export function proveProjectItem(projectDir, item, context, today) {
    const { example } = item;
    if (example === undefined) {
        return { fails: "it has no faulty example" };
    }
    // The check is handed the example's files below, so a pattern they do not fit would otherwise stay unseen.
    if (!Object.keys(example.files).some((file) => fitsPatterns(file, item.files ?? []))) {
        return { fails: "none of its example's files fits its `files` patterns, so it would never run on that example. Correct the patterns, or add a file that fits" };
    }
    const settings = defaultAnswers(context.harness.catalogDir);
    const proof = inExampleFolder((dir) => {
        buildProjectCopy(context.wiring.versionControl, dir, projectDir, example);
    }, (dir) => judge(item, projectEvent(item, dir, Object.keys(example.files), settings), example.says, context, settings, today));
    return { ...proof, fingerprint: fingerprintOf(item) };
}
/**
 * The proof of a project's own check that still holds: its commands may take minutes, so it is run again only when the
 * check or its example changed since (the owner's choice of 2026-12-20). A new work folder has the proofs of the
 * repository's other folders. A run that failed is no proof, and is tried again at the next setup.
 */
function keptProof(projectDir, item, versionControl) {
    const print = fingerprintOf(item);
    return [projectDir, ...versionControl.otherWorkFolders(projectDir)]
        .flatMap((folder) => provenExamples(folder)[item.name] ?? [])
        .find((proof) => "provedOn" in proof && proof.fingerprint === print);
}
/**
 * Runs each item that is on on its faulty example, and keeps what came of it (decision-123). Setup does this after every
 * run, so it follows each change of the checks and of the harness's version. A project's own check is run again only
 * when it or its example changed. An item that runs at no moment only gives rules, so there is nothing to prove.
 */
export function proveExamples(projectDir, items, context) {
    const today = new Date().toISOString().slice(0, 10);
    const proofs = Object.fromEntries(items
        .filter((item) => item.moments.length > 0)
        .map((item) => [
        item.name,
        item.layer === PROJECT_LAYER
            ? (keptProof(projectDir, item, context.wiring.versionControl) ?? proveProjectItem(projectDir, item, context, today))
            : proveCatalogItem(projectDir, item, context, today),
    ]));
    writeJson(stateFile(projectDir, PROOFS_FILE), proofs);
    return proofs;
}
/** What came of each item's last run on its faulty example, by item name. Nothing for one never run, or when the file is lost. */
export function provenExamples(projectDir) {
    return readNote(stateFile(projectDir, PROOFS_FILE), Proofs) ?? {};
}
