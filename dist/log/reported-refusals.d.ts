import { ReportedRefusal } from "../printed.js";
/** Every refusal an agent of the project reported as wrong, oldest first. */
export declare function reportedRefusals(projectDir: string): ReportedRefusal[];
/**
 * Notes that an agent holds the last refusal of a check for wrong. Only a refusal the log knows can be reported, once,
 * from the session it was made in, or one git's hooks made, which name no session. The refusal stands.
 */
export declare function reportRefusal(projectDir: string, check: string, reason: string, session: string | null): ReportedRefusal;
/** The report the user answers. Stops when there is none, or when it was answered. */
export declare function openReport(projectDir: string, id: string): ReportedRefusal;
/** Keeps the user's answer to a report. */
export declare function settleReport(projectDir: string, id: string, as: "wrong" | "right"): void;
