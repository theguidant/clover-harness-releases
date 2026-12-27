/**
 * Looks whether the project's harness files are as setup would write them. Reads only: setup does the fixing.
 * Right: the agent gets the settings the project is set up with. Wrong: the agent gets each problem and
 * the command that puts it right, and the user gets one line.
 * At a moment that can stop the work, such as a commit, a wrong setup stops it and a right one passes without a word.
 * Before an action it stops a change to a file only, and looks at nothing for any other action.
 */
export declare const setupState: import("./check.js").Check;
