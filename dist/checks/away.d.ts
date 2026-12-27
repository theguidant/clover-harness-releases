/**
 * Keeps an agent at work while its user is away (decision-162): it is sent on when it tries to finish with work left,
 * and refused a question box and a push the user did not allow. Does nothing in a session whose user is there.
 */
export declare const away: import("./check.js").Check;
