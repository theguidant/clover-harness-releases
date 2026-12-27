import type { DocumentHead, KeptTask, TaskQuestion, WorkDecision, WorkDocument } from "../../printed.js";
/** The folders Backlog.md keeps its files in, by the names its `init` offers. A project that names another folder is not covered. */
export declare const OWN_FOLDERS: string[];
/** The project's current documents, by number and title. */
export declare function documentHeadsIn(projectDir: string): DocumentHead[];
/** The file of every document, current or a record, and of every decision, by its place in the project, each kind in the order of its numbers. */
export declare function numberedFilesIn(projectDir: string): {
    id: string;
    file: string;
}[];
/** A document, current or a record, by the number in its head: a file's name may leave it out. Nothing when the project has none with that number. */
export declare function documentIn(projectDir: string, id: string): WorkDocument | undefined;
/** The questions on a task, each under its heading "### Q1", with its answers below it, oldest first. */
export declare function questionsIn(body: string): TaskQuestion[];
/** Every task of the project, outside its archive and drafts, in the order of their numbers. Claims are the harness's to read. */
export declare function tasksIn(projectDir: string): KeptTask[];
/** Every decision of the project, in the order of their numbers, with the text of what was decided. */
export declare function decisionsIn(projectDir: string): WorkDecision[];
/** The current document with this title. Nothing when there is none; an error when there are several. */
export declare function currentDocumentNamed(projectDir: string, title: string): {
    id: string;
    file: string;
} | undefined;
/** The text of the current document with this title, below its head. Nothing when there is none. */
export declare function documentTextIn(projectDir: string, title: string): string | undefined;
/** The project's current documents, as "doc-36 - Work state spec", in the order of their numbers. */
export declare function currentDocumentsIn(projectDir: string): string[];
/** Each task among the files, with its labels, read from the head of its file. Only files in the tasks folder hold a task. */
export declare function taskLabelsIn(projectDir: string, files: readonly string[]): {
    task: string;
    labels: string[];
}[];
/**
 * The Backlog.md command that reads one of its files, by the file's place in the project: a task, a draft, a document,
 * a decision or the config file. Nothing for a file it keeps no record of, such as one in its archive.
 * A file is looked up by the id in its head: its name may leave it out. One whose head holds none is looked up by its
 * whole name, which Backlog.md cannot find, so it is reported.
 */
export declare function viewOf(projectDir: string, file: string): string[] | undefined;
