import * as z from "zod";
import { MirrorLevel } from "./mirror.js";
import { ChoicesAnswer, CommandsAnswer, CountAnswer, NamesAnswer, OffAnswer, RepositoryAnswer, YesNoAnswer } from "./question.js";
import { BuiltFor } from "./build.js";
import { RiskLevel } from "./risk.js";
/** What a project answered at setup: one answer per setup question. */
export const Answers = z.object({
    activities: ChoicesAnswer,
    agents: ChoicesAnswer,
    /** The sets of critical actions the project takes: commands the agent never runs, and writes for the user to run. */
    criticalActions: ChoicesAnswer,
    /** The project's own commands the agent never runs, each as its first words, such as "kubectl apply" (decision-36). */
    ownCriticalActions: CommandsAnswer,
    /** The models a sub-agent may be started on. */
    subAgentModels: ChoicesAnswer,
    /** How many tool calls a sub-agent may make before it is told to write up what it found. */
    subAgentSteps: CountAnswer,
    /** True when a sub-agent may be handed the whole conversation. */
    subAgentForks: YesNoAnswer,
    /** The parts of the project a task or a test belongs to, such as "checks" (decisions 119 and 127). Empty until the project names them. */
    areas: NamesAnswer,
    /** How much is at stake in the project, which sets where the user's yes is needed (decisions 99 and 144). */
    risk: RiskLevel,
    /** What the project is built for, which sets how much structure its code gets (decision-171). */
    build: BuiltFor,
    /** How much of each task is copied to an issue on the git host (decision-150). */
    mirror: MirrorLevel,
    /** The one repository on the git host the tasks are copied to. None until the owner names it. */
    mirrorRepository: RepositoryAnswer,
    /** The features the project turned off, each with all its parts (decision-166). */
    featuresOff: OffAnswer,
    /** The parts of its other features the project turned off. */
    checksOff: OffAnswer,
});
/**
 * Answers as a project stored them. A project set up before a question was added has no answer to it;
 * setup gives it the default. The first two questions were there from the start.
 */
export const StoredAnswers = Answers.partial({
    criticalActions: true,
    ownCriticalActions: true,
    subAgentModels: true,
    subAgentSteps: true,
    subAgentForks: true,
    areas: true,
    risk: true,
    build: true,
    mirror: true,
    mirrorRepository: true,
    featuresOff: true,
    checksOff: true,
});
/** Answers handed to setup in a file: any of the questions, and nothing that is not a question. */
export const GivenAnswers = z.strictObject(Answers.shape).partial();
/** The answers and the harness version they were given to. An answer that is missing is left out of the fingerprint. */
export const SettingsAnswers = z.object({
    harnessVersion: z.string().min(1),
    ...StoredAnswers.shape,
});
/** The answers, sealed with a fingerprint of them. */
export const Settings = z.strictObject({
    ...SettingsAnswers.shape,
    fingerprint: z.string().min(1),
});
