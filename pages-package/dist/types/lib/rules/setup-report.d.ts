import type { SetupReport } from "../harness/types.ts";
/** What a run of setup did, a line for each thing. */
export declare function setupLines({ changes, alsoDone, cannotExpress, notes }: SetupReport): string;
