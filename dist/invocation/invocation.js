import { Moment } from "../contracts/moment.js";
/** How the hook entry is called. Written once here: the command line reads it, the writers write it. */
export const HOOK_COMMAND = "hook";
export const AGENT_OPTION = "agent";
export const PROJECT_OPTION = "project";
/** How git's hooks call the harness for one check, through the runner. */
export const CHECK_COMMAND = "check";
/** Called by git's hooks in a work folder the harness has not reached yet, with the harness of the folder that has it. */
export const CHECK_UNREACHED_COMMAND = "check-unreached";
/** Its option that names the folder that has the harness. */
export const HOME_OPTION = "home";
export const MOMENT_OPTION = "moment";
/** How git's hooks ask the harness, before any check, whether the checks can run in this project at all. */
export const READY_COMMAND = "ready";
/** How the git hooks setup installs start the harness, which starts the runner for that hook. */
export const GIT_HOOK_COMMAND = "git-hook";
/** The command that builds the harness program in a copy of the harness's own repository, with the packages it is built from. */
export const INSTALL_COMMAND = "npm install";
/** The command that puts a project's harness files right. */
export const SETUP_COMMAND = "setup";
/** The option that lets setup change an answer of a project that is already set up. */
export const CHANGE_OPTION = "change-settings";
/** The option that lets setup take in a change to the project's own checks. */
export const CHECKS_OPTION = "change-checks";
/** The option of setup that takes the default for each question of a first setup that has no answer. */
export const DEFAULTS_OPTION = "defaults";
/** The option that answers a setup question, from the question's name: critical-actions for criticalActions. */
export function optionOf(question) {
    return question.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}
/**
 * Who may give the two options above, said the same way wherever one of them is named. They accept a change to what
 * the project is set up with, and accepting is the user's: an agent that changed a setting or a check cannot approve it.
 */
export const ONLY_THE_USER = "Only the user accepts a change of settings or checks: on the dashboard, a change to the checks under For you and a " +
    `setting on the Settings page, or with setup and --${CHANGE_OPTION} or --${CHECKS_OPTION} in a terminal they type in. ` +
    "Setup refuses those options anywhere else. An agent tells the user what waits for them there, makes no task for it, and waits.";
