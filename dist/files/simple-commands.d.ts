/** Shells that run the text after `-c`, such as `bash -lc "..."`, or the file they are handed. */
export declare const SHELLS: Set<string>;
/** A program as it is named: without its folder and without `.exe`. Windows and PowerShell ignore case, so case is dropped. */
export declare function programName(word: string): string;
/**
 * Every simple command a command line runs, each as its words from the program on: split at `;`, `&&`, `||`, `|`, line ends and
 * subshells, and read into the text handed to a shell by `-c`, into what is started inside a container and into command substitutions in double quotes.
 * A command a variable holds, or one a script runs, is not found here.
 */
export declare function simpleCommands(text: string): string[][];
