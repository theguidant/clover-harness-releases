export function messageOf(error) {
    return error instanceof Error ? error.message : String(error);
}
/**
 * Data that cannot be used. What is wrong with it is kept apart from where it came from,
 * so a sentence that already names the place does not name it twice.
 */
export class Unusable extends Error {
    source;
    reason;
    constructor(
    /** Where the data came from, as the user knows it: a file by its name in the project, or a part of such a file. */
    source, 
    /** What is wrong, worded to follow the name of the place: "is not JSON: ...". */
    reason, options) {
        super(`${source} ${reason}`, options);
        this.source = source;
        this.reason = reason;
    }
}
/**
 * Why a file's content cannot be used: one wording, and one whole sentence, for every file that fails to read.
 * A reason about a part of the file names that part.
 */
export function cannotBeRead(path, error) {
    const why = error instanceof Unusable ? `${error.source === path ? "it" : error.source} ${error.reason}` : messageOf(error);
    return `${path} cannot be read: ${why}.`;
}
