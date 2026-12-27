import { z } from "zod";
import { sessionViews } from "../hosts/session-actions.js";
import { monitored } from "../monitor/monitor.js";
import { needsOf } from "../needs/needs.js";
import { runProgram } from "../tools/run.js";
import { openQuestions } from "../work-state/questions.js";
import { ruleProposals } from "../work-state/rule-proposals.js";
import { openTaskQuestions } from "../work-state/task-questions.js";
import { openUserTasks } from "../work-state/user-tasks.js";
import { Project, reading } from "./context.js";
import { checksOf } from "./work.js";
const Waiting = z.object({
    kind: z
        .enum(["blocked", "work", "check", "question", "task-question", "user-task", "rule", "report"])
        .describe("blocked: a chat a check stopped. work: work that can't go on without the user. check: a check that stopped working. question: a decision to answer. task-question: a question on a task, to answer in words. user-task: a task only the user can do. rule: a proposed rule. report: a refusal an agent called wrong"),
    id: z.string().describe("What the operation that answers it takes: the session, the work, the check, the decision, the question on a task, the task or the report"),
    title: z.string().nullable().describe("Its name. Nothing for a chat without a title"),
    text: z.string().nullable().describe("What it says: what the work waits for, the check's state, the recommended answer, the question on the task, the rule, or the agent's reason"),
    session: z.string().nullable().describe("The chat it came up in, when that is known"),
});
/** A need in the few words a list shows. */
function shown(need) {
    const { kind, id } = need;
    switch (kind) {
        case "blocked":
            return { kind, id, title: need.session.title, text: null, session: id };
        case "work":
            return { kind, id, title: need.work.title, text: need.work.waitsFor?.what ?? null, session: need.work.session };
        case "check":
            return { kind, id, title: need.check.name, text: need.check.status, session: null };
        case "question":
            return { kind, id, title: need.question.question, text: need.question.recommendation, session: null };
        case "task-question":
            return { kind, id, title: need.question.title, text: need.question.question, session: null };
        case "user-task":
            return { kind, id, title: need.task.title, text: null, session: null };
        case "rule":
            return { kind, id, title: need.proposal.about, text: need.proposal.rule, session: null };
        case "report":
            return { kind, id, title: need.report.check, text: need.report.reason, session: need.report.session };
    }
}
export const needOperations = {
    list: reading
        .output(z.array(Waiting))
        .meta({ description: "What waits for the user in the project, what stops an agent first: the list the dashboard's page Now shows" })
        .input(Project)
        .handler(({ input: { project }, context }) => {
        const { wiring, env } = context;
        const now = new Date();
        return needsOf({
            sessions: sessionViews(project, wiring, { run: runProgram, env, now }),
            works: monitored(project, wiring, now.getTime()),
            checks: checksOf(project, context).checks,
            questions: openQuestions(wiring.workState, project),
            taskQuestions: openTaskQuestions(wiring.workState, project),
            userTasks: openUserTasks(wiring.workState, project),
            proposals: ruleProposals(wiring.workState, project),
        }).map(shown);
    }),
};
