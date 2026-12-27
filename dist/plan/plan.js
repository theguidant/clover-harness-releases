import { existsSync, globSync } from "node:fs";
import { join, matchesGlob } from "node:path";
import * as z from "zod";
import { combine, switchedOff } from "../combine/combine.js";
import { handsFiles } from "../contracts/event.js";
import { startedBy } from "../contracts/moment.js";
import { placeInProject, sameFile } from "../files/inside.js";
import { readJson, toJsonText } from "../files/json.js";
import { HARNESS_DIR, wholeFile } from "../files/project-files.js";
import { keptProgram, releaseTag } from "../invocation/place.js";
import { harnessScript, START_SCRIPT } from "../invocation/start-script.js";
import { LOCK_PATH } from "../lock/lock.js";
import { LOG_DIR } from "../log/log.js";
import { sealSettings, SETTINGS_PATH } from "../settings/settings.js";
import { readSkill } from "../skills/skills.js";
import { STATE_DIR } from "../state/state-file.js";
import { toolsAtPinnedState } from "../tools/tool-source.js";
import { compare, compareOwn } from "./compare.js";
import { notNamedAsPackage } from "./earlier-package.js";
import { rulesFileFree, rulesFileKept, rulesFileRead } from "../conditions/rules-file.js";
import { harnessPart } from "./harness-part.js";
/** Keeps what the harness writes as it runs out of git: the log, and what it keeps between two runs. Setup writes it. */
const IGNORE_FILE = wholeFile(`${HARNESS_DIR}/.gitignore`, `${LOG_DIR}/\n${STATE_DIR}/\n`);
/** The part of a project's package file that names its npm workspaces, as patterns of folders. */
const WorkspacesFile = z.object({ name: z.string().optional(), workspaces: z.array(z.string()).default([]) });
/**
 * Whether a project holds the package of that name, itself or among its workspaces. The harness's own repository holds
 * the harness's package, and runs the program it builds, so a released version leaves it to its own build.
 */
export function holdsPackage(projectDir, name) {
    const packageFile = join(projectDir, "package.json");
    if (!existsSync(packageFile)) {
        return false;
    }
    const { name: own, workspaces } = readJson(packageFile, WorkspacesFile);
    const held = workspaces.flatMap((pattern) => globSync(join(pattern, "package.json"), { cwd: projectDir }));
    return own === name || held.some((file) => readJson(join(projectDir, file), WorkspacesFile).name === name);
}
/** Whether a folder inside a project is one of the npm workspaces its package file names. */
function isWorkspaceOf(projectDir, dir) {
    const packageFile = join(projectDir, "package.json");
    const place = placeInProject(projectDir, dir);
    if (place === undefined || !existsSync(packageFile)) {
        return false;
    }
    const { workspaces } = readJson(packageFile, WorkspacesFile);
    return workspaces.some((pattern) => matchesGlob(place, pattern));
}
/**
 * Where a project's files find the harness program. The harness is kept apart from the projects it works in: one
 * folder per version in the shared folder of the user. So the program that sets a project up has to be the one kept
 * there, or the project's files would name a program that is not the one that wrote them. Only the harness's own
 * repository runs the program it builds inside itself: the package is the project, or one of its npm workspaces.
 */
export function programPlace(versionControl, projectDir, { cliFile, nodeVersion, packageDir, releases, sharedDir, version }) {
    if (sameFile(packageDir, projectDir) || isWorkspaceOf(projectDir, packageDir)) {
        const path = placeInProject(projectDir, cliFile);
        if (path === undefined) {
            throw new Error(`The harness's own repository runs the program it builds. The program started is not inside it: ${cliFile}.`);
        }
        return { kind: "project", path };
    }
    const kept = keptProgram(sharedDir, version);
    if (!sameFile(kept, cliFile)) {
        throw new Error(`A project is set up by the harness program kept on this machine for its version. Version ${version} belongs at ${kept}, and the program started is ${cliFile}. Run setup with the program at that place.`);
    }
    // A kept folder that is a clone of a release stands on the commit to fetch on another machine.
    const commit = versionControl.ownCommit(packageDir);
    const fetched = commit === undefined ? {} : { release: { source: releases, tag: releaseTag(version), commit } };
    return { kind: "shared", version, node: nodeVersion, ...fetched };
}
/**
 * Stops on an item its check cannot serve as the item is written: one that names files for a check that reads none,
 * or none for a check that reads files, one that is on at a moment its check does not run at, at a moment nothing
 * starts yet, or at a moment that hands a check no files to read.
 */
