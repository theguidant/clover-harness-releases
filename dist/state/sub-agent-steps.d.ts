/** Counts one more step of a sub-agent. A session's first count is also when the counts of long-idle sessions go. */
export declare function countStep(projectDir: string, session: string, subAgent: string): void;
/** How many steps a sub-agent has taken since it started or was last renewed. */
export declare function stepsTaken(projectDir: string, session: string, subAgent: string): number;
/**
 * Starts a sub-agent's count again at zero. The name comes from whoever sends the message, so it can be anything:
 * under a name that holds no count there is none to start again.
 */
export declare function renew(projectDir: string, session: string, name: string): void;