/** The command that reports how each check of the project fares, by its log (decision-122), and the word after it. */
export const CHECKS_COMMAND = "checks";
export const REPORT_WORD = "report";
/** The word after the checks command by which the user calls a check wrong, with what was wrong. */
export const WRONG_WORD = "wrong";
/** The word by which an agent reports a refusal it holds for wrong, and the one that answers such a report. */
export const DISPUTE_WORD = "dispute";
export const SETTLE_WORD = "settle";
/** The words of the checks command for a change to the checks file: the one that waits, and why an agent made it. Accept and reject come below. */
export const CHANGE_WORD = "change";
export const PROPOSE_WORD = "propose";
/** The word of the checks command that prints a checks file for a project, and the one that tries the checks a project wrote. */
export const SAMPLE_WORD = "sample";
export const TRY_WORD = "try";
/** Runs the checks that wait until a task is about to be marked Done. */
export const BEFORE_DONE_WORD = "before-done";
/** The word after the checks command that prints every line of the check log, with what came of each run. */
export const RUNS_WORD = "runs";
/** The command that prints the project's work state, and the word after it that prints one document. */
export const WORK_COMMAND = "work";
export const DOC_WORD = "doc";
/** The command that prints the project's latest commits. */
export const COMMITS_COMMAND = "commits";
/** The command that prints the newest release of the harness. */
export const RELEASES_COMMAND = "releases";
/** The word after the rules command that prints the harness's part of the rules file. */
export const TEXT_WORD = "text";
/** The command that lists every project set up on this machine, for the global view of the interface. */
export const PROJECTS_COMMAND = "projects";
export const SESSIONS_COMMAND = "sessions";
export const PROGRESS_COMMAND = "progress";
export const AWAY_COMMAND = "away";
/** The command that prints how large the applications' logs are, and with `clear` clears them. */
export const LOGS_COMMAND = "logs";
/** The command of the side chats. */
export const SIDE_COMMAND = "side";
/** The variable a side chat the harness opens starts with: the session it is a side chat of. The agent hands it on to its hooks. */
export const SIDE_OF_MARK = "HARNESS_SIDE_OF";
export const HOSTS_COMMAND = "hosts";
export const TRANSCRIPT_WORD = "transcript";
export const ADD_WORD = "add";
/** The command that lists the rules proposed for the project, and the words after it that accept or turn one down. */
export const RULES_COMMAND = "rules";
export const PROPOSALS_WORD = "proposals";
export const ACCEPT_WORD = "accept";
export const REJECT_WORD = "reject";
export const SYNC_WORD = "sync";
/** The command that lists the questions waiting for the user; its answers are the words above and the one that puts a question off. */
export const DECISIONS_COMMAND = "decisions";
export const OPEN_WORD = "open";
export const DEFER_WORD = "defer";
/** The command for the tasks only the user can do: it lists the open ones, and marks one done on the user's word. */
export const TASKS_COMMAND = "tasks";
export const DONE_WORD = "done";
/** The word after the command "tasks" that answers a question on a task. */
export const ANSWER_WORD = "answer";
/** The command that serves every operation over HTTP, and the one that prints the API's OpenAPI document. */
export const SERVE_COMMAND = "serve";
/** The command that serves the dashboard too and opens it. */
export const DASHBOARD_COMMAND = "dashboard";
/** The command that puts the dashboard's app in /Applications and opens it. */
export const APP_COMMAND = "app";
/** The word after the person's own command that puts the newest release on the machine and in every project on it; also the command that runs setup in every project. */
export const UPDATE_WORD = "update";
/** Set for a server that has to answer as its own version, so it does not hand over to the newest one on the machine. */
export const AS_ITSELF_VARIABLE = "CLOVER_HARNESS_AS_ITSELF";
export const OPENAPI_COMMAND = "openapi";
/** The command that serves every operation as an MCP tool, on its input and output, for an agent. */
export const MCP_COMMAND = "mcp";
/** The command by which an agent finishes although checks fail, with its reason. */
export const STOP_COMMAND = "stop-anyway";
/** Runs a tool of the harness's list at its pinned version, such as the one the project keeps its work in. */
export const TOOL_COMMAND = "tool";
export const SESSION_OPTION = "session";
/** The option that has a command print what it found as JSON, for a program to read, such as the dashboard. */
export const JSON_OPTION = "json";
/** The arguments up to the project folder. No other program is called this way, so they mark a command as ours. */
function mark(moment, agentId) {
    return `${HOOK_COMMAND} ${moment} --${AGENT_OPTION} ${agentId} --${PROJECT_OPTION}`;
}
/** The place of the moment among the arguments of an agent's hook, counted from one. A script that reads the moment goes by this. */
export const MOMENT_ARGUMENT = 2;
/** The arguments an agent's hook passes to the harness command. */
export function hookArguments(moment, agentId, projectDir) {
    return `${mark(moment, agentId)} ${projectDir}`;
}
/** The arguments a git hook passes to the harness command to run one check. Git runs its hooks in the project folder. */
export function checkArguments(itemName, moment) {
    return `${CHECK_COMMAND} ${itemName} --${MOMENT_OPTION} ${moment}`;
}
/** The arguments a git hook file passes to the harness command before git's own, which follow the mark that ends the options. */
export function gitHookArguments(hookName) {
    return `${GIT_HOOK_COMMAND} ${hookName} --`;
}
/** True when a command in an agent's file is one the harness wrote for that agent, wherever the program was then. */
export function isHarnessHook(command, agentId) {
    return Moment.options.some((moment) => command.includes(` ${mark(moment, agentId)} `));
}
/** A text as one word of a shell script, read as it is: nothing in it is expanded. */
export function shellLiteral(text) {
    return `'${text.replaceAll("'", "'\\''")}'`;
}
/**
 * A line of a script that says one sentence on the error output. The words after the text are added to it as the
 * script reads them, such as a folder it worked out, and the sentence then ends after them.
 */
export function sayToStderr(text, ...added) {
    const format = ["%s", ...added.map(() => "%s")].join(" ");
    const tail = added.length === 0 ? "" : ".";
    return `printf '${format}${tail}\\n' ${[shellLiteral(text), ...added].join(" ")} >&2`;
}
/** Characters a shell still reads inside double quotes. */
const READ_INSIDE_QUOTES = /["$`\\]/;
/** False for a path that holds a character a shell still reads inside double quotes. */
function fitsInCommand(path) {
    return !READ_INSIDE_QUOTES.test(path);
}
/** A path as one word of a hook command, so a space in a folder name does not split the command. */
export function shellWord(path) {
    if (!fitsInCommand(path)) {
        throw new Error(`This path cannot be written in a hook command, because it holds " $ \` or \\: ${path}. Rename the folder, then run setup again.`);
    }
    return `"${path}"`;
}
/** The harness program as a command line starts it: on the Node that runs it now, so the command works whatever the PATH holds. */
function harnessCommand({ nodeFile, cliFile }) {
    return `${shellWord(nodeFile)} ${shellWord(cliFile)}`;
}
/** The setup command as an agent can run it from any folder, or nothing when a path cannot be written in a command. */
export function setupCommand(running, projectDir) {
    if (![running.nodeFile, running.cliFile, projectDir].every(fitsInCommand)) {
        return undefined;
    }
    return `${harnessCommand(running)} ${SETUP_COMMAND} --${PROJECT_OPTION} ${shellWord(projectDir)}`;
}
/** The command by which a session's agent stops with failing checks, or nothing when a part of it cannot be written in a command. */
export function stopAnywayCommand(running, projectDir, session) {
    if (![running.nodeFile, running.cliFile, projectDir, session].every(fitsInCommand)) {
        return undefined;
    }
    const options = `--${SESSION_OPTION} ${shellWord(session)} --${PROJECT_OPTION} ${shellWord(projectDir)}`;
    return `${harnessCommand(running)} ${STOP_COMMAND} "<your reason>" ${options}`;
}
