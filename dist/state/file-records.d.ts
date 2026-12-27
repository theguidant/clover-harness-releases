/**
 * Which record is meant. The files that passed are kept per working folder: every agent that works there shares them.
 * The files a failing check let an agent finish with are kept per session: another agent still answers for them.
 * The two are never mixed: only the first is proof. Of one item of a project, with a text that differs whenever what its check judges by differs.
 */
interface RecordKey {
    record: "passes" | {
        letGoIn: string;
    };
    projectDir: string;
    item: string;
    basis: string;
}
/** Files next to what a record notes of them. */
interface Compared {
    /** The files the record does not hold as they are now. */
    open: string[];
    /** Notes these files in the record, as they were when compared. */
    note(files: readonly string[]): void;
}
/** The fingerprint of a file's bytes, or nothing when the system will not open it. */
export declare function fingerprint(projectDir: string, file: string): string | undefined;
/**
 * Sets files next to a record: it holds a file only with the very bytes the file has now.
 * A file that changes before it is noted is not noted, because nobody knows which text the check read.
 */
export declare function compareFiles(key: RecordKey, files: readonly string[]): Compared;
/** Whether a check already passed on the project as its files are now, and how to note that it did. */
export interface ProjectPass {
    held: boolean;
    /** Notes that it passed on the files as they were when asked. Files that changed since are not noted: nobody knows which text it read. */
    note(): void;
}
/**
 * The pass of a check that judges the whole project. `judged` differs whenever what it runs does, so two moments or two tasks
 * that run the same thing share one pass. `files` gives every file its outcome depends on: a new one, one that is gone and
 * one with other bytes each make another state.
 */
export declare function projectPass(projectDir: string, judged: string, files: () => readonly string[]): ProjectPass;
export {};
