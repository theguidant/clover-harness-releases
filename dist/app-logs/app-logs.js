import { lstatSync, readdirSync, rmSync, statSync, truncateSync } from "node:fs";
import { basename, join, relative } from "node:path";
/** The top-level folder the applications of a project write their logs in, as the skill `logging` has them do (decision-170). */
export const LOGS_FOLDER = "logs";
/** Whether a file only keeps the folder in order, such as a .gitignore. */
const isHidden = (path) => basename(path).startsWith(".");
/**
 * Every file under the logs folder that holds something. A link is passed over, so nothing outside the folder is ever
 * counted or cleared, and so is a hidden file.
 */
function logFiles(projectDir) {
    const folder = join(projectDir, LOGS_FOLDER);
    if (lstatSync(folder, { throwIfNoEntry: false })?.isDirectory() !== true) {
        return [];
    }
    return readdirSync(folder, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && !isHidden(entry.name))
        .flatMap((entry) => {
        const path = join(entry.parentPath, entry.name);
        const found = statSync(path, { throwIfNoEntry: false });
        return found === undefined || found.size === 0 ? [] : [{ path, bytes: found.size, changedMs: found.mtimeMs }];
    });
}
export function appLogs(projectDir) {
    const files = logFiles(projectDir);
    return {
        files: files.length,
        bytes: files.reduce((sum, { bytes }) => sum + bytes, 0),
        oldest: files.length === 0 ? null : new Date(Math.min(...files.map(({ changedMs }) => changedMs))).toISOString(),
    };
}
/** A size as a person reads it, such as "3.4 MB". */
function sizeText(bytes) {
    return bytes < 1000 * 1000 ? `${(bytes / 1000).toFixed(1)} kB` : `${(bytes / 1000 / 1000).toFixed(1)} MB`;
}
const countText = ({ files, bytes }) => `${String(files)} ${files === 1 ? "file" : "files"}, ${sizeText(bytes)}`;
/** The size of the logs in one line. */
export function logsText(projectDir) {
    const logs = appLogs(projectDir);
    return logs.oldest === null ? `There are no logs in ${LOGS_FOLDER}/.` : `${LOGS_FOLDER}/ holds ${countText(logs)}. The oldest was last written to on ${logs.oldest.slice(0, 10)}.`;
}
/** A file written to within this time may still be open in an application that runs. */
const MAY_BE_OPEN_MS = 24 * 60 * 60 * 1000;
/**
 * Clears the applications' logs, on the user's word: nothing else ever does. A file an application may still have open is
 * emptied and stays, since what it writes to a file that was removed is lost. Refused when the project keeps files there.
 */
export function clearLogs(versionControl, projectDir, now) {
    const kept = versionControl.projectFiles(projectDir).filter((file) => file.startsWith(`${LOGS_FOLDER}/`) && !isHidden(file));
    if (kept.length > 0) {
        throw new Error(`${LOGS_FOLDER}/ holds files ${versionControl.label} does not ignore, such as ${String(kept[0])}, so clearing it could delete the project's own files. Add ${LOGS_FOLDER}/ to the ignored folders first.`);
    }
    const before = appLogs(projectDir);
    if (before.files === 0) {
        return logsText(projectDir);
    }
    const emptied = [];
    for (const { path, changedMs } of logFiles(projectDir)) {
        if (now - changedMs < MAY_BE_OPEN_MS) {
            truncateSync(path);
            emptied.push(relative(projectDir, path));
        }
        else {
            rmSync(path, { force: true });
        }
    }
    return `Cleared ${countText(before)}.${emptied.length === 0 ? "" : ` Emptied and kept, since an application may still write to them: ${emptied.join(", ")}.`}`;
}
