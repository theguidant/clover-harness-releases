import { hostname } from "node:os";
import { resolve } from "node:path";
import { os } from "@orpc/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { createCli } from "trpc-cli";
import { z } from "zod";
import { knownLanguages, loadCatalog } from "../catalog/catalog.js";
import { isOff, switchedOff } from "../combine/combine.js";
import { notYetChecked } from "../hooks/before-done.js";
import { changeLines } from "../project-checks/checks-change.js";
import { triedLines } from "../project-checks/try-checks.js";
import { logsText } from "../app-logs/app-logs.js";
import { AwayMode } from "../state/away.js";
import { Answers, GivenAnswers } from "../contracts/settings.js";
import { readJson, toJsonText } from "../files/json.js";
import { COMMITS_SHOWN } from "../version-control/commits.js";
import { RULES_FILE } from "../conditions/rules-file.js";
import { runHook } from "../hooks/entry.js";
import { runGitCheck, runReady, runUnreached } from "../hooks/git-entry.js";
import { ACCEPT_WORD, DECISIONS_COMMAND, DEFER_WORD, ANSWER_WORD, DONE_WORD, OPEN_WORD, ADD_WORD, SYNC_WORD, AGENT_OPTION, CHECK_COMMAND, CHECK_UNREACHED_COMMAND, HOME_OPTION, CHECKS_COMMAND, COMMITS_COMMAND, DOC_WORD, GIT_HOOK_COMMAND, HOOK_COMMAND, HOSTS_COMMAND, JSON_OPTION, MCP_COMMAND, OPENAPI_COMMAND, MOMENT_OPTION, PROJECT_OPTION, PROJECTS_COMMAND, UPDATE_WORD, PROPOSALS_WORD, READY_COMMAND, REJECT_WORD, RELEASES_COMMAND, REPORT_WORD, RULES_COMMAND, RUNS_WORD, APP_COMMAND, DASHBOARD_COMMAND, DEFAULTS_OPTION, SERVE_COMMAND, SESSION_OPTION, AWAY_COMMAND, LOGS_COMMAND, SIDE_COMMAND, PROGRESS_COMMAND, SESSIONS_COMMAND, SETUP_COMMAND, STOP_COMMAND, TEXT_WORD, TASKS_COMMAND, TOOL_COMMAND, TRANSCRIPT_WORD, WORK_COMMAND, WRONG_WORD, BEFORE_DONE_WORD, CHANGE_WORD, DISPUTE_WORD, PROPOSE_WORD, SAMPLE_WORD, SETTLE_WORD, TRY_WORD, } from "../invocation/invocation.js";
import { endingOf, runProgram, withNodeFirst } from "../tools/run.js";
import { earlierSessions } from "../hosts/conversations.js";
import { agentNameIn, ownersIn } from "../hosts/owners.js";
import { runForSession } from "../work-state/claims.js";
import { mustBePresent } from "../work-state/outdated.js";
import { agentIn } from "../agents/agent.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { PROJECT_CHECKS_PATH } from "../project-checks/project-checks.js";
import { answerOf, questionsFor, readAnswer, resolveAnswers } from "../questions/questions.js";
import { projectAround } from "../lock/project-folder.js";
import { runnerProblems } from "../verify/verify.js";
import { wasBlocked } from "../state/blocked-finishes.js";
import { noteStopping } from "../state/stopping.js";
import { APPLICATIONS_DIR, openApp } from "../dashboard/app.js";
import { RuleScope } from "../work-state/every-project-rules.js";
import { logEnding, openInBrowser, replaceProcess, runInPlace, servingAt, serveDashboard, successorOf } from "../dashboard/dashboard.js";
import { harnessLog } from "../app-logs/harness-log.js";
import { API_HOST, API_PORT, API_PREFIX, apiDocument, DOCUMENT_PATH, portOf, serveApi } from "../http/http.js";
import { mcpServer } from "../mcp/mcp.js";
import { failureText } from "../operations/context.js";
import { HOST_ACTIONS } from "../operations/machine.js";
import { Ending, MarkedBy, StepMove, WaitsOn } from "../contracts/work-line.js";
import { printedDetails, printedWork } from "../monitor/printed-work.js";
import { operationsFor } from "../operations/operations.js";
import { registered } from "../registered.js";
/** The start of every command of the terminal. */
const command = os.$context();
/** The operations, called in this process as the person or program at this terminal. */
function operationsOf({ io, wiring }) {
    return operationsFor({ harness: io.harness(), wiring, env: io.env, caller: io.ask === undefined ? "program" : "person" });
}
/** The option every command that works in a project takes. */
const Where = z.object({ [PROJECT_OPTION]: z.string().optional().describe("the project folder; without it, the project the current folder is in") });
/** The project folder a command was given, as an absolute path; without one, the project around the current folder. */
function inProject(io, given) {
    return { ...given, project: given.project === undefined ? projectAround(io.cwd) : resolve(io.cwd, given.project) };
}
/** A word typed after the command's name. */
function positional(description) {
    return z.string().min(1).describe(description).meta({ positional: true });
}
/** The piece of work a report is on. */
const WorkId = positional("the work's id, such as w-1a2b3c4d");
const By = MarkedBy.default("agent").describe("who says so: user when the user marked it themselves, as the dashboard does");
/** The one session action that takes text. */
const SEND_ACTION = "send";
function actionDescription(action) {
    return `${action} a running session through the program it runs in, such as tmux or Orca`;
}
/** The option by which a command prints what it found as JSON, for a program to read, such as the dashboard. */
const AsJson = z.boolean().default(false).describe("print it as JSON, for a program to read");
function printJson({ io }, value) {
    io.out(toJsonText(value));
}
function printLine({ io }, text) {
    io.out(`${text}\n`);
}
function printLines({ io }, lines) {
    io.out(`${lines.join("\n")}\n`);
}
function list(title, entries) {
    return entries.length === 0 ? "" : `${title}\n${entries.map((entry) => `  ${entry}`).join("\n")}\n`;
}
/** Tells the person what is not right in the setup and how to put it right, and ends with the failing exit code. Verify and git's hook say it alike. */
function setupNotRight({ io, ending }, problems) {
    io.err(`${problems.join("\n")}\nRun ${SETUP_AS_TYPED} to put this right.\n`);
    ending.code = 1;
}
/** Passes on what a hook program printed, and ends with its exit code. */
function passOn({ io, ending }, output) {
    io.out(output.stdout);
    io.err(output.stderr);
    ending.code = output.exitCode;
}
/**
 * The agent's hook message, fetched before the hook runs.
 * A fetch that failed is kept and fails again inside the hook, which answers for it in the agent's terms.
 */
