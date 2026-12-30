import { Moment } from "../contracts/moment.js";
/** How the hook entry is called. Written once here: the command line reads it, the writers write it. */
export declare const HOOK_COMMAND = "hook";
export declare const AGENT_OPTION = "agent";
export declare const PROJECT_OPTION = "project";
/** How git's hooks call the harness for one check, through the runner. */
export declare const CHECK_COMMAND = "check";
/** Called by git's hooks in a work folder the harness has not reached yet, with the harness of the folder that has it. */
export declare const CHECK_UNREACHED_COMMAND = "check-unreached";
/** Its option that names the folder that has the harness. */
export declare const HOME_OPTION = "home";
export declare const MOMENT_OPTION = "moment";
/** How git's hooks ask the harness, before any check, whether the checks can run in this project at all. */
export declare const READY_COMMAND = "ready";
/** How the git hooks setup installs start the harness, which starts the runner for that hook. */
export declare const GIT_HOOK_COMMAND = "git-hook";
/** The command that builds the harness program in a copy of the harness's own repository, with the packages it is built from. */
export declare const INSTALL_COMMAND = "npm install";
/** The command that puts a project's harness files right. */
export declare const SETUP_COMMAND = "setup";
/** The option that lets setup change an answer of a project that is already set up. */
export declare const CHANGE_OPTION = "change-settings";
/** The option that lets setup take in a change to the project's own checks. */
export declare const CHECKS_OPTION = "change-checks";
/** The option of setup that takes the default for each question of a first setup that has no answer. */
export declare const DEFAULTS_OPTION = "defaults";
/** The option that answers a setup question, from the question's name: critical-actions for criticalActions. */
export declare function optionOf(question: string): string;
/**
 * Who may give the two options above, said the same way wherever one of them is named. They accept a change to what
 * the project is set up with, and accepting is the user's: an agent that changed a setting or a check cannot approve it.
 */
