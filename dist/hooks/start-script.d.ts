import type { Adapter } from "../agents/agent.js";
import { type Moment } from "../contracts/moment.js";
import { type ProgramPlace } from "../invocation/place.js";
/**
 * The two ways an agent's hook entry uses its script. Run: start the harness program for the hook.
 * Guard: an entry of its own on the agent's tools that change a file, which refuses while the program cannot be started
 * and does nothing while it can, because the program's own checks then do the refusing.
 */
export declare const RUN = "run";
export declare const GUARD = "guard";
export type ScriptMode = typeof RUN | typeof GUARD;
/** The moment the guard entry is for: before the agent acts. */
export declare const GUARDED: Moment;
/** Where the script that starts the harness for an agent's hooks is kept, relative to the project. It is committed with the project. */
export declare function hookScriptPath(agentId: string): string;
interface HookScript {
    /** The agent's name as people know it. */
    agentLabel: string;
    adapter: Adapter;
    /** The moments the agent's hook entries are written for. */
    moments: readonly Moment[];
    /** Where the harness program is found. */
    place: ProgramPlace;
    /** The project's folder as the shell reads it in the agent's hook. */
    projectDir: string;
}
/**
 * The script an agent's hook entries start. With the program there it hands the hook over to it. Without it, the
 * agent hears so in its own terms: each answer is worked out here, when setup runs, and written into the script.
 */
export declare function hookScript({ agentLabel, adapter, moments, place, projectDir }: HookScript): string;
interface ScriptCommand {
    /** The script as the shell reads it in the agent's hook. */
    script: string;
    mode: ScriptMode;
    moment: Moment;
    agentId: string;
    /** The project folder as the shell reads it in the agent's hook. */
    projectDir: string;
}
/** The command of an agent's hook entry. Its arguments after the mode are the harness program's own, so they still mark the entry as ours. */
export declare function scriptCommand({ script, mode, moment, agentId, projectDir }: ScriptCommand): string;
export {};
