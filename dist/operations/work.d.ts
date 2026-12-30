import { z } from "zod";
import { ChecksRead } from "../printed.js";
import { type OperationContext } from "./context.js";
export declare const workOperations: {
    read: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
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
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    doc: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        body: z.ZodString;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
};
export declare const commitOperations: {
    list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        hash: z.ZodString;
        time: z.ZodString;
        subject: z.ZodString;
        task: z.ZodNullable<z.ZodString>;
        files: z.ZodNumber;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
};
export declare const ruleOperations: {
    text: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        file: z.ZodString;
        text: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    proposals: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        about: z.ZodString;
        rule: z.ZodString;
        context: z.ZodString;
        date: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        decision: z.ZodString;
        for: z.ZodDefault<z.ZodEnum<{
            project: "project";
            "every-project": "every-project";
        }>>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        decision: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    sync: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
export declare const decisionOperations: {
    open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        question: z.ZodString;
        context: z.ZodString;
        recommendation: z.ZodString;
        deferred: z.ZodBoolean;
        date: z.ZodNullable<z.ZodString>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        decision: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        decision: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    defer: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        decision: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
export declare const taskOperations: {
    open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    done: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        task: z.ZodString;
        note: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    answer: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        question: z.ZodString;
        answer: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        to: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
/** Every check of the project with how it does, its false alarms counted from Corrections. */
export declare function checksOf(projectDir: string, { wiring }: OperationContext): ChecksRead;
export declare const checkOperations: {
    report: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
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
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    summary: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodString>, Record<never, never>, Record<never, never>>;
    runs: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    wrong: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        check: z.ZodString;
        said: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    sample: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    try: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        misses: z.ZodNullable<z.ZodString>;
        runs: z.ZodArray<z.ZodObject<{
            moment: z.ZodEnum<{
                "session-start": "session-start";
                "each-prompt": "each-prompt";
                "before-action": "before-action";
                "after-edit": "after-edit";
                "on-finish": "on-finish";
                "at-commit": "at-commit";
                "commit-message": "commit-message";
                "before-done": "before-done";
                "at-push": "at-push";
                "on-build-server": "on-build-server";
            }>;
            files: z.ZodNumber;
            ms: z.ZodNumber;
            said: z.ZodNullable<z.ZodString>;
        }, z.core.$strict>>;
    }, z.core.$strict>>, Record<never, never>, Record<never, never>>;
    beforeDone: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        task: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        passed: z.ZodBoolean;
        lines: z.ZodArray<z.ZodString>;
    }, z.core.$strict>, Record<never, never>, Record<never, never>>;
    dispute: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        check: z.ZodString;
        reason: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    change: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    propose: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        why: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        change: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        change: z.ZodString;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
    settle: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        id: z.ZodString;
        as: z.ZodEnum<{
            wrong: "wrong";
            right: "right";
        }>;
    }, z.core.$strip>, z.ZodString, Record<never, never>, Record<never, never>>;
};
