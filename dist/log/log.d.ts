import { LogLine } from "../contracts/log-line.js";
/** The folder under the harness's folder that holds the log. */
export declare const LOG_DIR = "log";
export declare const LOG_PATH = ".harness/log/checks.jsonl";
/** Adds one line to the project's check log. */
export declare function appendLog(projectDir: string, line: LogLine): void;
/** A line of the log that tells of a check that ran. */
export type CheckLine = Extract<LogLine, {
    type: "check";
}>;
/** Every line of the project's check log, oldest first. None when it has no log. */
export declare function logLines(projectDir: string): LogLine[];
/** The lines of the project's check log that tell of a check that ran, oldest first. None when it has no log. */
export declare function checkLines(projectDir: string): CheckLine[];
/** Whether the log holds a line from an agent's hook in the given session: a sign that its hooks ran. */
export declare function sessionLogged(projectDir: string, session: string): boolean;
