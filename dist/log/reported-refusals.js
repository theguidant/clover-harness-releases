import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import * as z from "zod";
import { readJson, writeJson } from "../files/json.js";
import { ReportedRefusal } from "../printed.js";
import { stateFile } from "../state/state-file.js";
import { checkLines } from "./log.js";
const file = (projectDir) => stateFile(projectDir, "reported-refusals.json");
/** Every refusal an agent of the project reported as wrong, oldest first. */
export function reportedRefusals(projectDir) {
    const path = file(projectDir);
    return existsSync(path) ? readJson(path, z.array(ReportedRefusal)) : [];
}
function write(projectDir, reports) {
    const path = file(projectDir);
    mkdirSync(dirname(path), { recursive: true });
    writeJson(path, reports);
}
/**
 * Notes that an agent holds the last refusal of a check for wrong. Only a refusal the log knows can be reported, once,
 * from the session it was made in, or one git's hooks made, which name no session. The refusal stands.
 */
export function reportRefusal(projectDir, check, reason, session) {
    const refusal = checkLines(projectDir).findLast((line) => line.check === check && line.blocked && (line.session === undefined || line.session === session));
    if (refusal === undefined) {
        throw new Error(`The check ${check} refused nothing in this session, so there is nothing to report.`);
    }
    const reports = reportedRefusals(projectDir);
    const before = reports.find((one) => one.check === check && one.refusedAt === refusal.time);
    if (before !== undefined) {
        throw new Error(`That refusal is reported already, as ${before.id}.`);
    }
    const report = {
        id: `r-${randomUUID().slice(0, 8)}`,
        check,
        reason,
        time: new Date().toISOString(),
        session,
        refusedAt: refusal.time,
        said: refusal.said ?? null,
        settled: null,
    };
    write(projectDir, [...reports, report]);
    return report;
}
/** The report the user answers. Stops when there is none, or when it was answered. */
export function openReport(projectDir, id) {
    const report = reportedRefusals(projectDir).find((one) => one.id === id);
    if (report === undefined) {
        throw new Error(`No refusal is reported as ${id}.`);
    }
    if (report.settled !== null) {
        throw new Error(`${id} was answered already: the check was ${report.settled}.`);
    }
    return report;
}
/** Keeps the user's answer to a report. */
export function settleReport(projectDir, id, as) {
    write(projectDir, reportedRefusals(projectDir).map((one) => (one.id === id ? { ...one, settled: as } : one)));
}
