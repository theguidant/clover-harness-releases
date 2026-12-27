/**
 * Refuses a shell command on the project's list of critical actions before it runs: the command itself, a shell it hands
 * text to, and each shell script it names. Text that runs nothing, such as a note it writes to a file, is let through, and so is a
 * command its set allows on this machine, when it names this machine. The agent writes any other for the user instead (decisions 36, 100, 105 and 165).
 */
export declare const criticalActions: import("./check.js").Check;
