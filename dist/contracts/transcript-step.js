import { z } from "zod";
/** One step of a session as the agent's own transcript holds it: a message from the person, a reply from the agent, or a tool the agent called. */
export const TranscriptStep = z.union([
    z.object({ time: z.string(), kind: z.enum(["message", "reply"]), text: z.string() }),
    z.object({
        time: z.string(),
        kind: z.literal("tool"),
        tool: z.string(),
        /** What the tool was called on, such as the command or the file, when its input names one. */
        subject: z.string().optional(),
        /** There when a hook refused the call: when, and in what words. */
        refused: z.object({ time: z.string(), said: z.string() }).optional(),
    }),
]);
