import { claudeCode } from "./claude-code/index.js";
/** Every agent the harness can write for. A new agent is one line here. */
export const agents = [claudeCode];
export function agentFor(id) {
    const agent = agents.find((known) => known.id === id);
    if (agent === undefined) {
        throw new Error(`The harness has no agent "${id}". It has: ${agents.map((known) => known.id).join(", ")}.`);
    }
    return agent;
}
