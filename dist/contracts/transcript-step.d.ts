import { z } from "zod";
/** One step of a session as the agent's own transcript holds it: a message from the person, a reply from the agent, or a tool the agent called. */
export declare const TranscriptStep: z.ZodUnion<readonly [z.ZodObject<{
    time: z.ZodString;
    kind: z.ZodEnum<{
        message: "message";
        reply: "reply";
    }>;
    text: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    time: z.ZodString;
    kind: z.ZodLiteral<"tool">;
    tool: z.ZodString;
    subject: z.ZodOptional<z.ZodString>;
    refused: z.ZodOptional<z.ZodObject<{
        time: z.ZodString;
        said: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>]>;
export type TranscriptStep = z.infer<typeof TranscriptStep>;
