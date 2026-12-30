/**
 * What the harness's operations give back, for the programs that read them, such as the dashboard. Each shape is a zod
 * schema, so the same definition gives the type and the description of the harness's API (TASK-65.7). It imports only
 * zod, so a reader takes these types alone and reaches the harness only through its API.
 */
import { z } from "zod";
/** A task's acceptance criterion. */
const Criterion = z.object({ text: z.string(), checked: z.boolean() });
/** Something written on a task. Its time or who wrote it is unknown when the tool kept none. */
export const TaskComment = z.object({ time: z.string().nullable(), author: z.string().nullable(), text: z.string() });
/** A question asked on a task, with its answers, oldest first. It waits for the user while it has none. */
export const TaskQuestion = TaskComment.extend({
    /** Its number on the task, from 1. */
    number: z.number(),
    answers: z.array(TaskComment),
});
/** A claim on a task: the session that took it, and the machine the session ran on (decision-128). */
const TaskClaim = z.object({ session: z.string(), machine: z.string(), time: z.string().nullable() });
/** A task as the project's work state keeps it. */
export const WorkTask = z.object({
    /** Its number, as the tool writes it, such as "TASK-12". */
    id: z.string(),
    title: z.string(),
    status: z.string(),
    labels: z.array(z.string()),
    /** The task it is a subtask of. */
    parent: z.string().nullable(),
    /** The title of its milestone, when it has one. */
    milestone: z.string().nullable(),
    created: z.string().nullable(),
    updated: z.string().nullable(),
    description: z.string(),
    plan: z.string(),
    finalSummary: z.string(),
    criteria: z.array(Criterion),
    comments: z.array(TaskComment),
    questions: z.array(TaskQuestion),
    claims: z.array(TaskClaim),
    /** The tasks that have to be done before it. */
    dependencies: z.array(z.string()),
    /** Those of them that are not done yet. None once the task itself is done. */
    waitsFor: z.array(z.string()),
    references: z.array(z.string()),
});
/** A decision, with the text of why it came up and of what was decided. */
export const WorkDecision = z.object({
    id: z.string(),
    title: z.string(),
    status: z.string(),
    date: z.string().nullable(),
    context: z.string(),
    decision: z.string(),
});
/** A document's number and title. */
export const DocumentHead = z.object({ id: z.string(), title: z.string() });
/** A document, current or a record, with its text below the head. */
export const WorkDocument = DocumentHead.extend({ body: z.string() });
/** A question that waits for the user: a decision not answered yet, with why it came up and what the agent recommends. */
export const OpenQuestion = z.object({
    id: z.string(),
    question: z.string(),
    context: z.string(),
    recommendation: z.string(),
    /** Whether the user put it off. */
    deferred: z.boolean(),
    /** When it was asked: the decision's date. Nothing when it has none. */
    date: z.string().nullable(),
});
/** A question on a task that nobody answered yet. */
export const OpenTaskQuestion = z.object({
    /** What answers it: the task and the question's number on it, such as "TASK-12#2". */
    id: z.string(),
    task: z.string(),
    /** Its number on the task, from 1. */
    number: z.number(),
    /** The title of its task. */
    title: z.string(),
    question: z.string(),
    /** When it was asked. Nothing when the comment has no time. */
    asked: z.string().nullable(),
});
/** A task's number and title. */
export const TaskHead = z.object({ id: z.string(), title: z.string() });
/** One line of Corrections: the day and what went wrong. */
export const CorrectionLine = z.object({ date: z.string(), text: z.string() });
/** The project's work state. */
export const Work = z.object({
    tasks: z.array(WorkTask),
    decisions: z.array(WorkDecision),
    /** The current documents. Records are read one at a time, by their id. */
    documents: z.array(DocumentHead),
    questions: z.array(OpenQuestion),
    /** The open questions on tasks. */
    taskQuestions: z.array(OpenTaskQuestion),
    /** The numbers of the open tasks only the user can do. A harness from before 0.10.0 prints none. */
    userTasks: z.array(z.string()).optional(),
    corrections: z.array(CorrectionLine),
});
/** A commit. */
export const PrintedCommit = z.object({
    hash: z.string(),
    /** When it was made, in ISO form. */
    time: z.string(),
    subject: z.string(),
    /** The task its message starts with. Nothing for a commit for no task. */
    task: z.string().nullable(),
    /** How many files it changed. */
    files: z.number(),
});
/**
 * What came of one check run. A run that fired either stopped the step or added a note for the agent. A block that no
 * longer counts came while the agent was trying again, and one the agent got past was overridden. Lines logged before
 * the harness kept the answer give a finding. A hook that failed before its checks ran is "failed".
 */
