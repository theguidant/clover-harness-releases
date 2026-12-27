import type { Standing } from "./setup-mode.js";
/** Where the setup mode stands, in full, for whoever asked. */
export declare function standingText(standing: Standing): string;
/** The same in a few lines, for the start of a session. Nothing when the mode is off. */
export declare function standingLines(standing: Standing): string[];
