/**
 * Looks whether the harness can count on the hooks of each agent the project works with.
 * An agent whose hooks are off works unchecked, and none of its own hooks can say so:
 * this check is for a moment something else starts, such as a commit.
 */
export declare const agentHooks: import("./check.js").Check;
