import { existsSync } from "node:fs";
import { stripVTControlCharacters } from "node:util";
import { fileEnd } from "../files/file-part.js";
import { knownSessions } from "../state/sessions.js";
import { pictureOf } from "./picture.js";
import { allKept } from "./store.js";
/** How many of the latest steps of an agent are shown. */
const STEPS_SHOWN = 30;
/** How much of the end of a command's output is shown. */
const OUTPUT_BYTES = 16 * 1024;
/** What a command printed last, as a terminal shows it: a line drawn over and over is there as it was drawn last. */
function printedEnd(file) {
    const { text, whole } = fileEnd(file, OUTPUT_BYTES);
    const lines = stripVTControlCharacters(text)
        .replaceAll("\r\n", "\n")
        .split("\n")
        .map((line) => line.split("\r").findLast((drawn) => drawn.trim() !== "") ?? "");
    return (whole || lines.length === 1 ? lines : lines.slice(1)).join("\n").trimEnd();
}
/** The error for an id that no work here has. */
export function unknownWork(id) {
    return new Error(`No work here has the id ${id}. "progress list" prints the work there is, with the ids.`);
}
/**
 * All there is to see of one line of the monitor: what was asked, what came of it so far, and what happened when. It is
 * read when somebody asks for it, from the agent's own transcript and the command's own output, and kept nowhere.
 */
export function workDetails(projectDir, id, agents) {
    const records = knownSessions(projectDir);
    const transcriptOf = (record) => {
        const reader = record === undefined ? undefined : agents.agentFor(record.agent).transcripts;
        return reader === undefined || record?.transcript === undefined || !existsSync(record.transcript) ? undefined : { reader, path: record.transcript };
    };
    const chat = records.find(({ session }) => session === id);
    if (chat !== undefined) {
        const from = transcriptOf(chat);
        return { asked: null, model: null, output: null, steps: from?.reader.latest(from.path).slice(-STEPS_SHOWN) ?? [], lines: [] };
    }
    // A continued session holds a copy of the first lines. The one that saw most of the work tells most of it.
    const kept = allKept(projectDir)
        .map(({ session, lines }) => ({ session, lines: lines.filter((line) => line.id === id) }))
        .reduce((most, one) => (one.lines.length > most.lines.length ? one : most), { session: null, lines: [] });
    const [work] = pictureOf(kept.lines);
    if (work === undefined) {
        throw unknownWork(id);
    }
    const from = work.kind === "work" ? undefined : transcriptOf(records.find(({ session }) => session === kept.session));
    const call = from?.reader.background.callOf(from.path, id);
    const asked = call?.asked ?? null;
    const steps = from === undefined || work.subAgent === null ? [] : from.reader.latest(from.path, work.subAgent);
    return {
        asked,
        model: call?.model ?? null,
        output: work.output === null || !existsSync(work.output) ? null : { file: work.output, end: printedEnd(work.output) },
        // What a sub-agent was asked is the first message of its own transcript too.
        steps: steps.filter((step) => step.kind !== "message" || step.text !== asked?.trim()).slice(-STEPS_SHOWN),
        lines: kept.lines,
    };
}
