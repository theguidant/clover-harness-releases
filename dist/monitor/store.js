import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import { parsedLine } from "../files/parsed-line.js";
import { fileNameOf, stateFile } from "../state/state-file.js";
import { WorkLine } from "../contracts/work-line.js";
/** The folder under the state folder that holds the task monitor's files. Nothing takes them away, so finished work can be read back. */
const FOLDER = "monitor";
const ENDING = ".jsonl";
/** How far a session's transcript has been read for work in the background. */
const Followed = z.strictObject({ what: z.literal("followed"), upTo: z.number().int().nonnegative() });
/** Whose work the file holds. It is the first line, since a file is named by a code made from the session's id. */
const Session = z.strictObject({ what: z.literal("session"), session: z.string().min(1).nullable() });
const Line = z.union([WorkLine, Followed, Session]);
/** A name no session can have, since a session's name is never empty. */
function fileOf(projectDir, session) {
    return stateFile(projectDir, FOLDER, `${fileNameOf(session ?? "")}${ENDING}`);
}
/** Reads one file. A line that cannot be read, such as one cut off by a crash, is passed over. */
function readKept(file) {
    const kept = { session: null, lines: [], upTo: 0 };
    for (const text of readFileSync(file, "utf8").split("\n")) {
        const line = Line.safeParse(parsedLine(text));
        if (!line.success) {
            continue;
        }
        if (line.data.what === "followed") {
            kept.upTo = line.data.upTo;
        }
        else if (line.data.what === "session") {
            kept.session = line.data.session;
        }
        else {
            kept.lines.push(line.data);
        }
    }
    return kept;
}
/** What the monitor holds of one session: nothing yet when it has no file. */
export function keptOf(projectDir, session) {
    const file = fileOf(projectDir, session);
    return existsSync(file) ? readKept(file) : { session, lines: [], upTo: 0 };
}
/** What the monitor holds of every session of the project. */
export function allKept(projectDir) {
    const folder = stateFile(projectDir, FOLDER);
    return existsSync(folder)
        ? readdirSync(folder)
            .filter((name) => name.endsWith(ENDING))
            .map((name) => readKept(join(folder, name)))
        : [];
}
/** Adds lines to a session's file, all at once, so another program that adds at the same moment does not get between them. */
export function keep(projectDir, session, lines, upTo) {
    const file = fileOf(projectDir, session);
    const all = [...lines, ...(upTo === undefined ? [] : [{ what: "followed", upTo }])];
    if (!existsSync(file)) {
        mkdirSync(dirname(file), { recursive: true });
        all.unshift({ what: "session", session });
    }
    appendFileSync(file, all.map((line) => `${JSON.stringify(line)}\n`).join(""));
}
