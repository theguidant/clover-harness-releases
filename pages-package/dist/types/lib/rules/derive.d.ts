import type { CheckStatus, Commit, HostAction, LogEvent, ProjectData, SessionView, Signal, Task } from "../harness/types.ts";
/** The status word for each check status, and the signal colour it shows in. */
export declare const CHECK_STATUS: Record<CheckStatus, {
    word: string;
    tone: "run" | "idle" | "stop";
}>;
/**
 * What the screens show, worked out from the records. An agent is one session of an agent: the harness sees it by the
 * check runs its hooks log, and by the claims it writes on tasks.
 */
export type { Signal };
export interface AgentSession {
    id: string;
    /** Its id and the ids of the earlier sessions of the same conversation, such as a chat its host restarted. */
    ids: string[];
    name: string;
    agent: string;
    first: string;
    last: string;
    signal: Signal;
    events: LogEvent[];
    tasks: Task[];
    currentTask: Task | null;
    commits: Commit[];
    /** What the harness knows of it: the program it runs in, and what can be done to it from here. */
    view: SessionView;
}
export declare const ms: (time: string) => number;
/** The session a session id belongs to, also an earlier id of a chat its host restarted. */
export declare function sessionWithId(sessions: readonly AgentSession[], id: string | null | undefined): AgentSession | undefined;
/** A chat's title, such as the name given with /rename. */
export declare const sessionName: ({ title }: Pick<SessionView, "title">) => string;
/**
 * Every chat of an agent, with its check runs, the tasks it claimed and their commits, the last active first. The harness
 * gives each chat's title, its signal, and when its agent last wrote its transcript: the only sign of work the log misses,
 * since tool calls that every check let through aren't logged. A session without a real id was made by a test.
 */
export declare function sessionsOf(data: ProjectData): AgentSession[];
export declare const SIGNAL_WORDS: Record<Signal, string>;
export declare function duration(minutes: number): string;
export declare function ago(time: string | null, now: number): string;
export declare function clock(time: string): string;
/** Who wrote a text and when, as far as that is known, after the name of its kind when it has one. */
export declare function signed({ author, time }: {
    author: string | null;
    time: string | null;
}, kind?: string | null): string;
/** The time of day to the second, for steps a few seconds apart. */
export declare function timeOfDay(time: string): string;
/** Tasks in the order a person reads a list of them: by number, subtasks after their parent. */
export declare function byNumber(a: Task, b: Task): number;
/** Whether the program a chat runs in can take an action. */
export declare const takes: ({ view }: AgentSession, action: HostAction) => boolean;
/** A time in a list: the time of day for today, with the date before that. */
export declare function whenShort(time: number, now: number): string;
