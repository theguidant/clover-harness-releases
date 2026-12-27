import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import * as z from "zod";
import { firstLines } from "../../files/file-part.js";
import { shellLiteral } from "../../invocation/invocation.js";
/**
 * What Claude Code writes on each line of a copy that came from the session it was copied from. Its documentation does not
 * name the field; seen on 2026-12-25 in Claude Code 2.1.358. A copy of a copy names the one it was made from last.
 */
const CopiedLine = z.looseObject({ forkedFrom: z.looseObject({ sessionId: z.string().min(1) }), timestamp: z.string().optional() });
/** How many lines of a transcript are looked at for the field. Its first lines hold settings, and the copied ones follow. */
const LOOKED_AT = 20;
function copiedLine(line) {
    if (!line.includes('"forkedFrom"')) {
        return undefined;
    }
    try {
        const read = CopiedLine.safeParse(JSON.parse(line));
        return read.success ? read.data : undefined;
    }
    catch {
        // A line that is being written is not whole yet.
        return undefined;
    }
}
/** The folder Claude Code keeps its settings and sessions in, when it is not the usual one: a transcript lies in projects/<project>/ under it. */
function ownFolder(transcript, homeDir) {
    const folder = transcript === undefined ? undefined : dirname(dirname(dirname(transcript)));
    return folder === join(homeDir, ".claude") ? undefined : folder;
}
export const copies = {
    // claude --help: "--fork-session, when resuming, create a new session ID instead of reusing the original". A terminal
    // that is opened from outside may lack CLAUDE_CONFIG_DIR, and then finds no session, so the command names it.
    command({ session, transcript }, { homeDir, name, message }) {
        const folder = ownFolder(transcript, homeDir);
        return [
            ...(folder === undefined ? [] : [`CLAUDE_CONFIG_DIR=${shellLiteral(folder)}`]),
            `claude --resume ${shellLiteral(session)} --fork-session --name ${shellLiteral(name)}`,
            ...(message === undefined ? [] : [shellLiteral(message)]),
        ].join(" ");
    },
    source: (transcript) => (existsSync(transcript) ? firstLines(transcript, LOOKED_AT).flatMap((line) => copiedLine(line)?.forkedFrom.sessionId ?? [])[0] : undefined),
    until: (transcript) => readFileSync(transcript, "utf8")
        .split("\n")
        .flatMap((line) => copiedLine(line)?.timestamp ?? [])
        .at(-1),
};
