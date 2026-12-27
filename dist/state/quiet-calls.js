import * as z from "zod";
import { agentNotes } from "./agent-notes.js";
/** What is known of one agent's reports to the task monitor. */
const Note = z.strictObject({
    /** The tool calls since it last reported, was last reminded of its steps, or got a message from the person. */
    calls: z.number().int().nonnegative(),
    /** How often it was told, since the last message from the person, that its work has no steps. */
    told: z.number().int().nonnegative(),
    /** The time of the newest report on the session's work when it last made a call. A newer one is a report since. */
    seen: z.string().optional(),
    /** When its first call was noted. A sub-agent's work is the work started since. */
    began: z.string().optional(),
    /** When the person last sent a message. */
    prompted: z.string().optional(),
});
/** Changes what is known of an agent's reports, and gives it as it is then. */
export const noteQuiet = agentNotes("quiet-calls", Note, { calls: 0, told: 0 });
