/** A shell script a command runs: its name as the command wrote it, and its text. */
export interface Script {
    name: string;
    text: string;
}
/** True for a file that is a shell script, by its name or by the first line of its text. */
export declare function isShellScript(path: string, text: string): boolean;
/**
 * The shell scripts a command names, found from the project folder: any word of the command that is a shell script file.
 * So `bash save.sh`, `./save.sh` and `source save.sh` are all found, and so is `sh notes.txt`, whatever the file is called. A script that another script runs is not read,
 * nor one named by a path in a variable, or found from a folder the command changes into.
 */
export declare function scriptsRun(command: string, projectDir: string): Script[];
