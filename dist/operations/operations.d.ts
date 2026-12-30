import { type RouterClient } from "@orpc/server";
import type { OperationContext } from "./context.js";
/**
 * Every operation of the harness, written once (TASK-65.7, proposal doc-125). The terminal, HTTP and MCP
 * are ways of access over this one list, and know nothing of each other.
 */
export declare const operations: {
    setup: {
        questions: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"choices">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                about: import("zod").ZodString;
            }, import("zod/v4/core").$strict>>;
            always: import("zod").ZodArray<import("zod").ZodString>;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"one">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                about: import("zod").ZodString;
            }, import("zod/v4/core").$strict>>;
            default: import("zod").ZodString;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"switches">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                label: import("zod").ZodString;
                about: import("zod").ZodString;
                partOf: import("zod").ZodOptional<import("zod").ZodString>;
                needs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>>;
            always: import("zod").ZodArray<import("zod").ZodString>;
            within: import("zod").ZodOptional<import("zod").ZodString>;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>]>>, Record<never, never>, Record<never, never>>;
        open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            answers: import("zod").ZodDefault<import("zod").ZodObject<{
                activities: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                agents: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                criticalActions: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                ownCriticalActions: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                subAgentModels: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                subAgentSteps: import("zod").ZodOptional<import("zod").ZodInt>;
                subAgentForks: import("zod").ZodOptional<import("zod").ZodBoolean>;
                areas: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                risk: import("zod").ZodOptional<import("zod").ZodEnum<{
                    low: "low";
                    normal: "normal";
                    high: "high";
                }>>;
                build: import("zod").ZodOptional<import("zod").ZodEnum<{
                    trial: "trial";
                    lasting: "lasting";
                }>>;
                mirror: import("zod").ZodOptional<import("zod").ZodEnum<{
                    full: "full";
                    titles: "titles";
                    off: "off";
                }>>;
                mirrorRepository: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                featuresOff: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                checksOff: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>>;
            changeSettings: import("zod").ZodDefault<import("zod").ZodBoolean>;
            changeChecks: import("zod").ZodDefault<import("zod").ZodBoolean>;
            defaults: import("zod").ZodDefault<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            question: import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                answer: import("zod").ZodLiteral<"choices">;
                choices: import("zod").ZodArray<import("zod").ZodObject<{
                    value: import("zod").ZodString;
                    about: import("zod").ZodString;
                }, import("zod/v4/core").$strict>>;
                always: import("zod").ZodArray<import("zod").ZodString>;
                default: import("zod").ZodArray<import("zod").ZodString>;
                name: import("zod").ZodString;
                text: import("zod").ZodString;
                label: import("zod").ZodString;
                asked: import("zod").ZodBoolean;
                belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                answer: import("zod").ZodLiteral<"one">;
                choices: import("zod").ZodArray<import("zod").ZodObject<{
                    value: import("zod").ZodString;
                    about: import("zod").ZodString;
                }, import("zod/v4/core").$strict>>;
                default: import("zod").ZodString;
                name: import("zod").ZodString;
                text: import("zod").ZodString;
                label: import("zod").ZodString;
                asked: import("zod").ZodBoolean;
                belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                answer: import("zod").ZodLiteral<"switches">;
                choices: import("zod").ZodArray<import("zod").ZodObject<{
                    value: import("zod").ZodString;
                    label: import("zod").ZodString;
                    about: import("zod").ZodString;
                    partOf: import("zod").ZodOptional<import("zod").ZodString>;
                    needs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                }, import("zod/v4/core").$strict>>;
                always: import("zod").ZodArray<import("zod").ZodString>;
                within: import("zod").ZodOptional<import("zod").ZodString>;
                default: import("zod").ZodArray<import("zod").ZodString>;
                name: import("zod").ZodString;
                text: import("zod").ZodString;
                label: import("zod").ZodString;
                asked: import("zod").ZodBoolean;
                belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>]>;
            current: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodArray<import("zod").ZodString>]>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        run: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            answers: import("zod").ZodDefault<import("zod").ZodObject<{
                activities: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                agents: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                criticalActions: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                ownCriticalActions: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                subAgentModels: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                subAgentSteps: import("zod").ZodOptional<import("zod").ZodInt>;
                subAgentForks: import("zod").ZodOptional<import("zod").ZodBoolean>;
                areas: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                risk: import("zod").ZodOptional<import("zod").ZodEnum<{
                    low: "low";
                    normal: "normal";
                    high: "high";
                }>>;
                build: import("zod").ZodOptional<import("zod").ZodEnum<{
                    trial: "trial";
                    lasting: "lasting";
                }>>;
                mirror: import("zod").ZodOptional<import("zod").ZodEnum<{
                    full: "full";
                    titles: "titles";
                    off: "off";
                }>>;
                mirrorRepository: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                featuresOff: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                checksOff: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>>;
            changeSettings: import("zod").ZodDefault<import("zod").ZodBoolean>;
            changeChecks: import("zod").ZodDefault<import("zod").ZodBoolean>;
            defaults: import("zod").ZodDefault<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            changes: import("zod").ZodArray<import("zod").ZodObject<{
                path: import("zod").ZodString;
                change: import("zod").ZodEnum<{
                    created: "created";
                    updated: "updated";
                    removed: "removed";
                    repaired: "repaired";
                }>;
            }, import("zod/v4/core").$strip>>;
            alsoDone: import("zod").ZodArray<import("zod").ZodString>;
            cannotExpress: import("zod").ZodArray<import("zod").ZodString>;
            notes: import("zod").ZodArray<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        verify: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            right: import("zod").ZodBoolean;
            problems: import("zod").ZodArray<import("zod").ZodString>;
            version: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        settings: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodIntersection<import("zod").ZodDiscriminatedUnion<[import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"choices">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                about: import("zod").ZodString;
            }, import("zod/v4/core").$strict>>;
            always: import("zod").ZodArray<import("zod").ZodString>;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"one">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                about: import("zod").ZodString;
            }, import("zod/v4/core").$strict>>;
            default: import("zod").ZodString;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"switches">;
            choices: import("zod").ZodArray<import("zod").ZodObject<{
                value: import("zod").ZodString;
                label: import("zod").ZodString;
                about: import("zod").ZodString;
                partOf: import("zod").ZodOptional<import("zod").ZodString>;
                needs: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            }, import("zod/v4/core").$strict>>;
            always: import("zod").ZodArray<import("zod").ZodString>;
            within: import("zod").ZodOptional<import("zod").ZodString>;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"count">;
            default: import("zod").ZodInt;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"yes-no">;
            default: import("zod").ZodBoolean;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"names">;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"commands">;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
            answer: import("zod").ZodLiteral<"repository">;
            default: import("zod").ZodArray<import("zod").ZodString>;
            name: import("zod").ZodString;
            text: import("zod").ZodString;
            label: import("zod").ZodString;
            asked: import("zod").ZodBoolean;
            belongsTo: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>], "answer">, import("zod").ZodObject<{
            current: import("zod").ZodUnion<readonly [import("zod").ZodString, import("zod").ZodArray<import("zod").ZodString>, import("zod").ZodNumber, import("zod").ZodBoolean]>;
        }, import("zod/v4/core").$strip>>>, Record<never, never>, Record<never, never>>;
        explain: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodString>, Record<never, never>, Record<never, never>>;
    };
    projects: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodArray<import("zod").ZodObject<{
            dir: import("zod").ZodString;
            name: import("zod").ZodString;
            setUp: import("zod").ZodString;
            present: import("zod").ZodBoolean;
            version: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            folder: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        update: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        updateEvery: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodArray<import("zod").ZodObject<{
            project: import("zod").ZodString;
            outcome: import("zod").ZodEnum<{
                failed: "failed";
                updated: "updated";
                skipped: "skipped";
            }>;
            text: import("zod").ZodString;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
    };
    changes: {
        watch: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("@orpc/server").Schema<AsyncIteratorObject<{
            project: string;
            parts: ("checks" | "work" | "setup" | "commits" | "activity")[];
        }, unknown, void>, import("@orpc/shared").AsyncIteratorClass<{
            project: string;
            parts: ("checks" | "work" | "setup" | "commits" | "activity")[];
        }, unknown, void>>, Record<never, never>, Record<never, never>>;
    };
    hosts: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodString;
            label: import("zod").ZodString;
            actions: import("zod").ZodArray<import("zod").ZodEnum<{
                send: "send";
                interrupt: "interrupt";
                stop: "stop";
                show: "show";
            }>>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
    };
    sessions: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            session: import("zod").ZodString;
            noted: import("zod").ZodBoolean;
            agent: import("zod").ZodString;
            firstSeen: import("zod").ZodString;
            transcript: import("zod").ZodBoolean;
            lastActive: import("zod").ZodNullable<import("zod").ZodString>;
            title: import("zod").ZodNullable<import("zod").ZodString>;
            resume: import("zod").ZodNullable<import("zod").ZodString>;
            host: import("zod").ZodNullable<import("zod").ZodObject<{
                id: import("zod").ZodString;
                label: import("zod").ZodString;
                actions: import("zod").ZodArray<import("zod").ZodEnum<{
                    send: "send";
                    interrupt: "interrupt";
                    stop: "stop";
                    show: "show";
                }>>;
                where: import("zod").ZodNullable<import("zod").ZodString>;
                opens: import("zod").ZodEnum<{
                    session: "session";
                    workspace: "workspace";
                }>;
            }, import("zod/v4/core").$strip>>;
            signal: import("zod").ZodEnum<{
                ended: "ended";
                blocked: "blocked";
                working: "working";
                waiting: "waiting";
                idle: "idle";
            }>;
            lastCheck: import("zod").ZodNullable<import("zod").ZodString>;
            earlier: import("zod").ZodArray<import("zod").ZodString>;
            copies: import("zod").ZodBoolean;
            sideOf: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        transcript: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            session: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
            time: import("zod").ZodString;
            kind: import("zod").ZodEnum<{
                message: "message";
                reply: "reply";
            }>;
            text: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            time: import("zod").ZodString;
            kind: import("zod").ZodLiteral<"tool">;
            tool: import("zod").ZodString;
            subject: import("zod").ZodOptional<import("zod").ZodString>;
            refused: import("zod").ZodOptional<import("zod").ZodObject<{
                time: import("zod").ZodString;
                said: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>]>>, Record<never, never>, Record<never, never>>;
        act: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            session: import("zod").ZodString;
            action: import("zod").ZodEnum<{
                send: "send";
                interrupt: "interrupt";
                stop: "stop";
                show: "show";
            }>;
            text: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    progress: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            count: import("zod").ZodNullable<import("zod").ZodObject<{
                done: import("zod").ZodNumber;
                total: import("zod").ZodNullable<import("zod").ZodNumber>;
                unit: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            id: import("zod").ZodString;
            title: import("zod").ZodString;
            task: import("zod").ZodNullable<import("zod").ZodString>;
            started: import("zod").ZodString;
            steps: import("zod").ZodArray<import("zod").ZodObject<{
                number: import("zod").ZodString;
                title: import("zod").ZodString;
                state: import("zod").ZodEnum<{
                    done: "done";
                    failed: "failed";
                    cancelled: "cancelled";
                    running: "running";
                    pending: "pending";
                }>;
                percent: import("zod").ZodNullable<import("zod").ZodNumber>;
                count: import("zod").ZodNullable<import("zod").ZodObject<{
                    done: import("zod").ZodNumber;
                    total: import("zod").ZodNullable<import("zod").ZodNumber>;
                    unit: import("zod").ZodNullable<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>>;
            ended: import("zod").ZodNullable<import("zod").ZodString>;
            note: import("zod").ZodNullable<import("zod").ZodString>;
            waitsFor: import("zod").ZodNullable<import("zod").ZodObject<{
                what: import("zod").ZodString;
                on: import("zod").ZodEnum<{
                    other: "other";
                    user: "user";
                }>;
            }, import("zod/v4/core").$strip>>;
            percent: import("zod").ZodNullable<import("zod").ZodNumber>;
            byUser: import("zod").ZodBoolean;
            kind: import("zod").ZodEnum<{
                agent: "agent";
                check: "check";
                work: "work";
                command: "command";
                "sub-agent": "sub-agent";
            }>;
            state: import("zod").ZodEnum<{
                done: "done";
                failed: "failed";
                cancelled: "cancelled";
                running: "running";
                waiting: "waiting";
                stalled: "stalled";
                quiet: "quiet";
            }>;
            session: import("zod").ZodNullable<import("zod").ZodString>;
            parent: import("zod").ZodNullable<import("zod").ZodString>;
            within: import("zod").ZodNullable<import("zod").ZodString>;
            dismissed: import("zod").ZodBoolean;
            lastSign: import("zod").ZodString;
            secondsLeft: import("zod").ZodNullable<import("zod").ZodNumber>;
            printed: import("zod").ZodNullable<import("zod").ZodString>;
            doing: import("zod").ZodNullable<import("zod").ZodObject<{
                what: import("zod").ZodString;
                since: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            program: import("zod").ZodNullable<import("zod").ZodString>;
            sideOf: import("zod").ZodNullable<import("zod").ZodObject<{
                session: import("zod").ZodString;
                title: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            asked: import("zod").ZodNullable<import("zod").ZodString>;
            model: import("zod").ZodNullable<import("zod").ZodString>;
            output: import("zod").ZodNullable<import("zod").ZodObject<{
                file: import("zod").ZodString;
                end: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            steps: import("zod").ZodArray<import("zod").ZodUnion<readonly [import("zod").ZodObject<{
                time: import("zod").ZodString;
                kind: import("zod").ZodEnum<{
                    message: "message";
                    reply: "reply";
                }>;
                text: import("zod").ZodString;
            }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
                time: import("zod").ZodString;
                kind: import("zod").ZodLiteral<"tool">;
                tool: import("zod").ZodString;
                subject: import("zod").ZodOptional<import("zod").ZodString>;
                refused: import("zod").ZodOptional<import("zod").ZodObject<{
                    time: import("zod").ZodString;
                    said: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>]>>;
            lines: import("zod").ZodArray<import("zod").ZodDiscriminatedUnion<[import("zod").ZodObject<{
                kind: import("zod").ZodEnum<{
                    check: "check";
                    work: "work";
                    command: "command";
                    "sub-agent": "sub-agent";
                }>;
                title: import("zod").ZodString;
                task: import("zod").ZodOptional<import("zod").ZodString>;
                steps: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
                apart: import("zod").ZodOptional<import("zod").ZodBoolean>;
                program: import("zod").ZodOptional<import("zod").ZodNumber>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"started">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                step: import("zod").ZodString;
                title: import("zod").ZodString;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"added">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                step: import("zod").ZodString;
                to: import("zod").ZodEnum<{
                    done: "done";
                    failed: "failed";
                    cancelled: "cancelled";
                    running: "running";
                }>;
                by: import("zod").ZodOptional<import("zod").ZodLiteral<"user">>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"moved">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                step: import("zod").ZodOptional<import("zod").ZodString>;
                done: import("zod").ZodNumber;
                total: import("zod").ZodOptional<import("zod").ZodNumber>;
                unit: import("zod").ZodOptional<import("zod").ZodString>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"counted">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                for: import("zod").ZodString;
                on: import("zod").ZodEnum<{
                    other: "other";
                    user: "user";
                }>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"waited">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                output: import("zod").ZodOptional<import("zod").ZodString>;
                subAgent: import("zod").ZodOptional<import("zod").ZodString>;
                under: import("zod").ZodOptional<import("zod").ZodString>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"placed">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                as: import("zod").ZodEnum<{
                    done: "done";
                    failed: "failed";
                    cancelled: "cancelled";
                }>;
                note: import("zod").ZodOptional<import("zod").ZodString>;
                by: import("zod").ZodOptional<import("zod").ZodLiteral<"user">>;
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"ended">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"dismissed">;
            }, import("zod/v4/core").$strict>, import("zod").ZodObject<{
                id: import("zod").ZodString;
                time: import("zod").ZodString;
                what: import("zod").ZodLiteral<"restored">;
            }, import("zod/v4/core").$strict>], "what">>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        start: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            title: import("zod").ZodString;
            task: import("zod").ZodOptional<import("zod").ZodString>;
            steps: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            apart: import("zod").ZodOptional<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            title: import("zod").ZodString;
            within: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        step: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            step: import("zod").ZodString;
            as: import("zod").ZodDefault<import("zod").ZodEnum<{
                done: "done";
                failed: "failed";
                cancelled: "cancelled";
                running: "running";
            }>>;
            by: import("zod").ZodDefault<import("zod").ZodEnum<{
                agent: "agent";
                user: "user";
            }>>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        count: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            done: import("zod").ZodNumber;
            total: import("zod").ZodOptional<import("zod").ZodNumber>;
            unit: import("zod").ZodOptional<import("zod").ZodString>;
            step: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        wait: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            what: import("zod").ZodString;
            on: import("zod").ZodDefault<import("zod").ZodEnum<{
                other: "other";
                user: "user";
            }>>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        finish: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            as: import("zod").ZodDefault<import("zod").ZodEnum<{
                done: "done";
                failed: "failed";
                cancelled: "cancelled";
            }>>;
            note: import("zod").ZodOptional<import("zod").ZodString>;
            by: import("zod").ZodDefault<import("zod").ZodEnum<{
                agent: "agent";
                user: "user";
            }>>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        dismiss: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            ids: import("zod").ZodArray<import("zod").ZodString>;
            undo: import("zod").ZodDefault<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    away: {
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        start: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            modes: import("zod").ZodDefault<import("zod").ZodArray<import("zod").ZodEnum<{
                tasks: "tasks";
                review: "review";
                test: "test";
                prepare: "prepare";
            }>>>;
            hours: import("zod").ZodDefault<import("zod").ZodNumber>;
            words: import("zod").ZodOptional<import("zod").ZodString>;
            push: import("zod").ZodDefault<import("zod").ZodBoolean>;
            safe: import("zod").ZodDefault<import("zod").ZodBoolean>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        hold: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            task: import("zod").ZodString;
            why: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        next: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            what: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        wait: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            what: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        end: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    logs: {
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            files: import("zod").ZodNumber;
            bytes: import("zod").ZodNumber;
            oldest: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        clear: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    side: {
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            session: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        sync: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        hand: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            what: import("zod").ZodArray<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        build: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            task: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        end: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    setupMode: {
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            since: import("zod").ZodOptional<import("zod").ZodISODateTime>;
            reason: import("zod").ZodOptional<import("zod").ZodString>;
            left: import("zod").ZodArray<import("zod").ZodObject<{
                name: import("zod").ZodString;
                text: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        check: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        on: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            reason: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    notifications: {
        show: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodObject<{
            available: import("zod").ZodBoolean;
            on: import("zod").ZodBoolean;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        set: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            on: import("zod").ZodBoolean;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        test: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        news: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            key: import("zod").ZodString;
            item: import("zod").ZodString;
            title: import("zod").ZodString;
            text: import("zod").ZodString;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        send: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    needs: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            kind: import("zod").ZodEnum<{
                check: "check";
                rule: "rule";
                work: "work";
                report: "report";
                question: "question";
                blocked: "blocked";
                "task-question": "task-question";
                "user-task": "user-task";
                "checks-change": "checks-change";
            }>;
            id: import("zod").ZodString;
            title: import("zod").ZodNullable<import("zod").ZodString>;
            text: import("zod").ZodNullable<import("zod").ZodString>;
            session: import("zod").ZodNullable<import("zod").ZodString>;
            agent: import("zod").ZodNullable<import("zod").ZodString>;
            since: import("zod").ZodNullable<import("zod").ZodString>;
            answers: import("zod").ZodArray<import("zod").ZodObject<{
                label: import("zod").ZodString;
                operation: import("zod").ZodString;
                id: import("zod").ZodString;
                text: import("zod").ZodNullable<import("zod").ZodString>;
                textNeeded: import("zod").ZodBoolean;
                fixed: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
    };
    work: {
        read: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            tasks: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                title: import("zod").ZodString;
                status: import("zod").ZodString;
                labels: import("zod").ZodArray<import("zod").ZodString>;
                parent: import("zod").ZodNullable<import("zod").ZodString>;
                milestone: import("zod").ZodNullable<import("zod").ZodString>;
                created: import("zod").ZodNullable<import("zod").ZodString>;
                updated: import("zod").ZodNullable<import("zod").ZodString>;
                description: import("zod").ZodString;
                plan: import("zod").ZodString;
                finalSummary: import("zod").ZodString;
                criteria: import("zod").ZodArray<import("zod").ZodObject<{
                    text: import("zod").ZodString;
                    checked: import("zod").ZodBoolean;
                }, import("zod/v4/core").$strip>>;
                comments: import("zod").ZodArray<import("zod").ZodObject<{
                    time: import("zod").ZodNullable<import("zod").ZodString>;
                    author: import("zod").ZodNullable<import("zod").ZodString>;
                    text: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>;
                questions: import("zod").ZodArray<import("zod").ZodObject<{
                    time: import("zod").ZodNullable<import("zod").ZodString>;
                    author: import("zod").ZodNullable<import("zod").ZodString>;
                    text: import("zod").ZodString;
                    number: import("zod").ZodNumber;
                    answers: import("zod").ZodArray<import("zod").ZodObject<{
                        time: import("zod").ZodNullable<import("zod").ZodString>;
                        author: import("zod").ZodNullable<import("zod").ZodString>;
                        text: import("zod").ZodString;
                    }, import("zod/v4/core").$strip>>;
                }, import("zod/v4/core").$strip>>;
                claims: import("zod").ZodArray<import("zod").ZodObject<{
                    session: import("zod").ZodString;
                    machine: import("zod").ZodString;
                    time: import("zod").ZodNullable<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
                dependencies: import("zod").ZodArray<import("zod").ZodString>;
                waitsFor: import("zod").ZodArray<import("zod").ZodString>;
                references: import("zod").ZodArray<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            decisions: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                title: import("zod").ZodString;
                status: import("zod").ZodString;
                date: import("zod").ZodNullable<import("zod").ZodString>;
                context: import("zod").ZodString;
                decision: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            documents: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                title: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
            questions: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                question: import("zod").ZodString;
                context: import("zod").ZodString;
                recommendation: import("zod").ZodString;
                deferred: import("zod").ZodBoolean;
                date: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            taskQuestions: import("zod").ZodArray<import("zod").ZodObject<{
                id: import("zod").ZodString;
                task: import("zod").ZodString;
                number: import("zod").ZodNumber;
                title: import("zod").ZodString;
                question: import("zod").ZodString;
                asked: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strip>>;
            userTasks: import("zod").ZodOptional<import("zod").ZodArray<import("zod").ZodString>>;
            corrections: import("zod").ZodArray<import("zod").ZodObject<{
                date: import("zod").ZodString;
                text: import("zod").ZodString;
            }, import("zod/v4/core").$strip>>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        doc: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            id: import("zod").ZodString;
            title: import("zod").ZodString;
            body: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
    };
    commits: {
        list: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            hash: import("zod").ZodString;
            time: import("zod").ZodString;
            subject: import("zod").ZodString;
            task: import("zod").ZodNullable<import("zod").ZodString>;
            files: import("zod").ZodNumber;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
    };
    releases: {
        newest: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/server").Schema<unknown, unknown>, import("zod").ZodObject<{
            newest: import("zod").ZodNullable<import("zod").ZodString>;
            problem: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
    };
    rules: {
        text: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            file: import("zod").ZodString;
            text: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        proposals: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodString;
            about: import("zod").ZodString;
            rule: import("zod").ZodString;
            context: import("zod").ZodString;
            date: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            decision: import("zod").ZodString;
            for: import("zod").ZodDefault<import("zod").ZodEnum<{
                project: "project";
                "every-project": "every-project";
            }>>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            decision: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        sync: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    decisions: {
        open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodString;
            question: import("zod").ZodString;
            context: import("zod").ZodString;
            recommendation: import("zod").ZodString;
            deferred: import("zod").ZodBoolean;
            date: import("zod").ZodNullable<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            decision: import("zod").ZodString;
            note: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            decision: import("zod").ZodString;
            note: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        defer: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            decision: import("zod").ZodString;
            note: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    tasks: {
        open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            id: import("zod").ZodString;
            title: import("zod").ZodString;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        done: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            task: import("zod").ZodString;
            note: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        answer: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            question: import("zod").ZodString;
            answer: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        add: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            to: import("zod").ZodString;
            title: import("zod").ZodString;
            description: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
    checks: {
        report: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            checks: import("zod").ZodArray<import("zod").ZodObject<{
                name: import("zod").ZodString;
                layer: import("zod").ZodString;
                moments: import("zod").ZodArray<import("zod").ZodString>;
                kind: import("zod").ZodNullable<import("zod").ZodString>;
                summary: import("zod").ZodNullable<import("zod").ZodString>;
                reason: import("zod").ZodNullable<import("zod").ZodString>;
                example: import("zod").ZodNullable<import("zod").ZodString>;
                runs: import("zod").ZodNullable<import("zod").ZodNumber>;
                findings: import("zod").ZodNumber;
                notes: import("zod").ZodNumber;
                falseAlarms: import("zod").ZodNumber;
                falseAlarmLines: import("zod").ZodArray<import("zod").ZodObject<{
                    date: import("zod").ZodString;
                    text: import("zod").ZodString;
                }, import("zod/v4/core").$strip>>;
                reported: import("zod").ZodArray<import("zod").ZodObject<{
                    id: import("zod").ZodString;
                    check: import("zod").ZodString;
                    reason: import("zod").ZodString;
                    time: import("zod").ZodString;
                    session: import("zod").ZodNullable<import("zod").ZodString>;
                    refusedAt: import("zod").ZodString;
                    said: import("zod").ZodNullable<import("zod").ZodString>;
                    settled: import("zod").ZodNullable<import("zod").ZodEnum<{
                        wrong: "wrong";
                        right: "right";
                    }>>;
                }, import("zod/v4/core").$strip>>;
                meanMs: import("zod").ZodNullable<import("zod").ZodNumber>;
                provedOn: import("zod").ZodNullable<import("zod").ZodString>;
                failsExample: import("zod").ZodNullable<import("zod").ZodString>;
                status: import("zod").ZodEnum<{
                    fine: "fine";
                    silent: "silent";
                    broken: "broken";
                    slow: "slow";
                    noisy: "noisy";
                }>;
            }, import("zod/v4/core").$strip>>;
            budgets: import("zod").ZodRecord<import("zod").ZodString, import("zod").ZodNumber>;
        }, import("zod/v4/core").$strip>, Record<never, never>, Record<never, never>>;
        summary: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodString>, Record<never, never>, Record<never, never>>;
        runs: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            time: import("zod").ZodString;
            session: import("zod").ZodNullable<import("zod").ZodString>;
            agent: import("zod").ZodNullable<import("zod").ZodString>;
            moment: import("zod").ZodString;
            check: import("zod").ZodNullable<import("zod").ZodString>;
            fired: import("zod").ZodBoolean;
            blocked: import("zod").ZodBoolean;
            durationMs: import("zod").ZodNumber;
            answer: import("zod").ZodNullable<import("zod").ZodEnum<{
                block: "block";
                "add-text": "add-text";
            }>>;
            said: import("zod").ZodNullable<import("zod").ZodString>;
            letGo: import("zod").ZodNullable<import("zod").ZodString>;
            error: import("zod").ZodNullable<import("zod").ZodString>;
            result: import("zod").ZodEnum<{
                failed: "failed";
                note: "note";
                blocked: "blocked";
                "blocked-again": "blocked-again";
                overridden: "overridden";
                finding: "finding";
                passed: "passed";
            }>;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        wrong: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            check: import("zod").ZodString;
            said: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        sample: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        try: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodArray<import("zod").ZodObject<{
            name: import("zod").ZodString;
            misses: import("zod").ZodNullable<import("zod").ZodString>;
            runs: import("zod").ZodArray<import("zod").ZodObject<{
                moment: import("zod").ZodEnum<{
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
                files: import("zod").ZodNumber;
                ms: import("zod").ZodNumber;
                said: import("zod").ZodNullable<import("zod").ZodString>;
            }, import("zod/v4/core").$strict>>;
        }, import("zod/v4/core").$strict>>, Record<never, never>, Record<never, never>>;
        beforeDone: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            task: import("zod").ZodOptional<import("zod").ZodString>;
        }, import("zod/v4/core").$strip>, import("zod").ZodObject<{
            passed: import("zod").ZodBoolean;
            lines: import("zod").ZodArray<import("zod").ZodString>;
        }, import("zod/v4/core").$strict>, Record<never, never>, Record<never, never>>;
        dispute: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            check: import("zod").ZodString;
            reason: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        change: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodNullable<import("zod").ZodObject<{
            id: import("zod").ZodString;
            checks: import("zod").ZodArray<import("zod").ZodObject<{
                name: import("zod").ZodString;
                change: import("zod").ZodEnum<{
                    added: "added";
                    removed: "removed";
                    changed: "changed";
                }>;
                fields: import("zod").ZodArray<import("zod").ZodObject<{
                    field: import("zod").ZodString;
                    was: import("zod").ZodNullable<import("zod").ZodString>;
                    now: import("zod").ZodNullable<import("zod").ZodString>;
                }, import("zod/v4/core").$strip>>;
            }, import("zod/v4/core").$strip>>;
            why: import("zod").ZodNullable<import("zod").ZodString>;
            session: import("zod").ZodNullable<import("zod").ZodString>;
            since: import("zod").ZodString;
        }, import("zod/v4/core").$strip>>, Record<never, never>, Record<never, never>>;
        propose: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            why: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        accept: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            change: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        reject: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            change: import("zod").ZodString;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
        settle: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("zod").ZodObject<{
            project: import("zod").ZodString;
            id: import("zod").ZodString;
            as: import("zod").ZodEnum<{
                wrong: "wrong";
                right: "right";
            }>;
        }, import("zod/v4/core").$strip>, import("zod").ZodString, Record<never, never>, Record<never, never>>;
    };
};
export type Operations = RouterClient<typeof operations>;
/** Calls the operations in this process, each with the context given. */
export declare function operationsFor(context: OperationContext): Operations;
