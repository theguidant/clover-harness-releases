/** The folder the harness keeps its own files in, inside a project. */
export declare const HARNESS_DIR = ".harness";
/** The first comment line of every file of its own the harness writes where the format takes a comment. */
export declare const WRITTEN_BY = "# Written by Clover Harness. Change it through the harness's setup command.";
/** A file setup keeps right. The path is relative to the project, with forward slashes. */
export interface PlannedFile {
    path: string;
    /** True when the whole file is the harness's. False when the project keeps content of its own in it. */
    whole: boolean;
    /**
     * The file's text as it must be, given the text that is there now. Nothing when the file need not exist.
     * Gives back the very text it was handed when the harness's part of it is already right.
     */
    merge(existing: string | undefined): string | undefined;
    /** The harness's part of a text, or nothing when the text holds none. The lock keeps its fingerprint. */
    part(text: string): string | undefined;
    /**
     * For a whole file: true when a text setup did not write holds nothing a project could lose.
     * Such a file is not in the way. Without this, every file setup did not write is.
     */
    empty?(text: string): boolean;
}
/**
 * A file that is the harness's from the first character to the last.
 * `empty` says when a file that was there before holds nothing, for a kind of file some tool writes an empty copy of.
 */
export declare function wholeFile(path: string, content: string, empty?: (text: string) => boolean): PlannedFile;
/** How one kind of shared file is read and written. */
interface SharedFormat {
    /** The harness's part of a text, written the same way wherever the project put it. Nothing when there is none. */
    part(text: string): string | undefined;
    /** The harness's part as it must be, written that same way. Nothing when the harness wants none in this file. */
    wanted: string | undefined;
    /** The text with the harness's part as it must be and the rest as it is. Nothing when nothing would be left. */
    withPart(existing: string | undefined): string | undefined;
}
/** A file the project also writes in. Setup changes the harness's part and nothing else. */
export declare function sharedFile(path: string, format: SharedFormat): PlannedFile;
/** Stops when the project folder is not there, so nothing is ever written into a folder made by mistake. */
export declare function requireProject(projectDir: string): void;
export {};
