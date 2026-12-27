/** What a linter found in a text: the rule that fired, by the linter's name for it, and what to tell the writer. */
export interface Finding {
    rule: string;
    message: string;
}
/** A finding in a file, with the line it is on. */
export interface FileFinding extends Finding {
    file: string;
    line: number;
}
/** A file the linter did not read, and why. Such a file is unchecked. */
export interface Unread {
    file: string;
    why: string;
}
/** What the linter found in files, and the files it did not read. */
export interface FilesRead {
    findings: FileFinding[];
    unread: Unread[];
}
/** What every prose linter provides. The prose checks know nothing else of the tool behind it. */
export interface ProseLinter {
    /** The tool's name on the harness's tool list. */
    tool: string;
    /** Reads Markdown text against the rules of one file, with the tool's program at its full path. */
    read(program: string, text: string, rulesFile: string): Finding[];
    /** Reads files of a project, named by their place in it, against the rules of one file. */
    readFiles(program: string, files: readonly string[], rulesFile: string, projectDir: string): FilesRead;
}
