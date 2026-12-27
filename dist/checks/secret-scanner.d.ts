/** A secret a file seems to hold, as a scanner found it. Never the secret itself. */
export interface SecretFind {
    /** The file, by its place in the project. */
    file: string;
    line: number;
    /** The kind of secret, by the scanner's name for it. */
    kind: string;
    /** The line of the let-through file that lets this find through. */
    entry: string;
}
/** What a scan gives: what it found in every file, or that it did not finish, and so the files are unchecked. */
export type Scanned = {
    finished: true;
    finds: SecretFind[];
} | {
    finished: false;
    why: string;
};
/** What a line of a let-through file is, in the tool's format: a comment comes with its words, without the marks. */
export type LetThroughLine = {
    kind: "blank";
} | {
    kind: "comment";
    words: string;
} | {
    kind: "entry";
} | {
    kind: "wrong";
};
/** What every secret scanner provides. The secret scan knows nothing else of the tool behind it. */
export interface SecretScanner {
    /** The tool's name on the harness's tool list. */
    tool: string;
    /** The file that lets false finds through, by its name in the project's root. */
    letThroughFile: string;
    /** What a line of the let-through file is. */
    lineOf(line: string): LetThroughLine;
    /** A comment line of the let-through file that holds these words. */
    comment(words: string): string;
    /** What a line of the let-through file may be, in words, for a refusal. */
    lineShapes: string;
    /**
     * Scans files of a project, named by their place in it, with the tool's program at its full path.
     * `letThrough` is the lines of the let-through file as git's index holds it, when it does.
     * Throws when the tool answers what the harness does not know.
     */
    scan(program: string, files: readonly string[], projectDir: string, letThrough: readonly string[] | undefined): Scanned;
}