export declare const ONLY_THE_USER: string;
/** The command that reports how each check of the project fares, by its log (decision-122), and the word after it. */
export declare const CHECKS_COMMAND = "checks";
export declare const REPORT_WORD = "report";
/** The word after the checks command by which the user calls a check wrong, with what was wrong. */
export declare const WRONG_WORD = "wrong";
/** The word by which an agent reports a refusal it holds for wrong, and the one that answers such a report. */
export declare const DISPUTE_WORD = "dispute";
export declare const SETTLE_WORD = "settle";
/** The words of the checks command for a change to the checks file: the one that waits, and why an agent made it. Accept and reject come below. */
export declare const CHANGE_WORD = "change";
export declare const PROPOSE_WORD = "propose";
/** The word of the checks command that prints a checks file for a project, and the one that tries the checks a project wrote. */
export declare const SAMPLE_WORD = "sample";
export declare const TRY_WORD = "try";
/** Runs the checks that wait until a task is about to be marked Done. */
export declare const BEFORE_DONE_WORD = "before-done";
/** The word after the checks command that prints every line of the check log, with what came of each run. */
export declare const RUNS_WORD = "runs";
/** The command that prints the project's work state, and the word after it that prints one document. */
export declare const WORK_COMMAND = "work";
export declare const DOC_WORD = "doc";
/** The command that prints the project's latest commits. */
export declare const COMMITS_COMMAND = "commits";
/** The command that prints the newest release of the harness. */
export declare const RELEASES_COMMAND = "releases";
/** The word after the rules command that prints the harness's part of the rules file. */
export declare const TEXT_WORD = "text";
/** The command that lists every project set up on this machine, for the global view of the interface. */
export declare const PROJECTS_COMMAND = "projects";
export declare const SESSIONS_COMMAND = "sessions";
export declare const PROGRESS_COMMAND = "progress";
export declare const AWAY_COMMAND = "away";
/** The command that prints how large the applications' logs are, and with `clear` clears them. */
export declare const LOGS_COMMAND = "logs";
/** The command of the side chats. */
export declare const SIDE_COMMAND = "side";
/** The variable a side chat the harness opens starts with: the session it is a side chat of. The agent hands it on to its hooks. */
export declare const SIDE_OF_MARK = "HARNESS_SIDE_OF";
export declare const HOSTS_COMMAND = "hosts";
export declare const TRANSCRIPT_WORD = "transcript";
export declare const ADD_WORD = "add";
/** The command that lists the rules proposed for the project, and the words after it that accept or turn one down. */
export declare const RULES_COMMAND = "rules";
export declare const PROPOSALS_WORD = "proposals";
export declare const ACCEPT_WORD = "accept";
export declare const REJECT_WORD = "reject";
export declare const SYNC_WORD = "sync";
/** The command that lists the questions waiting for the user; its answers are the words above and the one that puts a question off. */
export declare const DECISIONS_COMMAND = "decisions";
export declare const OPEN_WORD = "open";
export declare const DEFER_WORD = "defer";
/** The command for the tasks only the user can do: it lists the open ones, and marks one done on the user's word. */
export declare const TASKS_COMMAND = "tasks";
export declare const DONE_WORD = "done";
/** The word after the command "tasks" that answers a question on a task. */
export declare const ANSWER_WORD = "answer";
/** The command that serves every operation over HTTP, and the one that prints the API's OpenAPI document. */
export declare const SERVE_COMMAND = "serve";
/** The command that serves the dashboard too and opens it. */
export declare const DASHBOARD_COMMAND = "dashboard";
/** The command that puts the dashboard's app in /Applications and opens it. */
export declare const APP_COMMAND = "app";
/** The word after the person's own command that puts the newest release on the machine and in every project on it; also the command that runs setup in every project. */
export declare const UPDATE_WORD = "update";
/** Set for a server that has to answer as its own version, so it does not hand over to the newest one on the machine. */
export declare const AS_ITSELF_VARIABLE = "CLOVER_HARNESS_AS_ITSELF";
export declare const OPENAPI_COMMAND = "openapi";
/** The command that serves every operation as an MCP tool, on its input and output, for an agent. */
export declare const MCP_COMMAND = "mcp";
/** The command by which an agent finishes although checks fail, with its reason. */
export declare const STOP_COMMAND = "stop-anyway";
/** Runs a tool of the harness's list at its pinned version, such as the one the project keeps its work in. */
export declare const TOOL_COMMAND = "tool";
export declare const SESSION_OPTION = "session";
/** The option that has a command print what it found as JSON, for a program to read, such as the dashboard. */
export declare const JSON_OPTION = "json";
/** The place of the moment among the arguments of an agent's hook, counted from one. A script that reads the moment goes by this. */
export declare const MOMENT_ARGUMENT = 2;
/** The arguments an agent's hook passes to the harness command. */
export declare function hookArguments(moment: Moment, agentId: string, projectDir: string): string;
/** The arguments a git hook passes to the harness command to run one check. Git runs its hooks in the project folder. */
export declare function checkArguments(itemName: string, moment: Moment): string;
/** The arguments a git hook file passes to the harness command before git's own, which follow the mark that ends the options. */
export declare function gitHookArguments(hookName: string): string;
/** True when a command in an agent's file is one the harness wrote for that agent, wherever the program was then. */
export declare function isHarnessHook(command: string, agentId: string): boolean;
/** A text as one word of a shell script, read as it is: nothing in it is expanded. */
export declare function shellLiteral(text: string): string;
/**
 * A line of a script that says one sentence on the error output. The words after the text are added to it as the
 * script reads them, such as a folder it worked out, and the sentence then ends after them.
 */
export declare function sayToStderr(text: string, ...added: readonly string[]): string;
/** A path as one word of a hook command, so a space in a folder name does not split the command. */
export declare function shellWord(path: string): string;
/** The harness as it runs now: the Node that runs it and its program, each by its full path. */
interface Running {
    nodeFile: string;
    cliFile: string;
}
/** The setup command as an agent can run it from any folder, or nothing when a path cannot be written in a command. */
export declare function setupCommand(running: Running, projectDir: string): string | undefined;
/** The command by which a session's agent stops with failing checks, or nothing when a part of it cannot be written in a command. */
export declare function stopAnywayCommand(running: Running, projectDir: string, session: string): string | undefined;
export {};
