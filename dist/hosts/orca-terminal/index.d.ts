import { type Host } from "../host.js";
/**
 * An agent in an Orca terminal: Orca gives it a terminal handle and a pane, and types into the terminal for it. Seen
 * 2026-12-21 with Orca 1.4.314: Escape interrupts Claude Code's step, a message with --enter starts a turn, and once the
 * agent exits Orca lists it no more, so the harness asks before it types and never types into the bare shell.
 */
export declare const orcaTerminal: Host;
