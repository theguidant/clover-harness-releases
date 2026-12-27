import { existsSync, watch } from "node:fs";
import { join, sep } from "node:path";
import { z } from "zod";
import { HARNESS_DIR } from "../files/project-files.js";
import { LOG_DIR } from "../log/log.js";
import { STATE_DIR } from "../state/state-file.js";
/** The parts of a project that change apart from each other, so a reader reads again only what changed. */
const ChangedPart = z.enum([
    /** Its chats and the steps of their work. */
    "activity",
    /** The runs of its checks. */
    "checks",
    /** Its settings, its own checks and the harness version it is set up with. */
    "setup",
    /** Its tasks, documents and decisions. */
    "work",
    /** Its commits. */
    "commits",
]);
/** What changed in one project since the last time it was told. */
export const Changed = z.object({ project: z.string(), parts: z.array(ChangedPart) });
/** Changes that come this close together are told as one: a commit or a task writes several files. */
const TOGETHER_MS = 300;
/** The part a file of the harness's folder belongs to, by its place in it. */
function partOf(file) {
    const [folder] = file.split(sep);
    if (folder === STATE_DIR) {
        return "activity";
    }
    return folder === LOG_DIR ? "checks" : "setup";
}
/** Watches one folder and all under it. A folder that is not there has nothing to watch. */
function watched(folder, changed) {
    if (!existsSync(folder)) {
        return [];
    }
    const watcher = watch(folder, { recursive: true }, (_event, file) => {
        changed(file ?? "");
    });
    // A folder that is deleted while it is watched ends its own watcher. The project is then not there to read either.
    watcher.on("error", () => {
        watcher.close();
    });
    return [watcher];
}
/** Watches one project and hands on which part changed. */
function watchProject(projectDir, { versionControl, workState }, changed) {
    const folders = (names, part) => names.flatMap((folder) => watched(folder, () => {
        changed(part);
    }));
    return [
        ...watched(join(projectDir, HARNESS_DIR), (file) => {
            changed(partOf(file));
        }),
        ...folders(workState.folders(projectDir), "work"),
        ...folders(versionControl.historyFolders(projectDir), "commits"),
    ];
}
/**
 * Tells what changes in the projects given, until the signal ends it. The operating system reports the changes, so
 * nothing is read in between. What changes while the reader is busy waits for it, once per project and part.
 */
export async function* changesIn(projects, wiring, signal) {
    const waiting = new Map();
    let wake = () => undefined;
    const ended = () => {
        wake();
    };
    const watchers = projects.flatMap((project) => watchProject(project, wiring, (part) => {
        waiting.set(project, (waiting.get(project) ?? new Set()).add(part));
        wake();
    }));
    signal?.addEventListener("abort", ended);
    try {
        while (signal?.aborted !== true) {
            if (waiting.size === 0) {
                await new Promise((woken) => {
                    wake = woken;
                });
                await new Promise((passed) => setTimeout(passed, TOGETHER_MS));
                continue;
            }
            const told = [...waiting];
            waiting.clear();
            yield* told.map(([project, parts]) => ({ project, parts: [...parts].sort() }));
        }
    }
    finally {
        signal?.removeEventListener("abort", ended);
        for (const watcher of watchers) {
            watcher.close();
        }
    }
}
