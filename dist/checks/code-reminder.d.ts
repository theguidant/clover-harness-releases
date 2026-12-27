/**
 * Reminds an agent of the rule on code with its first change to a code file in a session, and again after many more
 * (decision-163). It is tied to such changes, so other work never hears it, and it stops nothing.
 */
export declare const codeReminder: import("./check.js").Check;
