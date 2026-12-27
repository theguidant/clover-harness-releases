/** What was taken from the lines of a file: from which place on, and up to which. */
interface Taken<T> {
    items: T[];
    from: number;
    upTo: number;
}
/**
 * What is taken from the whole lines of a file from a place on, and the place after the last of them, from where the
 * next reading goes on. A last line without its end is still being written, so it is left for the next reading. A file
 * that is shorter than the place was written anew, and is read from its start. Only what is taken stays in memory.
 */
export declare function wholeLines<T>(path: string, from: number, take: (line: string) => readonly T[]): Taken<T>;
/**
 * A reader of files that only grow, such as a chat's transcript. It keeps what it took from each file, so the next look
 * at one reads only what was added since.
 */
export declare function lineReader<T>(take: (line: string) => readonly T[]): (path: string) => readonly T[];
export {};
