import * as z from "zod";
import type { Condition } from "../conditions/condition.js";
import type { DocumentHead, KeptTask, TaskQuestion, WorkDecision, WorkDocument } from "../printed.js";
import type { ToolSource } from "../tools/tool-source.js";
/**
 * The tool a project keeps its work in: its tasks, documents and decisions, as files in the project.
 * The harness names it only through this interface. Each method is handed the tool's program by its full path.
 */
export interface WorkState {
    /** The tool's name on the harness's tool list. */
    tool: string;
    /** The tool's name, as a person knows it. */
    label: string;
    /** Whether the project keeps its work in the tool already. Reads only. */
    started(program: string, projectDir: string): boolean;
    /** Starts the tool in the project. Does nothing to what is there already. */
    start(program: string, projectDir: string): void;
    /** Whether the tool's files in the project are of an earlier version than the harness works with. Reads only, and runs no program: the tool's own commands may upgrade them. */
    filesOutdated(projectDir: string): boolean;
    /** Brings the tool's files in the project to the version the harness works with. */
    upgradeFiles(program: string, projectDir: string): void;
    /** The folders of the project the tool keeps its files in, as absolute paths. */
    folders(projectDir: string): string[];
    /** Whether a file, by its place in the project, is one the tool keeps itself and changes only through its commands. */
    owns(path: string): boolean;
    /** How the tool writes a task's number in this project. Reads only. */
    taskNumber(projectDir: string): TaskNumber;
    /** Whether a task with this status is done. */
    done(status: string): boolean;
    /** The tasks someone is working on now, with what a fresh session needs to pick each one up. Reads only, from the files. */
    inProgress(projectDir: string): TaskNow[];
    /** The project's current documents, one line each: every document outside the folders for records and source notes (decision-126). Reads only. */
    currentDocuments(projectDir: string): string[];
    /** Every task outside the tool's archive and drafts, in the order of their numbers. Claims are the harness's to read from the comments. Reads only. */
    tasks(projectDir: string): KeptTask[];
    /** Every decision, in the order of their numbers. Reads only. */
    decisions(projectDir: string): WorkDecision[];
    /** The current documents, by number and title, in the order of their numbers. Reads only. */
    documents(projectDir: string): DocumentHead[];
    /** A document, current or a record, by its number. Nothing when there is none. Reads only. */
    document(projectDir: string, id: string): WorkDocument | undefined;
    /** The file of every document, current or a record, and of every decision, by its place in the project. Reads only. */
    numberedFiles(projectDir: string): {
        id: string;
        file: string;
    }[];
    /**
     * What the tool finds wrong in the project's work state, in its own words, and each of the given files that it cannot
     * read (decisions 129 and 130). Empty when all is right. Reads only.
     */
    faults(program: string, projectDir: string, files: readonly string[]): string[];
    /** The labels the tool offers for tasks in the project, in its own order. None in a project that has not started it. Reads only. */
    labels(projectDir: string): string[];
    /** Puts this list in place of the labels the tool offers for tasks in the project. */
    keepLabels(projectDir: string, labels: readonly string[]): void;
    /** The statuses a decision can have in the project, in the tool's own order. Reads only. */
    decisionStatuses(projectDir: string): string[];
    /** Puts this list in place of the statuses a decision can have in the project. */
    keepDecisionStatuses(projectDir: string, statuses: readonly string[]): void;
    /** Each task among the files, by its number, with its labels. A file that holds no task is left out. Reads only. */
    taskLabels(projectDir: string, files: readonly string[]): TaskLabels[];
    /** The arguments of the tool's command that adds a label to a task, for the agent to read. */
    addLabelArgs(task: string, label: string): string[];
    /** The arguments of the tool's command that makes a task with a title, a description and labels. */
    createTaskArgs(title: string, description: string, labels: readonly string[]): string[];
    /** The task whose status a run of the tool with these arguments sets. Nothing for a run that sets no task's status. */
    statusChangeOf(args: readonly string[]): string | undefined;
    /** The same arguments, with this name for who makes the change where the tool keeps one and they name nobody. The name is asked for only then. */
    signed(args: readonly string[], author: () => string): string[];
    /** The task a run of the tool with these arguments marks Done, and what the run gives it on the way. Nothing for any other run. */
    closingOf(args: readonly string[]): Closing | undefined;
    /** The task a run of the tool with these arguments sets in progress. Nothing for any other run. */
    startingOf(args: readonly string[]): string | undefined;
    /** The comments a run of the tool with these arguments adds to a task. None for a run that adds none. */
    addedComments(args: readonly string[]): string[];
    /** The tool's options that give a task what marking it Done needs, as the agent types them (decision-78). */
    closingOptions: ClosingOptions;
    /** What the harness reads of a task: who holds it, and what its end report names. Reads only. */
    taskState(program: string, projectDir: string, task: string): TaskState;
    /** Puts these in place of the owners of a task. */
    setOwners(program: string, projectDir: string, task: string, owners: readonly string[]): void;
    /** Marks a task done, with this comment, in the name of this person when it is known. */
    finishTask(program: string, projectDir: string, task: string, comment: string, author: string | undefined): void;
    /** Adds a comment to a task. */
    comment(program: string, projectDir: string, task: string, text: string): void;
    /** The questions, answered or not, in the text of a task's file. For the file as it was before a change. */
    questionsOf(text: string): TaskQuestion[];
    /** Answers an open question on a task, in the name of this person when it is known. */
    answerTaskQuestion(program: string, projectDir: string, question: {
        task: string;
        number: number;
    }, text: string, author: string | undefined): void;
    /** Adds text to the end of a task's final summary, after what the agent wrote there. */
    appendSummary(program: string, projectDir: string, task: string, text: string): void;
    /** The text of the project's current document with this title. Nothing when it has none. Reads only. */
    documentText(projectDir: string, title: string): string | undefined;
    /** Creates a current document with this title and text. */
    createDocument(program: string, projectDir: string, title: string, text: string): void;
    /** Creates a task that is still to do. */
    createTask(program: string, projectDir: string, task: NewTask): void;
    /** Puts this text in place of the text of the project's current document with this title. */
    updateDocument(program: string, projectDir: string, title: string, text: string): void;
    /** Gives a decision this status, and this text in place of what was decided when there is one. */
    setDecisionStatus(program: string, projectDir: string, id: string, status: string, decision?: string): void;
}
/** A task the harness creates: its title, what it is about, and what must be true when it is done, one line each. */
export declare const NewTask: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    criteria: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type NewTask = z.infer<typeof NewTask>;
/** The statuses the harness gives a decision, as decision records name them. */
export declare const DECISION_STATUS: {
    readonly proposed: "proposed";
    readonly accepted: "accepted";
    readonly rejected: "rejected";
    readonly deferred: "deferred";
};
/** What a task needs before it is marked Done (decision-78): each true when the task has it or the run gives it. */
export interface ClosingParts {
    /** What changed, why, how it was checked and what is left. */
    summary: boolean;
    /** Something that points to the result, such as a file or an address. */
    references: boolean;
    /** A linked record, which a research or investigation task needs. */
    record: boolean;
}
/** What to add to the command that marks a task Done to give it each part, to tick a criterion by its number, to add a comment and to leave a criterion open, as the agent types them. */
export interface ClosingOptions extends Record<keyof ClosingParts, string> {
    tick: string;
    comment: (text: string) => string;
    /** What lets the tool mark a task Done while criteria of it are open. */
    openCriteria: string;
}
/** The task a run marks Done, and what the run gives it. */
export interface Closing {
    task: string;
    gives: ClosingParts;
    /** The numbers of the acceptance criteria it ticks. */
    ticks: number[];
    /** The comments it adds. */
    comments: string[];
}
/** What the harness reads of a task, to know who holds it (decision-128), to build its end report (decision-133) and to let it be marked Done (decision-78). */
export interface TaskState {
    /** Its number, as the tool writes it, such as "TASK-12". */
    id: string;
    title: string;
    labels: string[];
    /** Who works on it or worked on it, each as the tool writes it, such as "@octo-user". */
    owners: string[];
    inProgress: boolean;
    done: boolean;
    /** What the task already has of the parts marking it Done needs. Whether a reference counts depends on when it was added. */
    has: Omit<ClosingParts, "references">;
    /** How many references it has. */
    references: number;
    /** True for a research or investigation task, which needs a linked record (decision-78). */
    research: boolean;
    criteria: {
        text: string;
        checked: boolean;
    }[];
    /** In the order they were written, each with its time in ISO form. */
    comments: {
        text: string;
        time: string;
    }[];
}
/** A task's number and its labels. */
interface TaskLabels {
    task: string;
    labels: string[];
}
/** The label that names an area. */
export declare function areaLabel(area: string): string;
/**
 * That the labels the tool offers for tasks hold the project's areas, as one more thing setup keeps right and the check
 * command reports (decision-127). The project's own labels that name no area stay, in their order, and the areas follow.
 * An area label that is no longer in the list is taken out.
 */
