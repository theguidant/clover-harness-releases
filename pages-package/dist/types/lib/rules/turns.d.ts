import { type AgentSession } from "./derive.ts";
import type { Commit, LogEvent, TranscriptStep } from "../harness/types.ts";
/** One turn of a session: from a message of the person to the next one, with what the agent did in it. */
export interface Turn {
    index: number;
    start: number;
    end: number;
    /** The number of the person's message that starts the turn, from 1. Nothing for a first turn that starts with the session itself. */
    message: number | null;
    /** The words of that message, from the agent's transcript. Nothing when the transcript can't be read. */
    text: string | null;
    /** The agent's replies and tool calls in the turn, from its transcript. */
    steps: TranscriptStep[];
    events: LogEvent[];
    commits: Commit[];
    blocks: number;
    /** Check runs that found something and didn't stop the step. Notes a check adds to every message don't count. */
    findings: number;
    overrides: number;
}
/** The turn something at a time belongs to: the last one started by then, or the first. */
export declare function turnAt<T extends {
    start: number;
}>(turns: readonly T[], at: number): T | undefined;
/**
 * A session split into turns, the way Langfuse and LangSmith show an agent's run as steps: each message of the person
 * starts a turn, and every reply, tool call, check run and commit after it belongs to that turn. With the agent's
 * transcript, each turn carries the message's words; without it, turns start at the check runs of each message.
 * The message's check runs come a fraction of a second after the message, so they fall in its own turn.
 */
export declare function turnsOf(session: AgentSession, transcript: readonly TranscriptStep[] | null): Turn[];
/** The person's message whose turn a time falls in: the last one sent at or before it. Nothing before the first message. */
export declare function messageAt(transcript: readonly TranscriptStep[], at: number): {
    time: string;
    text: string;
} | undefined;
/** The tool call a check run blocked: the one refused with the run's words, closest in time. Nothing when the transcript lacks it. */
export declare function blockedCall(transcript: readonly TranscriptStep[], run: LogEvent): {
    tool: string;
    subject?: string;
} | undefined;
/** One thing the agent did in a turn, or a check or a commit that came of it. */
export type Activity = {
    at: number;
} & ({
    kind: "step";
    step: TranscriptStep;
} | {
    kind: "run";
    event: LogEvent;
} | {
    kind: "commit";
    commit: Commit;
});
/** Everything in a turn after its message, in time order. */
export declare const activityOf: ({ steps, events, commits }: Turn) => Activity[];
