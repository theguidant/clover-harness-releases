import type { Answer } from "../contracts/answer.js";
import type { NeutralEvent } from "../contracts/event.js";
import type { Moment } from "../contracts/moment.js";
import type { PlannedFile } from "../files/project-files.js";
import type { TranscriptStep } from "../contracts/transcript-step.js";
import type { WorkLine } from "../contracts/work-line.js";
import type { AgentWriteRequest } from "../write-request.js";
interface WriterReport {
    files: PlannedFile[];
    /** Each thing that is on but that this agent has no way to do. */
    cannotExpress: string[];
}
/**
 * Turns the items that are on into the agent's own files. Writes nothing itself.
 * Handed no items, it plans its files with nothing of the harness's in them, so setup can take out what it once put in.
 */
export interface Writer {
    write(request: AgentWriteRequest): WriterReport;
}
/** What the hook program prints and returns to the agent. */
export interface HookOutput {
    stdout: string;
    stderr: string;
    exitCode: number;
}
/** Reads what an agent started in the background, from the transcript of its session. */
export interface Background {
    /** What the transcript tells from a place on, and the place from where the next reading goes on. A piece of work has the id of the call that started it. */
    since(transcript: string, from: number): {
        lines: WorkLine[];
        upTo: number;
    };
    /** The file in which a sub-agent's own transcript is kept. */
    subAgentFile(transcript: string, subAgent: string): string;
    /** Whether a sub-agent's own transcript holds these words. */
    subAgentSaid(transcript: string, subAgent: string, words: string): boolean;
    /** What the call that started a piece of work asked for: a command's text or a sub-agent's brief, and the model it named. Nothing when the call is not there. */
    callOf(transcript: string, id: string): {
        asked: string | null;
        model: string | null;
    } | undefined;
}
/** Reads the transcript an agent keeps of each session itself. */
export interface Transcripts {
    /** The transcript file a hook message names. Nothing when it names none. */
    pathIn(raw: unknown): string | undefined;
    /** The session's steps, oldest first. */
    read(path: string): TranscriptStep[];
    /** The latest steps of a session, or of one of its sub-agents, oldest first. Only the end of the file is read. */
    latest(path: string, subAgent?: string): TranscriptStep[];
    /** The call a session, or one of its sub-agents, waits on right now: what it does, and since when. Nothing when none is open. */
    doing(path: string, subAgent?: string): {
        what: string;
        since: string;
    } | undefined;
    /** The session's title: the name the person gave it, else the one the agent gave it. Nothing when it has neither yet. */
    title(path: string): string | undefined;
    /** The model that wrote the session's last reply, by its full name. Nothing when it has none yet. */
    model(path: string): string | undefined;
    background: Background;
}
/** What a copy of a session is opened with. */
interface CopyWanted {
    /** The home folder of whoever runs the command. */
    homeDir: string;
    /** The name of the copy, so it can be told from the session it came from. */
    name: string;
    /** A first message, on which the agent of the copy starts at once. */
    message?: string | undefined;
}
/** For an agent that can copy a session into a new one, which then goes on by itself: how, and what the copy tells of it. */
export interface Copies {
    /**
     * The command that opens a copy of a session in a new terminal, typed in the folder the copy is to work in. The session
     * it is copied from keeps its own name.
     */
    command(session: {
        session: string;
        transcript?: string | undefined;
    }, wanted: CopyWanted): string;
    /** The session a transcript was copied from. Nothing for one that is no copy. Reads only the start of the file. */
    source(transcript: string): string | undefined;
    /** When the last step a copy got from its source was taken. Nothing for one that is no copy. Reads the whole file. */
    until(transcript: string): string | undefined;
}
/** Translates between the agent's hook messages and the neutral event and answer. */
export interface Adapter {
    /** True when the agent is already retrying after a block. Must cope with any message. */
    secondTry(raw: unknown): boolean;
    toEvent(moment: Moment, raw: unknown, projectDir: string): NeutralEvent;
    /** Throws when the agent has no way to give this answer at this moment. */
    fromAnswer(moment: Moment, answer: Answer): HookOutput;
    /**
     * The agent's own way to hear that a hook failed, for when no answer can be given.
     * Needs no moment and no message from the agent, and must not throw.
     */
    failure(message: string, blocking: boolean): HookOutput;
}
/** The folders an agent keeps settings in: the project's, and the home folder of whoever runs the harness. */
export interface SettingsPlaces {
    projectDir: string;
    homeDir: string;
}
/** What every agent provides. A new agent is its folder and one line in the registry. */
export interface Agent {
    id: string;
    /** The agent's name as people know it. Shown when setup asks which agents work in the project. */
    label: string;
    /** The command that starts it in a terminal, which is also the name a host knows it by. */
    program: string;
    writer: Writer;
    adapter: Adapter;
    /** The model names this agent accepts when it starts a sub-agent. Offered when a project picks the models its sub-agents may use. */
    models: readonly string[];
    /**
     * Why the harness cannot count on the agent's hooks in this project, in one sentence: where they are
     * switched off, or which settings file cannot be read. Nothing when they are on. Reads only.
     */
    hooksOff(places: SettingsPlaces): string | undefined;
    /**
     * Whether this agent started a process, such as a commit, read from the marks it sets in the environment of the
     * commands it runs: its session, when it names one. Nothing when the process was not started by this agent.
     */
    startedIn(env: NodeJS.ProcessEnv): {
        session?: string;
    } | undefined;
    /**
     * For an agent that reads the project's rules file only when a file of its own points to it: that file, by its place in
     * the project, and the line that points to the rules file. Not there for an agent that reads the rules file by itself.
     */
    readsRulesBy?: (rulesFile: string) => {
        file: string;
        line: string;
    };
    /** For an agent that keeps a transcript of each session: how to find and read it. Not there for one that keeps none. */
    transcripts?: Transcripts;
    /** The command that continues a session in a new terminal, typed in the project's folder. Not there for an agent that can't. */
    resumeCommand?: (session: string) => string;
    /** How a session of it is copied into a new one. Not there for an agent that can't. */
    copies?: Copies;
}
/** The agent whose mark is on a process's environment, with its session when it names one. Any agent the harness knows. */
export declare function agentIn(agents: readonly Agent[], env: NodeJS.ProcessEnv): {
    agent: string;
    session?: string;
} | undefined;
export {};
