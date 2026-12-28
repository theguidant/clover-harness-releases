import * as z from "zod";
import { Unusable } from "../errors.js";
import { SETUP_AS_TYPED } from "../invocation/start-script.js";
import { outdated } from "../work-state/outdated.js";
import { areaLabel, areaLabelsKept, decisionStatusesKept, workStateStarted } from "../work-state/work-state.js";
import { allowed, defineCheck } from "./check.js";
import { commandOf, ruleText } from "./rule-text.js";
/** The work state's tool and where its program is, for this harness. */
function toolOf({ harness, wiring }) {
    return { workState: wiring.workState, tools: wiring.toolSource(harness.sharedDir) };
}
/** What the agent is told about the work going on now: the tasks in progress, or why they cannot be listed. */
function workNow(context, projectDir) {
    const { workState, tools } = toolOf(context);
    const old = outdated(workState, projectDir);
    if (old !== undefined) {
        return [old.message];
    }
    let program;
    try {
        program = tools.programOf(workState.tool);
    }
    catch (error) {
        if (!(error instanceof Unusable)) {
            throw error;
        }
        return [`${workState.label} is not installed on this machine yet. Run ${SETUP_AS_TYPED} to install it.`];
    }
    if (!workState.started(program, projectDir)) {
        return [`This project does not keep its work in ${workState.label} yet. Run ${SETUP_AS_TYPED} to start it.`];
    }
    const tasks = workState.inProgress(projectDir);
    const documents = workState.currentDocuments(projectDir);
    const named = tasks.slice(TASKS_IN_FULL).map(({ name }) => `- ${name}`);
    return [
        ...(tasks.length === 0 ? ["No task is in progress."] : ["Tasks in progress:", ...tasks.slice(0, TASKS_IN_FULL).flatMap(taskLines), ...named]),
        ...(named.length === 0 ? [] : [`The tasks after the first ${String(TASKS_IN_FULL)} are named only: their open criteria and last comments are in each task.`]),
        ...(documents.length === 0 ? [] : ["", "Current documents, true now (records are found by search):", ...documents.map((line) => `- ${line}`)]),
        ...uncommitted(context.wiring.versionControl, projectDir),
    ];
}
/*
 * Claude Code takes at most 10,000 characters at the start of a chat, and the tasks in progress share them with the rest.
 * So a project with many tasks in progress, or long comments, names the later tasks only and cuts a long comment (TASK-125).
 */
const TASKS_IN_FULL = 10;
const COMMENT_SHOWN = 300;
/** A last comment as the start of a chat gives it: cut when long, saying where the rest is. */
const shortened = (text) => (text.length <= COMMENT_SHOWN ? text : `${text.slice(0, COMMENT_SHOWN)}… (the rest is in the task)`);
/** A task in progress as the agent reads it: its name, then under it each criterion still open and its last comment. */
function taskLines(task) {
    const under = [
        ...task.openCriteria.map((criterion) => `Open criterion: ${criterion}`),
        ...(task.lastComment ? [`Last comment${task.lastComment.day === null ? "" : `, ${task.lastComment.day}`}: ${shortened(task.lastComment.text)}`] : []),
    ];
    // A comment may run over several lines; each stays under its task.
    return [`- ${task.name}`, ...under.flatMap((line) => line.split("\n")).map((line) => `  ${line}`)];
}
/** What the agent is told about changes no commit holds yet: they may be a last session's unfinished work. Nothing outside a repository. */
function uncommitted(versionControl, projectDir) {
    const count = versionControl.uncommittedCount(projectDir);
    if (count === undefined || count === 0) {
        return [];
    }
    const files = count === 1 ? "1 file is" : `${String(count)} files are`;
    return [`${files} changed and not committed. Look at them before you start: they may be a last session's unfinished work.`];
}
/** What starts the message of a commit made for no task. */
const NO_TASK = "NO-TASK";
/** The messages git writes itself, for a merge, a revert and the commits a rebase folds into others. */
const GITS_OWN = /^(Merge |Revert "|fixup! |squash! |amend! )/;
/** What the check answers on a commit's message: through when it names its task, refused when it does not. */
function judgeMessage(message, projectDir, context) {
    const taskNumber = context.wiring.workState.taskNumber(projectDir);
    if (GITS_OWN.test(message) || taskNumber.startsText(message) || message.startsWith(`${NO_TASK} `)) {
        return allowed();
    }
    const example = `${taskNumber.example} Fix export of empty rows`;
    return {
        answer: {
            kind: "block",
            message: `Start the commit message with the number of its task, such as \`${example}\`, or with ${NO_TASK} for work that has no task, such as \`${NO_TASK} Fix a typo in the readme\`.`,
        },
        rules: ["commit-without-task"],
        facts: {},
    };
}
/** How the agent gives a task the label of its area, and the project's areas, in one sentence (decision-127). */
export function areaLabelling(context) {
    const command = [commandOf(context), ...context.wiring.workState.addLabelArgs("<id>", areaLabel("<area>"))].join(" ");
    return `Give each task the label of its area, with \`${command}\`. The project's areas: ${context.settings.areas.map(areaLabel).join(", ")}.`;
}
/** The rule on area labels, for a project that has named its areas. Nothing for one that has not. */
function areaRule(context) {
    return context.settings.areas.length === 0 ? [] : [`- ${areaLabelling(context)}`];
}
/**
 * Makes the project keep its work in one tool, and tells the agent so at the start of every session:
 * the rules for keeping the work there, and the tasks in progress, so a fresh session knows where to pick up.
 * Before an action it refuses a change by an edit tool to a file the tool keeps itself: those change only through
 * the tool's commands, which keep them in the form the tool reads (decisions 73 and 74).
 * A change a shell command makes is not caught here.
 * On a commit's message it refuses one that names no task and does not say that it has none, so every commit leads to its task.
 * Setup starts the tool in the project when it is missing (decision-70, the work state spec).
 */
export const workState = defineCheck({
    name: "work-state",
    readsFiles: false,
    onlyAt: ["session-start", "before-action", "commit-message"],
    options: z.strictObject({
        /** The rules for the agent, relative to the catalog folder. */
        file: z.string().min(1),
    }),
    files: (options) => [options.file],
    rulesText: (options, context) => [ruleText(context, options.file), ...areaRule(context)].join("\n"),
    needs: (_options, context) => {
        const { workState: tool, tools } = toolOf(context);
        return [workStateStarted(tool, tools), areaLabelsKept(tool, context.settings.areas), decisionStatusesKept(tool)];
    },
    work(event, options, context) {
        if (event.moment === "commit-message") {
            return judgeMessage(event.message, event.projectDir, context);
        }
        const command = commandOf(context);
        if (event.moment === "before-action") {
            const tool = context.wiring.workState;
            const owned = event.action.kind === "change-file" ? event.action.files.filter((file) => tool.owns(file)) : [];
            if (owned.length === 0) {
                return allowed();
            }
            const message = `${owned.join(", ")} belongs to ${tool.label}. Change it only through its commands, run as \`${command}\`, so it stays in the form ${tool.label} reads.`;
            return { answer: { kind: "block", message }, rules: ["edit-in-work-state"], facts: {} };
        }
        // The rules for keeping the work are in AGENTS.md; what the agent is told here is the work going on now.
        return { answer: { kind: "add-text", text: workNow(context, event.projectDir).join("\n") }, rules: [], facts: {} };
    },
});
