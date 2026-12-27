import { agentFor, agents } from "./agents/registry.js";
import { checkFor } from "./checks/registry.js";
import { github } from "./git-host/github/index.js";
import { hosts } from "./hosts/registry.js";
import { macKeepAwake, startApart } from "./keep-awake/mac.js";
import { macNotifier } from "./notifier/mac.js";
import { lefthookRunner } from "./runner/lefthook/index.js";
import { macTerminalWindow } from "./terminal-window/mac.js";
import { installedMise, miseSource } from "./tools/mise.js";
import { runProgram, variablesOf } from "./tools/run.js";
import { git } from "./version-control/git/index.js";
import { backlogMd } from "./work-state/backlog-md/index.js";
/** Runs a program that calls git itself, also in the project's other work folders, as Backlog.md does. */
const runInEveryFolder = (program, args, env, ...rest) => runProgram(program, args, variablesOf(git.forEveryFolder(env)), ...rest);
/**
 * The parts the harness ships with: its agents, its checks, the session hosts, the runner for git's moments, the source
 * of its tools, the tool that keeps a project's history, the tool a project keeps its work in, its git host, what shows notifications, what holds the machine awake
 * and what opens a terminal window.
 * This is the one place that names them. Every other part is handed a `Wiring` and knows only the interfaces.
 */
export const registered = {
    agents,
    agentFor,
    checkFor,
    hosts,
    runner: lefthookRunner(runProgram),
    toolSource: (folder) => miseSource(installedMise(folder)),
    versionControl: git,
    workState: backlogMd(runInEveryFolder),
    gitHost: github(runProgram),
    notifier: macNotifier(runProgram, process.platform),
    keepAwake: macKeepAwake(startApart, runProgram, (id) => process.kill(id), process.platform),
    terminalWindow: macTerminalWindow(runProgram, process.platform),
};
