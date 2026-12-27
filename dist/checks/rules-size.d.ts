/**
 * Keeps the rules loaded into every session short (decision-137): the rules the harness's items give the agent at the
 * start of a session or with each message, and the project's rules file. At the start of a session it counts their lines,
 * and when they are over the limit it tells the agent which files hold how many and to move detail into a skill.
 */
export declare const rulesSize: import("./check.js").Check;
