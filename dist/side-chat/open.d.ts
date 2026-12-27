import { type RunProgram } from "../tools/run.js";
import type { Wiring } from "../wiring.js";
/** What opening a chat needs: the registered parts, how a program is run, and the environment the harness runs in. */
export interface Opening {
    wiring: Pick<Wiring, "agentFor" | "hosts" | "terminalWindow" | "versionControl" | "workState">;
    run: RunProgram;
    env: Readonly<Record<string, string>>;
}
/** The chat that was written in last, for a person who names none. A side chat is no main chat. */
export declare function latestChat(projectDir: string, wiring: Opening["wiring"]): string;
/** Opens a side chat of a chat: a copy that knows it is one from its first message on. It costs nothing until the user writes in it. */
export declare function openSideChat(projectDir: string, session: string, opening: Opening): string;
/**
 * Opens a second agent that builds a task: in a work folder and on a branch of its own, so two agents never change
 * the same files. The task has to be committed, or the new folder would not hold it.
 */
export declare function openBuilder(projectDir: string, session: string, task: string, opening: Opening): string;
