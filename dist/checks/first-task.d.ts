/**
 * Gives a project that had files before the harness a task for what it lacks, such as its old plans in the work state
 * (decision-154) or a log in its application (decision-173): setup makes the task once, and each new session is pointed
 * to it and its skill until it is done. Finding and judging is for the agent, which has the skill for it.
 */
export declare const firstTask: import("./check.js").Check;
