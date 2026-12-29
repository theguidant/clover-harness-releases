import * as z from "zod";
/**
 * The files an item's check reads, as patterns: `*` for any name, `**` for folders at any depth.
 * Left out by an item whose check reads no files.
 */
export declare const FilePatterns: z.ZodArray<z.ZodString>;
/**
 * What an item's check relies on the agent to refuse by itself as well, where the agent has a switch of its own for it:
 * a sub-agent that starts another, a sub-agent that is handed the whole conversation.
 * Left out by an item that relies on none.
 */
export declare const Guard: z.ZodEnum<{
    "nested-sub-agents": "nested-sub-agents";
    "whole-conversation": "whole-conversation";
}>;
export type Guard = z.infer<typeof Guard>;
/** One thing the harness can switch on. */
export declare const CatalogItem: z.ZodObject<{
    name: z.ZodString;
    kind: z.ZodEnum<{
        check: "check";
        rule: "rule";
    }>;
    summary: z.ZodString;
    reason: z.ZodString;
    example: z.ZodString;
    label: z.ZodString;
    feature: z.ZodOptional<z.ZodString>;
    needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    projectChecks: z.ZodOptional<z.ZodBoolean>;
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
    judgedBy: z.ZodEnum<{
        code: "code";
        model: "model";
    }>;
    run: z.ZodObject<{
        check: z.ZodString;
        options: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    }, z.core.$strict>;
    evenInSetupMode: z.ZodOptional<z.ZodBoolean>;
    anywhere: z.ZodOptional<z.ZodBoolean>;
    wholeProject: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strict>;
export type CatalogItem = z.infer<typeof CatalogItem>;
/** A job the harness does in a project, which the user switches on or off as one (decision-166). Its parts are the items that name it. */
export declare const Feature: z.ZodObject<{
    name: z.ZodString;
    label: z.ZodString;
    about: z.ZodString;
}, z.core.$strict>;
export type Feature = z.infer<typeof Feature>;
/** A named bundle of items, switched on together. */
export declare const Template: z.ZodObject<{
    name: z.ZodString;
    about: z.ZodString;
    always: z.ZodBoolean;
    items: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type Template = z.infer<typeof Template>;
/** The layer of the items a project adds itself. No bundle of the catalog may have this name. */
export declare const PROJECT_LAYER = "project";
/**
 * The faulty example of a project's own check (decision-123 point 5): files that hold the fault the check is there to
 * find, written into a copy of the project, and a piece of what the check must say about them. `linked` names folders the
 * copy links to in the project, such as installed packages, which the check's commands need and git does not hold; the
 * commands must only read them.
 */
export declare const ProjectExample: z.ZodObject<{
    files: z.ZodRecord<z.ZodString, z.ZodString>;
    says: z.ZodString;
    linked: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strict>;
export type ProjectExample = z.infer<typeof ProjectExample>;
/** An item that is on in a project, and the layer that switched it on. */
export declare const CombinedItem: z.ZodObject<{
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
}, z.core.$strict>;
export type CombinedItem = z.infer<typeof CombinedItem>;
/**
 * A command the agent never runs, written as its first words, such as "ssh" or "git push --force".
 * A command matches when it starts with these words, as Codex's prefix rules match (its execpolicy).
 */
/**
 * A language a project's files can be written in, known by the endings of its file names, as GitHub's Linguist first
 * tells a language (decision of 2026-12-20, TASK-59).
 */
export declare const Language: z.ZodObject<{
    name: z.ZodString;
    extensions: z.ZodArray<z.ZodString>;
    tests: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type Language = z.infer<typeof Language>;
/**
 * What a set lets the agent do on this machine itself (decision-165): the commands that may run when they name an address
 * of this machine, the options that name one, and the texts that can send such a command elsewhere all the same.
 */
export declare const OnThisMachine: z.ZodObject<{
    commands: z.ZodArray<z.ZodString>;
    addressOptions: z.ZodArray<z.ZodString>;
    refusedWith: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type OnThisMachine = z.infer<typeof OnThisMachine>;
/**
 * A set of critical actions: commands the agent never runs in a project that takes the set. It writes the command for
 * the user, who runs it (decisions 36, 100 and 105).
 */
export declare const CriticalActionSet: z.ZodObject<{
    name: z.ZodString;
    about: z.ZodString;
    commands: z.ZodArray<z.ZodString>;
    onThisMachine: z.ZodOptional<z.ZodObject<{
        commands: z.ZodArray<z.ZodString>;
        addressOptions: z.ZodArray<z.ZodString>;
        refusedWith: z.ZodArray<z.ZodString>;
    }, z.core.$strict>>;
}, z.core.$strict>;
export type CriticalActionSet = z.infer<typeof CriticalActionSet>;
/**
 * A check's faulty example (decision-123): a known case of the fault an item is there to find, which the item must fire on.
 * `event` is the event the item's check is run on, without the project folder and the agent's name and session, which the
 * harness fills in. `files` are the files of the project it runs in, by their place in it, with their text: a check that
 * reads a commit or a folder keeps every file it needs here. `says` is a piece of what the check must say about the fault,
 * so a check that only fails to run, or finds something else, does not count as firing. `shared` are the files of the
 * harness's shared folder on the machine, for a check that reads one there, such as the user's rules for every project:
 * the example gets a shared folder of its own, and the machine's stays as it is.
 */
export declare const CheckExample: z.ZodObject<{
    event: z.ZodObject<{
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
    }, z.core.$loose>;
    files: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodString>>;
    shared: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    says: z.ZodString;
}, z.core.$strict>;
export type CheckExample = z.infer<typeof CheckExample>;
