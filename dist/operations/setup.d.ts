import { z } from "zod";
import { SetupReport } from "../setup/setup.js";
import { type OperationContext } from "./context.js";
/** What a run of setup is given: the answers, and whether a changed answer or a changed check of the project may be taken in. */
declare const SetupInput: z.ZodObject<{
    project: z.ZodString;
    answers: z.ZodDefault<z.ZodObject<{
        activities: z.ZodOptional<z.ZodArray<z.ZodString>>;
        agents: z.ZodOptional<z.ZodArray<z.ZodString>>;
        criticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        ownCriticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        subAgentModels: z.ZodOptional<z.ZodArray<z.ZodString>>;
        subAgentSteps: z.ZodOptional<z.ZodInt>;
        subAgentForks: z.ZodOptional<z.ZodBoolean>;
        areas: z.ZodOptional<z.ZodArray<z.ZodString>>;
        risk: z.ZodOptional<z.ZodEnum<{
            low: "low";
            normal: "normal";
            high: "high";
        }>>;
        build: z.ZodOptional<z.ZodEnum<{
            trial: "trial";
            lasting: "lasting";
        }>>;
        mirror: z.ZodOptional<z.ZodEnum<{
            full: "full";
            titles: "titles";
            off: "off";
        }>>;
        mirrorRepository: z.ZodOptional<z.ZodArray<z.ZodString>>;
        featuresOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
        checksOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    changeSettings: z.ZodDefault<z.ZodBoolean>;
    changeChecks: z.ZodDefault<z.ZodBoolean>;
    defaults: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
type SetupInput = z.infer<typeof SetupInput>;
/** A run of setup, as the operation and accepting a change to the checks make it. */
export declare function runSetup(given: z.input<typeof SetupInput>, context: OperationContext): SetupReport;
export declare const setupOperations: {
    questions: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, import("@orpc/contract").Schema<unknown, unknown>, z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        answer: z.ZodLiteral<"choices">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            about: z.ZodString;
        }, z.core.$strict>>;
        always: z.ZodArray<z.ZodString>;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"one">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            about: z.ZodString;
        }, z.core.$strict>>;
        default: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"switches">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            about: z.ZodString;
            partOf: z.ZodOptional<z.ZodString>;
            needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        always: z.ZodArray<z.ZodString>;
        within: z.ZodOptional<z.ZodString>;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>]>>, Record<never, never>, Record<never, never>>;
    open: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        answers: z.ZodDefault<z.ZodObject<{
            activities: z.ZodOptional<z.ZodArray<z.ZodString>>;
            agents: z.ZodOptional<z.ZodArray<z.ZodString>>;
            criticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            ownCriticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            subAgentModels: z.ZodOptional<z.ZodArray<z.ZodString>>;
            subAgentSteps: z.ZodOptional<z.ZodInt>;
            subAgentForks: z.ZodOptional<z.ZodBoolean>;
            areas: z.ZodOptional<z.ZodArray<z.ZodString>>;
            risk: z.ZodOptional<z.ZodEnum<{
                low: "low";
                normal: "normal";
                high: "high";
            }>>;
            build: z.ZodOptional<z.ZodEnum<{
                trial: "trial";
                lasting: "lasting";
            }>>;
            mirror: z.ZodOptional<z.ZodEnum<{
                full: "full";
                titles: "titles";
                off: "off";
            }>>;
            mirrorRepository: z.ZodOptional<z.ZodArray<z.ZodString>>;
            featuresOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
            checksOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        changeSettings: z.ZodDefault<z.ZodBoolean>;
        changeChecks: z.ZodDefault<z.ZodBoolean>;
        defaults: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodArray<z.ZodObject<{
        question: z.ZodUnion<readonly [z.ZodObject<{
            answer: z.ZodLiteral<"choices">;
            choices: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                about: z.ZodString;
            }, z.core.$strict>>;
            always: z.ZodArray<z.ZodString>;
            default: z.ZodArray<z.ZodString>;
            name: z.ZodString;
            text: z.ZodString;
            label: z.ZodString;
            asked: z.ZodBoolean;
            belongsTo: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            answer: z.ZodLiteral<"one">;
            choices: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                about: z.ZodString;
            }, z.core.$strict>>;
            default: z.ZodString;
            name: z.ZodString;
            text: z.ZodString;
            label: z.ZodString;
            asked: z.ZodBoolean;
            belongsTo: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>, z.ZodObject<{
            answer: z.ZodLiteral<"switches">;
            choices: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                about: z.ZodString;
                partOf: z.ZodOptional<z.ZodString>;
                needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strict>>;
            always: z.ZodArray<z.ZodString>;
            within: z.ZodOptional<z.ZodString>;
            default: z.ZodArray<z.ZodString>;
            name: z.ZodString;
            text: z.ZodString;
            label: z.ZodString;
            asked: z.ZodBoolean;
            belongsTo: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>]>;
        current: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>;
    }, z.core.$strip>>, Record<never, never>, Record<never, never>>;
    run: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
        answers: z.ZodDefault<z.ZodObject<{
            activities: z.ZodOptional<z.ZodArray<z.ZodString>>;
            agents: z.ZodOptional<z.ZodArray<z.ZodString>>;
            criticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            ownCriticalActions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            subAgentModels: z.ZodOptional<z.ZodArray<z.ZodString>>;
            subAgentSteps: z.ZodOptional<z.ZodInt>;
            subAgentForks: z.ZodOptional<z.ZodBoolean>;
            areas: z.ZodOptional<z.ZodArray<z.ZodString>>;
            risk: z.ZodOptional<z.ZodEnum<{
                low: "low";
                normal: "normal";
                high: "high";
            }>>;
            build: z.ZodOptional<z.ZodEnum<{
                trial: "trial";
                lasting: "lasting";
            }>>;
            mirror: z.ZodOptional<z.ZodEnum<{
                full: "full";
                titles: "titles";
                off: "off";
            }>>;
            mirrorRepository: z.ZodOptional<z.ZodArray<z.ZodString>>;
            featuresOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
            checksOff: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        changeSettings: z.ZodDefault<z.ZodBoolean>;
        changeChecks: z.ZodDefault<z.ZodBoolean>;
        defaults: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        changes: z.ZodArray<z.ZodObject<{
            path: z.ZodString;
            change: z.ZodEnum<{
                created: "created";
                updated: "updated";
                removed: "removed";
                repaired: "repaired";
            }>;
        }, z.core.$strip>>;
        alsoDone: z.ZodArray<z.ZodString>;
        cannotExpress: z.ZodArray<z.ZodString>;
        notes: z.ZodArray<z.ZodString>;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    verify: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        right: z.ZodBoolean;
        problems: z.ZodArray<z.ZodString>;
        version: z.ZodString;
    }, z.core.$strip>, Record<never, never>, Record<never, never>>;
    settings: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodIntersection<z.ZodDiscriminatedUnion<[z.ZodObject<{
        answer: z.ZodLiteral<"choices">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            about: z.ZodString;
        }, z.core.$strict>>;
        always: z.ZodArray<z.ZodString>;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"one">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            about: z.ZodString;
        }, z.core.$strict>>;
        default: z.ZodString;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"switches">;
        choices: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            about: z.ZodString;
            partOf: z.ZodOptional<z.ZodString>;
            needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        always: z.ZodArray<z.ZodString>;
        within: z.ZodOptional<z.ZodString>;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"count">;
        default: z.ZodInt;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"yes-no">;
        default: z.ZodBoolean;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"names">;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"commands">;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>, z.ZodObject<{
        answer: z.ZodLiteral<"repository">;
        default: z.ZodArray<z.ZodString>;
        name: z.ZodString;
        text: z.ZodString;
        label: z.ZodString;
        asked: z.ZodBoolean;
        belongsTo: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>], "answer">, z.ZodObject<{
        current: z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>, z.ZodNumber, z.ZodBoolean]>;
    }, z.core.$strip>>>, Record<never, never>, Record<never, never>>;
    explain: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<OperationContext & Record<never, never>, OperationContext, OperationContext>, import("@orpc/server").MergedCurrentContext<OperationContext, Record<never, never>>, z.ZodObject<{
        project: z.ZodString;
    }, z.core.$strip>, z.ZodArray<z.ZodString>, Record<never, never>, Record<never, never>>;
};
export {};
