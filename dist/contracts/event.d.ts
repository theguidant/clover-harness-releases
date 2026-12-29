import * as z from "zod";
/** The kinds of action an agent can be about to take. */
export declare const ActionKind: z.ZodEnum<{
    "start-sub-agent": "start-sub-agent";
    "use-tool": "use-tool";
    "message-sub-agent": "message-sub-agent";
    "run-command": "run-command";
    "ask-user": "ask-user";
    "load-skill": "load-skill";
    "change-file": "change-file";
}>;
/** What every check receives, whatever agent sent it or whether git did. One shape per moment. */
export declare const NeutralEvent: z.ZodDiscriminatedUnion<[z.ZodObject<{
    agent: z.ZodString;
    session: z.ZodString;
    projectDir: z.ZodString;
    moment: z.ZodLiteral<"session-start">;
}, z.core.$strict>, z.ZodObject<{
    prompt: z.ZodString;
    sentByPerson: z.ZodBoolean;
    agent: z.ZodString;
    session: z.ZodString;
    projectDir: z.ZodString;
    moment: z.ZodLiteral<"each-prompt">;
}, z.core.$strict>, z.ZodObject<{
    bySubAgent: z.ZodOptional<z.ZodString>;
    action: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"start-sub-agent">;
        model: z.ZodOptional<z.ZodString>;
        wholeConversation: z.ZodBoolean;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"use-tool">;
        tool: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"message-sub-agent">;
        subAgent: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"run-command">;
        command: z.ZodString;
        background: z.ZodBoolean;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"ask-user">;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"load-skill">;
        skill: z.ZodString;
    }, z.core.$strict>, z.ZodObject<{
        kind: z.ZodLiteral<"change-file">;
        files: z.ZodArray<z.ZodString>;
    }, z.core.$strict>], "kind">;
    agent: z.ZodString;
    session: z.ZodString;
    projectDir: z.ZodString;
    moment: z.ZodLiteral<"before-action">;
}, z.core.$strict>, z.ZodObject<{
    files: z.ZodArray<z.ZodString>;
    agent: z.ZodString;
    session: z.ZodString;
    projectDir: z.ZodString;
    moment: z.ZodLiteral<"after-edit">;
}, z.core.$strict>, z.ZodObject<{
    reply: z.ZodString;
    secondTry: z.ZodBoolean;
    files: z.ZodArray<z.ZodString>;
    agent: z.ZodString;
    session: z.ZodString;
    projectDir: z.ZodString;
    moment: z.ZodLiteral<"on-finish">;
}, z.core.$strict>, z.ZodObject<{
    moment: z.ZodLiteral<"at-commit">;
    projectDir: z.ZodString;
    files: z.ZodArray<z.ZodString>;
    index: z.ZodOptional<z.ZodString>;
    madeBy: z.ZodOptional<z.ZodObject<{
        agent: z.ZodString;
        session: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    moment: z.ZodLiteral<"commit-message">;
    projectDir: z.ZodString;
    message: z.ZodString;
}, z.core.$strict>, z.ZodObject<{
    moment: z.ZodLiteral<"before-done">;
    projectDir: z.ZodString;
    files: z.ZodArray<z.ZodString>;
    work: z.ZodOptional<z.ZodObject<{
        task: z.ZodString;
        comments: z.ZodArray<z.ZodString>;
        lines: z.ZodRecord<z.ZodString, z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    }, z.core.$strict>>;
    madeBy: z.ZodOptional<z.ZodObject<{
        agent: z.ZodString;
        session: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>, z.ZodObject<{
    moment: z.ZodLiteral<"at-push">;
    projectDir: z.ZodString;
    to: z.ZodOptional<z.ZodString>;
    madeBy: z.ZodOptional<z.ZodObject<{
        agent: z.ZodString;
        session: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>], "moment">;
export type NeutralEvent = z.infer<typeof NeutralEvent>;
/** Whether the event of a moment names files for a check to read. */
export declare function handsFiles(moment: string): boolean;
/** Whether the event of a moment comes from an agent in a session, and names both. A moment git starts names neither. */
export declare function sentByAgent(moment: string): boolean;
