/** How many bytes the file names of one command may take together. The shortest limit of a system for one command is about 32,000. */
export declare const NAMES_ROOM = 20000;
/**
 * Stops on a file a tool answered for that it was not handed. A tool is handed files by name, in parts, and
 * an answer about any other file is one the harness did not ask for and cannot place.
 */
export declare function mustBeHanded(who: string, handed: readonly string[], file: string): void;
/** The names in parts, each short enough to be named in one command, in their order. No names, no part. */
export declare function partsOf(names: readonly string[]): string[][];
