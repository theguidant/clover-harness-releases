/**
 * Keeps sub-agents cheap. A start must name a model the project allows, and is refused when it hands over the whole
 * conversation unless the project allows that. A sub-agent may take only so many steps, and may start no other.
 * Each thing a sub-agent tries counts as a step, refused or not. Only a message from the main agent starts its count again,
 * so it goes on only when told to.
 */
export declare const subAgentGate: import("./check.js").Check;
