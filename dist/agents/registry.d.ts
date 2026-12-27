import type { Agent } from "./agent.js";
/** Every agent the harness can write for. A new agent is one line here. */
export declare const agents: readonly Agent[];
export declare function agentFor(id: string): Agent;
