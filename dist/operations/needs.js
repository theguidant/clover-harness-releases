import { z } from "zod";
import { sessionViews } from "../hosts/session-actions.js";
import { monitored } from "../monitor/monitor.js";
import { loadCatalog } from "../catalog/catalog.js";
import { ANSWERED_BY, needsOf } from "../needs/needs.js";
import { waitingChange } from "../project-checks/checks-change.js";
import { runProgram } from "../tools/run.js";
import { openQuestions } from "../work-state/questions.js";
import { ruleProposals } from "../work-state/rule-proposals.js";
import { openTaskQuestions } from "../work-state/task-questions.js";
import { openUserTasks } from "../work-state/user-tasks.js";
import { Project, reading } from "./context.js";
import { checksOf } from "./work.js";
const KINDS = ["blocked", "work", "check", "question", "task-question", "user-task", "rule", "report", "checks-change"];
/** How to call an operation that answers an item: one choice the user can make, such as yes to a question. */
const Answer = z.object({
    label: z.string().describe("The word on its button, as the dashboard's pages show it, such as Yes or Mark done"),
    operation: z.string().describe("The operation, by group and name, such as decisions.accept"),
    id: z.string().describe("The input field that takes the item's id"),
    text: z.string().nullable().describe("The input field that takes the user's words. Nothing when it takes none"),
    textNeeded: z.boolean().describe("Whether the user's words are needed, or may be left out"),
    fixed: z.record(z.string(), z.string()).describe("Input fields with the value this choice always sends, such as by: user"),
});
const Waiting = z.object({
    kind: z
        .enum(KINDS)
        .describe("blocked: a chat a check stopped. work: work that can't go on without the user. check: a check that stopped working. question: a decision to answer. task-question: a question on a task, to answer in words. user-task: a task only the user can do. rule: a proposed rule. report: a refusal an agent called wrong. checks-change: a change to the checks file to accept or decline. A later version can add kinds"),
    id: z.string().describe("What the operation that answers it takes: the session, the work, the check, the decision, the question on a task, the task, the report or the change to the checks"),
    title: z.string().nullable().describe("Its name. Nothing for a chat without a title"),
    text: z.string().nullable().describe("What it says: what the work waits for, the check's state, the recommended answer, the question on the task, the rule, or the agent's reason"),
    session: z.string().nullable().describe("The chat it came up in, when that is known: the agent's own id of its session"),
    agent: z.string().nullable().describe("The agent of that chat, such as claude-code. Nothing when the chat is not known"),
    since: z.string().nullable().describe("Since when it waits, as an ISO time. Nothing where the harness keeps no time, as for a check"),
    answers: z.array(Answer).describe("How to answer it: one entry per choice, with its operation and the input fields to fill. None where it goes when its agent goes on"),
});
/** A need in the few words a list shows, without its agent and the operations that answer it. */
function shownOf(need) {
    const { kind, id } = need;
    switch (kind) {
        case "blocked":
            return { kind, id, title: need.session.title, text: null, session: id, since: need.session.lastCheck };
        case "work":
            return { kind, id, title: need.work.title, text: need.work.waitsFor?.what ?? null, session: need.work.session, since: need.work.lastSign };
        case "check":
            return { kind, id, title: need.check.name, text: need.check.status, session: null, since: null };
        case "question":
            return { kind, id, title: need.question.question, text: need.question.recommendation, session: null, since: need.question.date };
        case "task-question":
            return { kind, id, title: need.question.title, text: need.question.question, session: null, since: need.question.asked };
        case "user-task":
            return { kind, id, title: need.task.title, text: null, session: null, since: need.task.created };
        case "rule":
            return { kind, id, title: need.proposal.about, text: need.proposal.rule, session: null, since: need.proposal.date };
        case "report":
            return { kind, id, title: need.report.check, text: need.report.reason, session: need.report.session, since: need.report.time };
        case "checks-change":
            return { kind, id, title: need.change.checks.map(({ name, change }) => `${change} ${name}`).join(", "), text: need.change.why, session: need.change.session, since: need.change.since };
    }
}
/** A need as the list gives it: in a few words, with the agent of its chat and the operations that answer it. */
function shown(need, agentOf) {
    const words = shownOf(need);
    return { ...words, agent: words.session === null ? null : (agentOf.get(words.session) ?? null), answers: [...ANSWERED_BY[words.kind]] };
}
export const needOperations = {
    list: reading
        .output(z.array(Waiting))
        .meta({ description: "What waits for the user in the project, what stops an agent first: the list the dashboard's page Now shows" })
        .input(Project)
        .handler(({ input: { project }, context }) => {
        const { wiring, env } = context;
        const now = new Date();
        const sessions = sessionViews(project, wiring, { run: runProgram, env, now });
        const agentOf = new Map(sessions.map(({ session, agent }) => [session, agent]));
        return needsOf({
            sessions,
            works: monitored(project, wiring, now.getTime()),
            checks: checksOf(project, context).checks,
            questions: openQuestions(wiring.workState, project),
            taskQuestions: openTaskQuestions(wiring.workState, project),
            userTasks: openUserTasks(wiring.workState, project),
            proposals: ruleProposals(wiring.workState, project),
            checksChange: waitingChange(project, loadCatalog(context.harness.catalogDir)),
        }).map((need) => shown(need, agentOf));
    }),
};
