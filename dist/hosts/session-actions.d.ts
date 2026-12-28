import { z } from "zod";
import type { TranscriptStep } from "../contracts/transcript-step.js";
import { type RunProgram } from "../tools/run.js";
import type { Wiring } from "../wiring.js";
import { HostAction } from "./host.js";
/** The registered parts a session needs: its agent, for the transcript and the resume command, and its host. */
export type SessionParts = Pick<Wiring, "agentFor" | "hosts">;
/** A session as a screen shows it: whether its transcript can be read, and what its host can do to it. */
export declare const SessionView: z.ZodObject<{
    session: z.ZodString;
    noted: z.ZodBoolean;
    agent: z.ZodString;
    firstSeen: z.ZodString;
    transcript: z.ZodBoolean;
    lastActive: z.ZodNullable<z.ZodString>;
    title: z.ZodNullable<z.ZodString>;
    resume: z.ZodNullable<z.ZodString>;
    host: z.ZodNullable<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        actions: z.ZodArray<z.ZodEnum<{
            send: "send";
            interrupt: "interrupt";
            stop: "stop";
            show: "show";
        }>>;
        where: z.ZodNullable<z.ZodString>;
        opens: z.ZodEnum<{
            session: "session";
            workspace: "workspace";
        }>;
    }, z.core.$strip>>;
    signal: z.ZodEnum<{
        ended: "ended";
        blocked: "blocked";
        working: "working";
        waiting: "waiting";
        idle: "idle";
    }>;
    lastCheck: z.ZodNullable<z.ZodString>;
    earlier: z.ZodArray<z.ZodString>;
    copies: z.ZodBoolean;
    sideOf: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type SessionView = z.infer<typeof SessionView>;
/** What asking a host needs: running its program, with the environment the harness runs in. */
export interface HostAsking {
    run: RunProgram;
    env: Readonly<Record<string, string>>;
    now: Date;
}
/** What acting on a session through its host needs. */
export interface HostActing extends Pick<HostAsking, "run" | "env"> {
    /** The system the harness runs on: only a Mac brings a host's app to the front. */
    platform: NodeJS.Platform;
}
/**
 * Every session the project knows, as a screen shows it: each one its hooks noted, with where its host says it is open,
 * and each one the check log names whose note was forgotten, from its log lines alone.
 */
export declare function sessionViews(projectDir: string, parts: SessionParts, asking: HostAsking): SessionView[];
/** The session's steps from its agent's own transcript, or a plain refusal saying why there are none. */
export declare function transcriptOf(projectDir: string, session: string, parts: Pick<SessionParts, "agentFor">): TranscriptStep[];
/** Takes an action on a session through its host: one line saying it was done, or a plain refusal with what the host said. */
export declare function actOn(projectDir: string, session: string, action: HostAction, text: string | undefined, parts: Pick<SessionParts, "hosts">, asking: HostActing): string;
