import * as z from "zod";
/** What a project answered at setup: one answer per setup question. */
export declare const Answers: z.ZodObject<{
    activities: z.ZodArray<z.ZodString>;
    agents: z.ZodArray<z.ZodString>;
    criticalActions: z.ZodArray<z.ZodString>;
    ownCriticalActions: z.ZodArray<z.ZodString>;
    subAgentModels: z.ZodArray<z.ZodString>;
    subAgentSteps: z.ZodInt;
    subAgentForks: z.ZodBoolean;
    areas: z.ZodArray<z.ZodString>;
    risk: z.ZodEnum<{
        low: "low";
        normal: "normal";
        high: "high";
    }>;
    build: z.ZodEnum<{
        trial: "trial";
        lasting: "lasting";
    }>;
    mirror: z.ZodEnum<{
        full: "full";
        titles: "titles";
        off: "off";
    }>;
    mirrorRepository: z.ZodArray<z.ZodString>;
    featuresOff: z.ZodArray<z.ZodString>;
    checksOff: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export type Answers = z.infer<typeof Answers>;
/**
 * Answers as a project stored them. A project set up before a question was added has no answer to it;
 * setup gives it the default. The first two questions were there from the start.
 */
export declare const StoredAnswers: z.ZodObject<{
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
}, z.core.$strip>;
export type StoredAnswers = z.infer<typeof StoredAnswers>;
/** Answers handed to setup in a file: any of the questions, and nothing that is not a question. */
export declare const GivenAnswers: z.ZodObject<{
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
}, z.core.$strict>;
export type GivenAnswers = z.infer<typeof GivenAnswers>;
/** The answers and the harness version they were given to. An answer that is missing is left out of the fingerprint. */
export declare const SettingsAnswers: z.ZodObject<{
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
}, z.core.$strip>;
export type SettingsAnswers = z.infer<typeof SettingsAnswers>;
/** The answers, sealed with a fingerprint of them. */
export declare const Settings: z.ZodObject<{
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
export type Settings = z.infer<typeof Settings>;