export declare function areaLabelsKept(workState: WorkState, areas: readonly string[]): Condition;
/** That a decision can have each status the harness gives one. The project's own statuses stay, and the missing ones follow. */
export declare function decisionStatusesKept(workState: WorkState): Condition;
/** A task's number, in the form one project's tool writes it. */
interface TaskNumber {
    /** Whether a text starts with the number of a task. */
    startsText: (text: string) => boolean;
    /** Whether a text names the number of a task anywhere in it. */
    inText: (text: string) => boolean;
    /** The task number a text starts with, such as a commit's subject. Nothing when it starts with none. */
    startOf: (text: string) => string | undefined;
    /** A task's number, for an example the agent reads. */
    example: string;
}
/** A task someone is working on now, as a fresh session is told about it. */
export interface TaskNow {
    /** Its number and title, such as "TASK-12 - Fix export". */
    name: string;
    /** Its acceptance criteria not yet met. */
    openCriteria: string[];
    /** Its last comment, when it has any, with the day it was written (YYYY-MM-DD): null when the comment names no time, as one written by hand. */
    lastComment?: {
        day: string | null;
        text: string;
    };
}
/**
 * That the project keeps its work in the tool, as one more thing setup keeps right and the check command reports.
 * Before the tools are installed it cannot ask the tool. It then reports the work state as not started, and setup
 * asks again once the tools are in place, which they are by then.
 * Files of an earlier version come first: the tool may upgrade them with any command, also one that only asks, and then
 * nothing says that they changed.
 */
export declare function workStateStarted(workState: WorkState, tools: ToolSource): Condition;
export {};
