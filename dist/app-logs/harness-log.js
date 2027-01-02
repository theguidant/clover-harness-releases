import { appendFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import pino from "pino";
import { LOGS_FOLDER } from "./app-logs.js";
/** The folder under the logs folder that the harness writes in. The Mac app writes in one of its own beside it. */
const FOLDER = "harness";
/** The level written when LOG_LEVEL names none: the harness on the machine is what the user runs. */
const DEFAULT_LEVEL = "info";
/** Fields no line ever holds, at its top or one level down, whatever part writes it. */
const SECRET_FIELDS = ["token", "password", "secret", "key", "authorization", "cookie"].flatMap((field) => [field, `*.${field}`]);
/** The file of the day a line is written on, by the UTC date, as the Mac app's log names its files too. */
const dayFile = (folder) => join(folder, `${new Date().toISOString().slice(0, 10)}.log`);
/**
 * The harness's log, in the logs folder of its shared folder: a file per day, one JSON object per line. Each line is
 * written before the call returns, so a line written just before the process ends is kept. A server that runs past
 * midnight goes on in the next day's file. Nothing clears it by itself.
 */
export function harnessLog(sharedDir, version, env) {
    const folder = join(sharedDir, LOGS_FOLDER, FOLDER);
    mkdirSync(folder, { recursive: true });
    return pino({
        level: env.LOG_LEVEL ?? DEFAULT_LEVEL,
        base: { pid: process.pid, version },
        timestamp: pino.stdTimeFunctions.isoTime,
        formatters: { level: (label) => ({ level: label }) },
        redact: { paths: SECRET_FIELDS, remove: true },
    }, {
        write: (line) => {
            appendFileSync(dayFile(folder), line);
        },
    });
}
