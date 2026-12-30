/**
 * What the harness's operations give back, for the programs that read them, such as the dashboard. Each shape is a zod
 * schema, so the same definition gives the type and the description of the harness's API (TASK-65.7). It imports only
 * zod, so a reader takes these types alone and reaches the harness only through its API.
 */
import { z } from "zod";
/** Something written on a task. Its time or who wrote it is unknown when the tool kept none. */
export declare const TaskComment: z.ZodObject<{
    time: z.ZodNullable<z.ZodString>;
    author: z.ZodNullable<z.ZodString>;
    text: z.ZodString;
}, z.core.$strip>;
export type TaskComment = z.infer<typeof TaskComment>;
/** A question asked on a task, with its answers, oldest first. It waits for the user while it has none. */
export declare const TaskQuestion: z.ZodObject<{
    time: z.ZodNullable<z.ZodString>;
    author: z.ZodNullable<z.ZodString>;
    text: z.ZodString;
    number: z.ZodNumber;
    answers: z.ZodArray<z.ZodObject<{
        time: z.ZodNullable<z.ZodString>;
        author: z.ZodNullable<z.ZodString>;
        text: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type TaskQuestion = z.infer<typeof TaskQuestion>;
/** A task as the project's work state keeps it. */
export declare const WorkTask: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    status: z.ZodString;
    labels: z.ZodArray<z.ZodString>;
    parent: z.ZodNullable<z.ZodString>;
    milestone: z.ZodNullable<z.ZodString>;
    created: z.ZodNullable<z.ZodString>;
    updated: z.ZodNullable<z.ZodString>;
    description: z.ZodString;
    plan: z.ZodString;
    finalSummary: z.ZodString;
    criteria: z.ZodArray<z.ZodObject<{
        text: z.ZodString;
        checked: z.ZodBoolean;
    }, z.core.$strip>>;
    comments: z.ZodArray<z.ZodObject<{
        time: z.ZodNullable<z.ZodString>;
        author: z.ZodNullable<z.ZodString>;
        text: z.ZodString;
    }, z.core.$strip>>;
    questions: z.ZodArray<z.ZodObject<{
        time: z.ZodNullable<z.ZodString>;
        author: z.ZodNullable<z.ZodString>;
        text: z.ZodString;
        number: z.ZodNumber;
        answers: z.ZodArray<z.ZodObject<{
            time: z.ZodNullable<z.ZodString>;
            author: z.ZodNullable<z.ZodString>;
            text: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    claims: z.ZodArray<z.ZodObject<{
        session: z.ZodString;
        machine: z.ZodString;
        time: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    dependencies: z.ZodArray<z.ZodString>;
    waitsFor: z.ZodArray<z.ZodString>;
    references: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type WorkTask = z.infer<typeof WorkTask>;
/** A task as the tool keeps it, without what the harness works out from it and the others. */
export type KeptTask = Omit<WorkTask, "claims" | "waitsFor">;
/** A decision, with the text of why it came up and of what was decided. */
export declare const WorkDecision: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    status: z.ZodString;
    date: z.ZodNullable<z.ZodString>;
    context: z.ZodString;
    decision: z.ZodString;
}, z.core.$strip>;
export type WorkDecision = z.infer<typeof WorkDecision>;
/** A document's number and title. */
export declare const DocumentHead: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
export type DocumentHead = z.infer<typeof DocumentHead>;
/** A document, current or a record, with its text below the head. */
export declare const WorkDocument: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    body: z.ZodString;
}, z.core.$strip>;
export type WorkDocument = z.infer<typeof WorkDocument>;
/** A question that waits for the user: a decision not answered yet, with why it came up and what the agent recommends. */
export declare const OpenQuestion: z.ZodObject<{
    id: z.ZodString;
    question: z.ZodString;
    context: z.ZodString;
    recommendation: z.ZodString;
    deferred: z.ZodBoolean;
    date: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type OpenQuestion = z.infer<typeof OpenQuestion>;
/** A question on a task that nobody answered yet. */
export declare const OpenTaskQuestion: z.ZodObject<{
    id: z.ZodString;
    task: z.ZodString;
    number: z.ZodNumber;
    title: z.ZodString;
    question: z.ZodString;
    asked: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type OpenTaskQuestion = z.infer<typeof OpenTaskQuestion>;
/** A task's number and title. */
export declare const TaskHead: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
/** One line of Corrections: the day and what went wrong. */
export declare const CorrectionLine: z.ZodObject<{
    date: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
export type CorrectionLine = z.infer<typeof CorrectionLine>;
/** The project's work state. */
export declare const Work: z.ZodObject<{
    tasks: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        status: z.ZodString;
        labels: z.ZodArray<z.ZodString>;
        parent: z.ZodNullable<z.ZodString>;
        milestone: z.ZodNullable<z.ZodString>;
        created: z.ZodNullable<z.ZodString>;
        updated: z.ZodNullable<z.ZodString>;
        description: z.ZodString;
        plan: z.ZodString;
        finalSummary: z.ZodString;
        criteria: z.ZodArray<z.ZodObject<{
            text: z.ZodString;
            checked: z.ZodBoolean;
        }, z.core.$strip>>;
        comments: z.ZodArray<z.ZodObject<{
            time: z.ZodNullable<z.ZodString>;
            author: z.ZodNullable<z.ZodString>;
            text: z.ZodString;
        }, z.core.$strip>>;
        questions: z.ZodArray<z.ZodObject<{
            time: z.ZodNullable<z.ZodString>;
            author: z.ZodNullable<z.ZodString>;
            text: z.ZodString;
            number: z.ZodNumber;
            answers: z.ZodArray<z.ZodObject<{
                time: z.ZodNullable<z.ZodString>;
                author: z.ZodNullable<z.ZodString>;
                text: z.ZodString;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
        claims: z.ZodArray<z.ZodObject<{
            session: z.ZodString;
            machine: z.ZodString;
            time: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
        dependencies: z.ZodArray<z.ZodString>;
        waitsFor: z.ZodArray<z.ZodString>;
        references: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    decisions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        status: z.ZodString;
        date: z.ZodNullable<z.ZodString>;
        context: z.ZodString;
        decision: z.ZodString;
    }, z.core.$strip>>;
    documents: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
    }, z.core.$strip>>;
    questions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        question: z.ZodString;
        context: z.ZodString;
        recommendation: z.ZodString;
        deferred: z.ZodBoolean;
        date: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    taskQuestions: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        task: z.ZodString;
        number: z.ZodNumber;
        title: z.ZodString;
        question: z.ZodString;
        asked: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>;
    userTasks: z.ZodOptional<z.ZodArray<z.ZodString>>;
    corrections: z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type Work = z.infer<typeof Work>;
/** A commit. */
export declare const PrintedCommit: z.ZodObject<{
    hash: z.ZodString;
    time: z.ZodString;
    subject: z.ZodString;
    task: z.ZodNullable<z.ZodString>;
    files: z.ZodNumber;
}, z.core.$strip>;
export type PrintedCommit = z.infer<typeof PrintedCommit>;
/**
 * What came of one check run. A run that fired either stopped the step or added a note for the agent. A block that no
 * longer counts came while the agent was trying again, and one the agent got past was overridden. Lines logged before
 * the harness kept the answer give a finding. A hook that failed before its checks ran is "failed".
 */
export declare const RunResult: z.ZodEnum<{
    failed: "failed";
    note: "note";
    blocked: "blocked";
    "blocked-again": "blocked-again";
    overridden: "overridden";
    finding: "finding";
    passed: "passed";
}>;
export type RunResult = z.infer<typeof RunResult>;
/** One line of the check log. A line for a hook that failed has an error and no check. */
export declare const Run: z.ZodObject<{
    time: z.ZodString;
    session: z.ZodNullable<z.ZodString>;
    agent: z.ZodNullable<z.ZodString>;
    moment: z.ZodString;
    check: z.ZodNullable<z.ZodString>;
    fired: z.ZodBoolean;
    blocked: z.ZodBoolean;
    durationMs: z.ZodNumber;
    answer: z.ZodNullable<z.ZodEnum<{
        block: "block";
        "add-text": "add-text";
    }>>;
    said: z.ZodNullable<z.ZodString>;
    letGo: z.ZodNullable<z.ZodString>;
    error: z.ZodNullable<z.ZodString>;
    result: z.ZodEnum<{
        failed: "failed";
        note: "note";
        blocked: "blocked";
        "blocked-again": "blocked-again";
        overridden: "overridden";
        finding: "finding";
        passed: "passed";
    }>;
}, z.core.$strip>;
export type Run = z.infer<typeof Run>;
/**
 * A refusal an agent reported as wrong, with its reason. It counts as a false alarm once the user confirms it (decision-160).
 * GitHub asks for the same second look before an alert is dismissed (delegated alert dismissal).
 */
export declare const ReportedRefusal: z.ZodObject<{
    id: z.ZodString;
    check: z.ZodString;
    reason: z.ZodString;
    time: z.ZodString;
    session: z.ZodNullable<z.ZodString>;
    refusedAt: z.ZodString;
    said: z.ZodNullable<z.ZodString>;
    settled: z.ZodNullable<z.ZodEnum<{
        wrong: "wrong";
        right: "right";
    }>>;
}, z.core.$strip>;
export type ReportedRefusal = z.infer<typeof ReportedRefusal>;
/** Where a check stands: fine, no findings yet, fails its own example, over its time limit, or too many false alarms. */
export declare const CheckStatus: z.ZodEnum<{
    fine: "fine";
    silent: "silent";
    broken: "broken";
    slow: "slow";
    noisy: "noisy";
}>;
export type CheckStatus = z.infer<typeof CheckStatus>;
/** A check of the project, with where it stands and what the catalog says of it. */
export declare const CheckInfo: z.ZodObject<{
    name: z.ZodString;
    layer: z.ZodString;
    moments: z.ZodArray<z.ZodString>;
    kind: z.ZodNullable<z.ZodString>;
    summary: z.ZodNullable<z.ZodString>;
    reason: z.ZodNullable<z.ZodString>;
    example: z.ZodNullable<z.ZodString>;
    runs: z.ZodNullable<z.ZodNumber>;
    findings: z.ZodNumber;
    notes: z.ZodNumber;
    falseAlarms: z.ZodNumber;
    falseAlarmLines: z.ZodArray<z.ZodObject<{
        date: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>;
    reported: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        check: z.ZodString;
        reason: z.ZodString;
        time: z.ZodString;
        session: z.ZodNullable<z.ZodString>;
        refusedAt: z.ZodString;
        said: z.ZodNullable<z.ZodString>;
        settled: z.ZodNullable<z.ZodEnum<{
            wrong: "wrong";
            right: "right";
        }>>;
    }, z.core.$strip>>;
    meanMs: z.ZodNullable<z.ZodNumber>;
    provedOn: z.ZodNullable<z.ZodString>;
    failsExample: z.ZodNullable<z.ZodString>;
    status: z.ZodEnum<{
        fine: "fine";
        silent: "silent";
        broken: "broken";
        slow: "slow";
        noisy: "noisy";
    }>;
}, z.core.$strip>;
export type CheckInfo = z.infer<typeof CheckInfo>;
/** Each check, and the time each moment's checks may take together. */
/** One value of a check that differs between what setup took in and the checks file now, as one line of JSON. */
export declare const ChangedField: z.ZodObject<{
    field: z.ZodString;
    was: z.ZodNullable<z.ZodString>;
    now: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type ChangedField = z.infer<typeof ChangedField>;
/** A change to the project's checks file that waits for the user to accept or decline it (TASK-131). */
export declare const ChecksChange: z.ZodObject<{
    id: z.ZodString;
    checks: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        change: z.ZodEnum<{
            added: "added";
            removed: "removed";
            changed: "changed";
        }>;
        fields: z.ZodArray<z.ZodObject<{
            field: z.ZodString;
            was: z.ZodNullable<z.ZodString>;
            now: z.ZodNullable<z.ZodString>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
    why: z.ZodNullable<z.ZodString>;
    session: z.ZodNullable<z.ZodString>;
    since: z.ZodString;
}, z.core.$strip>;
export type ChecksChange = z.infer<typeof ChecksChange>;
export declare const ChecksRead: z.ZodObject<{
    checks: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        layer: z.ZodString;
        moments: z.ZodArray<z.ZodString>;
        kind: z.ZodNullable<z.ZodString>;
        summary: z.ZodNullable<z.ZodString>;
        reason: z.ZodNullable<z.ZodString>;
        example: z.ZodNullable<z.ZodString>;
        runs: z.ZodNullable<z.ZodNumber>;
        findings: z.ZodNumber;
        notes: z.ZodNumber;
        falseAlarms: z.ZodNumber;
        falseAlarmLines: z.ZodArray<z.ZodObject<{
            date: z.ZodString;
            text: z.ZodString;
        }, z.core.$strip>>;
        reported: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            check: z.ZodString;
            reason: z.ZodString;
            time: z.ZodString;
            session: z.ZodNullable<z.ZodString>;
            refusedAt: z.ZodString;
            said: z.ZodNullable<z.ZodString>;
            settled: z.ZodNullable<z.ZodEnum<{
                wrong: "wrong";
                right: "right";
            }>>;
        }, z.core.$strip>>;
        meanMs: z.ZodNullable<z.ZodNumber>;
        provedOn: z.ZodNullable<z.ZodString>;
        failsExample: z.ZodNullable<z.ZodString>;
        status: z.ZodEnum<{
            fine: "fine";
            silent: "silent";
            broken: "broken";
            slow: "slow";
            noisy: "noisy";
        }>;
    }, z.core.$strip>>;
    budgets: z.ZodRecord<z.ZodString, z.ZodNumber>;
}, z.core.$strip>;
export type ChecksRead = z.infer<typeof ChecksRead>;
/** Whether a session's agent is working, waiting for the person, stopped by a check, quiet, or done. */
export declare const Signal: z.ZodEnum<{
    ended: "ended";
    blocked: "blocked";
    working: "working";
    waiting: "waiting";
    idle: "idle";
}>;
export type Signal = z.infer<typeof Signal>;
/** The harness's part of the rules file, between its markers. Nothing when there is none. */
export declare const RulesText: z.ZodObject<{
    file: z.ZodString;
    text: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type RulesText = z.infer<typeof RulesText>;
/** The newest released version, or why it could not be looked up. */
export declare const NewestRelease: z.ZodObject<{
    newest: z.ZodNullable<z.ZodString>;
    problem: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type NewestRelease = z.infer<typeof NewestRelease>;
/** What the applications' logs take up. */
export declare const AppLogs: z.ZodObject<{
    files: z.ZodNumber;
    bytes: z.ZodNumber;
    oldest: z.ZodNullable<z.ZodString>;
}, z.core.$strip>;
export type AppLogs = z.infer<typeof AppLogs>;
