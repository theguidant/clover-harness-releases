import { closeSync, fstatSync, openSync, readSync } from "node:fs";
/** How much is read at once, so a file of hundreds of megabytes never has to fit in memory as one text. */
const PART_BYTES = 8 * 1024 * 1024;
const LINE_END = 0x0a;
/**
 * What is taken from the whole lines of a file from a place on, and the place after the last of them, from where the
 * next reading goes on. A last line without its end is still being written, so it is left for the next reading. A file
 * that is shorter than the place was written anew, and is read from its start. Only what is taken stays in memory.
 */
export function wholeLines(path, from, take) {
    const items = [];
    const fd = openSync(path, "r");
    try {
        const size = fstatSync(fd).size;
        const start = from > size ? 0 : from;
        let upTo = start;
        let at = start;
        let rest = Buffer.alloc(0);
        while (at < size) {
            const part = Buffer.alloc(Math.min(PART_BYTES, size - at));
            const read = readSync(fd, part, 0, part.length, at);
            if (read === 0) {
                break;
            }
            at += read;
            const text = Buffer.concat([rest, part.subarray(0, read)]);
            const end = text.lastIndexOf(LINE_END) + 1;
            if (end > 0) {
                for (const line of text.subarray(0, end - 1).toString("utf8").split("\n")) {
                    if (line !== "") {
                        items.push(...take(line));
                    }
                }
            }
            upTo += end;
            rest = text.subarray(end);
        }
        return { items, from: start, upTo };
    }
    finally {
        closeSync(fd);
    }
}
/**
 * A reader of files that only grow, such as a chat's transcript. It keeps what it took from each file, so the next look
 * at one reads only what was added since.
 */
export function lineReader(take) {
    const read = new Map();
    return (path) => {
        const before = read.get(path);
        const added = wholeLines(path, before?.upTo ?? 0, take);
        const now = before === undefined || added.from === 0 ? added : { ...added, items: [...before.items, ...added.items] };
        read.set(path, now);
        return now.items;
    };
}
