import { closeSync, fstatSync, openSync, readSync } from "node:fs";
/** The end of a file as text, so a file of any size can be looked at. `whole` says that it is all of the file. */
export function fileEnd(path, bytes) {
    const fd = openSync(path, "r");
    try {
        const { size } = fstatSync(fd);
        const part = Buffer.alloc(Math.min(bytes, size));
        const read = readSync(fd, part, 0, part.length, size - part.length);
        return { text: part.subarray(0, read).toString("utf8"), whole: part.length === size };
    }
    finally {
        closeSync(fd);
    }
}
/** The whole lines at the end of a file. The first one is dropped when the reading starts inside it. */
export function lastLines(path, bytes) {
    const { text, whole } = fileEnd(path, bytes);
    const lines = text.split("\n");
    return (whole ? lines : lines.slice(1)).filter((line) => line.trim() !== "");
}
/** How much of a file is read at a time, looking for the end of a line. */
const CHUNK_BYTES = 64 * 1024;
/** The first whole lines of a file, up to `count` of them. Reads no further than it has to. A last line with no end yet is left out. */
export function firstLines(path, count) {
    const fd = openSync(path, "r");
    try {
        const read = [];
        let ends = 0;
        for (;;) {
            const chunk = Buffer.alloc(CHUNK_BYTES);
            const got = chunk.subarray(0, readSync(fd, chunk, 0, CHUNK_BYTES, null));
            read.push(got);
            ends += got.filter((byte) => byte === 0x0a).length;
            if (got.length === 0 || ends >= count) {
                return Buffer.concat(read).toString("utf8").split("\n").slice(0, Math.min(ends, count));
            }
        }
    }
    finally {
        closeSync(fd);
    }
}
