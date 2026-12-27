import * as z from "zod";
import { agentNotes } from "./agent-notes.js";
const Changes = z.strictObject({ changes: z.number().int().nonnegative() });
const noteChanges = agentNotes("code-changes", Changes, { changes: 0 });
/** Counts one more change of a code file by an agent, and gives how many that makes. */
export function countCodeChange(projectDir, session, subAgent) {
    return noteChanges(projectDir, session, subAgent, ({ changes }) => ({ changes: changes + 1 })).changes;
}
