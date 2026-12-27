import type { RunResult } from "../harness/types.ts";
export declare const momentWord: (moment: string) => string;
/** Each result of a check run, as the harness gives it: its word, and the colour it is drawn in, a CSS colour and the class of a dot. */
export declare const RUN_RESULTS: Record<RunResult, {
    word: string;
    color: string;
    dot: string;
}>;
export declare const letGoWord: (letGo: string) => string;
