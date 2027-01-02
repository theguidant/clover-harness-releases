import pino from "pino";
/** The harness's own application log, as the skill `logging` has every application write one. */
export type HarnessLog = pino.Logger;
/**
 * The harness's log, in the logs folder of its shared folder: a file per day, one JSON object per line. Each line is
 * written before the call returns, so a line written just before the process ends is kept. A server that runs past
 * midnight goes on in the next day's file. Nothing clears it by itself.
 */
export declare function harnessLog(sharedDir: string, version: string, env: Readonly<Record<string, string>>): HarnessLog;
