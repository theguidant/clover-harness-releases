import { randomUUID } from "node:crypto";
import { unknownWork } from "./details.js";
import { holdersOf } from "./holders.js";
import { pictureOf } from "./picture.js";
import { allKept, keep, keptOf } from "./store.js";
/** The id of a new piece of work: short, since an agent types it with each report, and unlike any other word in a transcript. */
export function newWorkId() {
    return `w-${randomUUID().slice(0, 8)}`;
}
function now() {
    return new Date().toISOString();
}
/** How a piece of work stands, in one line for the agent that reported on it. */
function standing(work) {
    const step = work.steps.findLast((one) => one.state === "running");
    const percent = work.percent === null ? [] : [`${String(work.percent)}% done`];
    const at = work.state === "running" && step !== undefined ? [`now on step ${step.number}, ${step.title}`] : [];
    return `Work ${work.id} is ${[work.state, ...percent, ...at].join(", ")}.`;
}
/** The work in a session's lines that an agent named and that is not over, the newest first. */
function openIn(lines) {
    return pictureOf(lines)
        .filter(({ kind, ended }) => kind === "work" && ended === null)
        .toReversed();
}
/** The work an agent of the session named and that is not over, the newest first. */
export function openWork(projectDir, session) {
    return openIn(keptOf(projectDir, session).lines);
}
/** What an agent writes about its own work. The monitor's own lines, such as where a piece of work was placed, are no report. */
const REPORTS = new Set(["started", "added", "moved", "counted", "waited", "ended"]);
/**
 * The work of a session's agents as the monitor holds it, whatever tool or script reported it: what is open, and when an
 * agent last reported on its work. A mark the user made is no report of the agent, and neither is a background command.
 */
export function agentWork(projectDir, session) {
    const { lines } = keptOf(projectDir, session);
    const named = new Set(lines.flatMap((line) => (line.what === "started" && line.kind === "work" ? [line.id] : [])));
    return { open: openIn(lines), reported: lines.findLast((line) => named.has(line.id) && REPORTS.has(line.what) && !("by" in line))?.time };
}
/** What the user marked in a session's work after a moment, in words for its agent, such as `"Build" (w-1a2b3c4d): done`. */
export function markedByUser(projectDir, session, after) {
    const { lines } = keptOf(projectDir, session);
    const works = new Map(pictureOf(lines).map((work) => [work.id, work]));
    return lines.flatMap((line) => {
        const work = works.get(line.id);
        if (work === undefined || !("by" in line) || (after !== undefined && line.time <= after)) {
            return [];
        }
        const named = `"${work.title}" (${work.id})`;
        return line.what === "moved" ? [`step ${line.step} of ${named}: ${line.to}`] : [`${named}: ${line.as}${line.note === undefined ? "" : ` (${line.note})`}`];
    });
}
/** The session's lines that hold the work, and the work as it stands. */
function find(projectDir, id) {
    for (const kept of allKept(projectDir)) {
        const work = pictureOf(kept.lines).find((one) => one.id === id);
        if (work !== undefined) {
            return { kept, work };
        }
    }
    throw unknownWork(id);
}
/** Adds one line to a piece of work and says how it stands then. */
function report(projectDir, { kept, work }, line) {
    keep(projectDir, kept.session, [line]);
    return standing(pictureOf([...kept.lines, line]).find((one) => one.id === work.id) ?? work);
}
function requireStep(work, step) {
    if (!work.steps.some((one) => one.number === step)) {
        const steps = work.steps.map(({ number, title }) => `${number} ${title}`).join(", ");
        throw new Error(`Work ${work.id} has no step ${step}. ${steps === "" ? "It has no steps yet." : `Its steps are: ${steps}.`}`);
    }
}
/** Notes a new piece of work, and says its id, by which every later report names it. */
export function startWork(projectDir, session, { title, task, steps, apart }) {
    const line = {
        what: "started",
        id: newWorkId(),
        time: now(),
        kind: "work",
        title,
        ...(task === undefined ? {} : { task }),
        ...(steps === undefined ? {} : { steps }),
        ...(apart === true ? { apart } : {}),
    };
    const works = pictureOf([...(session === null ? [] : keptOf(projectDir, session).lines), line]);
    keep(projectDir, session, [line]);
    const said = pictureOf([line]).map(standing).join("");
    const holder = session === null ? undefined : holdersOf(works).get(line.id);
    const around = works.find(({ id }) => id === holder?.id);
    if (holder === undefined || around === undefined) {
        return said;
    }
    const step = around.steps.find(({ number }) => number === holder.step);
    return `${said}\nIt is part of step ${[holder.step, ...(step === undefined ? [] : [step.title])].join(", ")}, of ${around.id}, ${around.title}. Work that is no part of it is started with --apart.`;
}
/** Adds a step at the end, or at the end of the steps within another one. */
export function addStep(projectDir, id, title, within) {
    const found = find(projectDir, id);
    if (within !== undefined) {
        requireStep(found.work, within);
    }
    const before = within === undefined ? "" : `${within}.`;
    const depth = before.split(".").length;
    const beside = found.work.steps.filter(({ number }) => number.startsWith(before) && number.split(".").length === depth);
    return report(projectDir, found, { what: "added", id, time: now(), step: `${before}${String(beside.length + 1)}`, title });
}
/** Who marked it, as its line keeps that: nothing for the agent, whose word most lines are. */
const marked = (by) => (by === "user" ? { by } : {});
export function moveStep(projectDir, id, step, to, by = "agent") {
    const found = find(projectDir, id);
    requireStep(found.work, step);
    return report(projectDir, found, { what: "moved", id, time: now(), step, to, ...marked(by) });
}
/** Notes how much was handled, by the work as a whole or by one step. */
export function countWork(projectDir, id, { done, total, unit, step }) {
    const found = find(projectDir, id);
    if (step !== undefined) {
        requireStep(found.work, step);
    }
    return report(projectDir, found, {
        what: "counted",
        id,
        time: now(),
        done,
        ...(total === undefined ? {} : { total }),
        ...(unit === undefined ? {} : { unit }),
        ...(step === undefined ? {} : { step }),
    });
}
/** Notes that the work can go no further before something happens. The next report on it says it goes on. */
export function waitFor(projectDir, id, what, on) {
    return report(projectDir, find(projectDir, id), { what: "waited", id, time: now(), for: what, on });
}
export function endWork(projectDir, id, as, note, by = "agent") {
    return report(projectDir, find(projectDir, id), { what: "ended", id, time: now(), as, ...(note === undefined ? {} : { note }), ...marked(by) });
}
