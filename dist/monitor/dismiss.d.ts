import type { Wiring } from "../wiring.js";
/**
 * Takes work off the monitor, or brings it back. Its lines stay where they are, and work that goes on after it was
 * dismissed shows again by itself. Work an agent named counts as cancelled while it is dismissed, when it was open. A chat,
 * a sub-agent and a command are over when they end, whatever anyone says, so those can't be dismissed before.
 */
export declare function dismiss(projectDir: string, ids: readonly string[], undo: boolean, wiring: Pick<Wiring, "agentFor" | "hosts">, now: number): string;
