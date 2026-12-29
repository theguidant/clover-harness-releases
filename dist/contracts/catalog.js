import * as z from "zod";
import { Moment } from "./moment.js";
import { Name } from "./name.js";
import { CommandPrefix } from "./question.js";
/** How an item runs: the name of a check and the options that check declares. */
const Run = z.strictObject({
    check: Name,
    options: z.record(z.string(), z.unknown()),
});
/**
 * The files an item's check reads, as patterns: `*` for any name, `**` for folders at any depth.
 * Left out by an item whose check reads no files.
 */
export const FilePatterns = z.array(z.string().min(1)).min(1);
/**
 * What an item's check relies on the agent to refuse by itself as well, where the agent has a switch of its own for it:
 * a sub-agent that starts another, a sub-agent that is handed the whole conversation.
 * Left out by an item that relies on none.
 */
export const Guard = z.enum(["nested-sub-agents", "whole-conversation"]);
const Guards = z.array(Guard).min(1);
/** One thing the harness can switch on. */
export const CatalogItem = z.strictObject({
    name: Name,
    kind: z.enum(["check", "rule"]),
    /** One line on what it does, for screens. */
    summary: z.string().min(1),
    reason: z.string().min(1),
    example: z.string().min(1),
    /** What a person reads for it where the parts of a feature are switched on and off. */
    label: z.string().min(1),
    /** The feature it is a part of. Left out by an item no project can turn off. */
    feature: Name.optional(),
    /** The items it cannot do without: while one of them is off, so is this one. */
    needs: z.array(Name).min(1).optional(),
    /** True for the item that stands for the checks a project adds itself: while it is off, none of them is on. */
    projectChecks: z.boolean().optional(),
    /** When it runs. Empty for one that only gives rules for the rules file. */
    moments: z.array(Moment),
    files: FilePatterns.optional(),
    guards: Guards.optional(),
    judgedBy: z.enum(["code", "model"]),
    run: Run,
    /** True for a check that refuses also while a project is being brought in line with the harness (decision-164). */
    evenInSetupMode: z.boolean().optional(),
    /** True for a check that needs nothing of the harness's in the folder it looks at, so it also runs in a work folder without it. */
    anywhere: z.boolean().optional(),
    /** True for a check that must pass on the whole project before that time ends. */
    wholeProject: z.boolean().optional(),
});
/** A job the harness does in a project, which the user switches on or off as one (decision-166). Its parts are the items that name it. */
export const Feature = z.strictObject({
    name: Name,
    /** What a person reads for it. */
    label: z.string().min(1),
    about: z.string().min(1),
});
/** A named bundle of items, switched on together. */
export const Template = z.strictObject({
    name: Name,
    /** What the bundle is for, in one line. Shown when setup asks which bundles to switch on. */
    about: z.string().min(1),
    /** True when the bundle is on in every project. */
    always: z.boolean(),
    items: z.array(Name).min(1),
});
/** The layer of the items a project adds itself. No bundle of the catalog may have this name. */
export const PROJECT_LAYER = "project";
/** The files of a faulty example, by their place in the project, with their text. */
const ExampleFiles = z.record(z.string().min(1), z.string());
/**
 * The faulty example of a project's own check (decision-123 point 5): files that hold the fault the check is there to
 * find, written into a copy of the project, and a piece of what the check must say about them. `linked` names folders the
 * copy links to in the project, such as installed packages, which the check's commands need and git does not hold; the
 * commands must only read them.
 */
export const ProjectExample = z.strictObject({
    files: ExampleFiles.refine((files) => Object.keys(files).length > 0, "An example names at least one file."),
    says: z.string().min(1),
    linked: z.array(z.string().min(1)).default([]),
});
/** An item that is on in a project, and the layer that switched it on. */
export const CombinedItem = z.strictObject({
    name: CatalogItem.shape.name,
    /** Why the item exists, for one the catalog does not hold. The catalog says it for its own. */
    reason: CatalogItem.shape.reason.optional(),
    moments: CatalogItem.shape.moments,
    files: CatalogItem.shape.files,
    guards: CatalogItem.shape.guards,
    evenInSetupMode: CatalogItem.shape.evenInSetupMode,
    wholeProject: CatalogItem.shape.wholeProject,
    anywhere: CatalogItem.shape.anywhere,
    run: CatalogItem.shape.run,
    /** The faulty example of a check the project added itself. The catalog keeps those of its own items. */
    example: ProjectExample.optional(),
    layer: z.string().min(1),
});
/**
 * A command the agent never runs, written as its first words, such as "ssh" or "git push --force".
 * A command matches when it starts with these words, as Codex's prefix rules match (its execpolicy).
 */
/**
 * A language a project's files can be written in, known by the endings of its file names, as GitHub's Linguist first
 * tells a language (decision of 2026-12-20, TASK-59).
 */
export const Language = z.strictObject({
    name: Name,
    extensions: z.array(z.string().regex(/^\.[a-z0-9]+$/)).min(1),
    /**
     * The files that hold its tests, as patterns of their place in the project, from the default of its usual test
     * runners, such as Vitest's `*.test.ts`. Empty for a language whose tests have no name of their own.
     */
    tests: z.array(z.string().min(1)),
});
/**
 * What a set lets the agent do on this machine itself (decision-165): the commands that may run when they name an address
 * of this machine, the options that name one, and the texts that can send such a command elsewhere all the same.
 */
export const OnThisMachine = z.strictObject({
    commands: z.array(CommandPrefix).min(1),
    addressOptions: z.array(z.string().startsWith("-")).min(1),
    refusedWith: z.array(z.string().min(1)),
});
/**
 * A set of critical actions: commands the agent never runs in a project that takes the set. It writes the command for
 * the user, who runs it (decisions 36, 100 and 105).
 */
export const CriticalActionSet = z.strictObject({
    name: Name,
    /** What the commands reach, in a few words. Shown when setup asks which sets to take, and in each refusal. */
    about: z.string().min(1),
    commands: z.array(CommandPrefix).min(1),
    /** Left out when no command of the set may run, whatever it reaches. */
    onThisMachine: OnThisMachine.optional(),
});
/**
 * A check's faulty example (decision-123): a known case of the fault an item is there to find, which the item must fire on.
 * `event` is the event the item's check is run on, without the project folder and the agent's name and session, which the
 * harness fills in. `files` are the files of the project it runs in, by their place in it, with their text: a check that
 * reads a commit or a folder keeps every file it needs here. `says` is a piece of what the check must say about the fault,
 * so a check that only fails to run, or finds something else, does not count as firing. `shared` are the files of the
 * harness's shared folder on the machine, for a check that reads one there, such as the user's rules for every project:
 * the example gets a shared folder of its own, and the machine's stays as it is.
 */
export const CheckExample = z.strictObject({
    event: z.looseObject({ moment: Moment }),
    files: ExampleFiles.default({}),
    shared: ExampleFiles.optional(),
    says: z.string().min(1),
});
