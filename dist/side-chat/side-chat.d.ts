import type { Wiring } from "../wiring.js";
type Parts = Pick<Wiring, "agentFor" | "hosts" | "versionControl">;
/** What the agent of a side chat is told, once. */
export declare function roleText(workState: string): string;
/** What the agent of a side chat is told when it is about to change what belongs to the main agent. */
export declare const NO_CHANGES = "This is a side chat, and the agent of the main chat works on these files. Plan the change as a task and hand it over: sh .harness/harness.sh side hand \"<task>\". When the user wants it built from here, sh .harness/harness.sh side build <task> opens a second agent in a folder of its own, and sh .harness/harness.sh side end makes this an ordinary chat. Run either only on the user's word.";
/**
 * What happened in the main chat since a side chat knew of it: the messages, the replies and the commits. Notes up to
 * where it was told, so what does not fit now comes the next time.
 */
export declare function syncSide(projectDir: string, session: string, parts: Parts): string;
/** Hands what a side chat made to its main chat, whose agent is told at its next step. */
export declare function handOver(projectDir: string, session: string, what: readonly string[], parts: Parts, now: Date): string;
/** What the main agent is told of a handover, once. Nothing when there is none it was not told of. */
export declare function takeHandovers(projectDir: string, session: string, parts: Parts): string | undefined;
/** Where a chat stands: a side chat's main chat, or what side chats handed to it. */
export declare function sideText(projectDir: string, session: string, parts: Parts): string;
/** Makes a side chat an ordinary chat, on the user's word: it may then change files. */
export declare function endSide(projectDir: string, session: string, parts: Parts): string;
export {};
