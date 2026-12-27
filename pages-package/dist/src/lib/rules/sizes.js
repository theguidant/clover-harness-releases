import { m } from "../../paraglide/messages.js";
/** The units a size is shown in, largest first, each with its bytes. */
const UNITS = [
    { unit: "gigabyte", bytes: 1e9 },
    { unit: "megabyte", bytes: 1e6 },
    { unit: "kilobyte", bytes: 1e3 },
    { unit: "byte", bytes: 1 },
];
export function sizeWord(bytes) {
    const { unit, bytes: each } = UNITS.find((known) => bytes >= known.bytes) ?? { unit: "byte", bytes: 1 };
    return new Intl.NumberFormat(undefined, { style: "unit", unit, maximumFractionDigits: 1 }).format(bytes / each);
}
/** How much the logs of a project's applications take, and since when they are kept. */
export function logsWord({ files, bytes, oldest }) {
    if (oldest === null) {
        return m.logs_none();
    }
    const size = sizeWord(bytes);
    const since = m.logs_oldest({ date: new Date(oldest).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) });
    return `${files === 1 ? m.logs_size_one({ size }) : m.logs_size({ count: files, size })}. ${since}`;
}