async function fetched(read) {
    try {
        const text = await read();
        return () => text;
    }
    catch (error) {
        return () => {
            throw new Error(failureText(error), { cause: error });
        };
    }
}
/** Asks one question until the answer is among its choices. A wrong answer is explained, then asked again. */
async function askUntilRight(ask, question, current, io) {
    for (;;) {
        const typed = await ask(question, current);
        try {
            return answerOf(question, typed);
        }
        catch (error) {
            io.err(`${failureText(error)}\n`);
        }
    }
}
/** The setup questions that can be answered with an option: one per answer in the settings. */
const ANSWER_NAMES = Object.keys(Answers.shape);
/** The option for one setup question, taking the answer as typed. */
function answerOption(name) {
    return z.string().optional().describe(`answer the setup question "${name}": a list such as a,b, a number, or yes or no`);
}
/** One option per setup question. The type holds this list to the answers in the settings, so none is missing or extra. */
const answerOptions = {
    activities: answerOption("activities"),
    agents: answerOption("agents"),
    criticalActions: answerOption("criticalActions"),
    ownCriticalActions: answerOption("ownCriticalActions"),
    subAgentModels: answerOption("subAgentModels"),
    subAgentSteps: answerOption("subAgentSteps"),
    subAgentForks: answerOption("subAgentForks"),
    areas: answerOption("areas"),
    risk: answerOption("risk"),
    build: answerOption("build"),
    mirror: answerOption("mirror"),
    mirrorRepository: answerOption("mirrorRepository"),
    featuresOff: answerOption("featuresOff"),
    checksOff: answerOption("checksOff"),
};
/** The answers given as options, by question name, each read as the kind of answer its question takes. */
function typedAnswers(values, questions) {
    const typed = {};
    // Worked out at the first answer, so a command that takes no answers never loads the catalog for them.
    let known;
    for (const name of ANSWER_NAMES) {
        const value = values[name];
        if (typeof value === "string") {
            known ??= questions();
            const question = known.find((entry) => entry.name === name);
            if (question === undefined) {
                throw new Error(`There is no setup question "${name}".`);
            }
            typed[name] = readAnswer(question, value);
        }
    }
    return typed;
}
/**
 * The answers given with the command: as options, in the answers file, or some in each.
 * A question answered in both places stops the run, so nobody has to know which one would win.
 */
