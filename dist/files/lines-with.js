import { closeSync, fstatSync, openSync, readSync } from "node:fs";
/** How much is read at once, so a file of hundreds of megabytes never has to fit in memory. */
const PART_BYTES = 4 * 1024 * 1024;
const LINE_END = Buffer.from("\n");
function partOf(fd, from, to) {
    const part = Buffer.alloc(Math.max(0, to - from));
    return part.subarray(0, readSync(fd, part, 0, part.length, from));
}
/** The last place before `end` where the words start. */
function lastPlace(fd, words, end) {
    for (let to = end; to > 0; to -= PART_BYTES) {
        const from = Math.max(0, to - PART_BYTES);
        // Words that start in this part may end in the next one.
        const at = partOf(fd, from, to + words.length - 1).lastIndexOf(words);
        if (at !== -1) {
            return from + at;
        }
    }
    return undefined;
}
/** Where the line that holds a place ends. */
function lineEnd(fd, place, size) {
    for (let from = place; from < size; from += PART_BYTES) {
        const at = partOf(fd, from, Math.min(size, from + PART_BYTES)).indexOf(LINE_END);
        if (at !== -1) {
            return from + at;
        }
    }
    return size;
}
/** The lines of a file that hold these words, the last one first. What nobody asks for is never read. */
export function* linesWith(path, words) {
    const wanted = Buffer.from(words);
    const fd = openSync(path, "r");
    try {
        const { size } = fstatSync(fd);
        let place = lastPlace(fd, wanted, size);
        while (place !== undefined) {
            const start = (lastPlace(fd, LINE_END, place) ?? -1) + 1;
            yield partOf(fd, start, lineEnd(fd, place, size)).toString("utf8");
            place = lastPlace(fd, wanted, start);
        }
    }
    finally {
        closeSync(fd);
    }
}
