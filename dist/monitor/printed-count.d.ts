import type { Count } from "./shown.js";
/** The last line that shows anything, as a terminal shows it. */
export declare function lastPrinted(text: string): string | undefined;
/** How far a command says it is, read from the end of what it printed. The last line that says so counts. */
export declare function printedCount(text: string): Count | undefined;
