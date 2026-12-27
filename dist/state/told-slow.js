import * as z from "zod";
import { agentNotes } from "./agent-notes.js";
/** The checks a session was told are slow. */
const noteTold = agentNotes("told-slow", z.strictObject({ checks: z.array(z.string()) }), { checks: [] });
/** Notes which checks are slow now, and gives those the session was not told of. One that got fast again leaves the note, so it is told anew. */
export function newlySlow(projectDir, session, slow) {
    let told = [];
    noteTold(projectDir, session, undefined, (known) => {
        told = known.checks;
        return { checks: [...slow] };
    });
    return slow.filter((name) => !told.includes(name));
}
