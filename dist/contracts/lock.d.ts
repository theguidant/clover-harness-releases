import * as z from "zod";
/**
 * That the project is still being brought in line with the harness, and since when (decision-164). While it is, checks tell
 * what they would refuse and let it through. `reason` is there when the user turned the mode on again, in their words.
 */
export declare const SetupMode: z.ZodObject<{
    since: z.ZodISODateTime;
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type SetupMode = z.infer<typeof SetupMode>;
/** Faults the project's documents had before the harness, counted per file and rule. Only more than these are told. */
export declare const KnownFaults: z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>;
export type KnownFaults = z.infer<typeof KnownFaults>;
/**
 * What setup wrote: the settings it was run with, the items that are on and a fingerprint of every file.
 * The settings here are what setup puts back when the settings file is changed by hand.
 */
export declare const Lock: z.ZodObject<{
    settings: z.ZodObject<{
        fingerprint: z.ZodString;
        activities: z.ZodArray<z.ZodString>;
        agents: z.ZodArray<z.ZodString>;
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
        harnessVersion: z.ZodString;
    }, z.core.$strict>;
    items: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        reason: z.ZodOptional<z.ZodString>;
        moments: z.ZodArray<z.ZodEnum<{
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
        }>>;
        files: z.ZodOptional<z.ZodArray<z.ZodString>>;
        guards: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            "nested-sub-agents": "nested-sub-agents";
            "whole-conversation": "whole-conversation";
        }>>>;
        evenInSetupMode: z.ZodOptional<z.ZodBoolean>;
        wholeProject: z.ZodOptional<z.ZodBoolean>;
        anywhere: z.ZodOptional<z.ZodBoolean>;
        run: z.ZodObject<{
            check: z.ZodString;
            options: z.ZodRecord<z.ZodString, z.ZodUnknown>;
        }, z.core.$strict>;
        example: z.ZodOptional<z.ZodObject<{
            files: z.ZodRecord<z.ZodString, z.ZodString>;
            says: z.ZodString;
            linked: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strict>>;
        layer: z.ZodString;
    }, z.core.$strict>>;
    files: z.ZodArray<z.ZodObject<{
        path: z.ZodString;
        sha256: z.ZodString;
        whole: z.ZodBoolean;
    }, z.core.$strict>>;
    setupMode: z.ZodOptional<z.ZodObject<{
        since: z.ZodISODateTime;
        reason: z.ZodOptional<z.ZodString>;
    }, z.core.$strict>>;
    knownFaults: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodRecord<z.ZodString, z.ZodNumber>>>;
}, z.core.$strict>;
export type Lock = z.infer<typeof Lock>;
