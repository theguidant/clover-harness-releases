import type { Host } from "./host.js";
/**
 * Every session host the harness knows, innermost first: a multiplexer can run inside a terminal app, and the session
 * sits in the multiplexer. A new host is its folder and one line here.
 */
export declare const hosts: readonly Host[];
