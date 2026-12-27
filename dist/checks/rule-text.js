import { readFileSync } from "node:fs";
import * as z from "zod";
import { DECISIONS_COMMAND, LOGS_COMMAND, PROGRESS_COMMAND, RULES_COMMAND, TASKS_COMMAND, TOOL_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { USER_TASK_LABEL } from "../work-state/user-tasks.js";
import { catalogFile } from "./check.js";
/** The command the agent runs the work state's tool by, written as the setup command is shown to it, so the two read alike. */
export function commandOf(context) {
    return `sh ${START_SCRIPT} ${TOOL_COMMAND} ${context.wiring.workState.tool}`;
}
/** What stands for a command in a file of rules, with the command it stands for: the work state's tool, a proposed rule, a question's answer, the applications' logs, the task monitor. */
const MARKS = {
    "{command}": commandOf,
    "{rules}": () => `sh ${START_SCRIPT} ${RULES_COMMAND}`,
    "{decisions}": () => `sh ${START_SCRIPT} ${DECISIONS_COMMAND}`,
    "{tasks}": () => `sh ${START_SCRIPT} ${TASKS_COMMAND}`,
    "{logs}": () => `sh ${START_SCRIPT} ${LOGS_COMMAND}`,
    "{progress}": () => `sh ${START_SCRIPT} ${PROGRESS_COMMAND}`,
    "{user-label}": () => USER_TASK_LABEL,
};
/** The rules in a file of the catalog, as they go into the rules file: each mark for a command replaced by the command. */
export function ruleText(context, path) {
    const text = readFileSync(catalogFile(context, path), "utf8").trim();
    return Object.entries(MARKS).reduce((filled, [mark, command]) => filled.replaceAll(mark, command(context)), text);
}
const OneFile = z.strictObject({
    /** The rules for the agent, relative to the catalog folder. */
    file: z.string().min(1),
});
/** The part of a check that gives the rules of one catalog file and has no other option. */
export const ONE_RULES_FILE = {
    options: OneFile,
    files: ({ file }) => [file],
    rulesText: ({ file }, context) => ruleText(context, file),
};
