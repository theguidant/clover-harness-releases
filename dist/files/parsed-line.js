/** One line of a file that holds JSON line by line, parsed. Nothing for a line that is not JSON, such as one still being written. */
export function parsedLine(line) {
    try {
        const parsed = JSON.parse(line);
        return parsed;
    }
    catch {
        return undefined;
    }
}
