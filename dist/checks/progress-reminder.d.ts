/**
 * Keeps the task monitor true: an agent whose work takes many tool calls with no steps on the monitor is told so, a few
 * times at most, and an agent with open work is told when it has not reported for long (decision-157). It goes by what the
 * monitor holds, so a report through any tool or script counts. With the person's next message it is told what its last
 * turn left open, and what the person marked themselves (decision-159). It never stops anything, and it gives the rule
 * that has agents name their steps.
 */
export declare const progressReminder: import("./check.js").Check;