function givenAnswers(values, file, cwd, questions) {
    const typed = typedAnswers(values, questions);
    if (file === undefined) {
        return typed;
    }
    const given = { ...typed };
    for (const [name, answer] of Object.entries(readJson(resolve(cwd, file), GivenAnswers))) {
        if (answer !== undefined) {
            if (Object.hasOwn(typed, name)) {
                throw new Error(`"${name}" is answered twice: in ${file} and as an option.`);
            }
            given[name] = answer;
        }
    }
    return given;
}
/** What setup did, as the person running it reads it. */
function printReport(terminal, report) {
    const done = [...report.changes.map(({ path, change }) => `${change} ${path}`), ...report.alsoDone];
    terminal.io.out(done.length === 0 ? "Nothing to change: everything is already right.\n" : list("Changed:", done));
    terminal.io.out(list("On, but an agent has no way to do it:", report.cannotExpress));
    terminal.io.out(list("Note:", report.notes));
}
const SetupOptions = Where.extend(answerOptions).extend({
    answersFile: z.string().optional().describe("take answers from a JSON file, by question name"),
    changeSettings: z.boolean().default(false).describe("let an answer change in a project that is already set up"),
    [DEFAULTS_OPTION]: z.boolean().default(false).describe("take the default for each question of a first setup that has no answer"),
    changeChecks: z.boolean().default(false).describe(`take in a change to the project's own checks, which the project writes in ${PROJECT_CHECKS_PATH}`),
});
/** The command that gives a question one answer. */
function answerCommand(answer, description) {
    return command
        .meta({ description })
        .input(Where.extend({ decision: positional("the decision that holds the question"), note: z.string().optional().describe("what the user added to the answer") }))
        .handler(async ({ input, context }) => {
        printLine(context, await operationsOf(context).decisions[answer](inProject(context.io, input)));
    });
}
/** Every command of the terminal: the operations, each printed for a person or as JSON, and the commands only programs call. */
const commands = {
    [SETUP_COMMAND]: command
        .meta({ description: "put every harness file in this project right; changes nothing that is already right" })
        .input(SetupOptions)
        .handler(async ({ input, context }) => {
        const { io, wiring } = context;
        const operations = operationsOf(context);
        const harness = io.harness();
        const catalog = loadCatalog(harness.catalogDir);
        const known = questionsFor(catalog, wiring);
        const answers = givenAnswers(input, input.answersFile, io.cwd, () => known);
        const request = { project: inProject(io, input).project, answers, changeSettings: input.changeSettings, changeChecks: input.changeChecks, defaults: input.defaults };
        const ask = io.ask;
        if (ask !== undefined && !input.defaults) {
            for (const { question, current } of await operations.setup.open(request)) {
                // What the harness does is asked before the answers that only a part of it uses.
                const off = switchedOff(resolveAnswers(known, answers));
                if (question.belongsTo === undefined || !isOff(question.belongsTo, catalog, off)) {
                    answers[question.name] = await askUntilRight(ask, question, current, io);
                }
            }
        }
        printReport(context, await operations.setup.run({ ...request, answers }));
    }),
    questions: command
        .meta({ description: "print the setup questions, their choices and defaults, as JSON" })
        .handler(async ({ context }) => {
        printJson(context, await operationsOf(context).setup.questions());
    }),
    settings: command
        .meta({ description: "print every setup question with this project's answer, as JSON" })
        .input(Where)
        .handler(async ({ input, context }) => {
        printJson(context, await operationsOf(context).setup.settings(inProject(context.io, input)));
    }),
    verify: command
        .meta({ description: "fail if setup would change anything" })
        .input(Where.extend({ [JSON_OPTION]: AsJson.describe("print it as JSON: whether everything is right, each problem, and the version of the harness that runs here") }))
        .handler(async ({ input, context }) => {
        const found = await operationsOf(context).setup.verify(inProject(context.io, input));
        if (input.json) {
            printJson(context, found);
            context.ending.code = found.right ? 0 : 1;
        }
        else if (found.right) {
            printLine(context, "Everything is right.");
        }
        else {
            setupNotRight(context, found.problems);
        }
    }),
    explain: command
        .meta({ description: "list what is on in this project, and why" })
        .input(Where)
        .handler(async ({ input, context }) => {
        printLines(context, await operationsOf(context).setup.explain(inProject(context.io, input)));
    }),
    [PROJECTS_COMMAND]: {
        list: command
            .meta({ default: true, description: "print every project set up on this machine, with whether its folder is still there, as JSON" })
            .handler(async ({ context }) => {
            printJson(context, await operationsOf(context).projects.list());
        }),
        [ADD_WORD]: command
            .meta({ description: "add a project set up by an older harness to that list" })
            .input(z.object({ folder: positional("the project folder") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).projects.add({ folder: resolve(context.io.cwd, input.folder) }));
        }),
        [UPDATE_WORD]: command
            .meta({ description: "run this version's setup in every project set up on this machine; each keeps its settings" })
            .handler(async ({ context }) => {
            const updated = await operationsOf(context).projects.updateEvery();
            printLines(context, updated.map(({ text }) => text));
            context.ending.code = updated.some(({ outcome }) => outcome === "failed") ? 1 : 0;
        }),
    },
    [HOSTS_COMMAND]: command
        .meta({ description: "print the programs a session can run in that the harness can reach, such as tmux or Orca, with what each can do, as JSON" })
        .handler(async ({ context }) => {
        printJson(context, await operationsOf(context).hosts.list());
    }),
    [SESSIONS_COMMAND]: {
        list: command
            .meta({ default: true, description: "print the agent sessions noted in this project, with what their host can do to them, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).sessions.list(inProject(context.io, input)));
        }),
        [TRANSCRIPT_WORD]: command
            .meta({ description: "print the session's messages, replies and tool calls from its agent's own transcript, as JSON" })
            .input(Where.extend({ session: positional("the session") }))
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).sessions.transcript(inProject(context.io, input)));
        }),
        [SEND_ACTION]: command
            .meta({ description: actionDescription(SEND_ACTION) })
            .input(Where.extend({ session: positional("the session"), text: z.array(z.string()).describe("the text to send").meta({ positional: true }) }))
            .handler(async ({ input, context }) => {
            const { text, ...where } = inProject(context.io, input);
            printLine(context, await operationsOf(context).sessions.act({ ...where, action: SEND_ACTION, text: text.join(" ") }));
        }),
        ...Object.fromEntries(HOST_ACTIONS.filter((action) => action !== SEND_ACTION).map((action) => [
            action,
            command
                .meta({ description: actionDescription(action) })
                .input(Where.extend({ session: positional("the session") }))
                .handler(async ({ input, context }) => {
                printLine(context, await operationsOf(context).sessions.act({ ...inProject(context.io, input), action }));
            }),
        ])),
    },
    "setup-mode": {
        show: command
            .meta({ default: true, description: "print what is left before the project's setup mode ends, and end it once nothing is" })
            .input(Where.extend({ [JSON_OPTION]: AsJson.describe("print it as JSON, and leave the mode as it is") }))
            .handler(async ({ input, context }) => {
            const { setupMode } = operationsOf(context);
            if (input.json) {
                printJson(context, await setupMode.show(inProject(context.io, input)));
            }
            else {
                printLine(context, await setupMode.check(inProject(context.io, input)));
            }
        }),
        on: command
            .meta({ description: "turn the setup mode on again; only the user does this" })
            .input(Where.extend({ reason: z.string().describe("why the project needs it again") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).setupMode.on(inProject(context.io, input)));
        }),
    },
    [AWAY_COMMAND]: {
        show: command
            .meta({ default: true, description: "print what the away mode of this chat did so far, and what is held for the user" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).away.show(inProject(context.io, input)));
        }),
        start: command
            .meta({ description: "work alone while the user is away, or change how while that is on" })
            .input(Where.extend({
            mode: z.array(AwayMode).optional().describe("what to work on; give the option once for each, and leave it out for tasks and test"),
            hours: z.coerce.number().optional().describe("after how many hours to stop and report; without it, 4"),
            words: z.string().optional().describe("what the user typed besides the modes and the time"),
            push: z.boolean().optional().describe("the user allowed a push"),
            safe: z.boolean().optional().describe("the user wants no questions at the start"),
        }))
            .handler(async ({ input: { mode: modes, ...given }, context }) => {
            printLine(context, await operationsOf(context).away.start({ ...inProject(context.io, given), modes }));
        }),
        hold: command
            .meta({ description: "hold a task for the user, with what it needs from them" })
            .input(Where.extend({ task: positional("the task, such as TASK-12"), why: positional("what it needs from the user") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).away.hold(inProject(context.io, input)));
        }),
        next: command
            .meta({ description: "end the mode that is on and start the one after it" })
            .input(Where.extend({ what: positional("what came of the mode that ends") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).away.next(inProject(context.io, input)));
        }),
        wait: command
            .meta({ description: "end the turn once, while something started in the background goes on" })
            .input(Where.extend({ what: positional("what you wait for") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).away.wait(inProject(context.io, input)));
        }),
        end: command
            .meta({ description: "end the away mode; prints what the report to the user is made from" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).away.end(inProject(context.io, input)));
        }),
    },
    [SIDE_COMMAND]: {
        show: command
            .meta({ default: true, description: "print whether this chat is a side chat, or what side chats handed to it" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.show(inProject(context.io, input)));
        }),
        open: command
            .meta({ description: "open a side chat: a copy of a chat, to ask and plan in while its agent works on" })
            .input(Where.extend({ session: z.string().optional().describe("the session to copy; without it, the chat this is run in, or the one written in last") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.open(inProject(context.io, input)));
        }),
        sync: command
            .meta({ description: "print what happened in the main chat since this side chat knew of it" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.sync(inProject(context.io, input)));
        }),
        hand: command
            .meta({ description: "hand what this side chat planned to the main chat" })
            .input(Where.extend({ what: z.array(z.string()).min(1).describe('each thing in one line, such as "TASK-12 Export the dates"').meta({ positional: true }) }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.hand(inProject(context.io, input)));
        }),
        build: command
            .meta({ description: "open a second agent that builds a task in a folder and on a branch of its own; only on the user's word" })
            .input(Where.extend({ task: positional("the task, such as TASK-12") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.build(inProject(context.io, input)));
        }),
        end: command
            .meta({ description: "make this side chat an ordinary chat that may change files; only on the user's word" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).side.end(inProject(context.io, input)));
        }),
    },
    [LOGS_COMMAND]: {
        show: command
            .meta({ default: true, description: "print how large the applications' logs in logs/ are" })
            .input(Where.extend({ json: AsJson }))
            .handler(async ({ input: { json, ...given }, context }) => {
            const where = inProject(context.io, given);
            if (json) {
                printJson(context, await operationsOf(context).logs.show(where));
            }
            else {
                printLine(context, logsText(where.project));
            }
        }),
        clear: command
            .meta({ description: "clear the applications' logs in logs/; an agent does this only on the user's yes" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).logs.clear(inProject(context.io, input)));
        }),
    },
    [PROGRESS_COMMAND]: {
        list: command
            .meta({ default: true, description: "print what the agents, sub-agents and background commands here are doing, with their steps" })
            .input(Where.extend({ json: AsJson, all: z.boolean().default(false).describe("also print work that ended more than a day ago") }))
            .handler(async ({ input: { json, all, ...given }, context }) => {
            const works = await operationsOf(context).progress.list(inProject(context.io, given));
            if (json) {
                printJson(context, works);
            }
            else {
                printLines(context, printedWork(works, all, Date.now()));
            }
        }),
        show: command
            .meta({ description: "print all there is to see of one piece of work or one agent: what was asked, its output, its latest steps, and what happened when" })
            .input(Where.extend({ id: positional("the id the list gives"), json: AsJson }))
            .handler(async ({ input: { json, ...given }, context }) => {
            const details = await operationsOf(context).progress.show(inProject(context.io, given));
            if (json) {
                printJson(context, details);
            }
            else {
                printLines(context, printedDetails(details));
            }
        }),
        start: command
            .meta({ description: "note a new piece of work with its steps; prints the id that later reports name" })
            .input(Where.extend({
            title: positional("what the work is, in a few words"),
            task: z.string().optional().describe("the task in the backlog it belongs to, such as TASK-12"),
            step: z.array(z.string()).optional().describe("a step, in order; give the option once for each"),
            apart: z.boolean().optional().describe("work of its own; without this it is a part of the step that is on, when there is one"),
        }))
            .handler(async ({ input: { step: steps, ...given }, context }) => {
            printLine(context, await operationsOf(context).progress.start({ ...inProject(context.io, given), steps }));
        }),
        add: command
            .meta({ description: "add a step, at the end or within another step" })
            .input(Where.extend({ id: WorkId, title: positional("the step, in a few words"), within: z.string().optional().describe("the step it is a part of, such as 2") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.add(inProject(context.io, input)));
        }),
        step: command
            .meta({ description: "mark a step as done, or as what --as says; after a step is done, the next one runs" })
            .input(Where.extend({ id: WorkId, step: positional("the step's number, such as 2 or 2.1"), as: StepMove.default("done").describe("what the step is now"), by: By }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.step(inProject(context.io, input)));
        }),
        count: command
            .meta({ description: "note how much the work, or one step of it, has handled" })
            .input(Where.extend({
            id: WorkId,
            done: z.coerce.number().describe("how much is done").meta({ positional: true }),
            total: z.coerce.number().optional().describe("how much there is in all").meta({ positional: true }),
            unit: z.string().optional().describe("what is counted, such as files"),
            step: z.string().optional().describe("the step that counts, such as 2"),
        }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.count(inProject(context.io, input)));
        }),
        wait: command
            .meta({ description: "note what the work waits for; the next report on it says it goes on" })
            .input(Where.extend({ id: WorkId, what: positional("what it waits for, such as the question to the user"), on: WaitsOn.default("user").describe("who it waits on") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.wait(inProject(context.io, input)));
        }),
        finish: command
            .meta({ description: "note that the work is over; it stays on the monitor" })
            .input(Where.extend({ id: WorkId, as: Ending.default("done").describe("how it ended"), note: z.string().optional().describe("what came of it, in one sentence"), by: By }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.finish(inProject(context.io, input)));
        }),
        dismiss: command
            .meta({ description: "take work off the monitor, or bring it back with --undo; only named work can go while it is open; nothing is deleted" })
            .input(Where.extend({ ids: z.array(z.string()).min(1).describe("the ids of the work").meta({ positional: true }), undo: z.boolean().optional().describe("bring it back") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).progress.dismiss(inProject(context.io, input)));
        }),
    },
    notifications: {
        show: command
            .meta({ default: true, description: "print whether this machine notifies you when work waits for you, fails or stalls" })
            .input(z.object({ json: AsJson }))
            .handler(async ({ input: { json }, context }) => {
            const setting = await operationsOf(context).notifications.show();
            if (json) {
                printJson(context, setting);
            }
            else {
                printLine(context, setting.available ? `Notifications are ${setting.on ? "on" : "off"}.` : "Notifications are shown on macOS only.");
            }
        }),
        ...Object.fromEntries([true, false].map((on) => [
            on ? "on" : "off",
            command.meta({ description: `turn them ${on ? "on" : "off"} for every project on this machine` }).handler(async ({ context }) => {
                printLine(context, await operationsOf(context).notifications.set({ on }));
            }),
        ])),
        test: command.meta({ description: "show one notification, to see that macOS lets them through" }).handler(async ({ context }) => {
            printLine(context, await operationsOf(context).notifications.test());
        }),
        send: command
            .meta({ description: "notify you of what waits for you, failed or stalled here since the last time; the dashboard runs this every minute" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).notifications.send(inProject(context.io, input)));
        }),
    },
    [WORK_COMMAND]: {
        read: command
            .meta({ default: true, description: "print the project's tasks, decisions, current documents, open questions and Corrections lines, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).work.read(inProject(context.io, input)));
        }),
        [DOC_WORD]: command
            .meta({ description: "print one document, current or a record, as JSON" })
            .input(Where.extend({ id: positional("the document's id, such as doc-12") }))
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).work.doc(inProject(context.io, input)));
        }),
    },
    [RELEASES_COMMAND]: command
        .meta({ description: "print the newest released version of the harness, or why it could not be looked up, as JSON" })
        .handler(async ({ context }) => {
        printJson(context, await operationsOf(context).releases.newest());
    }),
    [COMMITS_COMMAND]: command
        .meta({ description: `print the latest ${String(COMMITS_SHOWN)} commits, each with its task and the files it changed, as JSON` })
        .input(Where)
        .handler(async ({ input, context }) => {
        printJson(context, await operationsOf(context).commits.list(inProject(context.io, input)));
    }),
    [RULES_COMMAND]: {
        [TEXT_WORD]: command
            .meta({ description: `print the harness's part of ${RULES_FILE}, as JSON` })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).rules.text(inProject(context.io, input)));
        }),
        [PROPOSALS_WORD]: command
            .meta({ description: "print the rules proposed for this project and not yet answered, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).rules.proposals(inProject(context.io, input)));
        }),
        [ACCEPT_WORD]: command
            .meta({ description: `add a proposed rule to the project's rules in ${RULES_FILE}, and mark its decision accepted` })
            .input(Where.extend({
            decision: positional("the decision that proposes the rule"),
            for: RuleScope.default("project").describe("every-project puts it in your rules for every project too, which other projects take at a sync"),
        }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).rules.accept(inProject(context.io, input)));
        }),
        [REJECT_WORD]: command
            .meta({ description: "mark a proposed rule's decision rejected" })
            .input(Where.extend({ decision: positional("the decision that proposes the rule") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).rules.reject(inProject(context.io, input)));
        }),
        [SYNC_WORD]: command
            .meta({ description: `add your rules for every project that this project lacks to its ${RULES_FILE}, on your yes` })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).rules.sync(inProject(context.io, input)));
        }),
    },
    [DECISIONS_COMMAND]: {
        [OPEN_WORD]: command
            .meta({ description: "print the questions that wait for the user's answer, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).decisions.open(inProject(context.io, input)));
        }),
        [ACCEPT_WORD]: answerCommand("accept", "answer a question with yes: its decision is marked accepted"),
        [REJECT_WORD]: answerCommand("reject", "answer a question with no: its decision is marked rejected"),
        [DEFER_WORD]: answerCommand("defer", "put a question off: its decision is marked deferred"),
    },
    [TASKS_COMMAND]: {
        [OPEN_WORD]: command
            .meta({ description: "print the tasks only the user can do that are not done yet, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).tasks.open(inProject(context.io, input)));
        }),
        [DONE_WORD]: command
            .meta({ description: "mark a task only the user can do done, on the user's word" })
            .input(Where.extend({ task: positional("the task, such as TASK-12"), note: z.string().optional().describe("what the user said of it") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).tasks.done(inProject(context.io, input)));
        }),
        [ANSWER_WORD]: command
            .meta({ description: "answer a question on a task in the user's words" })
            .input(Where.extend({ question: positional("the question, such as TASK-12#2"), answer: positional("what the user answered") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).tasks.answer(inProject(context.io, input)));
        }),
        [ADD_WORD]: command
            .meta({ description: "add a task to another project on this machine, with that project's own harness" })
            .input(Where.extend({
            title: positional("the task's title"),
            to: z.string().min(1).describe("the other project: its name, as the projects on this machine list it, or its folder"),
            description: z.string().min(1).describe("why it is needed, and where it was found"),
        }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).tasks.add(inProject(context.io, input)));
        }),
    },
    [CHECKS_COMMAND]: {
        [REPORT_WORD]: command
            .meta({ description: "print for each check its runs, findings, notes, false alarms, time per run and state" })
            .input(Where.extend({ [JSON_OPTION]: AsJson.describe("print it as JSON, with what the catalog says of each check and the time each moment's checks may take") }))
            .handler(async ({ input, context }) => {
            const where = inProject(context.io, { project: input.project });
            if (input.json) {
                printJson(context, await operationsOf(context).checks.report(where));
            }
            else {
                printLines(context, await operationsOf(context).checks.summary(where));
            }
        }),
        [RUNS_WORD]: command
            .meta({ description: "print every line of the check log, with what came of each run, as JSON" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printJson(context, await operationsOf(context).checks.runs(inProject(context.io, input)));
        }),
        [WRONG_WORD]: command
            .meta({ description: "note in Corrections that the user called the check wrong, so the report counts a false alarm" })
            .input(Where.extend({ check: positional("the check"), said: positional("what was wrong") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.wrong(inProject(context.io, input)));
        }),
        [SAMPLE_WORD]: command
            .meta({ description: "print a checks file for this project from the ready-made checks, for the tools it has; change it to fit" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.sample(inProject(context.io, input)));
        }),
        [TRY_WORD]: command
            .meta({ description: "try the checks in the project's checks file before setup takes them in: each on its faulty example and on the project as it is" })
            .input(Where)
            .handler(async ({ input, context }) => {
            printLines(context, triedLines(await operationsOf(context).checks.try(inProject(context.io, input))));
        }),
        [BEFORE_DONE_WORD]: command
            .meta({ description: "run the checks a task has to pass before it can be marked Done, on the files its commits changed; with no task, on the whole project; can take minutes" })
            .input(Where.extend({ task: z.string().min(1).optional().describe("the task's number; the whole project when left out").meta({ positional: true }) }))
            .handler(async ({ input, context }) => {
            const { passed, lines } = await operationsOf(context).checks.beforeDone(inProject(context.io, input));
            printLines(context, lines);
            context.ending.code = passed ? 0 : 1;
        }),
        [DISPUTE_WORD]: command
            .meta({ description: "for an agent: report the last refusal of a check as wrong; it counts once the user confirms it, and the refusal stands" })
            .input(Where.extend({ check: positional("the check that refused"), reason: positional("why the refusal is wrong, in one sentence") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.dispute(inProject(context.io, input)));
        }),
        [CHANGE_WORD]: command
            .meta({ description: "print the change to the checks file that waits for the user, check by check, with why the agent made it" })
            .input(Where)
            .handler(async ({ input, context }) => {
            const change = await operationsOf(context).checks.change(inProject(context.io, input));
            printLines(context, change === null ? ["No change to the checks file waits."] : changeLines(change));
        }),
        [PROPOSE_WORD]: command
            .meta({ description: "for an agent that changed the checks file: say why, for the user who accepts or rejects it on the dashboard" })
            .input(Where.extend({ why: positional("why the checks file changed, in one sentence the user can judge") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.propose(inProject(context.io, input)));
        }),
        [ACCEPT_WORD]: command
            .meta({ description: "the user takes in the change to the checks file they were shown" })
            .input(Where.extend({ change: positional("the change's name, such as c-1a2b3c4d5e6f") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.accept(inProject(context.io, input)));
        }),
        [REJECT_WORD]: command
            .meta({ description: "the user rejects the change to the checks file they were shown: the file goes back to the checks setup took in" })
            .input(Where.extend({ change: positional("the change's name, such as c-1a2b3c4d5e6f") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.reject(inProject(context.io, input)));
        }),
        [SETTLE_WORD]: command
            .meta({ description: "the user's answer to a refusal an agent reported: the check was wrong, or it was right" })
            .input(Where.extend({ id: positional("the report's id, such as r-1a2b3c4d"), as: z.enum(["wrong", "right"]).describe("what the check was") }))
            .handler(async ({ input, context }) => {
            printLine(context, await operationsOf(context).checks.settle(inProject(context.io, input)));
        }),
    },
    [SERVE_COMMAND]: command
        .meta({ description: "serve every operation over HTTP on this machine, as REST with an OpenAPI document, until stopped" })
        .input(z.object({ port: z.int().min(0).max(65_535).default(API_PORT).describe("the port to serve on; 0 for any free one") }))
        .handler(async ({ input, context }) => {
        const { io, wiring } = context;
        const server = await serveApi({ harness: io.harness(), wiring, env: io.env }, { port: input.port });
        const address = `http://${API_HOST}:${String(portOf(server))}`;
        printLine(context, `Serving the harness API at ${address}${API_PREFIX}, with its OpenAPI document at ${address}${DOCUMENT_PATH}. Stop it with Ctrl+C.`);
        await new Promise((closed) => {
            server.once("close", closed);
        });
    }),
    [DASHBOARD_COMMAND]: command
        .meta({ description: "open the dashboard of every project on this machine in the browser, and serve it until stopped; when it is served already, only open it" })
        .input(z.object({
        port: z.int().min(1).max(65_535).default(API_PORT).describe("the port to serve on"),
        open: z.boolean().default(true).describe("open it in the browser"),
        by: MarkedBy.default("agent").describe("who started it: user when the app did, for the user, who may then change settings in it as from a terminal"),
    }))
        .handler(async ({ input, context }) => {
        const { io, wiring } = context;
        const harness = io.harness();
        const show = (address) => {
            const problem = input.open ? openInBrowser(address, runProgram, io.env, process.platform) : undefined;
            printLine(context, problem === undefined ? `The dashboard is at ${address}.` : `Open ${address} in your browser: ${problem}.`);
        };
        const startedByPerson = io.ask !== undefined || input.by === "user";
        const log = harnessLog(harness.sharedDir, harness.version, io.env).child({ part: "dashboard" });
        log.info({ port: input.port, open: input.open, by: startedByPerson ? "user" : "agent" }, "Dashboard asked for");
        const loggedEnding = logEnding(log);
        const handOver = async (to, open) => {
            log.info({ to: to.version, program: to.program }, "Handing the dashboard over to a newer version");
            loggedEnding();
            const args = [DASHBOARD_COMMAND, "--port", String(input.port), "--open", String(open), "--by", startedByPerson ? "user" : "agent"];
            context.ending.code = await runInPlace(to, args, io.env, replaceProcess);
        };
        const newest = successorOf(harness, io.env);
        if (newest !== undefined) {
            await handOver(newest, input.open);
            return;
        }
        const wanted = `http://${API_HOST}:${String(input.port)}`;
        const running = await servingAt(wanted);
        if (running?.hasPages === false) {
            log.error({ address: wanted }, "The port is taken by a harness that serves the operations alone");
            throw new Error(`${wanted} is taken by a harness that serves the operations alone. Stop it, or choose another port with --port.`);
        }
        if (running !== undefined) {
            log.info({ address: wanted, served: running.version }, "The dashboard is served already");
            show(wanted);
            if (running.version !== harness.version) {
                printLine(context, `It is served by version ${running.version}. Stop that one to start version ${harness.version}.`);
            }
            return;
        }
        const { server, address } = await serveDashboard({ harness, wiring, env: io.env }, { port: input.port, startedByPerson }, (text) => {
            log.warn(text);
            io.err(`${text}\n`);
        });
        log.info({ address, node: process.execPath }, "Serving the dashboard");
        show(address);
        printLine(context, "It runs until you press Ctrl+C.");
        await new Promise((closed) => {
            server.once("close", closed);
        });
        const arrived = successorOf(harness, io.env);
        log.info({ newer: arrived?.version ?? null }, "The server closed");
        if (arrived !== undefined) {
            printLine(context, `Version ${arrived.version} is on this machine now, and serves the dashboard from here on.`);
            await handOver(arrived, false);
        }
    }),
    [APP_COMMAND]: command
        .meta({ description: "put the dashboard's app in /Applications and open it (macOS)" })
        .handler(async ({ context }) => {
        const { io } = context;
        const { packageDir, homeDir, sharedDir, version } = io.harness();
        const log = harnessLog(sharedDir, version, io.env).child({ part: "app" });
        const app = await openApp({ packageDir, homeDir, applicationsDir: APPLICATIONS_DIR, platform: process.platform }, runProgram, io.env, log);
        printLine(context, `The app is at ${app}.`);
    }),
    [OPENAPI_COMMAND]: command
        .meta({ description: "print the OpenAPI document of the harness API, as JSON" })
        .handler(async ({ context }) => {
        printJson(context, await apiDocument(context.io.harness().version));
    }),
    [MCP_COMMAND]: command
        .meta({ description: "serve every operation as an MCP tool on this program's input and output, for an agent, until the input ends" })
        .handler(async ({ context }) => {
        const { io, wiring } = context;
        const server = mcpServer({ harness: io.harness(), wiring, env: io.env });
        await server.connect(new StdioServerTransport());
        await new Promise((closed) => {
            server.server.onclose = closed;
        });
    }),
    [HOOK_COMMAND]: command
        .meta({ description: "called by the agent's hooks" })
        .input(Where.extend({ moment: positional("the moment of the hook"), [AGENT_OPTION]: z.string().min(1).describe("the agent whose hook calls") }))
        .handler(async ({ input, context }) => {
        const { io, wiring } = context;
        const { project, moment, agent } = inProject(io, input);
        const hookInput = { moment, agentId: agent, projectDir: project, readStdin: await fetched(() => io.readStdin()), env: io.env };
        passOn(context, runHook(hookInput, { harness: io.harness(), wiring }));
    }),
    [GIT_HOOK_COMMAND]: command
        .meta({ description: "called by git's hooks; starts the checks of that hook" })
        .input(Where.extend({ hookName: positional("git's hook"), args: z.array(z.string()).optional().describe("git's arguments to the hook").meta({ positional: true }) }))
        .handler(({ input, context }) => {
        const { io, wiring } = context;
        const { project, hookName, args } = inProject(io, input);
        const harness = io.harness();
        // A file the runner's program would also read could switch every check off, so it is looked at before that program starts.
        const problems = runnerProblems(project, harness, wiring);
        if (problems.length > 0) {
            setupNotRight(context, problems);
            return;
        }
        const tools = wiring.toolSource(harness.sharedDir);
        passOn(context, wiring.runner.startHook({ hookName, args: args ?? [], projectDir: project, env: io.env, tools }));
    }),
    [READY_COMMAND]: command
        .meta({ description: "called by git's hooks before the checks; fails when the setup lets no check run" })
        .input(Where)
        .handler(({ input, context }) => {
        passOn(context, runReady(inProject(context.io, input).project, { harness: context.io.harness(), wiring: context.wiring }));
    }),
    [CHECK_COMMAND]: command
        .meta({ description: "called by git's hooks, once per check; on the commit's message, with the file it is in" })
        .input(Where.extend({
        item: positional("the check"),
        given: z.string().optional().describe("what git hands its hook: the file the commit's message is in, or the address a push goes to").meta({ positional: true }),
        [MOMENT_OPTION]: z.string().min(1).describe("the moment of git's hook"),
    }))
        .handler(({ input, context }) => {
        const { io, wiring } = context;
        const { project, item, moment, given } = inProject(io, input);
        const index = wiring.versionControl.stagingAreaIn(io.env);
        passOn(context, runGitCheck({ item, moment, projectDir: project, index, given, env: io.env }, { harness: io.harness(), wiring }));
    }),
    [CHECK_UNREACHED_COMMAND]: command
        .meta({ description: "called by git's hooks in a work folder without the harness, while the project is in its setup mode" })
        .input(z.object({ [MOMENT_OPTION]: z.string().min(1).describe("the moment of git's hook"), [HOME_OPTION]: z.string().min(1).describe("the folder of the project that has the harness") }))
        .handler(({ input, context }) => {
        const { io, wiring } = context;
        const index = wiring.versionControl.stagingAreaIn(io.env);
        passOn(context, runUnreached({ moment: input.moment, folder: io.cwd, home: input.home, index }, { harness: io.harness(), wiring }));
    }),
    [STOP_COMMAND]: command
        .meta({ description: "called by an agent that cannot put failing checks right, to finish all the same" })
        .input(Where.extend({ reason: positional("why the agent finishes all the same"), [SESSION_OPTION]: z.string().min(1).describe("the agent's session") }))
        .handler(({ input, context }) => {
        const { project, reason, session } = inProject(context.io, input);
        if (!wasBlocked(project, session)) {
            throw new Error(`No check stopped a finish of the session "${session}", so there is nothing to stop anyway.`);
        }
        noteStopping(project, session, reason);
        printLine(context, "You may finish now. The user will see your reason. If you work on a task, add the reason to it as a comment first.");
    }),
};
/** A tool such as Backlog.md answers in seconds. Far past this, it is stuck. */
const TOOL_TIME_LIMIT_MS = 5 * 60_000;
/**
 * Runs a tool of the harness's list in the current folder, with the arguments as given, and passes on what it printed
 * and its exit status. Its arguments are the tool's own, so the harness reads none of them, and the command line's
 * parser never sees them.
 */
