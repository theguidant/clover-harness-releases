import { appendFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { LogLine } from "../contracts/log-line.js";
import { parseJson, readTextIfThere } from "../files/json.js";
import { HARNESS_DIR, requireProject } from "../files/project-files.js";
/** The folder under the harness's folder that holds the log. */
export const LOG_DIR = "log";
export const LOG_PATH = `${HARNESS_DIR}/${LOG_DIR}/checks.jsonl`;
/** Adds one line to the project's check log. */
export function appendLog(projectDir, line) {
    requireProject(projectDir);
    const file = join(projectDir, LOG_PATH);
    mkdirSync(dirname(file), { recursive: true });
    appendFileSync(file, `${JSON.stringify(line)}\n`);
}
/** Every line of the project's check log, oldest first. None when it has no log. */
export function logLines(projectDir) {
    const text = readTextIfThere(join(projectDir, LOG_PATH), LOG_PATH);
    if (text === undefined) {
        return [];
    }
    return text
        .split("\n")
        .filter((line) => line !== "")
        .map((line, index) => parseJson(line, LogLine, `Line ${String(index + 1)} of ${LOG_PATH}`));
}
/** The lines of the project's check log that tell of a check that ran, oldest first. None when it has no log. */
export function checkLines(projectDir) {
    return logLines(projectDir).filter((read) => read.type === "check");
}
/** Whether the log holds a line from an agent's hook in the given session: a sign that its hooks ran. */
export function sessionLogged(projectDir, session) {
    return checkLines(projectDir).some((line) => line.session === session);
}