export const RunResult = z.enum(["blocked", "blocked-again", "overridden", "finding", "note", "passed", "failed"]);
/** One line of the check log. A line for a hook that failed has an error and no check. */
export const Run = z.object({
    time: z.string(),
    session: z.string().nullable(),
    agent: z.string().nullable(),
    moment: z.string(),
    check: z.string().nullable(),
    fired: z.boolean(),
    blocked: z.boolean(),
    durationMs: z.number(),
    answer: z.enum(["block", "add-text"]).nullable(),
    said: z.string().nullable(),
    letGo: z.string().nullable(),
    error: z.string().nullable(),
    result: RunResult,
});
/**
 * A refusal an agent reported as wrong, with its reason. It counts as a false alarm once the user confirms it (decision-160).
 * GitHub asks for the same second look before an alert is dismissed (delegated alert dismissal).
 */
export const ReportedRefusal = z.object({
    id: z.string(),
    check: z.string(),
    /** Why the agent holds the refusal for wrong. */
    reason: z.string(),
    time: z.string(),
    session: z.string().nullable(),
    /** When the check refused, and its words then. */
    refusedAt: z.string(),
    said: z.string().nullable(),
    /** What the user said of it: the check was wrong, or it was right. Nothing until they did. */
    settled: z.enum(["wrong", "right"]).nullable(),
});
/** Where a check stands: fine, no findings yet, fails its own example, over its time limit, or too many false alarms. */
export const CheckStatus = z.enum(["fine", "silent", "broken", "slow", "noisy"]);
/** A check of the project, with where it stands and what the catalog says of it. */
export const CheckInfo = z.object({
    name: z.string(),
    layer: z.string(),
    moments: z.array(z.string()),
    /** The catalog's kind, "project check" for one of the project's own, nothing for neither. */
    kind: z.string().nullable(),
    /** One line on what it does: the catalog's summary, or a project check's own reason. */
    summary: z.string().nullable(),
    /** Why the catalog has it. Nothing for a project's own check. */
    reason: z.string().nullable(),
    example: z.string().nullable(),
    runs: z.number().nullable(),
    findings: z.number(),
    /** The times a rule added its text for the agent. A rule finds nothing, so these are not findings. */
    notes: z.number(),
    falseAlarms: z.number(),
    /** The Corrections lines that call the check wrong. */
    falseAlarmLines: z.array(CorrectionLine),
    /** The refusals an agent reported as wrong that the user did not answer yet. They count for nothing until then. */
    reported: z.array(ReportedRefusal),
    meanMs: z.number().nullable(),
    provedOn: z.string().nullable(),
    failsExample: z.string().nullable(),
    status: CheckStatus,
});
/** Each check, and the time each moment's checks may take together. */
/** One value of a check that differs between what setup took in and the checks file now, as one line of JSON. */
export const ChangedField = z.object({ field: z.string(), was: z.string().nullable(), now: z.string().nullable() });
/** A change to the project's checks file that waits for the user to accept or decline it (TASK-131). */
export const ChecksChange = z.object({
    id: z.string().describe("The change's name: the file as it is now, so accepting takes in only what was shown"),
    checks: z.array(z.object({ name: z.string(), change: z.enum(["added", "removed", "changed"]), fields: z.array(ChangedField) })),
    why: z.string().nullable().describe("Why the agent changed it, when it said"),
    session: z.string().nullable().describe("The chat of the agent that said why"),
    since: z.string().describe("When the file was last changed"),
});
export const ChecksRead = z.object({ checks: z.array(CheckInfo), budgets: z.record(z.string(), z.number()) });
/** Whether a session's agent is working, waiting for the person, stopped by a check, quiet, or done. */
export const Signal = z.enum(["working", "waiting", "blocked", "idle", "ended"]);
/** The harness's part of the rules file, between its markers. Nothing when there is none. */
export const RulesText = z.object({ file: z.string(), text: z.string().nullable() });
/** The newest released version, or why it could not be looked up. */
export const NewestRelease = z.object({ newest: z.string().nullable(), problem: z.string().nullable() });
/** What the applications' logs take up. */
export const AppLogs = z.object({
    files: z.number().int().nonnegative(),
    bytes: z.number().int().nonnegative(),
    /** When the file that was left alone longest was last written to. Nothing when there is no log. */
    oldest: z.string().nullable(),
});