function runTool(args, io, wiring) {
    const [tool, ...toolArgs] = args;
    if (tool === undefined) {
        throw new Error(`Name the tool: harness ${TOOL_COMMAND} <tool> <arguments>, such as ${wiring.workState.tool}.`);
    }
    const harness = io.harness();
    const program = wiring.toolSource(harness.sharedDir).programOf(tool);
    const runIt = (given) => runProgram(program, given, withNodeFirst(io.env, harness.nodeFile), TOOL_TIME_LIMIT_MS, io.cwd);
    // An agent's session that runs the work state's tool keeps the claims on tasks (decision-128) and gets the end report of
    // a task it marks Done (decision-133). A person at a terminal does neither.
    const { agent, session } = (tool === wiring.workState.tool ? agentIn(wiring.agents, io.env) : undefined) ?? {};
    const project = projectAround(io.cwd);
    if (tool === wiring.workState.tool) {
        mustBePresent(wiring.workState, project);
    }
    const parts = { ...wiring, tools: wiring.toolSource(harness.sharedDir) };
    const result = agent === undefined || session === undefined
        ? { ran: runIt(toolArgs) }
        : runForSession(wiring, program, project, toolArgs, { session, machine: hostname(), continues: earlierSessions(project, session, wiring.hosts) }, {
            run: () => runIt(wiring.workState.signed(toolArgs, () => agentNameIn(project, { agent, session }, parts))),
            owners: () => ownersIn(project, { agent, session }, parts, io.env),
            testFiles: knownLanguages(harness.catalogDir).flatMap((language) => language.tests),
            notYetChecked: (task) => notYetChecked(project, task, { harness, wiring }),
        });
    if ("refused" in result) {
        io.err(`${result.refused}\n`);
        return 1;
    }
    const { ran } = result;
    io.out(ran.stdout);
    io.err(ran.stderr);
    if ("report" in result) {
        io.out(`\n${result.report}\n`);
    }
    if (ran.status === null) {
        io.err(`The tool "${tool}" ${endingOf(ran)}.\n`);
        return 1;
    }
    return ran.status;
}
/** Thrown where the parser of the command line would stop the process, so the run comes back here. Its words are none. */
class Ended extends Error {
    constructor() {
        super("");
    }
}
function isParsedCommand(value) {
    return (typeof value === "object" &&
        value !== null &&
        typeof Reflect.get(value, "exitOverride") === "function" &&
        typeof Reflect.get(value, "configureOutput") === "function" &&
        Array.isArray(Reflect.get(value, "commands")));
}
/**
 * Hands every command its exit and its streams. trpc-cli does so for the commands that run an operation, and a group
 * such as checks, typed alone, would otherwise print to the process's own streams and stop the process.
 */
