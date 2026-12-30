import type { SessionView } from "../hosts/session-actions.js";
import type { Monitored } from "../monitor/shown.js";
import type { CheckInfo, ChecksChange, OpenQuestion, OpenTaskQuestion, ReportedRefusal } from "../printed.js";
import type { RuleProposal } from "../work-state/rule-proposals.js";
/** The records of a project that can hold something for the user, as the operations give them. */
export interface NeedRecords<Task extends {
    id: string;
}> {
    sessions: readonly SessionView[];
    works: readonly Monitored[];
    checks: readonly CheckInfo[];
    questions: readonly OpenQuestion[];
    taskQuestions: readonly OpenTaskQuestion[];
    userTasks: readonly Task[];
    proposals: readonly RuleProposal[];
    /** The change to the checks file that waits for the user to take it in, when there is one. */
    checksChange: ChecksChange | null;
}
/** One thing that waits for the user. A chat that finished its turn is quiet and is none. */
export type Need<Task extends {
    id: string;
}> = {
    id: string;
} & ({
    kind: "blocked";
    session: SessionView;
} | {
    kind: "work";
    work: Monitored;
} | {
    kind: "check";
    check: CheckInfo;
} | {
    kind: "question";
    question: OpenQuestion;
} | {
    kind: "task-question";
    question: OpenTaskQuestion;
} | {
    kind: "user-task";
    task: Task;
} | {
    kind: "rule";
    proposal: RuleProposal;
} | {
    kind: "report";
    report: ReportedRefusal;
} | {
    kind: "checks-change";
    change: ChecksChange;
});
/** How to call an operation that answers a need: one choice the user can make, such as yes to a question. */
export interface Answer {
    /** The word on its button, as the dashboard's pages show it, such as Yes or Mark done. */
    label: string;
    /** The operation, by group and name, such as decisions.accept. */
    operation: string;
    /** The input field that takes the need's id. */
    id: string;
    /** The input field that takes the user's words. Nothing when it takes none. */
    text: string | null;
    /** Whether the user's words are needed, or may be left out. */
    textNeeded: boolean;
    /** Input fields with the value this choice always sends, such as by: user. */
    fixed: Readonly<Record<string, string>>;
}
/**
 * How each kind of need is answered, one entry per choice, in the order the pages show them. None where nothing answers it
 * but the agent going on. The one table of it: the pages' own words are tied to its labels by a test of theirs (TASK-124).
 */
export declare const ANSWERED_BY: Readonly<Record<Need<{
    id: string;
}>["kind"], readonly Answer[]>>;
/** Whether a check needs somebody to look at it. */
export declare const isWrong: ({ status }: Pick<CheckInfo, "status">) => boolean;
/** What each piece of work stands inside: the work it is a part of, or the sub-agent that reported it. Work that stands by itself is not in it. */
export declare function holdersIn(works: readonly Monitored[]): Map<string, Monitored>;
/** Named work that can't go on without the user: its agent said so, finished its turn in the middle of it, or gave no sign of life for long. */
export declare function stuckIn(works: readonly Monitored[]): Monitored[];
/** Everything in a project that waits for the user, what stops an agent first. A question they put off does not wait. */
export declare function needsOf<Task extends {
    id: string;
}>({ sessions, works, checks, questions, taskQuestions, userTasks, proposals, checksChange }: NeedRecords<Task>): Need<Task>[];
