import { appendFileSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { EARLIER_PART_MARKS } from "../earlier-names.js";
/** The project's rules file: the shared instructions file most coding agents read, at the top of the project (decisions 27 and 134). */
export const RULES_FILE = "AGENTS.md";
/** Where the harness's part of the rules file starts and ends, the way Backlog.md marks its own part of the same file. */
export const PART_START = "<!-- CLOVER-HARNESS RULES START -->";
export const PART_END = "<!-- CLOVER-HARNESS RULES END -->";
/** The marks this version writes, and those an earlier one left: setup puts the part back with its own marks. */
const KNOWN_MARKS = [{ start: PART_START, end: PART_END }, EARLIER_PART_MARKS];
/** Where the harness's part stands in a text, its start and the index just past its end, and what is between its markers. Or a reason it cannot be found. */
function placeIn(text) {
    const [marks, others] = KNOWN_MARKS.filter((known) => text.includes(known.start) || text.includes(known.end));
    if (marks === undefined) {
        return undefined;
    }
    const start = text.indexOf(marks.start);
    const end = text.indexOf(marks.end);
    if (others !== undefined || start === -1 || end === -1 || end < start || text.includes(marks.start, start + 1) || text.includes(marks.end, end + 1)) {
        return {
            broken: `${RULES_FILE} holds the harness's markers out of order or more than once. Leave one ${marks.start} and one ${marks.end} after it, or take both out.`,
        };
    }
    return { start, end: end + marks.end.length, inside: text.slice(start + marks.start.length, end).trim() };
}
/** The harness's part of the project's rules file, between its markers. Nothing when the file or the part is not there. */
export function rulesPartIn(projectDir) {
    const path = join(projectDir, RULES_FILE);
    if (!existsSync(path)) {
        return undefined;
    }
    const text = readFileSync(path, "utf8");
    const place = placeIn(text);
    if (place !== undefined && "broken" in place) {
        throw new Error(place.broken);
    }
    return place?.inside;
}
/**
 * That the project's rules file, AGENTS.md, holds the harness's part as given (decision-27), for every agent that reads
 * the file. Setup writes the part between its markers and leaves the rest of the file alone; it makes the file when there is none.
 */
export function rulesFileKept(part) {
    return (projectDir) => {
        const path = join(projectDir, RULES_FILE);
        if (!existsSync(path)) {
            return {
                text: `The project has no ${RULES_FILE}, the file every agent reads for its rules.`,
                fix: { done: `created ${RULES_FILE} with the harness's rules`, apply: () => { writeFileSync(path, `${part}\n`); } },
            };
        }
        const text = readFileSync(path, "utf8");
        const place = placeIn(text);
        if (place !== undefined && "broken" in place) {
            return { text: place.broken };
        }
        if (place === undefined) {
            const before = text === "" ? "" : text.endsWith("\n") ? "\n" : "\n\n";
            return {
                text: `${RULES_FILE} does not hold the harness's rules.`,
                fix: { done: `added the harness's rules to ${RULES_FILE}`, apply: () => { writeFileSync(path, `${text}${before}${part}\n`); } },
            };
        }
        if (text.slice(place.start, place.end).replace(/\r\n/g, "\n") === part) {
            return undefined;
        }
        return {
            text: `The harness's rules in ${RULES_FILE} differ from the harness's own.`,
            fix: {
                done: `put the harness's rules in ${RULES_FILE} back as the harness has them`,
                apply: () => { writeFileSync(path, `${text.slice(0, place.start)}${part}${text.slice(place.end)}`); },
            },
        };
    };
}
/** The lines of a text, whether they end in a line feed or in a carriage return and a line feed. */
const linesOf = (text) => text.split(/\r?\n/);
/**
 * That an agent that reads the rules file only through a file of its own finds the line that points to it there, as one
 * more thing setup keeps right and the check command reports. Setup adds the line at the end of the file, and makes the
 * file when there is none. Nothing to keep for an agent that reads the rules file by itself.
 */
export function rulesFileRead(agent) {
    if (agent.readsRulesBy === undefined) {
        return [];
    }
    const { file, line } = agent.readsRulesBy(RULES_FILE);
    return [
        (projectDir) => {
            const path = join(projectDir, file);
            const text = existsSync(path) ? readFileSync(path, "utf8") : undefined;
            if (text !== undefined && linesOf(text).includes(line)) {
                return undefined;
            }
            return {
                text: `${file} does not hold the line ${line}, so ${agent.label} does not read the project's rules in ${RULES_FILE}.`,
                fix: {
                    done: `added the line ${line} to ${file}, so ${agent.label} reads the project's rules in ${RULES_FILE}`,
                    apply: () => {
                        const before = text === undefined || text === "" || text.endsWith("\n") ? "" : "\n";
                        appendFileSync(path, `${before}${line}\n`);
                    },
                },
            };
        },
    ];
}
/**
 * That the project's rules file holds no part of the harness's, for a project where nothing gives rules. Setup takes the
 * part out and leaves the rest. A file with nothing else in it goes, with the lines that point the project's agents to it.
 */
export function rulesFileFree(agents) {
    return (projectDir) => {
        const path = join(projectDir, RULES_FILE);
        const text = existsSync(path) ? readFileSync(path, "utf8") : "";
        const place = placeIn(text);
        if (place === undefined) {
            return undefined;
        }
        if ("broken" in place) {
            return { text: place.broken };
        }
        return {
            text: `${RULES_FILE} holds rules of the harness's, and none are on in this project.`,
            fix: {
                done: `took the harness's rules out of ${RULES_FILE}`,
                apply: () => {
                    const rest = [text.slice(0, place.start), text.slice(place.end)].map((side) => side.trim()).filter((side) => side !== "");
                    if (rest.length > 0) {
                        writeFileSync(path, `${rest.join("\n\n")}\n`);
                        return;
                    }
                    rmSync(path);
                    for (const agent of agents) {
                        noLongerRead(projectDir, agent);
                    }
                },
            },
        };
    };
}
/** Takes the line that points an agent to the rules file out of that agent's own file, and the file with it when it held nothing else. */
function noLongerRead(projectDir, agent) {
    const pointer = agent.readsRulesBy?.(RULES_FILE);
    const path = pointer === undefined ? undefined : join(projectDir, pointer.file);
    if (pointer === undefined || path === undefined || !existsSync(path)) {
        return;
    }
    const lines = linesOf(readFileSync(path, "utf8")).filter((line) => line !== pointer.line);
    if (lines.join("").trim() === "") {
        rmSync(path);
    }
    else {
        writeFileSync(path, lines.join("\n"));
    }
}