function handOver(command, exit, io) {
    if (!isParsedCommand(command)) {
        throw new Error("The parser of the command line has changed: a command takes no exit and no streams.");
    }
    command.exitOverride((error) => {
        exit(error.exitCode);
    });
    command.configureOutput({
        writeOut: (text) => {
            io.out(text);
        },
        writeErr: (text) => {
            io.err(text);
        },
    });
    for (const inner of command.commands) {
        handOver(inner, exit, io);
    }
}
/** A line as it goes to a stream: ending in one newline. */
function asLine(text) {
    return text.endsWith("\n") ? text : `${text}\n`;
}
/**
 * Runs one command and returns its exit code. A failure goes to the error stream, with code 1.
 * The agents and checks are the registered ones unless others are handed in.
 */
export async function run(args, io, wiring = registered) {
    if (args[0] === TOOL_COMMAND) {
        try {
            return runTool(args.slice(1), io, wiring);
        }
        catch (error) {
            io.err(asLine(failureText(error)));
            return 1;
        }
    }
    const terminal = { io, wiring, ending: { code: 0 } };
    // The exit code the parser of the command line asked for first: 0 once a command ran, or 1 when it was refused or failed.
    let exited;
    const exit = (code) => {
        exited ??= code;
        throw new Ended();
    };
    const runParams = {
        argv: [...args],
        // Setup asks its own questions, and only when a person can answer them.
        prompts: false,
        logger: {
            // A command prints for itself. What comes here as text is the help, which the person asked for.
            info: (printed) => {
                if (typeof printed === "string" && printed !== "") {
                    io.out(asLine(printed));
                }
            },
            error: (printed) => {
                const text = String(printed);
                if (text !== "") {
                    io.err(asLine(text));
                }
            },
        },
        formatError: (error) => (error instanceof Ended ? "" : failureText(error)),
        // The parser ends the run by calling this. It throws, so this process is never stopped from inside the run.
        process: { exit },
    };
    const cli = createCli({ router: commands, context: terminal, name: "harness" });
    try {
        const program = cli.buildProgram(runParams);
        handOver(program, exit, io);
        await cli.run(runParams, program);
    }
    catch (error) {
        if (!(error instanceof Ended)) {
            io.err(asLine(failureText(error)));
            return 1;
        }
    }
    return exited === undefined || exited === 0 ? terminal.ending.code : exited;
}
