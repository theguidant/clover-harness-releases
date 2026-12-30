import { z } from "zod";
import { agentIn } from "../agents/agent.js";
import { RULES_FILE, rulesPartIn } from "../conditions/rules-file.js";
import { checksRead, checksReport } from "../explain/checks-report.js";
import { BeforeDone, runBeforeDone, runOnProject } from "../hooks/before-done.js";
import { userIn } from "../hosts/owners.js";
import { sampleFor, TriedCheck, tryChecks } from "../project-checks/try-checks.js";
import { requireLock } from "../lock/lock.js";
import { openReport, reportRefusal, settleReport } from "../log/reported-refusals.js";
import { runsIn } from "../log/runs.js";
import { loadCatalog } from "../catalog/catalog.js";
import { changeSettled, changeShown, declineChange, proposeChange, waitingChange } from "../project-checks/checks-change.js";
import { ChecksChange, ChecksRead, OpenQuestion, PrintedCommit, Run, RulesText, TaskHead, Work, WorkDocument } from "../printed.js";
import { commitsOf } from "../version-control/commits.js";
import { checksCalledWrong, correctionLines, noteFalseAlarm, objectionsTo } from "../work-state/corrections.js";
import { acceptRule, rejectRule, RuleProposal, ruleProposals } from "../work-state/rule-proposals.js";
import { acceptForEveryProject, RuleScope, syncRules } from "../work-state/every-project-rules.js";
import { answerQuestion, openQuestions } from "../work-state/questions.js";
import { answerTaskQuestion } from "../work-state/task-questions.js";
import { finishUserTask, openUserTasks } from "../work-state/user-tasks.js";
import { addTaskElsewhere } from "../work-state/task-elsewhere.js";
import { runProgram } from "../tools/run.js";
import { workOf } from "../work-state/work.js";
import { changing, Project, reading } from "./context.js";
import { runSetup } from "./setup.js";
/** The program of the tool the project keeps its work in, such as Backlog.md. */
function workProgram({ harness, wiring }) {
    return wiring.toolSource(harness.sharedDir).programOf(wiring.workState.tool);
}
/** The day it is now, as the work state writes a day. */
function today() {
    return new Date().toISOString().slice(0, 10);
}
/** The names of the checks that are on in the project. */
const checkNames = (projectDir) => requireLock(projectDir).items.map(({ name }) => name);
const oneLine = z.string().trim().regex(/^[^\n]+$/, "Say it in one line.");
const Decision = Project.extend({ decision: z.string().min(1).describe("The decision that proposes the rule, such as decision-12") });
export const workOperations = {
    read: reading
        .output(Work)
        .meta({ description: "The project's tasks, decisions, current documents, open questions and Corrections lines" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => workOf(wiring.workState, input.project)),
    doc: reading
        .output(WorkDocument)
        .meta({ description: "One document, current or a record" })
        .input(Project.extend({ id: z.string().min(1).describe("The document's id, such as doc-12") }))
        .handler(({ input, context: { wiring } }) => {
        const document = wiring.workState.document(input.project, input.id);
        if (document === undefined) {
            throw new Error(`The project has no document ${input.id}.`);
        }
        return document;
    }),
};
export const commitOperations = {
    list: reading
        .output(z.array(PrintedCommit))
        .meta({ description: "The latest commits, each with its task and the files it changed" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => commitsOf(wiring.versionControl, wiring.workState, input.project)),
};
export const ruleOperations = {
    text: reading
        .output(RulesText)
        .meta({ description: `The harness's part of ${RULES_FILE}` })
        .input(Project)
        .handler(({ input }) => ({ file: RULES_FILE, text: rulesPartIn(input.project) ?? null })),
    proposals: reading
        .output(z.array(RuleProposal))
        .meta({ description: "The rules proposed for this project and not yet answered" })
        .input(Project)
        .handler(({ input, context }) => ruleProposals(context.wiring.workState, input.project)),
    accept: changing
        .output(z.string())
        .meta({ description: `Add a proposed rule to the project's rules in ${RULES_FILE}, or to your rules for every project and this project's copy, and mark its decision accepted` })
        .input(Decision.extend({ for: RuleScope.default("project").describe("project: this project alone. every-project: your rules for every project, which other projects take at a sync") }))
        .handler(({ input, context }) => input.for === "project"
        ? acceptRule(context.wiring.workState, workProgram(context), input.project, input.decision)
        : acceptForEveryProject(context.wiring.workState, workProgram(context), input.project, input.decision, context.harness.sharedDir)),
    reject: changing
        .output(z.string())
        .meta({ description: "Mark a proposed rule's decision rejected" })
        .input(Decision)
        .handler(({ input, context }) => rejectRule(context.wiring.workState, workProgram(context), input.project, input.decision)),
    sync: changing
        .output(z.string())
        .meta({ description: `Add your rules for every project that this project lacks to its ${RULES_FILE}, on your yes. A rule edited in this project stays as it is` })
        .input(Project)
        .handler(({ input, context }) => syncRules(context.harness.sharedDir, input.project)),
};
/** The operation that gives a question one answer. */
function answering(answer, description) {
    return changing
        .output(z.string())
        .meta({ description })
        .input(Project.extend({
        decision: z.string().min(1).describe("The decision that holds the question, such as decision-12"),
        note: z.string().optional().describe("What the user added to the answer"),
    }))
        .handler(({ input, context }) => answerQuestion(context.wiring.workState, workProgram(context), input.project, { decision: input.decision, answer, note: input.note, day: today() }));
}
export const decisionOperations = {
    open: reading
        .output(z.array(OpenQuestion))
        .meta({ description: "The questions that wait for the user's answer, the ones put off too" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => openQuestions(wiring.workState, input.project)),
    accept: answering("accept", "Answer a question with yes: its decision is marked accepted"),
    reject: answering("reject", "Answer a question with no: its decision is marked rejected"),
    defer: answering("defer", "Put a question off: its decision is marked deferred"),
};
/** The user, as the author of what is written on their word. */
function userOf(projectDir, { wiring, harness, env }) {
    return userIn(projectDir, { ...wiring, tools: wiring.toolSource(harness.sharedDir) }, env);
}
export const taskOperations = {
    open: reading
        .output(z.array(TaskHead))
        .meta({ description: "The tasks only the user can do that are not done yet" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => openUserTasks(wiring.workState, input.project)),
    done: changing
        .output(z.string())
        .meta({ description: "Mark a task only the user can do done, on the user's word" })
        .input(Project.extend({
        task: z.string().min(1).describe("The task, such as TASK-12"),
        note: z.string().optional().describe("What the user said of it"),
    }))
        .handler(({ input, context }) => finishUserTask(context.wiring.workState, workProgram(context), input.project, { task: input.task, note: input.note, day: today(), author: userOf(input.project, context) })),
    answer: changing
        .output(z.string())
        .meta({ description: "Answer a question on a task in the user's words" })
        .input(Project.extend({
        question: z.string().min(1).describe("The question: its task and its number there, such as TASK-12#2"),
        answer: z.string().trim().min(1).describe("What the user answered, in their words"),
    }))
        .handler(({ input, context }) => {
        const author = userOf(input.project, context);
        return answerTaskQuestion(context.wiring.workState, workProgram(context), input.project, { question: input.question, answer: input.answer, author });
    }),
    add: changing
        .output(z.string())
        .meta({ description: "Add a task to another project on this machine, with that project's own harness, labelled with the project it came from" })
        .input(Project.extend({
        to: z.string().min(1).describe("The other project: its name, as the projects on this machine list it, or its folder"),
        title: oneLine.describe("The task's title"),
        description: z.string().trim().min(1).describe("Why it is needed, and where it was found"),
    }))
        .handler(({ input, context }) => addTaskElsewhere({ sharedDir: context.harness.sharedDir, projectDir: input.project }, input, context.wiring.workState, runProgram, context.env)),
};
/** Every check of the project with how it does, its false alarms counted from Corrections. */
export function checksOf(projectDir, { wiring }) {
    const lines = correctionLines(wiring.workState, projectDir);
    const calledWrong = (name) => lines.filter((line) => checksCalledWrong(line.text).includes(name));
    return checksRead(projectDir, objectionsTo(wiring.workState, projectDir), calledWrong);
}
export const checkOperations = {
    report: reading
        .output(ChecksRead)
        .meta({ description: "For each check its runs, findings, notes, false alarms, time per run and state, with what the catalog says of it" })
        .input(Project)
        .handler(({ input, context }) => checksOf(input.project, context)),
    summary: reading
        .output(z.array(z.string()))
        .meta({ description: "The checks report for a person to read, line by line" })
        .input(Project)
        .handler(({ input, context: { wiring } }) => checksReport(input.project, objectionsTo(wiring.workState, input.project))),
    runs: reading
        .output(z.array(Run))
        .meta({ description: "Every line of the check log, with what came of each run" })
        .input(Project)
        .handler(({ input }) => runsIn(input.project)),
    wrong: changing
        .output(z.string())
        .meta({ description: "Note in Corrections that the user called a check wrong, so the report counts a false alarm" })
        .input(Project.extend({
        check: z.string().min(1).describe("The check's name"),
        said: z.string().min(1).describe("What was wrong"),
    }))
        .handler(({ input, context }) => noteFalseAlarm(context.wiring.workState, workProgram(context), input.project, { check: input.check, said: input.said, day: today(), checks: checkNames(input.project) })),
    sample: reading
        .output(z.string())
        .meta({ description: "A checks file for this project from the ready-made checks, for the tools it has. Only printed: change it to fit" })
        .input(Project)
        .handler(({ input, context: { harness, wiring } }) => sampleFor(input.project, harness.catalogDir, wiring.versionControl)),
    try: changing
        .output(z.array(TriedCheck))
        .meta({ description: "Try the checks in the project's checks file, before setup takes them in: each on its faulty example and on the project as it is" })
        .input(Project)
        .handler(({ input, context: { harness, wiring } }) => tryChecks(input.project, { harness, wiring })),
    beforeDone: changing
        .output(BeforeDone)
        .meta({ description: "Run the checks a task has to pass before it can be marked Done, on the files its commits changed. With no task, on the whole project. Can take minutes" })
        .input(Project.extend({ task: z.string().min(1).optional().describe("The task's number. The whole project when left out") }))
        .handler(({ input, context }) => {
        const { harness, wiring, env } = context;
        const madeBy = agentIn(wiring.agents, env);
        if (input.task === undefined) {
            return runOnProject(input.project, { harness, wiring }, madeBy);
        }
        const task = wiring.workState.taskState(workProgram(context), input.project, input.task);
        return runBeforeDone(input.project, task, { harness, wiring }, madeBy);
    }),
    dispute: changing
        .output(z.string())
        .meta({ description: "For an agent: report the last refusal of a check as wrong. It counts once the user confirms it, and the refusal stands" })
        .input(Project.extend({
        check: z.string().min(1).describe("The check that refused"),
        reason: oneLine.describe("Why the refusal is wrong, in one sentence"),
    }))
        .handler(({ input, context: { wiring, env } }) => {
        const { id } = reportRefusal(input.project, input.check, input.reason, agentIn(wiring.agents, env)?.session ?? null);
        return `Reported as ${id}. The user sees it on the dashboard and says whether the check was wrong. Until then the refusal stands: go on another way, or ask the user.`;
    }),
    change: reading
        .output(ChecksChange.nullable())
        .meta({ description: "The change to the project's checks file that waits for the user to accept or decline, check by check, with why the agent made it. Nothing when none waits" })
        .input(Project)
        .handler(({ input, context: { harness } }) => waitingChange(input.project, loadCatalog(harness.catalogDir))),
    propose: changing
        .output(z.string())
        .meta({ description: "For an agent that changed the checks file: say why, for the user who accepts or declines it on the dashboard" })
        .input(Project.extend({ why: oneLine.describe("Why the checks file changed, in one sentence the user can judge") }))
        .handler(({ input, context: { harness, wiring, env } }) => {
        const change = proposeChange(input.project, loadCatalog(harness.catalogDir), input.why, agentIn(wiring.agents, env)?.session ?? null);
        return `Noted as ${change.id}. The user sees the change on the dashboard, under For you, and accepts or declines it there. Until then each commit is refused: tell the user it waits for them on the dashboard, and make no task for it.`;
    }),
    accept: changing
        .output(z.string())
        .meta({ description: "The user takes in the change to the checks file they were shown. An agent cannot accept a change (decision-96)" })
        .input(Project.extend({ change: z.string().min(1).describe("The change's name, such as c-1a2b3c4d5e6f, as checks.change gives it") }))
        .handler(({ input, context }) => {
        const shown = changeShown(input.project, loadCatalog(context.harness.catalogDir), input.change);
        runSetup({ project: input.project, changeChecks: true }, context);
        changeSettled(input.project);
        return `Took in the change to the checks: ${shown.checks.map(({ name, change }) => `${change} ${name}`).join(", ")}.`;
    }),
    reject: changing
        .output(z.string())
        .meta({ description: "The user declines the change to the checks file they were shown: the file goes back to the checks setup took in" })
        .input(Project.extend({ change: z.string().min(1).describe("The change's name, such as c-1a2b3c4d5e6f, as checks.change gives it") }))
        .handler(({ input, context: { harness, wiring } }) => {
        declineChange(input.project, loadCatalog(harness.catalogDir), input.change, wiring.versionControl);
        return "Declined. The checks file holds the checks setup took in again.";
    }),
    settle: changing
        .output(z.string())
        .meta({ description: "The user's answer to a refusal an agent reported: the check was wrong, which counts as a false alarm, or it was right" })
        .input(Project.extend({ id: z.string().min(1).describe("The report's id, such as r-1a2b3c4d"), as: z.enum(["wrong", "right"]).describe("What the check was") }))
        .handler(({ input, context }) => {
        const { check, reason } = openReport(input.project, input.id);
        const said = input.as === "right"
            ? `The check ${check} was right. ${input.id} counts for nothing.`
            : noteFalseAlarm(context.wiring.workState, workProgram(context), input.project, { check, said: reason, day: today(), checks: checkNames(input.project), reported: true });
        settleReport(input.project, input.id, input.as);
        return said;
    }),
};
