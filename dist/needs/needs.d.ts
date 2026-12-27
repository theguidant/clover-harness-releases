import type { SessionView } from "../hosts/session-actions.js";
import type { Monitored } from "../monitor/shown.js";
import type { CheckInfo, OpenQuestion, OpenTaskQuestion, ReportedRefusal } from "../printed.js";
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
});
/** Whether a check needs somebody to look at it. */
export declare const isWrong: ({ status }: Pick<CheckInfo, "status">) => boolean;
/** What each piece of work stands inside: the work it is a part of, or the sub-agent that reported it. Work that stands by itself is not in it. */
export declare function holdersIn(works: readonly Monitored[]): Map<string, Monitored>;
/** Named work that can't go on without the user: its agent said so, finished its turn in the middle of it, or gave no sign of life for long. */
export declare function stuckIn(works: readonly Monitored[]): Monitored[];
/** Everything in a project that waits for the user, what stops an agent first. A question they put off does not wait. */
export declare function needsOf<Task extends {
    id: string;
}>({ sessions, works, checks, questions, taskQuestions, userTasks, proposals }: NeedRecords<Task>): Need<Task>[];
