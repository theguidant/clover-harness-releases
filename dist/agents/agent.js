/** The agent whose mark is on a process's environment, with its session when it names one. Any agent the harness knows. */
export function agentIn(agents, env) {
    for (const agent of agents) {
        const started = agent.startedIn(env);
        if (started !== undefined) {
            return { agent: agent.id, ...started };
        }
    }
    return undefined;
}
