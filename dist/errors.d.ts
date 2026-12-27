export declare function messageOf(error: unknown): string;
/**
 * Data that cannot be used. What is wrong with it is kept apart from where it came from,
 * so a sentence that already names the place does not name it twice.
 */
export declare class Unusable extends Error {
    /** Where the data came from, as the user knows it: a file by its name in the project, or a part of such a file. */
    readonly source: string;
    /** What is wrong, worded to follow the name of the place: "is not JSON: ...". */
    readonly reason: string;
    constructor(
    /** Where the data came from, as the user knows it: a file by its name in the project, or a part of such a file. */
    source: string, 
    /** What is wrong, worded to follow the name of the place: "is not JSON: ...". */
    reason: string, options?: ErrorOptions);
}
/**
 * Why a file's content cannot be used: one wording, and one whole sentence, for every file that fails to read.
 * A reason about a part of the file names that part.
 */
export declare function cannotBeRead(path: string, error: unknown): string;
