/**
 * Keeps the list of what the user corrected, a current document in the work state that setup starts, and gives the agent
 * the rules for it and for proposing a rule when a mistake comes back (decision-134). At the start of a chat it names the
 * user's rules for every project that this project lacks (decision-189).
 */
export declare const corrections: import("./check.js").Check;
