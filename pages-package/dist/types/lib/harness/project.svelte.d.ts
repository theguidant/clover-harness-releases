import type { Harness } from "./client.ts";
import type { ChangedPart, KnownProject, ProjectData } from "./types.ts";
/** Everything the pages show of one project, each record read again when the harness tells that its part changed. */
export declare class Project {
    #private;
    readonly dir: string;
    readonly name: string;
    constructor(harness: Harness, { dir, name }: Pick<KnownProject, "dir" | "name">);
    /** Whether every record was asked for once. Before that, an empty list may only mean it is not read yet. */
    readonly loaded: boolean;
    /** What could not be read, in words. */
    readonly problems: string[];
    readonly data: ProjectData;
    /** Its chats, worked out from the records. */
    readonly sessions: import("../rules/derive.ts").AgentSession[];
    /** The work on the monitor. */
    readonly cards: import("../rules/monitor.ts").WorkCard[];
    /** The same with what was dismissed. */
    readonly everything: import("../rules/monitor.ts").WorkCard[];
    /** What waits for the user in it. */
    readonly needs: import("clover-harness/needs").Need<{
        id: string;
        title: string;
        status: string;
        labels: string[];
        parent: string | null;
        milestone: string | null;
        created: string | null;
        updated: string | null;
        description: string;
        plan: string;
        finalSummary: string;
        criteria: {
            text: string;
            checked: boolean;
        }[];
        comments: {
            time: string | null;
            author: string | null;
            text: string;
        }[];
        questions: {
            time: string | null;
            author: string | null;
            text: string;
            number: number;
            answers: {
                time: string | null;
                author: string | null;
                text: string;
            }[];
        }[];
        claims: {
            session: string;
            machine: string;
            time: string | null;
        }[];
        dependencies: string[];
        waitsFor: string[];
        references: string[];
    }>[];
    /** Reads again what shows one of the parts, or everything. */
    reread(parts?: readonly ChangedPart[]): void;
}
