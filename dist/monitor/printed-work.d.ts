import type { Monitored, WorkDetails } from "./shown.js";
/** The work on the monitor for a person or an agent to read: what is open or ended in the last day, or all of it. */
export declare function printedWork(works: readonly Monitored[], all: boolean, now: number): string[];
/** All there is to see of one piece of work, a heading for each part there is. */
export declare function printedDetails({ asked, model, output, steps, lines }: WorkDetails): string[];