function mustFit(item, wiring) {
    const check = wiring.checkFor(item.run.check);
    if (check.readsFiles !== (item.files !== undefined)) {
        throw new Error(check.readsFiles
            ? `The item "${item.name}" names no files, and its check "${check.name}" reads files.`
            : `The item "${item.name}" names files, and its check "${check.name}" reads none.`);
    }
    const { name, onlyAt } = check;
    const misplaced = onlyAt === undefined ? undefined : item.moments.find((moment) => !onlyAt.includes(moment));
    if (onlyAt !== undefined && misplaced !== undefined) {
        throw new Error(`The item "${item.name}" is on at "${misplaced}", and its check "${name}" runs only at: ${onlyAt.join(", ")}.`);
    }
    if (item.moments.length === 0 && check.rulesText === undefined) {
        throw new Error(`The item "${item.name}" is on at no moment, and its check "${name}" gives no rules, so it would do nothing.`);
    }
    const startsItself = (moment) => ["agent", "harness"].includes(startedBy(moment));
    const unstarted = item.moments.find((moment) => !startsItself(moment) && !wiring.runner.moments.includes(moment));
    if (unstarted !== undefined) {
        throw new Error(`Nothing can start a check at "${unstarted}" yet, and "${item.name}" is on at that moment.`);
    }
    const unfed = item.files === undefined ? undefined : item.moments.find((moment) => !handsFiles(moment));
    if (unfed !== undefined) {
        throw new Error(`Nothing can hand files to a check at "${unfed}" yet, and "${item.name}" reads files at that moment.`);
    }
}
/** Works out what the project must have for its answers. Writes nothing. */
export function planFor({ projectDir, harness, wiring, catalog, answers, before, projectItems }) {
    const settings = sealSettings({ harnessVersion: harness.version, ...answers });
    const items = combine(answers.activities, catalog, projectItems, switchedOff(answers));
    for (const item of items) {
        wiring.checkFor(item.run.check).validate(item.run.options, { harness, wiring });
    }
    for (const item of items) {
        mustFit(item, wiring);
    }
    const place = programPlace(wiring.versionControl, projectDir, harness);
    const chosen = new Set(settings.agents.map((id) => wiring.agentFor(id).id));
    const named = items.flatMap((item) => wiring.checkFor(item.run.check).skills?.(item.run.options) ?? []);
    const skills = [...new Set(named)].map((name) => readSkill(harness.catalogDir, name));
    const reports = wiring.agents.map((agent) => agent.writer.write(chosen.has(agent.id) ? { items, place, settings: answers, skills } : { items: [], place, settings: answers, skills: [] }));
    const atGitMoments = wiring.runner.plan({ items });
    // What the items need comes after the tools, which it may use.
    const context = { harness, wiring, settings: answers, ...(before === undefined ? {} : { before }), items: new Set(items.map(({ name }) => name)) };
    const needed = items.flatMap((item) => wiring.checkFor(item.run.check).needs?.(item.run.options, context) ?? []);
    // The rules every agent reads come last: the harness's part of AGENTS.md, from every item whose check gives rules.
    const part = harnessPart(items, context);
    const agents = [...chosen].map((id) => wiring.agentFor(id));
    const rules = part === undefined ? [rulesFileFree(agents)] : [rulesFileKept(part), ...agents.flatMap(rulesFileRead)];
    return {
        settings,
        items,
        files: [
            IGNORE_FILE,
            wholeFile(START_SCRIPT, harnessScript(place)),
            ...reports.flatMap((report) => report.files),
            ...atGitMoments.files,
        ],
        conditions: [notNamedAsPackage, wiring.versionControl.repository, ...atGitMoments.conditions, toolsAtPinnedState(wiring.toolSource(harness.sharedDir)), ...needed, ...rules],
        cannotExpress: reports.flatMap((report) => report.cannotExpress),
    };
}
/**
 * Works out the plan and sets it next to the project and to what the last setup wrote. Reads only.
 * Setup carries the steps out and the check command reports them, so the two cannot disagree.
 */
export function differenceFor(input, previous) {
    const plan = planFor({ ...input, ...(previous === undefined ? {} : { before: previous.settings }) });
    const { steps, foreign, unreadable, lockFiles, leftBehind } = compare(input.projectDir, plan.files, previous);
    const setupMode = input.setupMode ?? previous?.setupMode;
    const lock = {
        settings: plan.settings,
        items: plan.items,
        files: lockFiles,
        ...(setupMode === undefined ? {} : { setupMode }),
        ...(previous?.knownFaults === undefined ? {} : { knownFaults: previous.knownFaults }),
    };
    const lastSettings = previous === undefined ? undefined : toJsonText(previous.settings);
    const own = [
        compareOwn(input.projectDir, SETTINGS_PATH, toJsonText(plan.settings), lastSettings),
        compareOwn(input.projectDir, LOCK_PATH, toJsonText(lock), undefined),
    ];
    return { plan, steps: [...steps, ...own], foreign, unreadable, leftBehind, lock };
}
