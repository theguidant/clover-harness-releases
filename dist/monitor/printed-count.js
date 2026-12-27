import { stripVTControlCharacters } from "node:util";
/** The terminal code by which a program announces its progress, after its escape character: ]9;4;state;percent. State 1 is a percentage. */
const ANNOUNCED = /\]9;4;1;(\d{1,3})/g;
const PERCENT = /(?<![\d.])(\d{1,3}(?:\.\d+)?) ?%/g;
/** An amount with its unit when it has one, such as 1.2, 412 or 3.5 GB. */
const AMOUNT = String.raw `(\d+(?:\.\d+)?) ?([KMGT]i?B|kB|B)?`;
/** Two amounts as programs print them: 412/800, 412 of 800 files, 1.2/4.0 GB. A path or a date has more around it. */
const PAIR = new RegExp(String.raw `(?<![^\s[(])${AMOUNT}(?:/| / | of )${AMOUNT}(?: ([a-z]+))?(?![^\s\]),.:;])`, "g");
/** curl's own meter prints its percentage first and without a sign: 45 1200M 45 540M. */
const CURL_METER = /^\s*(\d{1,3})\s+[\d.]+[kMGTP]?\s+\d{1,3}\s+[\d.]+[kMGTP]?\s/;
function outOf100(percent) {
    const done = Number(percent);
    return percent === undefined || done > 100 ? undefined : { done, total: 100, unit: "%" };
}
/** The last pair on a line. Two amounts of different units, or more done than there is, are something else. */
function pairOn(line) {
    const [, done, of, total, unit, word] = [...line.matchAll(PAIR)].at(-1) ?? [];
    const pair = { done: Number(done), total: Number(total), unit: unit ?? word ?? null };
    return done === undefined || (of !== undefined && of !== unit) || pair.total < 2 || pair.done > pair.total ? undefined : pair;
}
function countOn(line) {
    const shown = stripVTControlCharacters(line);
    return (pairOn(shown) ??
        outOf100([...line.matchAll(ANNOUNCED)].at(-1)?.[1] ?? [...shown.matchAll(PERCENT)].at(-1)?.[1] ?? CURL_METER.exec(shown)?.[1]));
}
/** A program that draws one line over and over ends each drawing with a carriage return, so those count as lines too. */
const linesIn = (text) => text.split(/[\r\n]+/);
/** The last line that shows anything, as a terminal shows it. */
export function lastPrinted(text) {
    return linesIn(text)
        .map((line) => stripVTControlCharacters(line).trim())
        .findLast((line) => line !== "");
}
/** How far a command says it is, read from the end of what it printed. The last line that says so counts. */
export function printedCount(text) {
    for (const line of linesIn(text).toReversed()) {
        const count = countOn(line);
        if (count !== undefined) {
            return count;
        }
    }
    return undefined;
}
