import type { MirrorLevel } from "../contracts/mirror.js";
import type { HostIssue, IssueText } from "../git-host/git-host.js";
/** A task as the mirror copies it. */
export interface MirroredTask {
    id: string;
    title: string;
    description: string;
    criteria: {
        text: string;
        checked: boolean;
    }[];
    finalSummary: string;
    labels: string[];
    milestone: string | null;
    done: boolean;
}
/** The text with each number of a document, a decision or a task made a link to its address. A number with none stays as written. */
export declare function linked(text: string, addresses: ReadonlyMap<string, string>): string;
/**
 * The issue a task wants, at a level that sends something. At full it holds the description, the criteria and the final
 * summary, with the documents, decisions and tasks they name linked by `addresses`, from a number in small letters to its address.
 */
export declare function issueOf(task: MirroredTask, level: Exclude<MirrorLevel, "off">, tool: string, addresses: ReadonlyMap<string, string>): IssueText;
/** What the mirror does in one run: the issues it creates and those it writes again. Issues already as wanted are left alone. */
export interface MirrorPlan {
    create: {
        task: string;
        text: IssueText;
    }[];
    update: {
        task: string;
        issue: HostIssue;
        text: IssueText;
    }[];
    unchanged: number;
}
/** The issue of each task: the one whose title starts with the task's number. When several do, it is the one with the lowest number. */
export declare function issuesByTask(issues: readonly HostIssue[], taskOf: (title: string) => string | undefined): Map<string, HostIssue>;
/** What to create and what to write again, for the issues the tasks want against those they have on the host. */
export declare function mirrorPlan(wanted: ReadonlyMap<string, IssueText>, byTask: ReadonlyMap<string, HostIssue>): MirrorPlan;
