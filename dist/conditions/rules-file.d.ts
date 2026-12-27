import type { Condition } from "./condition.js";
/** The project's rules file: the shared instructions file most coding agents read, at the top of the project (decisions 27 and 134). */
export declare const RULES_FILE = "AGENTS.md";
/** Where the harness's part of the rules file starts and ends, the way Backlog.md marks its own part of the same file. */
export declare const PART_START = "<!-- CLOVER-HARNESS RULES START -->";
export declare const PART_END = "<!-- CLOVER-HARNESS RULES END -->";
/** The harness's part of the project's rules file, between its markers. Nothing when the file or the part is not there. */
export declare function rulesPartIn(projectDir: string): string | undefined;
/**
 * That the project's rules file, AGENTS.md, holds the harness's part as given (decision-27), for every agent that reads
 * the file. Setup writes the part between its markers and leaves the rest of the file alone; it makes the file when there is none.
 */
export declare function rulesFileKept(part: string): Condition;
/** What the rules file needs to know of an agent: its name, and how it is pointed to the file when it does not read it by itself. */
export interface RulesReader {
    label: string;
    readsRulesBy?: (rulesFile: string) => {
        file: string;
        line: string;
    };
}
/**
 * That an agent that reads the rules file only through a file of its own finds the line that points to it there, as one
 * more thing setup keeps right and the check command reports. Setup adds the line at the end of the file, and makes the
 * file when there is none. Nothing to keep for an agent that reads the rules file by itself.
 */
export declare function rulesFileRead(agent: RulesReader): Condition[];
/**
 * That the project's rules file holds no part of the harness's, for a project where nothing gives rules. Setup takes the
 * part out and leaves the rest. A file with nothing else in it goes, with the lines that point the project's agents to it.
 */
export declare function rulesFileFree(agents: readonly RulesReader[]): Condition;
