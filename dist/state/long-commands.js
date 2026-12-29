import * as z from "zod";
import { agentNotes } from "./agent-notes.js";
const Commands = z.strictObject({ commands: z.number().int().nonnegative() });
const noteCommands = agentNotes("long-commands", Commands, { commands: 0 });
/** Counts one more long command an agent ran in the foreground, and gives how many that makes. */
export function countLongCommand(projectDir, session, subAgent) {
    return noteCommands(projectDir, session, subAgent, ({ commands }) => ({
        commands: commands + 1,
    })).commands;
}
